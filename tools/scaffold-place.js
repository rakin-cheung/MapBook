#!/usr/bin/env node
/* 薄覆蓋骨架：geoBoundaries ADM1 → places/<id>/。
   不填地區 GDP，不覆蓋已有地圖。各區人口與面積預設 null。
   用法：
     node tools/scaffold-place.js --iso PAN --list-names
     node tools/scaffold-place.js --iso PAN --id panama --zh 巴拿馬 --native Panamá --en Panama \
       --group north-america --order 81 --names names.json [--context] [--neighbors 哥斯大黎加:W,哥倫比亞:E]
   names.json 的鍵是 shapeName 或 shapeID，值是繁體中文。有任何區對不到就停，不寫檔。
   --context 需要 polygon-clipping（可裝在 %TEMP%\\mk-scaffold）與 Natural Earth 50m land。 */
"use strict";
var fs = require("fs");
var path = require("path");
var os = require("os");
var vm = require("vm");
var https = require("https");
var http = require("http");
var spawnSync = require("child_process").spawnSync;

var ROOT = path.join(__dirname, "..");
var TMP = path.join(os.tmpdir(), "mk-scaffold");

function arg(name, dflt) {
  var i = process.argv.indexOf("--" + name);
  if (i < 0) return dflt;
  var v = process.argv[i + 1];
  return v == null || v.indexOf("--") === 0 ? true : v;
}
function die(msg) { console.error(msg); process.exit(2); }
function get(url) {
  return new Promise(function (resolve, reject) {
    var lib = url.indexOf("https:") === 0 ? https : http;
    var req = lib.get(url, { headers: { "User-Agent": "map-kit-scaffold" } }, function (res) {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        var next = new URL(res.headers.location, url).href;
        return resolve(get(next));
      }
      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error(url + " → " + res.statusCode));
      }
      var chunks = [];
      res.on("data", function (c) { chunks.push(c); });
      res.on("end", function () { resolve(Buffer.concat(chunks)); });
    });
    req.on("error", reject);
  });
}
function r4(n) { return Math.round(n * 1e4) / 1e4; }
function r1(n) { return Math.round(n * 10) / 10; }
function wan(n) {
  var w = n / 1e4;
  var s = w >= 100 ? String(Math.round(w)) : String(Math.round(w * 10) / 10);
  return s + " 萬人";
}
function yiUsd(n) {
  var y = n / 1e8;
  var s = y >= 100 ? String(Math.round(y)) : String(Math.round(y * 10) / 10);
  return "約 " + s + " 億美元";
}
function num(n) { return typeof n === "number" && isFinite(n); }

function loadWorld(iso) {
  var file = path.join(ROOT, "places", "world", "indicators.js");
  var sb = { window: {} };
  vm.createContext(sb);
  vm.runInContext(fs.readFileSync(file, "utf8"), sb);
  var rows = sb.window.MapKitPlace.indicators.regions || [];
  for (var i = 0; i < rows.length; i++) if (rows[i].id === iso) return rows[i];
  return null;
}
function ringBox(r) {
  var b = [Infinity, Infinity, -Infinity, -Infinity];
  r.forEach(function (p) {
    b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]);
    b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]);
  });
  return b;
}
function geomBox(features) {
  var b = [Infinity, Infinity, -Infinity, -Infinity];
  function take(r) {
    r.forEach(function (p) {
      b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]);
      b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]);
    });
  }
  features.forEach(function (f) {
    var g = f.geometry || {};
    if (g.type === "Polygon") g.coordinates.forEach(take);
    else if (g.type === "MultiPolygon") g.coordinates.forEach(function (p) { p.forEach(take); });
  });
  return b;
}
function pointInRing(lon, lat, ring) {
  var inside = false;
  for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    var xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
    if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) inside = !inside;
  }
  return inside;
}
function pointInGeom(lon, lat, geom) {
  var polys = geom.type === "Polygon" ? [geom.coordinates] : geom.type === "MultiPolygon" ? geom.coordinates : [];
  for (var i = 0; i < polys.length; i++) if (pointInRing(lon, lat, polys[i][0])) return true;
  return false;
}
function loadClip() {
  try { return require("polygon-clipping"); } catch (e) { /* 裝在暫存 */ }
  var alt = path.join(TMP, "node_modules", "polygon-clipping");
  return require(alt);
}
function asMulti(geom) {
  if (!geom) return [];
  if (geom.type === "Polygon") return [geom.coordinates];
  if (geom.type === "MultiPolygon") return geom.coordinates;
  return [];
}
function simplifyRing(pts, tol) {
  if (pts.length < 3) return pts;
  var keep = new Array(pts.length).fill(false);
  keep[0] = keep[pts.length - 1] = true;
  var stack = [[0, pts.length - 1]];
  function dist(p, a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], len2 = dx * dx + dy * dy;
    if (!len2) return Math.hypot(p[0] - a[0], p[1] - a[1]);
    var t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2));
    return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
  }
  while (stack.length) {
    var seg = stack.pop(), maxD = 0, idx = -1;
    for (var i = seg[0] + 1; i < seg[1]; i++) {
      var d = dist(pts[i], pts[seg[0]], pts[seg[1]]);
      if (d > maxD) { maxD = d; idx = i; }
    }
    if (maxD > tol) { keep[idx] = true; stack.push([seg[0], idx], [idx, seg[1]]); }
  }
  return pts.filter(function (_, i) { return keep[i]; });
}
function placeLabel(box, dir) {
  var cx = (box[0] + box[2]) / 2, cy = (box[1] + box[3]) / 2;
  var insetX = (box[2] - box[0]) * 0.08, insetY = (box[3] - box[1]) * 0.08;
  var x = cx, y = cy;
  if (dir.indexOf("W") >= 0) x = box[0] + insetX;
  if (dir.indexOf("E") >= 0) x = box[2] - insetX;
  if (dir.indexOf("S") >= 0) y = box[1] + insetY;
  if (dir.indexOf("N") >= 0) y = box[3] - insetY;
  return [r4(x), r4(y)];
}

async function main() {
  var iso = String(arg("iso", "") || "").toUpperCase();
  var listOnly = !!arg("list-names", false);
  var id = arg("id");
  var zh = arg("zh");
  var nativeName = arg("native", zh);
  var en = arg("en", nativeName);
  var group = arg("group");
  var order = Number(arg("order"));
  var namesFile = arg("names");
  var context = !!arg("context", false);
  var neighbors = arg("neighbors", "");
  var tol = Number(arg("tolerance", 0.012));
  if (!iso || iso.length !== 3) die("需要 --iso ISO3");
  fs.mkdirSync(TMP, { recursive: true });

  var rawPath = arg("geojson") || path.join(TMP, iso + "-ADM1.geojson");
  var meta;
  if (arg("geojson")) {
    meta = {
      boundaryYear: arg("boundary-year", ""),
      boundarySource: arg("boundary-source", ""),
      boundaryLicense: arg("license", ""),
      href: arg("source-href", "")
    };
  } else {
    var apiUrl = "https://www.geoboundaries.org/api/current/gbOpen/" + iso + "/ADM1/";
    meta = JSON.parse(await get(apiUrl));
    if (Array.isArray(meta)) meta = meta[0];
    meta.href = apiUrl;
    var gjUrl = meta.gjDownloadURL || meta.staticDownloadLink;
    if (!gjUrl) die("geoBoundaries 沒有 ADM1 下載網址：" + iso);
    if (!fs.existsSync(rawPath)) {
      console.error("下載 " + iso + " ADM1 …");
      fs.writeFileSync(rawPath, await get(gjUrl));
    }
  }
  var raw = JSON.parse(fs.readFileSync(rawPath, "utf8"));
  var feats = raw.features || [];
  var rows = feats.map(function (f) {
    var p = f.properties || {};
    return { shapeID: String(p.shapeID || ""), shapeName: String(p.shapeName || "") };
  }).filter(function (r) { return r.shapeID; });
  if (!rows.length) die(iso + " 沒有 shapeID");
  if (listOnly) {
    console.log(JSON.stringify({ iso: iso, boundaryYear: meta.boundaryYear, source: meta.boundarySource, count: rows.length, regions: rows }, null, 2));
    return;
  }
  if (!id || !zh || !group || !order) die("寫檔需要 --id --zh --group --order");
  if (!/^[a-z][a-z0-9-]*$/.test(id)) die("--id 須為小寫英文與連字號");
  var dest = path.join(ROOT, "places", id);
  if (fs.existsSync(dest)) die("拒絕覆寫已有地圖：" + dest);

  var names = namesFile ? JSON.parse(fs.readFileSync(namesFile, "utf8")) : null;
  if (!names) die("需要 --names，對不到中文名就停");
  var missing = [];
  var zhById = {};
  rows.forEach(function (r) {
    var name = names[r.shapeID] || names[r.shapeName];
    if (!name) missing.push(r.shapeID + "\t" + r.shapeName);
    else zhById[r.shapeID] = name;
  });
  if (missing.length) die("這些區沒有中文名，已停止、未寫檔：\n" + missing.join("\n"));

  fs.mkdirSync(dest);
  var geomJs = path.join(dest, "geometry.js");
  function convert(tolerance) {
    if (fs.existsSync(geomJs)) fs.unlinkSync(geomJs);
    return spawnSync(process.execPath, [
      path.join(__dirname, "geojson-to-place.js"), rawPath,
      "--as", "geometry", "--id-field", "shapeID", "--name-field", "shapeName",
      "--tolerance", String(tolerance), "--out", geomJs
    ], { encoding: "utf8" });
  }
  var conv = convert(tol);
  process.stdout.write(conv.stdout || "");
  process.stderr.write(conv.stderr || "");
  if (conv.status !== 0) die("geojson-to-place 失敗");
  var kept = 0;
  var m = /保留 (\d+)/.exec(conv.stdout || "");
  if (m) kept = Number(m[1]);
  if (kept && kept < rows.length) {
    console.error(iso + " 簡化後少了 " + (rows.length - kept) + " 區，改用較小容差重跑");
    conv = convert(Math.min(tol, 0.004));
    process.stdout.write(conv.stdout || "");
    process.stderr.write(conv.stderr || "");
    if (conv.status !== 0) die("geojson-to-place 失敗");
    m = /保留 (\d+)/.exec(conv.stdout || "");
    if (m && Number(m[1]) < rows.length) die(iso + " 仍少 " + (rows.length - Number(m[1])) + " 區，已停止");
  }

  var sb = { window: {} };
  vm.createContext(sb);
  vm.runInContext(fs.readFileSync(geomJs, "utf8"), sb);
  var geometry = sb.window.MapKitPlace.geometry;
  geometry.features.forEach(function (f) {
    var pid = String(f.properties.id);
    if (!zhById[pid]) die("簡化後出現名稱表沒有的 id：" + pid);
    f.properties.name = zhById[pid];
  });
  fs.writeFileSync(geomJs, "/* 由 tools/scaffold-place.js 從 geoBoundaries gbOpen " + iso + " ADM1 產生。出處見 sources.js。 */\n" +
    "window.MapKitPlace = window.MapKitPlace || {};\nwindow.MapKitPlace.geometry = " + JSON.stringify(geometry) + ";\n");

  var regions = geometry.features.map(function (f) {
    var g = f.geometry;
    var ring = g.type === "Polygon" ? g.coordinates[0] : g.coordinates.slice().sort(function (a, b) {
      return Math.abs(ringArea(b[0])) - Math.abs(ringArea(a[0]));
    })[0][0];
    var c = ringCentroid(ring);
    return {
      id: String(f.properties.id),
      name: f.properties.name,
      nameEn: rows.filter(function (r) { return r.shapeID === String(f.properties.id); })[0].shapeName,
      lon: r4(c[0]), lat: r4(c[1]),
      pop: null, areaKm2: null, localEcon: null, goods: null, cereal: null, portsCargo: null
    };
  });

  var countryBox = geomBox(geometry.features);
  var span = Math.max(countryBox[2] - countryBox[0], countryBox[3] - countryBox[1]);
  var margin = context ? Math.max(0.45, span * 0.14) : Math.max(0.25, span * 0.08);
  var box = [r4(countryBox[0] - margin), r4(countryBox[1] - margin), r4(countryBox[2] + margin), r4(countryBox[3] + margin)];
  var world = loadWorld(iso);
  if (!world || !num(world.gdp)) die("世界圖沒有 " + iso + " 的 GDP，薄覆蓋不編數字");

  var labels = [];
  if (context) {
    if (!neighbors) die("--context 需要 --neighbors，例如 哥斯大黎加:W,哥倫比亞:E");
    neighbors.split(",").forEach(function (part) {
      var bits = part.split(":");
      var text = bits[0], dir = (bits[1] || "").toUpperCase();
      if (!text || !/^[NSEW]{1,2}$/.test(dir)) die("鄰居格式不對：" + part);
      var xy = placeLabel(box, dir);
      var inside = geometry.features.some(function (f) { return pointInGeom(xy[0], xy[1], f.geometry); });
      if (inside) die("鄰居標籤「" + text + "」落在本國境內，請改方向");
      labels.push({ text: text, lon: xy[0], lat: xy[1], fontSize: 12 });
    });
    await writeContext(dest, geometry.features, box, labels, span);
  }

  writeIndicators(dest, world, regions);
  writeSources(dest, iso, meta, world);
  writeConfig(dest, { id: id, iso: iso, zh: zh, nativeName: nativeName, en: en, group: group, order: order, box: box, context: context, meta: meta, world: world, regions: regions, license: meta.boundaryLicense || "" });
  writeMetrics(dest, { zh: zh, world: world, meta: meta });
  writeHtml(dest, { id: id, zh: zh, context: context, n: regions.length });
  console.log("已寫入 places/" + id + "/（" + regions.length + " 區）");
}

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

async function writeContext(dest, features, box, labels, span) {
  var landPath = path.join(TMP, "ne_50m_land.json");
  if (!fs.existsSync(landPath)) {
    console.error("下載 Natural Earth 50m land …");
    var url = "https://raw.githubusercontent.com/martynafford/natural-earth-geojson/master/50m/physical/ne_50m_land.json";
    fs.writeFileSync(landPath, await get(url));
  }
  var pc = loadClip();
  var land = JSON.parse(fs.readFileSync(landPath, "utf8"));
  var rect = [[[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]], [box[0], box[1]]]];
  var acc = null;
  function absorb(multi) {
    if (!multi || !multi.length) return;
    acc = acc ? pc.union(acc, multi) : multi;
  }
  (land.features || []).forEach(function (f) {
    asMulti(f.geometry).forEach(function (poly) {
      var b = ringBox(poly[0]);
      if (b[2] < box[0] || b[0] > box[2] || b[3] < box[1] || b[1] > box[3]) return;
      try { absorb(pc.intersection(poly, rect)); } catch (e) { /* 壞環略過 */ }
    });
  });
  var country = [];
  features.forEach(function (f) { asMulti(f.geometry).forEach(function (p) { country.push(p); }); });
  if (!acc) die("投影窗裡沒有 Natural Earth 陸地，無法做 contextLand");
  var diff = country.length ? pc.difference(acc, country) : acc;
  var tol = 0.03;
  var polys = [];
  var verts = 0;
  diff.forEach(function (poly) {
    var rings = poly.map(function (r) {
      var s = simplifyRing(r, tol).map(function (p) { return [r4(p[0]), r4(p[1])]; });
      if (s.length && (s[0][0] !== s[s.length - 1][0] || s[0][1] !== s[s.length - 1][1])) s.push(s[0]);
      return s;
    }).filter(function (r) { return r.length >= 4; });
    if (rings.length) { polys.push(rings); rings.forEach(function (r) { verts += r.length; }); }
  });
  if (!polys.length) die("扣除本國後沒有剩餘陸地；島國不要加 --context");
  var geom = polys.length === 1
    ? { type: "Polygon", coordinates: polys[0] }
    : { type: "MultiPolygon", coordinates: polys };
  var obj = {
    source: "Natural Earth 50m Land，裁到本圖投影窗後扣除本圖行政區（公有領域）",
    license: "public domain",
    href: "https://www.naturalearthdata.com/downloads/50m-physical-vectors/",
    date: "2026-12-07",
    year: 2022,
    fade: { bandDeg: r1(Math.max(0.22, span * 0.05)), opacity: 0.55 },
    labels: labels,
    features: [{ type: "Feature", properties: { id: "context", name: "鄰國陸地" }, geometry: geom }],
    note: "鄰境不可選、不著色、不入本國統計。"
  };
  fs.writeFileSync(path.join(dest, "contextLand.js"),
    "/* 相連陸地：鄰國示意，不可選、不著色、不計入本國統計。 */\n" +
    "window.MapKitPlace = window.MapKitPlace || {};\nwindow.MapKitPlace.contextLand = " + JSON.stringify(obj) + ";\n");
  console.error("contextLand 頂點 " + verts);
}

function writeIndicators(dest, world, regions) {
  var ind = { year: world.gdpYear || world.popYear || 2025, regions: regions, national: {
    note: "全國數字來自世界銀行 WDI，與世界圖相同，只寫摘要，不上色，也不分攤到各區。"
  }};
  fs.writeFileSync(path.join(dest, "indicators.js"),
    "/* 薄覆蓋。各區人口、面積、地區經濟、產業、農糧、港口都是 null。 */\n" +
    "window.MapKitPlace = window.MapKitPlace || {};\nwindow.MapKitPlace.indicators = " + JSON.stringify(ind) + ";\n");
}

function writeSources(dest, iso, meta, world) {
  var boundaryYear = Number(meta.boundaryYear);
  var fromNe = /natural earth/i.test(meta.boundarySource || "");
  var items = [
    {
      id: fromNe ? "ne-adm1" : "gb-adm1",
      agency: fromNe ? "Natural Earth" : "geoBoundaries",
      title: fromNe ? "10m admin-1 " + iso : "gbOpen " + iso + " ADM1",
      year: num(boundaryYear) ? String(boundaryYear) : String(meta.boundaryYear || ""),
      dataYear: num(boundaryYear) ? boundaryYear : undefined,
      published: num(boundaryYear) ? String(boundaryYear) : undefined,
      accessed: "2026-12-07", cadence: "irregular",
      href: meta.href || ("https://www.geoboundaries.org/api/current/gbOpen/" + iso + "/ADM1/"),
      license: meta.boundaryLicense || "",
      note: "邊界來源：" + (meta.boundarySource || "geoBoundaries") + "。boundaryYear " + (meta.boundaryYear || "未標") + "。已簡化。不是官方地籍界。"
    },
    {
      id: "wdi", agency: "World Bank", title: "World Development Indicators（全國，不作色階）",
      year: String(world.gdpYear || world.popYear || ""), dataYear: world.gdpYear || world.popYear,
      accessed: "2026-12-07", cadence: "quarterly",
      href: "https://datahelpdesk.worldbank.org/knowledgebase/articles/889392",
      api: "https://api.worldbank.org/v2/country/" + iso + "/indicator/NY.GDP.MKTP.CD?format=json&mrnev=1",
      license: "CC BY 4.0",
      note: "與世界圖同一套全國數：人口 " + (world.popYear || "—") + "、名目 GDP " + (world.gdpYear || "—") + "、人均 " + (world.gdppcYear || "—") + "、產業占比 " + (world.indShareYear || "—") + "、貨櫃 " + (world.teuYear || "無") + "。不上各區色階。"
    }
  ];
  fs.writeFileSync(path.join(dest, "sources.js"),
    "/* 出處。地區帳沒有與 ADM1 對得上的官方表，所以不填各區數字。 */\n" +
    "window.MapKitPlace = window.MapKitPlace || {};\nwindow.MapKitPlace.sources = " + JSON.stringify(items) + ";\n");
}

function writeConfig(dest, o) {
  var w = o.world, box = o.box;
  var spanLon = box[2] - box[0], spanLat = box[3] - box[1];
  var inner = spanLon / Math.max(spanLat, 0.2) > 1.6 ? 920 : 760;
  var yearBits = [];
  if (w.popYear) yearBits.push("人口 " + w.popYear);
  if (w.gdpYear) yearBits.push("名目 GDP " + w.gdpYear);
  var cfg = {
    id: o.id,
    catalog: {
      group: o.group, order: o.order, name: o.zh,
      sub: o.regions.length + " 個一級行政區",
      desc: "薄覆蓋：geoBoundaries ADM1 可選。全國人口與 GDP 只在摘要。各區沒有地區經濟帳，不上色。",
      tags: ["人口", "全國 GDP"],
      at: [r4((box[0] + box[2]) / 2), r4((box[1] + box[3]) / 2)]
    },
    parent: { page: "world", id: o.iso, label: "世界地圖" },
    title: o.zh + "行政區與全國摘要",
    name: { zhHant: o.zh, native: o.nativeName, en: o.en },
    lang: "zh-Hant",
    graticule: true,
    outPad: o.context ? 2.8 : 2.2,
    projection: {
      type: "equirectangular",
      standardParallel: r1((box[1] + box[3]) / 2),
      lonMin: box[0], lonMax: box[2], latMin: box[1], latMax: box[3],
      pad: [36, 28, 36, 48], innerWidth: inner
    },
    summaryLabel: "全國摘要（各區無地區帳）",
    intro: [
      "這張是薄覆蓋。可選區用 " + (/natural earth/i.test(o.meta.boundarySource || "") ? "Natural Earth 10m 的一級行政區" : "geoBoundaries 的一級行政區") + "（" + (o.meta.boundaryYear || "年份見出處") + "）。",
      "沒有把全國 GDP、人口或貨櫃量攤到各區。對不到同一層官方表的欄位保持無資料。"
    ],
    yearNote: "區界：" + (/natural earth/i.test(o.meta.boundarySource || "") ? "Natural Earth 10m admin-1" : "geoBoundaries ADM1") + (o.meta.boundaryYear ? " " + o.meta.boundaryYear : "") + "。全國摘要：" + yearBits.join("、") + "（世界銀行，不作色階）。各區色階無資料。",
    credits: [
      "邊界：" + (o.meta.boundarySource || "geoBoundaries") + " " + o.iso + " ADM1（" + (o.license || "見出處") + "）",
      "全國人口、名目 GDP、人均、產業占比、貨櫃量：世界銀行 WDI，與世界圖相同，不上色"
    ],
    limitations: [
      "可選區是 " + (o.meta.boundarySource || "geoBoundaries") + " 的一級行政區（" + (o.license || "授權見出處") + "），不是官方統計區帳的分區。簡化過，不是地籍界。",
      "沒有與這套 ADM1 代碼對得上的官方分區人口、面積、地區 GDP、產業、農糧或港口表。這些色階是無資料，不按人口把全國數攤開。",
      "人均沒有同分區官方數，所以不做人均模式。全國人均只寫摘要。",
      "世界銀行全國數字與世界圖相同，只在摘要，不作本包色階。",
      "不畫鐵路、公路、港口點、陰影底圖，也不用盾徽。"
    ],
    modes: [
      { id: "people", label: "人口", colorView: "pop", layers: [] },
      { id: "economy", label: "地區經濟（無地區帳）", colorView: "localEcon", layers: [] },
      { id: "industry", label: "產業", colorView: "goods", layers: [] },
      { id: "resources", label: "農糧與資源", colorView: "cereal", layers: [] },
      { id: "logistics", label: "物流與港口", colorView: "portsCargo", layers: [] }
    ],
    layers: []
  };
  if (o.iso === "NIC") cfg.limitations.push("geoBoundaries gbOpen 的尼加拉瓜 ADM1 缺博阿科、瓊塔萊斯、馬塔加爾帕、里瓦斯、聖胡安河，所以改用 Natural Earth 10m 的 17 個單位。邊界檔仍寫 Atlántico Norte／Sur；官方現稱北加勒比海岸、南加勒比海岸。");
  if (o.context) cfg.limitations.push("鄰國陸地只是示意，不可選、不著色、不入統計。");
  fs.writeFileSync(path.join(dest, "config.js"),
    "/* " + o.zh + "薄覆蓋。 */\nwindow.MapKitPlace = window.MapKitPlace || {};\nwindow.MapKitPlace.config = " + JSON.stringify(cfg) + ";\n");
}

function writeMetrics(dest, o) {
  var w = o.world;
  var rows = [];
  if (num(w.pop)) rows.push(["人口 " + w.popYear + " · 不作色階", wan(w.pop)]);
  if (num(w.area)) rows.push(["面積 " + (w.areaYear || "") + " · 不作色階", Math.round(w.area).toLocaleString("zh-Hant") + " km²"]);
  if (num(w.gdp)) rows.push(["名目 GDP " + w.gdpYear + " · 不作色階", yiUsd(w.gdp)]);
  if (num(w.gdppc)) rows.push(["人均 GDP " + w.gdppcYear + " · 不作色階", Math.round(w.gdppc).toLocaleString("zh-Hant") + " 美元"]);
  if (num(w.indShare)) rows.push(["工業占比 " + w.indShareYear + " · 不作色階", w.indShare + "%"]);
  if (num(w.manfShare)) rows.push(["製造業占比 " + w.manfShareYear + " · 不作色階", w.manfShare + "%"]);
  if (num(w.agrShare)) rows.push(["農林漁占比 " + w.agrShareYear + " · 不作色階", w.agrShare + "%"]);
  if (num(w.teu)) rows.push(["貨櫃量 " + w.teuYear + " · 不作色階", Math.round(w.teu).toLocaleString("zh-Hant") + " TEU"]);
  else rows.push(["貨櫃量 · 不作色階", "無資料"]);
  var legend = {
    pop: "沒有與 geoBoundaries ADM1 同一套代碼的官方分區人口。各區無資料。全國人口只在摘要。",
    localEcon: "沒有官方地區經濟帳。這不是 GDP。各區無資料，不把全國 GDP 按人口攤開。",
    goods: "沒有與本圖行政區同一層的官方產業占比。全國工業占比只在摘要。",
    cereal: "沒有與本圖行政區同一層的官方農糧產量。各區無資料。",
    portsCargo: "沒有能對到各行政區的官方港口貨運。全國貨櫃量只在摘要。"
  };
  var items = [
    { id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people", format: "people", classes: 5, cadence: "yearly", legend: legend.pop, field: "pop" },
    { id: "localEcon", label: "地區經濟（無地區帳）", group: "經濟", btnIcon: "btn-layer-economy", format: "dash", classes: 5, cadence: "yearly", legend: legend.localEcon, field: "localEcon" },
    { id: "goods", label: "產業占比", group: "產業", btnIcon: "btn-layer-industry", format: "pct", classes: 5, cadence: "yearly", legend: legend.goods, field: "goods" },
    { id: "cereal", label: "農糧", group: "農糧與資源", btnIcon: "btn-layer-resources", format: "dash", classes: 5, cadence: "yearly", legend: legend.cereal, field: "cereal" },
    { id: "portsCargo", label: "港口貨運", group: "物流與港口", btnIcon: "btn-layer-ports", format: "dash", classes: 5, cadence: "yearly", legend: legend.portsCargo, field: "portsCargo" }
  ];
  function emitItem(m) {
    var fmt = m.format === "people" ? "people" : m.format === "pct" ? "pct" : "dash";
    var o2 = Object.assign({}, m);
    delete o2.format;
    return "{ " + Object.keys(o2).map(function (k) { return k + ": " + JSON.stringify(o2[k]); }).join(", ") + ", format: " + fmt + " }";
  }
  var src = "/* 指標與檔案卡。地區色階無資料；全國數字只在摘要。 */\n" +
    "(function (P) {\n  \"use strict\";\n" +
    "  function people(n) { return Math.round(n).toLocaleString(\"zh-Hant\") + \" 人\"; }\n" +
    "  function pct(n) { return typeof n === \"number\" && isFinite(n) ? n.toFixed(1) + \"%\" : \"—\"; }\n" +
    "  function dash() { return \"—\"; }\n" +
    "  var items = [\n    " + items.map(emitItem).join(",\n    ") + "\n  ];\n" +
    "  P.metrics = {\n    items: items,\n" +
    "    tooltip: [\"pop\", \"localEcon\", \"goods\", \"cereal\", \"portsCargo\"],\n" +
    "    compare: [\"pop\", \"localEcon\", \"goods\", \"cereal\", \"portsCargo\"],\n" +
    "    panel: {\n      region: [\n" +
    "        { type: \"stats\", title: \"這一級沒有官方分區帳\", compact: true, stats: [\n" +
    "          { metric: \"pop\", label: \"人口\" },\n" +
    "          { metric: \"localEcon\", label: \"地區經濟（無地區帳）\" },\n" +
    "          { metric: \"goods\", label: \"產業占比\" },\n" +
    "          { metric: \"cereal\", label: \"農糧\" },\n" +
    "          { metric: \"portsCargo\", label: \"港口貨運\" }\n" +
    "        ]}\n      ],\n      national: [\n" +
    "        { type: \"ranking\", metrics: [\"pop\", \"localEcon\", \"goods\", \"cereal\", \"portsCargo\"], top: 5 },\n" +
    "        { type: \"kv\", title: \"全國摘要\", rows: " + JSON.stringify(rows) + " },\n" +
    "        { type: \"note\", text: \"全國數字來自世界銀行 WDI，與世界圖相同，不上色，也不分攤到各區。\" }\n" +
    "      ]\n    }\n  };\n})(window.MapKitPlace || (window.MapKitPlace = {}));\n";
  fs.writeFileSync(path.join(dest, "metrics.js"), src);
}

function writeHtml(dest, o) {
  var html = "<!DOCTYPE html>\n<html lang=\"zh-Hant\">\n<head>\n" +
    "  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n" +
    "  <title>" + o.zh + "：行政區與全國摘要</title>\n" +
    "  <link rel=\"stylesheet\" href=\"../../css/map-kit.css\">\n  <link rel=\"stylesheet\" href=\"../../css/skins.css\">\n</head>\n<body>\n" +
    "  <div id=\"mk-boot\" class=\"mk-boot\" role=\"status\" aria-live=\"polite\">\n" +
    "    <div class=\"mk-boot-card\"><svg class=\"mk-boot-rose\" viewBox=\"0 0 64 64\" aria-hidden=\"true\"><circle class=\"dial\" cx=\"32\" cy=\"32\" r=\"27\"/><circle class=\"orbit\" cx=\"32\" cy=\"32\" r=\"31\"/><path class=\"ticks\" d=\"M32 3v6M32 55v6M3 32h6M55 32h6\"/><g class=\"needle\"><path class=\"n\" d=\"M32 10l5 22h-10z\"/><path class=\"s\" d=\"M32 54l5-22h-10z\"/></g><circle cx=\"32\" cy=\"32\" r=\"2.4\" fill=\"currentColor\"/></svg>" +
    "<div class=\"mk-boot-title\">" + o.zh + "</div><div class=\"mk-boot-sub\">" + o.n + " 個一級行政區 · 各區無地區帳</div><div class=\"mk-boot-bar\"><i></i></div></div>\n  </div>\n" +
    "  <script src=\"../../js/boot.js\"></script>\n  <div id=\"app\"></div>\n" +
    "  <script src=\"config.js\"></script>\n  <script src=\"geometry.js\"></script>\n" +
    (o.context ? "  <script src=\"contextLand.js\"></script>\n" : "") +
    "  <script src=\"indicators.js\"></script>\n  <script src=\"sources.js\"></script>\n  <script src=\"metrics.js\"></script>\n" +
    "  <script src=\"../../js/icons.js\"></script>\n  <script src=\"../../js/skins.js\"></script>\n  <script src=\"../../js/map-kit.js\"></script>\n" +
    "  <script>MapKit.boot(\"app\");</script>\n</body>\n</html>\n";
  fs.writeFileSync(path.join(dest, "index.html"), html);
}

main().catch(function (e) { console.error(e.stack || e.message); process.exit(1); });
