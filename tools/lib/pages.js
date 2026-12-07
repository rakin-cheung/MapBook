/* 工具共用：專案結構與地圖頁的位置。
   一張地圖 = 一個資料夾 places/<id>/，頁面是 places/<id>/index.html，資料、素材、目錄條目都在同一個資料夾裡。
   工具接受三種寫法：korea、places/korea、places/korea/index.html（舊的 korea.html 也認得）。 */
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var ROOT = path.join(__dirname, "..", "..");
var PLACES = path.join(ROOT, "places");

function pagePath(id) { return path.join(PLACES, id, "index.html"); }
/* Any of: "korea", "korea.html", "places/korea", "places/korea/", "places/korea/index.html", an absolute path. */
function resolvePage(arg) {
  if (!arg) return null;
  var p = path.resolve(arg);
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  if (fs.existsSync(p) && fs.statSync(p).isDirectory() && fs.existsSync(path.join(p, "index.html"))) return path.join(p, "index.html");
  var id = String(arg).replace(/\\/g, "/").replace(/\/index\.html$/, "").replace(/\.html$/, "").replace(/\/$/, "").split("/").pop();
  return fs.existsSync(pagePath(id)) ? pagePath(id) : null;
}
function pageId(file) { return path.basename(path.dirname(file)); }
/* Every map folder that has a page. */
function listMaps() {
  if (!fs.existsSync(PLACES)) return [];
  return fs.readdirSync(PLACES).filter(function (d) { return fs.existsSync(pagePath(d)); }).sort();
}
/* <script src> of a page, as absolute paths; skip = predicate on the src text. */
function pageScripts(file, skip) {
  var out = [], dir = path.dirname(file);
  fs.readFileSync(file, "utf8").replace(/<script[^>]*\bsrc="([^"]+)"/g, function (_, s) {
    if (!skip || !skip(s)) out.push({ src: s, file: path.join(dir, s) });
    return _;
  });
  return out;
}
/* Run a map's data scripts (not the shared js/) in a sandbox and return its MapKitPlace. */
function loadPlace(id) {
  var file = pagePath(id);
  if (!fs.existsSync(file)) return null;
  var sb = { console: console };
  sb.window = sb;
  vm.createContext(sb);
  pageScripts(file, function (s) { return /(^|\/)js\//.test(s); }).forEach(function (sc) {
    if (!fs.existsSync(sc.file)) return;
    try { vm.runInContext(fs.readFileSync(sc.file, "utf8"), sb, { filename: sc.src }); } catch (e) { /* reported by check-place */ }
  });
  return sb.MapKitPlace || null;
}
function runFile(file) {
  var sb = {};
  sb.window = sb;
  vm.createContext(sb);
  vm.runInContext(fs.readFileSync(file, "utf8"), sb, { filename: path.basename(file) });
  return sb;
}

module.exports = { ROOT: ROOT, PLACES: PLACES, pagePath: pagePath, resolvePage: resolvePage, pageId: pageId, listMaps: listMaps, pageScripts: pageScripts, loadPlace: loadPlace, runFile: runFile };
