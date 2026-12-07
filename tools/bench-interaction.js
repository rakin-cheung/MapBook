#!/usr/bin/env node
/*
 * 互動效能量測（只讀，不改任何檔案）。
 * 用無頭 Edge／Chrome 打開頁面，打開全部圖層，模擬滾輪縮放與拖曳，量每幀間隔。
 *
 *   node tools/bench-interaction.js singapore [japan ...]     （也可寫 places/singapore/index.html）
 *
 * 瀏覽器路徑可用環境變數 MAPKIT_BROWSER 指定。需要 Node 22 以上（內建 WebSocket）。
 * 其他環境變數：MK_WHEEL（每個方向的滾輪次數，預設 25）、MK_PREZOOM（拖曳前先放大的滾輪次數，
 * 預設 12，接近最大縮放）、MK_PAN（拖曳移動次數，預設 50）、MK_EXTRA_JS（打開圖層後在頁面執行的 JS）、
 * MK_SHOT（截圖輸出資料夾：靜止與拖曳中各一張）、MK_FLAGS（額外瀏覽器參數）、MK_DEBUG。
 * 輸出每頁一行 JSON：幀間隔（meanMs／p95Ms／maxMs）、主執行緒時間（cpuMs）、主控台錯誤。
 * 無頭模式沒有實體 GPU，數字只適合同一台機器前後比較。
 */
"use strict";
var fs = require("fs");
var os = require("os");
var path = require("path");
var cp = require("child_process");
var url = require("url");

var CANDIDATES = [
  process.env.MAPKIT_BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
].filter(Boolean);

function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

async function launch() {
  var exe = CANDIDATES.filter(function (p) { return fs.existsSync(p); })[0];
  if (!exe) throw new Error("找不到 Edge／Chrome，請設定 MAPKIT_BROWSER");
  var dir = fs.mkdtempSync(path.join(os.tmpdir(), "mk-bench-"));
  var proc = cp.spawn(exe, [
    "--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + dir,
    "--window-size=1600,900", "--allow-file-access-from-files", "--no-first-run",
    "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows",
    "--disable-features=CalculateNativeWinOcclusion"].concat((process.env.MK_FLAGS || "").split(" ").filter(Boolean)).concat(["about:blank"
  ]), { stdio: "ignore" });
  var portFile = path.join(dir, "DevToolsActivePort");
  for (var i = 0; i < 100 && !fs.existsSync(portFile); i++) await sleep(100);
  var port = fs.readFileSync(portFile, "utf8").split("\n")[0].trim();
  var list = await (await fetch("http://127.0.0.1:" + port + "/json/list")).json();
  var target = list.filter(function (t) { return t.type === "page"; })[0];
  var ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(function (r, j) { ws.onopen = r; ws.onerror = j; });
  var id = 0, pending = {}, listeners = [];
  ws.onmessage = function (m) {
    var msg = JSON.parse(m.data);
    if (msg.id && pending[msg.id]) { pending[msg.id](msg); delete pending[msg.id]; }
    else if (msg.method) listeners.forEach(function (fn) { fn(msg); });
  };
  function send(method, params) {
    return new Promise(function (r, j) {
      var n = ++id;
      pending[n] = function (msg) { msg.error ? j(new Error(method + ": " + msg.error.message)) : r(msg.result); };
      ws.send(JSON.stringify({ id: n, method: method, params: params || {} }));
    });
  }
  return {
    send: send, listeners: listeners,
    close: function () { try { ws.close(); } catch (e) {} proc.kill(); }
  };
}

async function evaluate(b, expr) {
  var r = await b.send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + " " + JSON.stringify(r.exceptionDetails.exception && r.exceptionDetails.exception.description));
  return r.result.value;
}

var RECORDER = "(function(){window.__mkFrames=[];window.__mkRec=true;var last=performance.now();" +
  "function f(t){if(!window.__mkRec)return;window.__mkFrames.push(t-last);last=t;requestAnimationFrame(f);}requestAnimationFrame(f);})()";
var STOP = "new Promise(function(r){setTimeout(function(){window.__mkRec=false;r(window.__mkFrames.slice(1));},600);})";

function stats(frames, wallMs) {
  if (!frames.length) return { frames: 0, wallMs: wallMs };
  var s = frames.slice().sort(function (a, b) { return a - b; });
  var sum = frames.reduce(function (a, b) { return a + b; }, 0);
  return {
    frames: frames.length,
    meanMs: +(sum / frames.length).toFixed(1),
    p95Ms: +s[Math.floor(s.length * 0.95)].toFixed(1),
    maxMs: +s[s.length - 1].toFixed(1),
    over50: frames.filter(function (x) { return x > 50; }).length,
    wallMs: wallMs
  };
}

/* Synthetic events dispatched inside the page: CDP mouseWheel can stall in headless mode. */
function inPage(body) {
  return "new Promise(function(done){var root=document.querySelector('.map-root');var i=0;" + body + "})";
}
function wheel(b, n, dy) {
  return evaluate(b, inPage("(function step(){if(i++>=" + n + ")return done();" +
    "root.dispatchEvent(new WheelEvent('wheel',{deltaY:" + dy + ",clientX:800,clientY:450,bubbles:true,cancelable:true}));setTimeout(step,16);})();"));
}
function pan(b, n) {
  return evaluate(b, inPage("function pe(t,x,y){root.dispatchEvent(new PointerEvent(t,{pointerId:1,button:0,buttons:t==='pointerup'?0:1,clientX:x,clientY:y,bubbles:true}));}" +
    "pe('pointerdown',800,450);(function step(){if(i++>=" + n + "){pe('pointerup',800,450);return done();}" +
    "pe('pointermove',800+Math.round(260*Math.sin(i/" + n + "*Math.PI*2)),450+Math.round(120*Math.sin(i/" + n + "*Math.PI*4)));setTimeout(step,16);})();"));
}

async function metrics(b) {
  var m = {};
  (await b.send("Performance.getMetrics")).metrics.forEach(function (x) { m[x.name] = x.value; });
  return m;
}
function metricDiff(a, c) {
  var out = {};
  ["TaskDuration", "ScriptDuration", "LayoutDuration", "RecalcStyleDuration"].forEach(function (k) {
    out[k.replace("Duration", "")] = Math.round((c[k] - a[k]) * 1000);
  });
  return out;
}

async function benchPage(b, page) {
  var log = function (s) { if (process.env.MK_DEBUG) console.error("[" + page + "] " + s); };
  var file = require("./lib/pages").resolvePage(page);
  if (!file) throw new Error("找不到地圖頁：" + page);
  var href = url.pathToFileURL(file).href;
  var errors = [];
  var onMsg = function (msg) {
    if (msg.method === "Runtime.exceptionThrown") errors.push(msg.params.exceptionDetails.exception ? msg.params.exceptionDetails.exception.description : msg.params.exceptionDetails.text);
    if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") errors.push(msg.params.args.map(function (a) { return a.value || a.description; }).join(" "));
  };
  b.listeners.push(onMsg);
  await b.send("Page.navigate", { url: href });
  await sleep(2500);
  var nLayers = await evaluate(b, "(function(){var n=0;document.querySelectorAll('.toolbar button[aria-pressed=\"false\"]').forEach(function(x){x.click();n++;});return n;})()");
  await sleep(1500);
  if (process.env.MK_EXTRA_JS) await evaluate(b, process.env.MK_EXTRA_JS);
  log("layers on"); var nodes = await evaluate(b, "document.querySelectorAll('svg path').length");
  var out = { page: page, layersTurnedOn: nLayers, svgPaths: nodes, visibility: await evaluate(b, "document.visibilityState") };

  log("record"); await evaluate(b, RECORDER);
  var m0 = await metrics(b);
  var t0 = Date.now();
  var nw = +(process.env.MK_WHEEL || 25);
  await wheel(b, nw, -120);
  await wheel(b, nw, 120);
  log("wheel done"); out.wheelZoom = stats(await evaluate(b, STOP), Date.now() - t0);
  out.wheelZoom.cpuMs = metricDiff(m0, await metrics(b));

  await wheel(b, +(process.env.MK_PREZOOM || 12), -120);
  await sleep(800);
  log("record"); await evaluate(b, RECORDER);
  m0 = await metrics(b);
  t0 = Date.now();
  await pan(b, +(process.env.MK_PAN || 50));
  out.dragPan = stats(await evaluate(b, STOP), Date.now() - t0);
  out.dragPan.cpuMs = metricDiff(m0, await metrics(b));
  if (process.env.MK_SHOT) {
    var shot = async function (name) {
      var r = await b.send("Page.captureScreenshot", { format: "png" });
      fs.writeFileSync(path.join(process.env.MK_SHOT, require("./lib/pages").pageId(require("./lib/pages").resolvePage(page)) + "-" + name + ".png"), Buffer.from(r.data, "base64"));
    };
    await sleep(1000);
    await shot("rest");
    await evaluate(b, "(function(){var root=document.querySelector('.map-root');function pe(t,x,y){root.dispatchEvent(new PointerEvent(t,{pointerId:1,button:0,buttons:1,clientX:x,clientY:y,bubbles:true}));}" +
      "pe('pointerdown',800,450);pe('pointermove',840,450);pe('pointermove',800,450);})()");
    await sleep(500);
    out.bakedImages = await evaluate(b, "document.querySelectorAll('image.mk-baked').length + '/' + document.querySelectorAll('image.mk-baked:not([style*=none])').length");
    await shot("dragging");
    await evaluate(b, "document.querySelector('.map-root').dispatchEvent(new PointerEvent('pointerup',{pointerId:1,button:0,buttons:0,clientX:800,clientY:450,bubbles:true}))");
  }
  out.errors = errors;
  b.listeners.splice(b.listeners.indexOf(onMsg), 1);
  return out;
}

(async function main() {
  var pages = process.argv.slice(2);
  if (!pages.length) { console.error("用法：node tools/bench-interaction.js <id 或 places/<id>/index.html> [...]"); process.exit(2); }
  /* A fresh browser per page: a reused tab can drop to 1 frame per second in headless mode. */
  for (var i = 0; i < pages.length; i++) {
    var b = await launch();
    try {
      await b.send("Page.enable");
      await b.send("Runtime.enable");
      await b.send("Performance.enable");
      await b.send("Page.bringToFront");
      await b.send("Emulation.setFocusEmulationEnabled", { enabled: true });
      console.log(JSON.stringify(await benchPage(b, pages[i])));
    } finally { b.close(); }
  }
})().catch(function (e) { console.error(e); process.exit(1); });
