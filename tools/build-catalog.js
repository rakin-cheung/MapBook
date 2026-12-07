#!/usr/bin/env node
/* 產生地圖目錄的資料：js/catalog-data.js（不要手改），並更新 index.html 的 <noscript> 連結清單。
   用法：node tools/build-catalog.js
   掃描 places/*／index.html：每張地圖的條目寫在自己的 config.js 的 "catalog"（group、order、name、sub、desc、tags、at）。
   對每一張地圖算出：區域數、模式數、議題數、區域名詞、歷年範圍；縮圖（照該地方的投影，分區輪廓）；在世界底圖上的位置。
   全站設定（worlds、groups）在 js/catalog.js。刪掉一個地圖資料夾後重跑，目錄就不再列出它（也可以用 tools/remove-map.js）。
   世界底圖用 places/world/geometry.js 與世界地圖相同的投影。目錄頁本身不載入任何地方包。 */
"use strict";
var fs = require("fs");
var path = require("path");
var P = require("./lib/pages");

var WORLD_TOL = 0.8, THUMB_TOL = 0.8, THUMB_W = 260;
var site = P.runFile(path.join(P.ROOT, "js", "catalog.js")).MapKitCatalog;
if (!site) { console.error("讀不到 js/catalog.js"); process.exit(1); }
var groupIds = {};
(site.groups || []).forEach(function (g, i) { groupIds[g.id] = i; });

/* 等距圓柱投影（與引擎相同），再縮放到指定寬度 */
function projector(pj, width) {
  var k = Math.cos((pj.standardParallel || 0) * Math.PI / 180);
  var w0 = (pj.lonMax - pj.lonMin) * k, h0 = pj.latMax - pj.latMin, s = width / w0;
  return { w: width, h: h0 * s, p: function (lon, lat) { return [(lon - pj.lonMin) * k * s, (pj.latMax - lat) * s]; } };
}
/* Douglas–Peucker：離直線 tol 以內的點不要 */
function simplify(pts, tol) {
  if (pts.length < 4) return pts;
  var keep = new Array(pts.length).fill(false), stack = [[0, pts.length - 1]];
  keep[0] = keep[pts.length - 1] = true;
  while (stack.length) {
    var seg = stack.pop(), a = pts[seg[0]], b = pts[seg[1]], best = -1, bi = -1;
    var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
    for (var i = seg[0] + 1; i < seg[1]; i++) {
      var d = len < 1e-6 ? Math.hypot(pts[i][0] - a[0], pts[i][1] - a[1])
        : Math.abs(dy * pts[i][0] - dx * pts[i][1] + b[0] * a[1] - b[1] * a[0]) / len;
      if (d > best) { best = d; bi = i; }
    }
    if (best > tol) { keep[bi] = true; stack.push([seg[0], bi], [bi, seg[1]]); }
  }
  return pts.filter(function (_, i) { return keep[i]; });
}
function ringD(ring, PR, tol) {
  var pts = [], minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  ring.forEach(function (c) {
    var q = PR.p(c[0], c[1]);
    pts.push(q);
    minX = Math.min(minX, q[0]); maxX = Math.max(maxX, q[0]); minY = Math.min(minY, q[1]); maxY = Math.max(maxY, q[1]);
  });
  if (pts.length < 3 || (maxX - minX) * (maxY - minY) < tol * tol * 0.6) return "";
  pts = simplify(pts, tol);
  if (pts.length < 3) return "";
  return "M" + pts.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("L") + "Z";
}
function geomD(g, PR, tol) {
  var polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
  return polys.map(function (poly) { return poly.map(function (r) { return ringD(r, PR, tol); }).join(""); }).join("");
}

/* world background (same projection as the world map); places with a detailed map are highlighted */
var WP = P.loadPlace("world");
if (!WP) { console.error("找不到 places/world/index.html：目錄需要世界地圖當底圖"); process.exit(1); }
var WORLD = projector(WP.config.projection, 1000);
var worldD = (WP.geometry.features || []).map(function (f) { return geomD(f.geometry, WORLD, WORLD_TOL); }).join("");
var maps = P.listMaps();
var placeAt = {}, placeD = {}, wFeat = {};
(WP.geometry.features || []).forEach(function (f) { wFeat[f.properties.id] = f; });
((WP.indicators || {}).regions || []).forEach(function (r) {
  if (!r.place || maps.indexOf(r.place) < 0) return;
  placeAt[r.place] = [r.lon, r.lat];
  if (wFeat[r.id]) placeD[r.place] = geomD(wFeat[r.id].geometry, WORLD, 0.3);
});

var data = {
  generated: new Date().toISOString().slice(0, 10),
  world: { w: 1000, h: +WORLD.h.toFixed(1), d: worldD, places: placeD, projection: WP.config.projection },
  entries: []
};
var skipped = [];
maps.forEach(function (id) {
  var PL = P.loadPlace(id) || {};
  var cfg = PL.config || {}, c = cfg.catalog;
  if (!c) { skipped.push(id + "（config.js 沒有 catalog）"); return; }
  if (c.hidden) { skipped.push(id + "（catalog.hidden）"); return; }
  if (c.group && groupIds[c.group] == null) console.warn("  " + id + "：catalog.group \"" + c.group + "\" 不在 js/catalog.js 的 groups 裡，會放進現實世界");
  var regions = (PL.indicators && PL.indicators.regions) || [];
  var out = {
    id: id, href: "places/" + id + "/index.html", group: c.group || null, order: c.order || 0,
    name: c.name || cfg.title || id, sub: c.sub || "", desc: c.desc || "", tags: c.tags || [],
    regions: regions.length, noun: (PL.metrics && PL.metrics.regionNoun) || "區",
    modes: (cfg.modes || []).length, issues: ((PL.issues && PL.issues.items) || []).length, layers: (cfg.layers || []).length,
    years: PL.history && PL.history.years ? [PL.history.years[0], PL.history.years[PL.history.years.length - 1]] : null
  };
  /* the world map's thumbnail is the world background itself */
  if (cfg.projection && id !== "world") {
    var TP = projector(cfg.projection, THUMB_W), byId = {};
    ((PL.geometry && PL.geometry.features) || []).forEach(function (f) { byId[f.properties.id] = f; });
    out.thumb = { w: THUMB_W, h: +TP.h.toFixed(1), paths: regions.map(function (r) { return byId[r.id] ? geomD(byId[r.id].geometry, TP, THUMB_TOL) : ""; }).filter(Boolean) };
  }
  var ll = c.at || placeAt[id];
  if (ll) { out.lonlat = ll; out.at = WORLD.p(ll[0], ll[1]).map(function (v) { return +v.toFixed(1); }); }
  data.entries.push(out);
});
data.entries.sort(function (a, b) {
  var ga = groupIds[a.group] == null ? 999 : groupIds[a.group], gb = groupIds[b.group] == null ? 999 : groupIds[b.group];
  return ga - gb || a.order - b.order || a.name.localeCompare(b.name, "zh-Hant");
});
data.entries.forEach(function (e) { console.log(e.id + "：" + e.regions + " " + e.noun + "，" + e.modes + " 模式，" + e.issues + " 議題"); });
if (skipped.length) console.log("沒有列進目錄：" + skipped.join("、"));

var file = path.join(P.ROOT, "js", "catalog-data.js");
fs.writeFileSync(file, "/* 地圖目錄的資料。由 tools/build-catalog.js 掃描每個 places/<id>/ 產生（" + data.generated + "），不要手改。\n   世界底圖：Natural Earth 1:110m（公有領域），與世界地圖同一投影。 */\nwindow.MapKitCatalogData = " + JSON.stringify(data) + ";\n");
console.log("寫入 js/catalog-data.js：" + (fs.statSync(file).size / 1024).toFixed(0) + " KB，" + data.entries.length + " 張地圖");

/* index.html <noscript>: plain links for browsers without JavaScript, kept in step with the catalog */
var idx = path.join(P.ROOT, "index.html");
var html = fs.readFileSync(idx, "utf8");
var A = "<!-- catalog:links -->", B = "<!-- /catalog:links -->";
var i0 = html.indexOf(A), i1 = html.indexOf(B);
if (i0 >= 0 && i1 > i0) {
  var indent = "        ";
  var links = data.entries.map(function (e) { return indent + '<a href="' + e.href + '">' + e.name + (e.sub ? "（" + e.sub + "）" : "") + "</a>"; }).join("\n");
  var next = html.slice(0, i0 + A.length) + "\n" + links + "\n" + indent + html.slice(i1);
  if (next !== html) { fs.writeFileSync(idx, next); console.log("更新 index.html 的 <noscript> 連結"); }
} else console.warn("index.html 沒有 " + A + " … " + B + " 標記，沒有更新 <noscript> 連結");
