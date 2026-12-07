#!/usr/bin/env node
/* 產生可公開部署的靜態網站 dist/（白名單式複製，只讀原檔）。
   用法：node tools/build-site.js [--out dist] [--site-url https://example.com]
   - 只複製公開網站需要的 index.html、css、js、icons、places、授權檔與 public/ 內容。
   - 不複製 _archive/、docs/、tools/、AGENTS.md、handover 或 GitHub 協作文件。
   - --site-url 或環境變數 SITE_URL 用來產生 sitemap.xml 與 robots.txt 的 Sitemap 行。 */
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");
var childProcess = require("child_process");

var ROOT = path.join(__dirname, "..");
var outArg = "dist";
var siteUrl = process.env.SITE_URL || "";
for (var i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === "--out") outArg = process.argv[++i] || outArg;
  else if (process.argv[i] === "--site-url") siteUrl = process.argv[++i] || siteUrl;
  else if (process.argv[i] === "--help" || process.argv[i] === "-h") {
    console.log("用法：node tools/build-site.js [--out dist] [--site-url https://example.com]");
    process.exit(0);
  } else {
    console.error("不認得參數：" + process.argv[i]);
    process.exit(2);
  }
}
var OUT = path.resolve(ROOT, outArg);
if (OUT !== path.join(ROOT, "dist") && OUT.indexOf(ROOT + path.sep) !== 0) {
  console.error("--out 必須在專案內");
  process.exit(2);
}
if (OUT === ROOT) {
  console.error("--out 不可以是專案根目錄");
  process.exit(2);
}

var required = ["index.html", "css", "js", "icons", "places", "LICENSE", "NOTICE.md", "LICENSES"];
var missing = required.filter(function (p) { return !fs.existsSync(path.join(ROOT, p)); });
if (missing.length) {
  console.error("缺少部署需要的檔案／資料夾：" + missing.join("、"));
  process.exit(1);
}

var files = 0, bytes = 0, skipped = 0;
function copyOne(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  files++; bytes += fs.statSync(src).size;
}
function skipInPlaces(rel) {
  var s = rel.replace(/\\/g, "/");
  var base = path.basename(s);
  if (base === "Thumbs.db" || base === ".DS_Store" || base[0] === ".") return true;
  if (/\.aux\.xml$/i.test(base)) return true;
  if (/\.wld$/i.test(base)) return true;
  if (/\.broken(?:-|\.)|\.broken-aus$/i.test(base)) return true;
  return false;
}
function copyDir(srcDir, destDir, opts) {
  opts = opts || {};
  if (!fs.existsSync(srcDir)) return;
  fs.readdirSync(srcDir, { withFileTypes: true }).forEach(function (ent) {
    var src = path.join(srcDir, ent.name);
    var rel = path.relative(opts.relBase || srcDir, src);
    var dest = path.join(destDir, ent.name);
    if (ent.isDirectory()) {
      copyDir(src, dest, { relBase: opts.relBase || srcDir, skip: opts.skip });
    } else if (ent.isFile()) {
      if (opts.skip && opts.skip(rel, src)) { skipped++; return; }
      copyOne(src, dest);
    }
  });
}
function copyRootDir(name) {
  copyDir(path.join(ROOT, name), path.join(OUT, name), {
    relBase: path.join(ROOT, name),
    skip: name === "places" ? skipInPlaces : function (rel) {
      var base = path.basename(rel);
      return base === "Thumbs.db" || base === ".DS_Store" || base[0] === ".";
    }
  });
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
["index.html", "LICENSE", "NOTICE.md"].forEach(function (f) { copyOne(path.join(ROOT, f), path.join(OUT, f)); });
copyRootDir("css");
copyRootDir("js");
copyRootDir("icons");
copyRootDir("places");
copyRootDir("LICENSES");
/* public/ 是部署專用覆蓋層：about/、robots.txt、_headers 等 */
copyDir(path.join(ROOT, "public"), OUT, {
  relBase: path.join(ROOT, "public"),
  skip: function (rel) { var base = path.basename(rel); return base === "Thumbs.db" || base === ".DS_Store" || base[0] === "."; }
});

function xmlEscape(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function joinUrl(base, p) {
  return base.replace(/\/+$/, "") + "/" + String(p).replace(/^\/+/, "");
}
function catalogEntries() {
  var file = path.join(ROOT, "js", "catalog-data.js");
  if (!fs.existsSync(file)) return [];
  var sb = {}; sb.window = sb;
  try {
    vm.createContext(sb);
    vm.runInContext(fs.readFileSync(file, "utf8"), sb, { filename: "catalog-data.js" });
    return ((sb.MapKitCatalogData || {}).entries || []).map(function (e) { return e.id; }).filter(Boolean);
  } catch (e) { return []; }
}

if (siteUrl) {
  if (!/^https:\/\//i.test(siteUrl)) {
    console.error("--site-url 必須是 https:// 開頭的完整網址");
    process.exit(2);
  }
  var today = new Date().toISOString().slice(0, 10);
  var ids = catalogEntries();
  var urls = [""].concat(["about/"], ids.map(function (id) { return "places/" + id + "/"; }));
  var body = urls.map(function (p) {
    return "  <url><loc>" + xmlEscape(joinUrl(siteUrl, p)) + "</loc><lastmod>" + today + "</lastmod></url>";
  }).join("\n");
  var sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + "\n</urlset>\n";
  fs.writeFileSync(path.join(OUT, "sitemap.xml"), sitemap);
  files++; bytes += Buffer.byteLength(sitemap);
  var robotsPath = path.join(OUT, "robots.txt");
  var robots = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, "utf8") : "User-agent: *\nAllow: /\n";
  if (!/^Sitemap:/im.test(robots)) robots = robots.replace(/\s*$/, "\n\nSitemap: " + joinUrl(siteUrl, "sitemap.xml") + "\n");
  fs.writeFileSync(robotsPath, robots);
} else {
  console.log("提示：未提供 SITE_URL；已略過 sitemap.xml，robots.txt 不寫 Sitemap 行。正式上線時請用 --site-url 或 SITE_URL。");
}

/* Direct map pages are often shared without going through the catalog. In the deployable
   artifact only, add a small legal/data-policy link without changing the engine source. */
var legalPatched = 0;
var placesOut = path.join(OUT, "places");
if (fs.existsSync(placesOut)) {
  fs.readdirSync(placesOut, { withFileTypes: true }).forEach(function (ent) {
    if (!ent.isDirectory()) return;
    var page = path.join(placesOut, ent.name, "index.html");
    if (!fs.existsSync(page)) return;
    var html = fs.readFileSync(page, "utf8");
    if (html.indexOf("mk-site-legal") >= 0) return;
    var tag = '\n<style>.mk-site-legal{position:fixed;left:10px;bottom:8px;z-index:80;padding:2px 8px;border:1px solid rgba(230,193,122,.42);border-radius:999px;background:rgba(18,14,10,.72);color:#efd493!important;font:12px/1.5 system-ui,sans-serif;text-decoration:none;opacity:.78}.mk-site-legal:hover{opacity:1;text-decoration:underline}</style>\n<a class="mk-site-legal" href="../../about/index.html">授權・資料聲明</a>\n</body>';
    if (!/<\/body>/i.test(html)) return;
    html = html.replace(/<\/body>/i, tag);
    fs.writeFileSync(page, html);
    legalPatched++;
  });
}

var commit = "";
try { commit = childProcess.execFileSync("git", ["rev-parse", "--short", "HEAD"], { cwd: ROOT, encoding: "utf8" }).trim(); } catch (e) {}
var info = {
  generated: new Date().toISOString(),
  commit: commit || null,
  files: files,
  bytes: bytes,
  legalLinksAdded: legalPatched,
  siteUrl: siteUrl || null
};
fs.writeFileSync(path.join(OUT, "build-info.json"), JSON.stringify(info, null, 2) + "\n");

var badRefs = [];
["index.html", path.join("js", "atlas-home.js")].forEach(function (rel) {
  var f = path.join(OUT, rel);
  if (!fs.existsSync(f)) return;
  var s = fs.readFileSync(f, "utf8");
  if (/(?:href|src)=["'][^"']*(?:AGENTS\.md|docs\/agents|_archive\/)/.test(s)) badRefs.push(rel);
});
if (badRefs.length) console.warn("WARN：公開成品仍有內部文件連結：" + badRefs.join("、"));
console.log("寫入 " + path.relative(ROOT, OUT) + "：" + files + " 個檔，" + (bytes / 1024 / 1024).toFixed(1) + " MB；略過 " + skipped + " 個非部署檔");
