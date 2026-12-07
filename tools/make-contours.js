#!/usr/bin/env node
/* 依「山脊／山峰設定」合成一張虛構高度場，再用 marching squares 產生等高線，寫成地方包的線資料。
   只給虛構世界用；真實地方請用 DEM（見 docs/agents/playbook-layers.md）。
   用法：node tools/make-contours.js places/<id>/terrain.json --out places/<id>/contours.js [--dry-run] [--force]
   terrain.json：
   {
     "bounds": [lonMin, latMin, lonMax, latMax],  // 高度場範圍，通常等於 projection
     "cell": 0.05,                               // 格距（度），越小越細、檔越大
     "ridges": [{ "coords": [[lon,lat],…], "height": 2400, "width": 0.6 }],  // width：山體半寬（度）
     "peaks":  [{ "lon": 8.6, "lat": 47.6, "height": 3200, "radius": 0.5 }],
     "noise": 0.15, "seed": 7,                   // 起伏幅度（0–0.4）與亂數種子
     "interval": 400                             // 等高距；配合 config 的 style.majorEvery
   } */
"use strict";
var fs = require("fs");

function arg(name, dflt) {
  var i = process.argv.indexOf("--" + name);
  if (i < 0) return dflt;
  var v = process.argv[i + 1];
  return v == null || v.indexOf("--") === 0 ? true : v;
}
var specPath = process.argv[2];
var out = arg("out"), dry = !!arg("dry-run", false), force = !!arg("force", false);
if (!specPath || specPath.indexOf("--") === 0 || (!out && !dry)) {
  console.error("用法：node tools/make-contours.js <terrain.json> --out <contours.js> [--dry-run] [--force]");
  process.exit(2);
}
if (!dry && fs.existsSync(out) && !force) { console.error("拒絕覆寫既有檔案：" + out + "（先備份，確認後加 --force）"); process.exit(2); }
var S = JSON.parse(fs.readFileSync(specPath, "utf8"));
var b = S.bounds, cell = S.cell || 0.05, interval = S.interval || 250;
var nx = Math.round((b[2] - b[0]) / cell) + 1, ny = Math.round((b[3] - b[1]) / cell) + 1;

var seed = S.seed || 1;
function rand() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
var LAT = 24, lattice = [];
for (var q = 0; q < (LAT + 1) * (LAT + 1); q++) lattice.push(rand());
function smooth(t) { return t * t * (3 - 2 * t); }
function noise2(u, v) {
  var x = u * LAT, y = v * LAT, i = Math.min(LAT - 1, Math.floor(x)), j = Math.min(LAT - 1, Math.floor(y));
  var fx = smooth(x - i), fy = smooth(y - j);
  var a = lattice[j * (LAT + 1) + i], c = lattice[j * (LAT + 1) + i + 1];
  var d = lattice[(j + 1) * (LAT + 1) + i], e = lattice[(j + 1) * (LAT + 1) + i + 1];
  return (a * (1 - fx) + c * fx) * (1 - fy) + (d * (1 - fx) + e * fx) * fy;
}
function segDist(px, py, a, c) {
  var dx = c[0] - a[0], dy = c[1] - a[1], l2 = dx * dx + dy * dy;
  var t = l2 ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / l2)) : 0;
  return Math.hypot(px - (a[0] + t * dx), py - (a[1] + t * dy));
}
function height(lon, lat) {
  var h = 0;
  (S.ridges || []).forEach(function (r) {
    var d = Infinity;
    for (var k = 1; k < r.coords.length; k++) d = Math.min(d, segDist(lon, lat, r.coords[k - 1], r.coords[k]));
    h = Math.max(h, r.height * Math.exp(-Math.pow(d / (r.width || 0.5), 2)));
  });
  (S.peaks || []).forEach(function (p) {
    var d = Math.hypot(lon - p.lon, lat - p.lat);
    h = Math.max(h, p.height * Math.exp(-Math.pow(d / (p.radius || 0.4), 2)));
  });
  var n = noise2((lon - b[0]) / (b[2] - b[0]), (lat - b[1]) / (b[3] - b[1]));
  return h * (1 + (S.noise || 0) * (n * 2 - 1));
}

var H = [], maxH = 0;
for (var j = 0; j < ny; j++) {
  H.push([]);
  for (var i = 0; i < nx; i++) { var v = height(b[0] + i * cell, b[1] + j * cell); H[j].push(v); maxH = Math.max(maxH, v); }
}

function lonOf(i) { return b[0] + i * cell; }
function latOf(j) { return b[1] + j * cell; }
function edgePoint(i1, j1, i2, j2, L) {
  if (i2 < i1 || j2 < j1) { var ti = i1, tj = j1; i1 = i2; j1 = j2; i2 = ti; j2 = tj; }
  var v1 = H[j1][i1], v2 = H[j2][i2], t = (L - v1) / (v2 - v1);
  return { k: i1 + "," + j1 + "," + i2 + "," + j2, p: [lonOf(i1) + (lonOf(i2) - lonOf(i1)) * t, latOf(j1) + (latOf(j2) - latOf(j1)) * t] };
}
function levelLines(L) {
  var segs = [];
  for (var j = 0; j < ny - 1; j++) for (var i = 0; i < nx - 1; i++) {
    var C = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
    var up = C.map(function (c) { return H[c[1]][c[0]] >= L; });
    var hits = [];
    for (var e = 0; e < 4; e++) {
      var a = C[e], c2 = C[(e + 1) % 4];
      if (up[e] !== up[(e + 1) % 4]) hits.push(edgePoint(a[0], a[1], c2[0], c2[1], L));
    }
    if (hits.length === 2) segs.push([hits[0], hits[1]]);
    else if (hits.length === 4) {
      var center = (H[j][i] + H[j][i + 1] + H[j + 1][i + 1] + H[j + 1][i]) / 4 >= L;
      if (up[1] !== center) { segs.push([hits[0], hits[1]]); segs.push([hits[2], hits[3]]); }
      else { segs.push([hits[0], hits[3]]); segs.push([hits[1], hits[2]]); }
    }
  }
  var byKey = {};
  segs.forEach(function (s, n) { s.forEach(function (pt) { (byKey[pt.k] = byKey[pt.k] || []).push(n); }); });
  var used = new Array(segs.length).fill(false), lines = [];
  function other(n, k) { var s = segs[n]; return s[0].k === k ? s[1] : s[0]; }
  function walk(startN, fromPt) {
    var line = [fromPt.p], cur = other(startN, fromPt.k), n = startN;
    used[n] = true;
    for (;;) {
      line.push(cur.p);
      var next = (byKey[cur.k] || []).filter(function (m) { return !used[m]; })[0];
      if (next == null) break;
      used[next] = true;
      cur = other(next, cur.k);
    }
    return line;
  }
  segs.forEach(function (s, n) {
    if (used[n]) return;
    var fwd = walk(n, s[0]);
    var back = (byKey[s[0].k] || []).filter(function (m) { return !used[m]; })[0];
    if (back != null) {
      var rev = walk(back, s[0]).reverse();
      rev.pop();
      fwd = rev.concat(fwd);
    }
    lines.push(fwd);
  });
  return lines;
}

var items = [], verts = 0;
for (var L = interval; L < maxH; L += interval) {
  levelLines(L).forEach(function (ln) {
    if (ln.length < 3) return;
    var coords = ln.map(function (p) { return [Math.round(p[0] * 1e4) / 1e4, Math.round(p[1] * 1e4) / 1e4]; });
    verts += coords.length;
    items.push({ value: L, coords: coords });
  });
}
console.log("格點 " + nx + "×" + ny + "、最高 " + Math.round(maxH) + "、等高線 " + items.length + " 條、頂點 " + verts + (verts > 60000 ? "（偏多：加大 cell 或 interval）" : ""));
if (!dry) {
  fs.writeFileSync(out,
    "/* 虛構地形：由 tools/make-contours.js 依 " + specPath.replace(/\\/g, "/") + " 合成，不是實測高程。 */\n" +
    "window.MapKitPlace = window.MapKitPlace || {};\n" +
    "window.MapKitPlace.contours = " + JSON.stringify({ synthetic: true, interval: interval, items: items }) + ";\n", "utf8");
  console.log("已寫入 " + out);
}
