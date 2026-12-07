#!/usr/bin/env node
/* 把過密的等高線資料精簡成「只留主要高度、刪掉碎段」的乾淨版本（只讀輸入，輸出到 --out）。
   不需要 DEM 或 GDAL；就地從既有 contours.js 篩選。
   用法：node tools/thin-contours.js places/<id>/contours.js --keep 1000,2000,3000 --min-len 0.05 --out places/<id>/contours.js
   參數：
     --keep      只保留這些 value（公尺），逗號分隔
     --min-len   丟掉總長（度）低於此值的線（約 1 度 ≈ 100 km）
     --min-pts   丟掉不同點數少於此值的線（預設 5）
     --out       輸出檔；若與輸入相同，請先自行備份
     --force     允許覆寫既有 --out */
"use strict";
var fs = require("fs");
function arg(n, d) { var i = process.argv.indexOf("--" + n); if (i < 0) return d; var v = process.argv[i + 1]; return v == null || v.indexOf("--") === 0 ? true : v; }
var input = process.argv[2];
var keep = String(arg("keep", "")).split(",").filter(Boolean).map(Number);
var minLen = Number(arg("min-len", 0.05));
var minPts = Number(arg("min-pts", 5));
var out = arg("out");
var force = !!arg("force", false);
if (!input || !out) { console.error("用法：node tools/thin-contours.js <in.js> --keep 1000,2000,3000 --min-len 0.05 --out <out.js>"); process.exit(2); }

var g = { window: {} }; g.window.MapKitPlace = {};
var code = fs.readFileSync(input, "utf8");
new Function("window", code)(g.window);
var src = g.window.MapKitPlace.contours;
if (!src || !src.items) { console.error("輸入沒有 MapKitPlace.contours.items"); process.exit(1); }

function distinct(c) { var s = {}; c.forEach(function (p) { s[p[0] + "," + p[1]] = 1; }); return Object.keys(s).length; }
function length(c) { var L = 0; for (var i = 1; i < c.length; i++) L += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]); return L; }

var kept = src.items.filter(function (it) {
  if (keep.length && keep.indexOf(it.value) < 0) return false;
  if (distinct(it.coords) < minPts) return false;
  if (length(it.coords) < minLen) return false;
  return true;
});

var verts = kept.reduce(function (a, it) { return a + it.coords.length; }, 0);
var byVal = {}; kept.forEach(function (it) { byVal[it.value] = (byVal[it.value] || 0) + 1; });
console.error("原 " + src.items.length + " 條 → 留 " + kept.length + " 條，頂點 " + verts + "，分佈 " + JSON.stringify(byVal));

if (arg("dry-run", false)) process.exit(0);
if (fs.existsSync(out) && !force && out !== input) { console.error("拒絕覆寫：" + out + "（加 --force）"); process.exit(2); }

var head = "/* 由 tools/thin-contours.js 從 " + input.replace(/\\/g, "/") + " 精簡：只保留 " + keep.join("/") + " m 主要等高線，刪掉碎段（min-len " + minLen + "°、min-pts " + minPts + "）。相對原始 SRTM 版本更稀疏，只為讓讀者看出主要山脈走向；精確地形請看陰影底圖。 */\n";
var body = "window.MapKitPlace = window.MapKitPlace || {};\nwindow.MapKitPlace.contours = " + JSON.stringify({ items: kept }) + ";\n";
fs.writeFileSync(out, head + body, "utf8");
console.error("已寫入 " + out);
