#!/usr/bin/env node
/* 刪除（或還原）一張地圖。不真的刪檔：整個資料夾移到 _archive/removed/<id>-<日期>/，隨時可以還原。
   用法：
     node tools/remove-map.js <id>              預覽：會移走什麼、哪些地圖連到它（不改任何檔）
     node tools/remove-map.js <id> --yes        執行：移走資料夾、拿掉其他地圖連過來的「進入」、重建目錄
     node tools/remove-map.js --restore <id>    還原最近一次移走的 <id>，把連結接回去、重建目錄
     node tools/remove-map.js --list            列出 _archive/removed/ 裡可以還原的地圖
   會自動處理：上層地圖 indicators.js 裡 regions[].place 指向它的區域（含世界地圖的金色星號 detail.js），目錄（js/catalog-data.js、index.html 的 <noscript>）。
   只列出、不自動改：子地圖的 config.parent 指向它（那些地圖的返回按鈕要改）。 */
"use strict";
var fs = require("fs");
var path = require("path");
var cp = require("child_process");
var PG = require("./lib/pages");

var args = process.argv.slice(2);
var yes = args.indexOf("--yes") >= 0, force = args.indexOf("--force") >= 0;
var restore = args.indexOf("--restore") >= 0, listOnly = args.indexOf("--list") >= 0;
var id = args.filter(function (a) { return a.indexOf("--") !== 0; })[0];
var ARCH = path.join(PG.ROOT, "_archive", "removed");

function today() { return new Date().toISOString().slice(0, 10); }
function rel(p) { return path.relative(PG.ROOT, p).replace(/\\/g, "/"); }
function sizeOf(dir) {
  var n = 0, files = 0;
  (function walk(d) {
    fs.readdirSync(d).forEach(function (f) {
      var p = path.join(d, f), s = fs.statSync(p);
      if (s.isDirectory()) walk(p); else { n += s.size; files++; }
    });
  })(dir);
  return { kb: Math.round(n / 1024), files: files };
}
/* Generated data files look like `…window.MapKitPlace.<key> = {JSON};` — those can be patched safely. */
function readJsonData(file, key) {
  if (!fs.existsSync(file)) return null;
  var t = fs.readFileSync(file, "utf8");
  var m = t.match(new RegExp("^([\\s\\S]*?window\\.MapKitPlace\\." + key + "\\s*=\\s*)(\\{[\\s\\S]*\\})(\\s*;\\s*)$"));
  if (!m) return { text: t, json: null };
  try { return { text: t, head: m[1], json: JSON.parse(m[2]), tail: m[3] }; } catch (e) { return { text: t, json: null }; }
}
function writeJsonData(file, d) { fs.writeFileSync(file, d.head + JSON.stringify(d.json) + d.tail); }
function rebuildCatalog() {
  var r = cp.spawnSync(process.execPath, [path.join(__dirname, "build-catalog.js")], { encoding: "utf8" });
  process.stdout.write((r.stdout || "").split("\n").filter(function (l) { return /寫入|更新|沒有列進/.test(l); }).map(function (l) { return "  " + l; }).join("\n") + "\n");
  if (r.status) process.stdout.write(r.stderr || "");
}
/* Who points at this map: parents (regions[].place) and children (config.parent). */
function references(target) {
  var parents = [], children = [];
  PG.listMaps().forEach(function (other) {
    if (other === target) return;
    var P = PG.loadPlace(other) || {};
    ((P.indicators && P.indicators.regions) || []).forEach(function (r) {
      if (r.place === target) parents.push({ map: other, region: r.id, name: r.name });
    });
    var c = P.config || {};
    if (c.parent && c.parent.page === target) children.push(other);
  });
  return { parents: parents, children: children };
}

if (listOnly) {
  var have = fs.existsSync(ARCH) ? fs.readdirSync(ARCH) : [];
  console.log(have.length ? have.map(function (d) { return "  " + d; }).join("\n") : "  _archive/removed/ 是空的");
  process.exit(0);
}
if (!id) { console.error("用法：node tools/remove-map.js <id> [--yes]｜--restore <id>｜--list"); process.exit(2); }

if (restore) {
  var cands = (fs.existsSync(ARCH) ? fs.readdirSync(ARCH) : []).filter(function (d) { return d === id || d.indexOf(id + "-") === 0; }).sort();
  if (!cands.length) { console.error("_archive/removed/ 裡沒有 " + id); process.exit(1); }
  var from = path.join(ARCH, cands[cands.length - 1]), to = path.join(PG.PLACES, id);
  if (fs.existsSync(to)) { console.error("places/" + id + "/ 已經存在，不覆蓋"); process.exit(1); }
  var manifestFile = path.join(from, "_removed.json");
  var manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, "utf8")) : { links: [] };
  fs.renameSync(from, to);
  if (fs.existsSync(path.join(to, "_removed.json"))) fs.unlinkSync(path.join(to, "_removed.json"));
  console.log("還原 " + rel(from) + " → places/" + id + "/");
  (manifest.links || []).forEach(function (l) {
    var f = path.join(PG.PLACES, l.map, l.file), d = readJsonData(f, l.key);
    if (!d || !d.json) { console.log("  手動：" + l.map + "/" + l.file + " 要接回 " + l.region); return; }
    if (l.key === "indicators") {
      (d.json.regions || []).forEach(function (r) { if (r.id === l.region) Object.assign(r, l.fields); });
    } else if (l.key === "detail" && l.item) {
      var rest = (d.json.items || []).filter(function (it) { return it.id !== l.item.id; });
      rest.splice(Math.min(l.index == null ? rest.length : l.index, rest.length), 0, l.item);
      d.json.items = rest;
    }
    writeJsonData(f, d);
    console.log("  接回：places/" + l.map + "/" + l.file + "（" + l.region + "）");
  });
  rebuildCatalog();
  console.log("完成。檢查：node tools/check-place.js " + id);
  process.exit(0);
}

var dir = path.join(PG.PLACES, id);
if (!fs.existsSync(dir)) { console.error("找不到 places/" + id + "/"); process.exit(1); }
if (id === "world" && !force) { console.error("世界地圖是目錄的底圖，也是其他地圖的上層；真的要移走請加 --force"); process.exit(1); }
var sz = sizeOf(dir), refs = references(id);
console.log((yes ? "移走" : "預覽：會移走") + " places/" + id + "/（" + sz.files + " 個檔，" + sz.kb + " KB）→ _archive/removed/" + id + "-" + today() + "/");
refs.parents.forEach(function (p) { console.log("  " + (yes ? "拿掉" : "會拿掉") + " places/" + p.map + "/ 的「進入」：" + p.name + "（" + p.region + "）"); });
refs.children.forEach(function (c) { console.log("  注意：places/" + c + "/config.js 的 parent 指向 " + id + "，返回按鈕會失效；請改 parent 或一起移走"); });
if (!yes) { console.log("沒有改任何檔。確定要移走就加 --yes；之後可以用 --restore " + id + " 還原。"); process.exit(0); }

fs.mkdirSync(ARCH, { recursive: true });
var dest = path.join(ARCH, id + "-" + today()), n = 1;
while (fs.existsSync(dest)) dest = path.join(ARCH, id + "-" + today() + "-" + (++n));
var links = [];
refs.parents.forEach(function (p) {
  var f = path.join(PG.PLACES, p.map, "indicators.js"), d = readJsonData(f, "indicators");
  if (!d || !d.json) { console.log("  手動：places/" + p.map + "/indicators.js 不是產生的 JSON 檔，請自己拿掉 " + p.region + " 的 place"); return; }
  (d.json.regions || []).forEach(function (r) {
    if (r.id !== p.region) return;
    var fields = {};
    ["place", "placeHref", "placeLabel"].forEach(function (k) { if (k in r) { fields[k] = r[k]; delete r[k]; } });
    links.push({ map: p.map, file: "indicators.js", key: "indicators", region: p.region, fields: fields });
  });
  writeJsonData(f, d);
  /* the world map's gold stars (detail.js) mark countries with a detailed map */
  var df = path.join(PG.PLACES, p.map, "detail.js"), dd = readJsonData(df, "detail");
  if (dd && dd.json) {
    var gone = [];
    (dd.json.items || []).forEach(function (it, i) { if (it.region === p.region) gone.push({ item: it, index: i }); });
    if (gone.length) {
      dd.json.items = dd.json.items.filter(function (it) { return it.region !== p.region; });
      writeJsonData(df, dd);
      gone.forEach(function (g) { links.push({ map: p.map, file: "detail.js", key: "detail", region: p.region, item: g.item, index: g.index }); });
    }
  }
});
fs.renameSync(dir, dest);
fs.writeFileSync(path.join(dest, "_removed.json"), JSON.stringify({ id: id, removed: today(), links: links, children: refs.children }, null, 2));
console.log("  已移到 " + rel(dest) + "/");
rebuildCatalog();
console.log("完成。還原：node tools/remove-map.js --restore " + id);
