#!/usr/bin/env node
/* 把 GeoJSON（WGS84 經緯度）轉成地方包的 .js 資料檔。
   用法：
     node tools/geojson-to-place.js <in.geojson> --as geometry --id-field ISO_A3 --name-field NAME_ZH --out places/europe/geometry.js
     node tools/geojson-to-place.js <in.geojson> --as lines --key contours --value-field elev --out places/europe/contours.js
   選項：
     --as geometry|lines   面（區域邊界）或線（等高線、河流、路線）
     --key <名稱>           寫入 MapKitPlace.<名稱>；預設 geometry 用 "geometry"，lines 必填
     --id-field / --name-field / --value-field   從 properties 取 id、名稱、數值
     --tolerance <度>       Douglas-Peucker 簡化容差，預設 0.01（約 1 公里）；0 表示不簡化
     --bbox lonMin,latMin,lonMax,latMax   丟掉範圍外的面；線在範圍外的部分會被切掉
     --dry-run              只印統計，不寫檔
     --force                允許覆寫已存在的 --out 檔（預設拒絕）
   geometry 模式另外會印出 indicators.regions 的骨架（id、name、標籤點），可貼進 indicators.js。 */
"use strict";
var fs = require("fs");

function arg(name, dflt) {
  var i = process.argv.indexOf("--" + name);
  if (i < 0) return dflt;
  var v = process.argv[i + 1];
  return v == null || v.indexOf("--") === 0 ? true : v;
}
var input = process.argv[2];
var mode = arg("as");
if (!input || input.indexOf("--") === 0 || (mode !== "geometry" && mode !== "lines")) {
  console.error("用法：node tools/geojson-to-place.js <in.geojson> --as geometry|lines [選項]（見檔頭）");
  process.exit(2);
}
var key = arg("key", mode === "geometry" ? "geometry" : null);
if (!key) { console.error("--as lines 需要 --key（例如 contours、rivers）"); process.exit(2); }
var out = arg("out");
var dry = !!arg("dry-run", false);
var force = !!arg("force", false);
var tol = Number(arg("tolerance", 0.01));
var idField = arg("id-field", "id");
var nameField = arg("name-field", "name");
var valueField = arg("value-field", null);
var bbox = arg("bbox", null);
bbox = bbox ? bbox.split(",").map(Number) : null;
if (!dry && !out) { console.error("需要 --out，或加 --dry-run 只看統計"); process.exit(2); }
if (!dry && fs.existsSync(out) && !force) { console.error("拒絕覆寫既有檔案：" + out + "（先備份，確認後加 --force）"); process.exit(2); }

var gj = JSON.parse(fs.readFileSync(input, "utf8"));
var feats = gj.type === "FeatureCollection" ? gj.features : [gj];

function r4(n) { return Math.round(n * 1e4) / 1e4; }
function perpDist(p, a, b) {
  var dx = b[0] - a[0], dy = b[1] - a[1];
  var len2 = dx * dx + dy * dy;
  if (!len2) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  var t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}
function simplify(pts) {
  if (!(tol > 0) || pts.length < 3) return pts;
  var keep = new Array(pts.length).fill(false);
  keep[0] = keep[pts.length - 1] = true;
  var stack = [[0, pts.length - 1]];
  while (stack.length) {
    var seg = stack.pop(), maxD = 0, idx = -1;
    for (var i = seg[0] + 1; i < seg[1]; i++) {
      var d = perpDist(pts[i], pts[seg[0]], pts[seg[1]]);
      if (d > maxD) { maxD = d; idx = i; }
    }
    if (maxD > tol) { keep[idx] = true; stack.push([seg[0], idx], [idx, seg[1]]); }
  }
  return pts.filter(function (_, i) { return keep[i]; });
}
function inBox(p) { return !bbox || (p[0] >= bbox[0] && p[1] >= bbox[1] && p[0] <= bbox[2] && p[1] <= bbox[3]); }
function ringBox(r) {
  var b = [Infinity, Infinity, -Infinity, -Infinity];
  r.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]); });
  return b;
}
function boxHits(b) { return !bbox || !(b[2] < bbox[0] || b[0] > bbox[2] || b[3] < bbox[1] || b[1] > bbox[3]); }
function ringArea(r) {
  var a = 0;
  for (var i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]);
  return a / 2;
}
function ringCentroid(r) {
  var a = 0, cx = 0, cy = 0;
  for (var i = 0, j = r.length - 1; i < r.length; j = i++) {
    var f = r[j][0] * r[i][1] - r[i][0] * r[j][1];
    a += f; cx += (r[j][0] + r[i][0]) * f; cy += (r[j][1] + r[i][1]) * f;
  }
  if (!a) return r[0];
  return [cx / (3 * a), cy / (3 * a)];
}

var vertices = 0, skipped = 0;
if (mode === "geometry") {
  var outFeats = [], skeleton = [];
  feats.forEach(function (f, n) {
    var g = f.geometry || {}, props = f.properties || {};
    var polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : null;
    if (!polys) { skipped++; return; }
    var kept = [];
    polys.forEach(function (poly) {
      if (!boxHits(ringBox(poly[0]))) return;
      var rings = poly.map(function (r) { return simplify(r).map(function (p) { return [r4(p[0]), r4(p[1])]; }); });
      if (rings[0].length < 4) return;
      kept.push(rings.filter(function (r) { return r.length >= 4; }));
    });
    if (!kept.length) { skipped++; return; }
    kept.forEach(function (p) { p.forEach(function (r) { vertices += r.length; }); });
    var id = props[idField] != null ? String(props[idField]) : "r" + n;
    var largest = kept.slice().sort(function (a, b) { return Math.abs(ringArea(b[0])) - Math.abs(ringArea(a[0])); })[0][0];
    var c = ringCentroid(largest);
    outFeats.push({
      type: "Feature",
      properties: { id: id, name: props[nameField] != null ? props[nameField] : id },
      geometry: kept.length === 1 ? { type: "Polygon", coordinates: kept[0] } : { type: "MultiPolygon", coordinates: kept }
    });
    skeleton.push({ id: id, name: props[nameField] != null ? String(props[nameField]) : id, lon: r4(c[0]), lat: r4(c[1]) });
  });
  console.log("面：保留 " + outFeats.length + "、略過 " + skipped + "、頂點 " + vertices + (vertices > 40000 ? "（偏多，請加大 --tolerance）" : ""));
  console.log("indicators.regions 骨架（標籤點是最大面的形心，凹形區域請人工微調）：");
  console.log(JSON.stringify(skeleton, null, 0).replace(/\},\{/g, "},\n{"));
  if (!dry) write({ type: "FeatureCollection", features: outFeats });
} else {
  var items = [];
  function pushLine(coords, props) {
    var cur = [];
    function flush() {
      var s = simplify(cur).map(function (p) { return [r4(p[0]), r4(p[1])]; });
      if (s.length >= 2) {
        var it = { coords: s };
        if (valueField && props[valueField] != null) it.value = props[valueField];
        if (props[nameField] != null) it.name = props[nameField];
        items.push(it);
        vertices += s.length;
      }
      cur = [];
    }
    coords.forEach(function (p) { if (inBox(p)) cur.push(p); else flush(); });
    flush();
  }
  feats.forEach(function (f) {
    var g = f.geometry || {}, props = f.properties || {};
    if (g.type === "LineString") pushLine(g.coordinates, props);
    else if (g.type === "MultiLineString") g.coordinates.forEach(function (l) { pushLine(l, props); });
    else if (g.type === "Polygon") g.coordinates.forEach(function (l) { pushLine(l, props); });
    else if (g.type === "MultiPolygon") g.coordinates.forEach(function (p) { p.forEach(function (l) { pushLine(l, props); }); });
    else skipped++;
  });
  console.log("線：" + items.length + " 條、略過 " + skipped + " 個要素、頂點 " + vertices + (vertices > 60000 ? "（偏多，請加大 --tolerance 或拉大等高距）" : ""));
  if (!dry) write({ items: items });
}

function write(obj) {
  var body = "/* 由 tools/geojson-to-place.js 從 " + input.replace(/\\/g, "/") + " 產生；請在 sources.js 註明原始資料出處與授權。 */\n" +
    "window.MapKitPlace = window.MapKitPlace || {};\n" +
    "window.MapKitPlace." + key + " = " + JSON.stringify(obj) + ";\n";
  fs.writeFileSync(out, body, "utf8");
  console.log("已寫入 " + out);
}
