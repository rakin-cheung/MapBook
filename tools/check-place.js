#!/usr/bin/env node
/* 檢查一張地圖是否符合引擎的資料合約（只讀，不改任何檔）。
   用法：node tools/check-place.js korea
         node tools/check-place.js places/korea/index.html
         node tools/check-place.js --all            （每一張地圖）
   依頁面 <script src> 的順序載入地方包與 js/icons.js（不載 js/map-kit.js），
   印出 ERROR（頁面會壞或資料會錯）與 WARN（可能不是你要的），有 ERROR 時結束碼為 1。 */
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");
var PG = require("./lib/pages");

var htmlArg = process.argv[2];
if (!htmlArg) {
  console.error("用法：node tools/check-place.js <id 或 places/<id>/index.html>｜--all");
  process.exit(2);
}
if (htmlArg === "--all") {
  var bad = 0;
  PG.listMaps().forEach(function (id) {
    var r = require("child_process").spawnSync(process.execPath, [__filename, id], { encoding: "utf8" });
    process.stdout.write(r.stdout);
    if (r.status) bad++;
  });
  process.exit(bad ? 1 : 0);
}
var htmlPath = PG.resolvePage(htmlArg);
if (!htmlPath) { console.error("找不到地圖頁：" + htmlArg + "（應該是 places/<id>/index.html）"); process.exit(2); }
var pageDir = path.dirname(htmlPath);
var rootDir = PG.ROOT;
var html = fs.readFileSync(htmlPath, "utf8");
var srcs = [];
html.replace(/<script[^>]*\bsrc="([^"]+)"/g, function (_, s) { srcs.push(s); return _; });

var errors = [], warns = [];
function err(msg) { errors.push(msg); }
function warn(msg) { warns.push(msg); }

var sandbox = { console: console };
sandbox.window = sandbox;
vm.createContext(sandbox);
srcs.forEach(function (s) {
  if (/map-kit\.js$/.test(s)) return;
  var file = path.join(pageDir, s);
  if (!fs.existsSync(file)) { err("找不到腳本：" + s); return; }
  try { vm.runInContext(fs.readFileSync(file, "utf8"), sandbox, { filename: s }); }
  catch (e) { err("腳本執行失敗 " + s + "：" + e.message); }
});

var P = sandbox.MapKitPlace || {};
var I = sandbox.MapKitIcons || {};
var KNOWN_LAYERS = ["ports", "airports", "railways", "roads", "metro", "industry", "materials"];
var LINE_KINDS = { railways: ["hsr", "main", "branch"], metro: ["subway", "light_rail"], roads: ["expressway", "national"] };
var SECTION_TYPES = ["rank", "bar", "stats", "features", "kv", "note", "ranking", "trend"];
var QUALITIES = ["official", "prelim", "estimate", "canon", "inferred", "fiction"];
var CADENCES = ["monthly", "quarterly", "yearly", "biennial", "census-5y", "census-10y", "irregular", "static"];
var ISSUE_LINE_KINDS = ["ridge", "path", "divide"];
var ISSUE_POINT_KINDS = ["quake", "peak", "pass", "event", "storm"];
var TONES = ["gateway", "regional", "local"];

function num(v) { return typeof v === "number" && isFinite(v); }
function inBounds(lon, lat, pj) {
  return pj && lon >= pj.lonMin && lon <= pj.lonMax && lat >= pj.latMin && lat <= pj.latMax;
}

/* config */
var cfg = P.config;
if (!cfg) err("缺 MapKitPlace.config（config.js 沒載入？）");
cfg = cfg || {};
var pj = cfg.projection;
if (!pj) err("config.projection 缺漏");
else {
  ["lonMin", "lonMax", "latMin", "latMax", "standardParallel", "innerWidth"].forEach(function (k) {
    if (!num(pj[k])) err("config.projection." + k + " 必須是數字");
  });
  if (!(pj.lonMin < pj.lonMax)) err("projection.lonMin 必須小於 lonMax");
  if (!(pj.latMin < pj.latMax)) err("projection.latMin 必須小於 latMax");
  if (!Array.isArray(pj.pad) || pj.pad.length !== 4) err("projection.pad 必須是 4 個數字 [左, 上, 右, 下]");
  if (pj.type && pj.type !== "equirectangular") err("引擎只支援 projection.type = \"equirectangular\"");
  if (pj.lonMax - pj.lonMin > 180 && !(pj.lonMin === -180 && pj.lonMax === 180)) warn("經度跨度超過 180°；引擎不處理換日線，請確認不是跨越 ±180°");
}
var layerIds = (cfg.layers || []).map(function (l) { return l.id; });
(cfg.layers || []).forEach(function (ly) {
  if (ly.type === "lines") {
    var src = P[ly.source || ly.id];
    if (!src || !(src.items || []).length) err("線圖層 \"" + ly.id + "\" 找不到資料 MapKitPlace." + (ly.source || ly.id) + ".items（腳本沒載入？）");
    else src.items.forEach(function (it, i) {
      if (!Array.isArray(it.coords) || it.coords.length < 2) err("線圖層 " + ly.id + " items[" + i + "] coords 至少 2 點");
    });
    return;
  }
  if (ly.type === "points") {
    var ps = P[ly.source || ly.id];
    if (!ps || !(ps.items || []).length) err("點圖層 \"" + ly.id + "\" 找不到資料 MapKitPlace." + (ly.source || ly.id) + ".items（腳本沒載入？）");
    else ps.items.forEach(function (it, i) {
      if (!num(it.lon) || !num(it.lat)) err("點圖層 " + ly.id + " items[" + i + "] 缺 lon／lat");
      else if (pj && !inBounds(it.lon, it.lat, pj)) warn("點圖層 " + ly.id + " items[" + i + "]（" + (it.name || it.id) + "）在投影範圍外");
    });
    return;
  }
  if (ly.type === "graticule" || ly.type === "labels") return;
  if (KNOWN_LAYERS.indexOf(ly.id) < 0) warn("圖層 \"" + ly.id + "\" 不是內建圖層，也沒有 type: \"lines\"；引擎不會畫它（見 docs/agents/playbook-layers.md）");
});
(cfg.portTiers || []).forEach(function (t, i) {
  if (!num(t.min)) err("portTiers[" + i + "].min 必須是數字");
  if (TONES.indexOf(t.tone) < 0) warn("portTiers[" + i + "].tone 應為 " + TONES.join("／"));
});
if (cfg.basePath) warn("config.basePath 已不需要：頁面就在 places/<id>/ 裡，素材路徑相對於頁面（例如 assets/relief.png）");
if (cfg.id && PG.pageId(htmlPath) !== cfg.id) err("資料夾名稱 places/" + PG.pageId(htmlPath) + "/ 和 config.id \"" + cfg.id + "\" 不一樣");
if (path.basename(htmlPath) !== "index.html") warn("地圖頁應該是 places/<id>/index.html");
if (cfg.relief && cfg.relief.src && !fs.existsSync(path.join(pageDir, cfg.basePath || "", cfg.relief.src))) {
  err("relief.src 找不到檔案：" + path.join(cfg.basePath || "", cfg.relief.src));
}

/* geometry + regions */
var geomIds = {};
var feats = (P.geometry && P.geometry.features) || [];
if (!feats.length) err("geometry.features 是空的：沒有區域就沒有陸地");
var vertexCount = 0;
function countRing(ring, fid) {
  vertexCount += ring.length;
  ring.forEach(function (c) {
    if (!num(c[0]) || !num(c[1]) || Math.abs(c[0]) > 180 || Math.abs(c[1]) > 90) err("geometry " + fid + " 有非經緯度座標：" + JSON.stringify(c));
  });
}
feats.forEach(function (f, i) {
  var id = f.properties && f.properties.id;
  if (id == null) { err("geometry.features[" + i + "] 缺 properties.id"); return; }
  geomIds[String(id)] = true;
  var g = f.geometry || {};
  if (g.type === "Polygon") (g.coordinates || []).forEach(function (r) { countRing(r, id); });
  else if (g.type === "MultiPolygon") (g.coordinates || []).forEach(function (p) { p.forEach(function (r) { countRing(r, id); }); });
  else err("geometry " + id + " 型別是 " + g.type + "；只支援 Polygon／MultiPolygon");
});
if (vertexCount > 40000) warn("邊界共 " + vertexCount + " 個頂點；超過約 40,000 會讓縮放變慢，請再簡化");

var regionIds = {};
var regions = (P.indicators && P.indicators.regions) || [];
if (!regions.length) err("indicators.regions 是空的：引擎只畫有列在這裡的區域");
regions.forEach(function (r, i) {
  if (r.id == null || !r.name) err("indicators.regions[" + i + "] 需要 id 與 name");
  if (!num(r.lon) || !num(r.lat)) err("區域 " + r.id + " 需要數字 lon／lat（標籤位置）");
  else if (!inBounds(r.lon, r.lat, pj)) warn("區域 " + r.id + " 的標籤點在 projection 範圍外");
  if (!geomIds[String(r.id)]) err("區域 " + r.id + "（" + r.name + "）在 geometry 裡沒有同 id 的面");
  regionIds[String(r.id)] = true;
});
Object.keys(geomIds).forEach(function (id) {
  if (!regionIds[id]) warn("geometry 有 id " + id + "，但 indicators.regions 沒列，不會被畫出");
});

/* points / airports / lines */
function checkPoints(list, label) {
  list.forEach(function (p, i) {
    if (!p.id || !p.name) err(label + "[" + i + "] 需要 id 與 name");
    if (!num(p.lon) || !num(p.lat)) err(label + " " + p.id + " 需要數字 lon／lat");
    else if (!inBounds(p.lon, p.lat, pj)) warn(label + " " + p.id + " 在 projection 範圍外");
    if (p.region != null && !regionIds[String(p.region)]) warn(label + " " + p.id + " 的 region \"" + p.region + "\" 不存在");
  });
}
checkPoints((P.points && P.points.items) || [], "points");
var aps = (P.airports && P.airports.items) || [];
checkPoints(aps, "airports");
aps.forEach(function (a) {
  if (a.category !== "international" && a.category !== "domestic") warn("airports " + a.id + " 的 category 應為 international 或 domestic");
});
Object.keys(LINE_KINDS).forEach(function (key) {
  ((P[key] && P[key].items) || []).forEach(function (ln, i) {
    if (!ln.id) err(key + "[" + i + "] 缺 id");
    if (LINE_KINDS[key].indexOf(ln.kind) < 0) warn(key + " " + ln.id + " 的 kind \"" + ln.kind + "\" 不會被畫；應為 " + LINE_KINDS[key].join("／"));
    if (!Array.isArray(ln.coords) || ln.coords.length < 2) err(key + " " + ln.id + " 的 coords 至少要 2 點 [[lon,lat],…]");
  });
});
["ports", "airports", "railways", "roads", "metro"].forEach(function (id) {
  var dataKey = id === "ports" ? "points" : id;
  if (layerIds.indexOf(id) >= 0 && !(P[dataKey] && (P[dataKey].items || []).length)) warn("config.layers 有 \"" + id + "\"，但沒有 " + dataKey + " 資料；按鈕會是空圖層");
});

/* sources：固定欄位有寫就檢查格式；缺欄位不在這裡警告，由 tools/check-fresh.js 列出待補 */
var isFiction = cfg.fictional === true;
var srcItems = Array.isArray(P.sources) ? P.sources : (P.sources && P.sources.items) || [];
var srcIds = {};
var DATE_RE = /^\d{4}(-\d{2}(-\d{2})?)?$/;
srcItems.forEach(function (s, i) {
  var where = "sources.items[" + i + "]（" + (s.title || s.id || "") + "）";
  if (s.id) {
    if (srcIds[s.id]) err("出處 id 重複：" + s.id);
    srcIds[s.id] = true;
  }
  ["published", "accessed"].forEach(function (k) {
    if (s[k] != null && !DATE_RE.test(String(s[k]))) err(where + " 的 " + k + " 要寫成 YYYY-MM-DD（或 YYYY-MM、YYYY）");
  });
  if (s.dataYear != null && !num(s.dataYear)) err(where + " 的 dataYear 必須是數字");
  if (s.cadence != null && CADENCES.indexOf(s.cadence) < 0) err(where + " 的 cadence \"" + s.cadence + "\" 不認得；可用 " + CADENCES.join("／"));
  if (s.fields != null && !Array.isArray(s.fields)) err(where + " 的 fields 必須是陣列");
  if (s.api != null && !/^https:\/\//.test(String(s.api))) err(where + " 的 api 必須是 https 網址");
});

/* metrics */
var metricIds = {};
var M = P.metrics || {};
var items = (M.items || []).slice();
var issues = (P.issues && P.issues.items) || [];
issues.forEach(function (it) { if (it.metric) items.push(Object.assign({ id: it.metric.id || "issue-" + it.id }, it.metric)); });
function checkMetric(m, where) {
  if (!m.id) { err(where + " 缺 id"); return; }
  if (metricIds[m.id]) err("指標 id 重複：" + m.id);
  metricIds[m.id] = true;
  if (m.values) {
    Object.keys(m.values).forEach(function (rid) {
      if (!regionIds[rid]) warn("指標 " + m.id + " 的 values 有不存在的區域 id \"" + rid + "\"");
    });
    if (m.categories) {
      var cats = m.categories.map(function (c) { return c.id; });
      Object.keys(m.values).forEach(function (rid) {
        var v = m.values[rid];
        if (typeof v === "string" && cats.indexOf(v) < 0) err("指標 " + m.id + "：區域 " + rid + " 的類別 \"" + v + "\" 不在 categories 裡");
      });
    }
  } else if (!m.field && !m.overview) {
    warn("指標 " + m.id + " 沒有 values 也沒有 field，所有區域都會是「無資料」");
  }
  if (m.marker && m.marker.icon && !I[m.marker.icon]) err("指標 " + m.id + " 的 marker.icon \"" + m.marker.icon + "\" 不在 js/icons.js");
  if (m.quality && QUALITIES.indexOf(m.quality) < 0) err("指標 " + m.id + " 的 quality \"" + m.quality + "\" 不認得；可用 " + QUALITIES.join("／"));
  Object.keys(m.values || {}).forEach(function (rid) {
    var v = m.values[rid];
    if (v && typeof v === "object" && v.quality && QUALITIES.indexOf(v.quality) < 0) err("指標 " + m.id + "：區域 " + rid + " 的 quality \"" + v.quality + "\" 不認得");
    if (v && typeof v === "object" && v.year != null && !num(v.year)) err("指標 " + m.id + "：區域 " + rid + " 的 year 必須是數字");
  });
  if (m.change && ["pct", "diff"].indexOf(m.change) < 0 && m.change !== false) err("指標 " + m.id + " 的 change 只能是 \"pct\"、\"diff\" 或 false");
  if (isFiction && !m.categories && !m.overview && !m.quality) warn("虛構地方的指標 " + m.id + " 沒寫 quality（canon 原文／inferred 推測／fiction 虛構）");
  if (m.history) {
    var hk = m.history === true ? m.id : m.history;
    var hi = H.items && H.items[hk];
    if (!hi) err("指標 " + m.id + " 有 history，但 history.items 沒有 \"" + hk + "\"（history.js 沒載入？）");
    else checkHistory(hk, hi);
  }
}
/* history.js：每個數列的長度要等於 years，年份要遞增 */
var H = P.history || {};
var histChecked = {};
function checkHistory(key, it) {
  if (histChecked[key]) return;
  histChecked[key] = true;
  var years = it.years || H.years;
  if (!Array.isArray(years) || !years.length) { err("history " + key + " 沒有 years"); return; }
  for (var i = 1; i < years.length; i++) if (!(years[i] > years[i - 1])) { err("history " + key + " 的 years 必須遞增"); break; }
  function row(arr, where) {
    if (!Array.isArray(arr) || arr.length !== years.length) { err("history " + key + " " + where + " 的長度要等於 years（" + years.length + "）"); return; }
    arr.forEach(function (v, j) { if (v != null && !num(v)) err("history " + key + " " + where + "[" + j + "] 不是數字或 null"); });
  }
  Object.keys(it.values || {}).forEach(function (rid) {
    if (!regionIds[rid]) warn("history " + key + " 有不存在的區域 id \"" + rid + "\"");
    row(it.values[rid], rid);
  });
  if (it.national) row(it.national, "national");
  (it.breaks || []).forEach(function (b, j) {
    if (!num(b.year) || !b.note) err("history " + key + " breaks[" + j + "] 需要 year 與 note");
  });
  if (it.src && srcIds && !srcIds[it.src]) warn("history " + key + " 的 src \"" + it.src + "\" 不在 sources.js 的 id 裡");
}
items.forEach(function (m, i) { checkMetric(m, "metrics.items[" + i + "]"); });
srcItems.forEach(function (s) {
  (Array.isArray(s.fields) ? s.fields : []).forEach(function (f) {
    if (!metricIds[f]) warn("出處 " + (s.id || s.title) + " 的 fields 有不存在的指標 \"" + f + "\"");
  });
});
items.forEach(function (m) {
  if (m.src && !srcIds[m.src]) warn("指標 " + m.id + " 的 src \"" + m.src + "\" 不在 sources.js 的 id 裡");
});
function checkSections(list, where) {
  (list || []).forEach(function (s, i) {
    if (SECTION_TYPES.indexOf(s.type) < 0) err(where + "[" + i + "] 的 type \"" + s.type + "\" 不認得；可用 " + SECTION_TYPES.join("／"));
    (s.rows || []).forEach(function (r) {
      if (r && r.metric && !metricIds[r.metric]) err(where + "[" + i + "] 引用了不存在的指標 \"" + r.metric + "\"");
    });
    (s.parts || []).forEach(function (p) {
      if (!metricIds[p.metric]) err(where + "[" + i + "] bar 引用了不存在的指標 \"" + p.metric + "\"");
    });
    if (s.type === "ranking") {
      (s.metrics || []).forEach(function (id) {
        var m = itemById[id];
        if (!m) err(where + "[" + i + "] ranking 引用了不存在的指標 \"" + id + "\"");
        else if (m.categories || m.overview) warn(where + "[" + i + "] ranking 的指標 \"" + id + "\" 是類別或總覽，排行榜會略過它");
      });
      Object.keys(s.labels || {}).forEach(function (id) {
        if ((s.metrics || []).indexOf(id) < 0) warn(where + "[" + i + "] ranking.labels 的 \"" + id + "\" 不在 metrics 裡");
      });
    }
  });
}
var itemById = {};
items.forEach(function (m) { itemById[m.id] = m; });
if (!M.panel && (M.region || M.national)) warn("metrics 有 region／national 但沒有 panel：引擎只讀 metrics.panel.region／metrics.panel.national，檔案卡會是空的");
(M.compare || []).forEach(function (id) { if (!metricIds[id]) err("metrics.compare 引用了不存在的指標 \"" + id + "\""); });
checkSections((M.panel || {}).region, "metrics.panel.region");
checkSections((M.panel || {}).national, "metrics.panel.national");
(M.items || []).forEach(function (m) { checkSections(m.detail, "指標 " + m.id + " 的 detail"); });
(M.tooltip || []).forEach(function (id) { if (!metricIds[id]) err("metrics.tooltip 引用了不存在的指標 \"" + id + "\""); });

(cfg.modes || []).forEach(function (md) {
  if (md.colorView && !metricIds[md.colorView]) err("模式 " + md.id + " 的 colorView \"" + md.colorView + "\" 不是任何指標 id");
  (md.layers || []).forEach(function (l) { if (layerIds.indexOf(l) < 0) err("模式 " + md.id + " 開了不存在的圖層 \"" + l + "\""); });
});

/* issues */
var issueIds = {};
issues.forEach(function (it) { issueIds[it.id] = true; });
issues.forEach(function (it) {
  if (!it.id || !it.label) err("議題缺 id 或 label");
  if (it.colorView && !metricIds[it.colorView]) err("議題 " + it.id + " 的 colorView 不存在");
  Object.keys(it.regionNotes || {}).forEach(function (rid) {
    if (!regionIds[rid]) warn("議題 " + it.id + " 的 regionNotes 有不存在的區域 \"" + rid + "\"");
  });
  (it.layers || []).forEach(function (l) { if (layerIds.indexOf(l) < 0) err("議題 " + it.id + " 開了不存在的圖層 \"" + l + "\""); });
  (it.links || []).forEach(function (l) { if (!issueIds[l.issue]) err("議題 " + it.id + " 連到不存在的議題 \"" + l.issue + "\""); });
  var ov = it.overlay || {};
  (ov.lines || []).forEach(function (ln, i) {
    if (ISSUE_LINE_KINDS.indexOf(ln.kind) < 0) warn("議題 " + it.id + " lines[" + i + "] kind 應為 " + ISSUE_LINE_KINDS.join("／"));
    if (!Array.isArray(ln.coords) || ln.coords.length < 2) err("議題 " + it.id + " lines[" + i + "] coords 至少 2 點");
  });
  (ov.points || []).forEach(function (p, i) {
    if (ISSUE_POINT_KINDS.indexOf(p.kind) < 0) err("議題 " + it.id + " points[" + i + "] kind 應為 " + ISSUE_POINT_KINDS.join("／"));
    if (!num(p.lon) || !num(p.lat)) err("議題 " + it.id + " points[" + i + "] 需要 lon／lat");
  });
  checkSections(it.sections, "議題 " + it.id + " 的 sections");
});

/* contextLand：示意用地，不算本圖區域 */
var CL = P.contextLand;
if (CL) {
  var clFeats = CL.features || [];
  if (!clFeats.length) warn("有 contextLand 但 features 是空的，相連陸地不會被畫出");
  var clVerts = 0;
  function countClRing(ring, fid) {
    clVerts += ring.length;
    ring.forEach(function (c) {
      if (!num(c[0]) || !num(c[1]) || Math.abs(c[0]) > 180 || Math.abs(c[1]) > 90) err("contextLand " + fid + " 有非經緯度座標：" + JSON.stringify(c));
    });
  }
  clFeats.forEach(function (f, i) {
    var g = (f && f.geometry) || {};
    var fid = (f.properties && f.properties.id) || ("features[" + i + "]");
    if (g.type === "Polygon") (g.coordinates || []).forEach(function (r) { countClRing(r, fid); });
    else if (g.type === "MultiPolygon") (g.coordinates || []).forEach(function (p) { (p || []).forEach(function (r) { countClRing(r, fid); }); });
    else err("contextLand " + fid + " 型別是 " + g.type + "；只支援 Polygon／MultiPolygon");
  });
  if (clVerts > 40000) warn("contextLand 共 " + clVerts + " 個頂點；超過約 40,000 請再簡化");
  if (CL.fade) {
    if (CL.fade.bandDeg != null && !num(CL.fade.bandDeg)) err("contextLand.fade.bandDeg 必須是數字");
    if (num(CL.fade.bandDeg) && !(CL.fade.bandDeg > 0)) err("contextLand.fade.bandDeg 必須大於 0");
  }
  (CL.labels || []).forEach(function (lb, i) {
    if (!lb || !lb.text) err("contextLand.labels[" + i + "] 需要 text");
    if (!num(lb.lon) || !num(lb.lat)) err("contextLand.labels[" + i + "] 需要數字 lon／lat");
    else if (!inBounds(lb.lon, lb.lat, pj)) warn("contextLand.labels[" + i + "] 的標籤點在 projection 範圍外");
  });
}

/* 地圖集連結：config.parent 與 regions[].place 要互相對得上 */
function loadConfigOf(id) {
  var f = path.join(rootDir, "places", id, "config.js");
  if (!fs.existsSync(f)) return null;
  var sb = {}; sb.window = sb; vm.createContext(sb);
  try { vm.runInContext(fs.readFileSync(f, "utf8"), sb); } catch (e) { return null; }
  return sb.MapKitPlace && sb.MapKitPlace.config;
}
if (cfg.parent) {
  var pp = cfg.parent.page;
  if (!pp) err("config.parent.page 缺漏");
  else if (!fs.existsSync(pp === "index" ? path.join(rootDir, "index.html") : PG.pagePath(pp))) err("config.parent.page 指向 " + (pp === "index" ? "index.html" : "places/" + pp + "/index.html") + "，但檔案不存在");
  else if (cfg.parent.id) {
    var pr = loadConfigOf(pp);
    if (!pr) warn("讀不到 places/" + pp + "/config.js，無法交叉檢查 parent");
    var sbI = {}; sbI.window = sbI; vm.createContext(sbI);
    var fI = path.join(rootDir, "places", pp, "indicators.js");
    if (fs.existsSync(fI)) {
      vm.runInContext(fs.readFileSync(fI, "utf8"), sbI);
      var pReg = ((sbI.MapKitPlace.indicators || {}).regions || []).filter(function (r) { return r.id === cfg.parent.id; })[0];
      if (!pReg) err("config.parent.id \"" + cfg.parent.id + "\" 不在 " + pp + " 的 indicators.regions 裡");
      else if (pReg.place !== cfg.id) warn(pp + " 的區域 " + cfg.parent.id + " 沒有 place: \"" + cfg.id + "\"：上層地圖不會顯示「進入」");
    }
  }
}
regions.forEach(function (r) {
  if (!r.place) return;
  if (!r.placeHref && !fs.existsSync(PG.pagePath(r.place))) { err("區域 " + r.id + " 的 place 指向 places/" + r.place + "/index.html，但檔案不存在（刪掉的地圖？重建上層地圖）"); return; }
  var child = loadConfigOf(r.place);
  if (!child) return;
  if (!child.parent || child.parent.page !== cfg.id) warn("places/" + r.place + "/config.js 沒有 parent.page = \"" + cfg.id + "\"：子地圖沒有返回按鈕");
  else if (child.parent.id !== r.id) warn("places/" + r.place + "/config.js 的 parent.id 是 " + child.parent.id + "，這裡是 " + r.id);
});
if (cfg.ui && cfg.ui.camera && cfg.ui.camera !== "fly") warn("config.ui.camera 只認得 \"fly\"");

/* 地圖目錄：條目寫在自己的 config.catalog；group 要在 js/catalog.js；js/catalog-data.js 要重建過 */
(function () {
  if (!cfg.id) return;
  var c = cfg.catalog;
  if (!c) { warn("config.js 沒有 \"catalog\"：目錄頁看不到這張地圖（寫 group、name、sub、desc、tags 後跑 node tools/build-catalog.js）"); return; }
  if (c.hidden) return;
  ["group", "name"].forEach(function (k) { if (!c[k]) warn("config.catalog." + k + " 缺漏"); });
  if (c.at && (!Array.isArray(c.at) || !num(c.at[0]) || !num(c.at[1]))) err("config.catalog.at 要寫成 [經度, 緯度]");
  var catF = path.join(rootDir, "js", "catalog.js"), datF = path.join(rootDir, "js", "catalog-data.js");
  var sb = {}; sb.window = sb; vm.createContext(sb);
  try {
    if (fs.existsSync(catF)) vm.runInContext(fs.readFileSync(catF, "utf8"), sb);
    if (fs.existsSync(datF)) vm.runInContext(fs.readFileSync(datF, "utf8"), sb);
  } catch (e) { warn("讀不到地圖目錄 js/catalog.js：" + e.message); return; }
  var groupsOk = ((sb.MapKitCatalog || {}).groups || []).some(function (g) { return g.id === c.group; });
  if (c.group && !groupsOk) warn("config.catalog.group \"" + c.group + "\" 不在 js/catalog.js 的 groups 裡");
  var built = ((sb.MapKitCatalogData || {}).entries || []).some(function (e) { return e.id === cfg.id; });
  if (!built) warn("js/catalog-data.js 還沒有 \"" + cfg.id + "\"：跑 node tools/build-catalog.js");
})();
if (html.indexOf('id="mk-boot"') < 0) warn("頁面沒有載入畫面 <div id=\"mk-boot\">（照 places/demo-fantasy/index.html 複製，改標題）");

/* report */
console.log("檢查 places/" + PG.pageId(htmlPath) + "/：區域 " + regions.length + "、邊界頂點 " + vertexCount + "、指標 " + items.length + "、議題 " + issues.length);
errors.forEach(function (m) { console.log("ERROR " + m); });
warns.forEach(function (m) { console.log("WARN  " + m); });
console.log(errors.length ? "未通過：" + errors.length + " 個 ERROR" : "通過（" + warns.length + " 個 WARN）");
process.exit(errors.length ? 1 : 0);
