#!/usr/bin/env node
/* 產生世界地圖地方包（places/world/）的資料檔。世界地圖和其他地方一樣用 js/map-kit.js 畫。
 * 手寫、不由這支工具產生的：places/world/config.js、places/world/metrics.js。
 * 說明見 docs/agents/playbook-world.md。
 *
 * 用法：node tools/build-world.js <ne_110m_admin_0_countries.geojson>
 *   邊界檔下載：https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson
 *
 * 寫出：
 *   geometry.js    國界（經緯度，2 位小數；香港、新加坡在 1:110m 沒有面，用小圓示意位置）
 *   indicators.js  每國一列：名稱、標籤點、人口、GDP、人均 GDP、面積、密度（各帶年份）、首都、世界銀行地區與所得分組、place
 *   capitals.js    首都點位（point 圖層）
 *   detail.js      有詳細地圖的國家點位（point 圖層）
 *   history.js     歷年數列（每國每年一格，給時間軸、小折線與「變化」）
 *   sources.js     出處（含 id、cadence 更新週期、fields 供應哪些指標，給 tools/check-fresh.js）
 * 數字：World Bank WDI API（CC BY 4.0），每國取最近一年有值的資料（mrnev=1）。
 * 世界銀行沒有臺灣：臺灣的數字直接讀 places/taiwan/indicators.js（官方資料），不另抄一份。
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "places", "world");
const src = process.argv[2];
if (!src) { console.error("用法：node tools/build-world.js <geojson>"); process.exit(1); }
const geo = JSON.parse(fs.readFileSync(src, "utf8"));

/* ---------- 名稱與分類 ---------- */
// NAME_ZHT 多是正式國名，常用簡稱在這裡改。
const SHORT = {
  TWN: "臺灣", KOR: "韓國", PRK: "北韓", CHN: "中國", USA: "美國", GBR: "英國",
  RUS: "俄羅斯", LAO: "寮國", VNM: "越南", IRN: "伊朗", SYR: "敘利亞", VEN: "委內瑞拉",
  BOL: "玻利維亞", TZA: "坦尚尼亞", COD: "剛果民主共和國", COG: "剛果共和國",
  CAF: "中非", DOM: "多明尼加", CZE: "捷克", MKD: "北馬其頓", BIH: "波士尼亞與赫塞哥維納",
  ARE: "阿聯", SSD: "南蘇丹", MDA: "摩爾多瓦", PSE: "巴勒斯坦", XKX: "科索沃", AUS: "澳洲",
  CYN: "北賽普勒斯", SOL: "索馬利蘭", ATF: "法屬南部領地", FLK: "福克蘭群島", ESH: "西撒哈拉"
};
const REGION = {
  EAS: "東亞與太平洋", ECS: "歐洲與中亞", LCN: "拉丁美洲與加勒比海", MEA: "中東與北非",
  NAC: "北美", SAS: "南亞", SSF: "撒哈拉以南非洲"
};
const INCOME = { HIC: "高所得", UMC: "中高所得", LMC: "中低所得", LIC: "低所得" };

/* 有地方包的國家：卡片上有「進入詳細地圖」。不手寫清單：掃描 places/*／config.js，parent 指向世界地圖的就算
   （{ "parent": { "page": "world", "id": "<ISO3>" } }）。刪掉一個地圖資料夾再重建，世界地圖就不再連過去。 */
const PACKS = {};
for (const id of require("./lib/pages").listMaps()) {
  const c = (require("./lib/pages").loadPlace(id) || {}).config || {};
  if (c.parent && c.parent.page === "world" && c.parent.id) PACKS[c.parent.id] = id;
}
/* 1:110m 沒有面的小地方：畫一個小圓示意位置（不是邊界）。 */
const SMALL = [
  { id: "HKG", name: "香港", lon: 114.17, lat: 22.32, r: 0.45 },
  { id: "SGP", name: "新加坡", lon: 103.82, lat: 1.35, r: 0.4 }
];
const IND = {
  pop: "SP.POP.TOTL", gdp: "NY.GDP.MKTP.CD", gdppc: "NY.GDP.PCAP.CD", area: "AG.SRF.TOTL.K2",
  indShare: "NV.IND.TOTL.ZS", manfShare: "NV.IND.MANF.ZS", agrShare: "NV.AGR.TOTL.ZS",
  arable: "AG.LND.ARBL.ZS", rents: "NY.GDP.TOTL.RT.ZS", teu: "IS.SHP.GOOD.TU", lpi: "LP.LPI.OVRL.XQ"
};
/* 歷年數列（history.js）：這些指標每年一格，沒有資料的年份是 null。 */
const HIST_FROM = 2010, HIST_TO = 2025;
const HIST = ["pop", "gdp", "gdppc", "indShare", "manfShare", "agrShare", "arable", "rents", "teu", "lpi"];
const sig = (v, n) => v == null ? null : +Number(v).toPrecision(n);

async function wb(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + " → " + r.status);
  return r.json();
}
const r2 = n => Math.round(n * 100) / 100;
function cleanRing(ring) {
  const out = [];
  for (const c of ring) {
    const p = [r2(c[0]), r2(c[1])];
    const l = out[out.length - 1];
    if (l && l[0] === p[0] && l[1] === p[1]) continue;
    out.push(p);
  }
  if (out.length && (out[0][0] !== out[out.length - 1][0] || out[0][1] !== out[out.length - 1][1])) out.push(out[0].slice());
  return out.length >= 4 ? out : null;
}
function cleanGeom(g) {
  const polys = (g.type === "Polygon" ? [g.coordinates] : g.coordinates)
    .map(p => p.map(cleanRing).filter(Boolean)).filter(p => p.length);
  return polys.length === 1 ? { type: "Polygon", coordinates: polys[0] } : { type: "MultiPolygon", coordinates: polys };
}
function circle(lon, lat, r) {
  const ring = [];
  for (let i = 0; i <= 24; i++) {
    const a = (i % 24) / 24 * Math.PI * 2;
    ring.push([r2(lon + Math.cos(a) * r / Math.cos(lat * Math.PI / 180)), r2(lat + Math.sin(a) * r)]);
  }
  return { type: "Polygon", coordinates: [ring] };
}
function loadPlace(id) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "places", id, "indicators.js"), "utf8"), ctx);
  return ctx.window.MapKitPlace.indicators;
}
function write(name, key, obj, head) {
  const file = path.join(OUT, name);
  fs.writeFileSync(file, "/* " + head + "\n   由 tools/build-world.js 產生（" + new Date().toISOString().slice(0, 10) + "），不要手改。 */\n" +
    "window.MapKitPlace = window.MapKitPlace || {};\nwindow.MapKitPlace." + key + " = " + JSON.stringify(obj) + ";\n");
  return (fs.statSync(file).size / 1024).toFixed(0) + " KB";
}

(async () => {
  const meta = {};
  for (const c of (await wb("https://api.worldbank.org/v2/country?format=json&per_page=400"))[1]) {
    if (c.region.id === "NA") continue; // 區域彙總，不是國家
    meta[c.id] = c;
  }
  const vals = {};
  for (const [k, code] of Object.entries(IND)) {
    const rows = (await wb(`https://api.worldbank.org/v2/country/all/indicator/${code}?format=json&mrnev=1&per_page=400`))[1];
    for (const r of rows) {
      if (!meta[r.countryiso3code] || r.value == null) continue;
      (vals[r.countryiso3code] ||= {})[k] = [r.value, +r.date];
    }
  }
  /* 歷年數列：每國每年一格；WLD（全世界）放在 national。人口密度用當年人口 ÷ 當年面積（面積缺年時沿用前一年）。 */
  const years = [];
  for (let y = HIST_FROM; y <= HIST_TO; y++) years.push(y);
  const series = {};
  for (const k of HIST.concat(["area"])) {
    const rows = (await wb(`https://api.worldbank.org/v2/country/all/indicator/${IND[k]}?format=json&date=${HIST_FROM}:${HIST_TO}&per_page=20000`))[1] || [];
    const by = series[k] = {};
    for (const r of rows) {
      const id = r.countryiso3code;
      if (!(meta[id] || id === "WLD") || r.value == null) continue;
      (by[id] ||= new Array(years.length).fill(null))[+r.date - HIST_FROM] = r.value;
    }
  }
  series.density = {};
  for (const id of Object.keys(series.pop)) {
    const a = series.area[id];
    if (!a) continue;
    let last = null;
    series.density[id] = series.pop[id].map((p, i) => { if (a[i] != null) last = a[i]; return p != null && last ? p / last : null; });
  }

  const tw = loadPlace("taiwan");
  vals.TWN = {
    pop: [tw.national.pop, (tw.population && tw.population.year) || tw.year],
    area: [tw.national.areaKm2, (tw.population && tw.population.year) || tw.year],
    gdp: [tw.gdp.nominalUsdMillion * 1e6, tw.gdp.year],
    gdppc: [tw.gdp.perCapitaUsd, tw.gdp.year]
  };

  const features = [], regions = [];
  function addRegion(id, name, en, lon, lat, minLabel, geom) {
    const m = meta[id], v = vals[id] || {};
    features.push({ type: "Feature", properties: { id, name }, geometry: geom });
    const row = { id, name, nameEn: en, lon: r2(lon), lat: r2(lat) };
    // 小國標籤等放大才出現（Natural Earth MIN_LABEL：數字越大越晚出現）。
    const lz = minLabel <= 2.5 ? null : Math.round(Math.pow(2, Math.min(5, minLabel - 2)) * 10) / 10;
    if (lz && lz > 1) row.labelMinZoom = lz;
    for (const k of Object.keys(IND)) if (v[k]) { row[k] = k === "teu" ? Math.round(v[k][0]) : /Share|arable|rents|lpi/.test(k) ? r2(v[k][0]) : v[k][0]; row[k + "Year"] = v[k][1]; }
    if (v.pop && v.area) { row.density = Math.round(v.pop[0] / v.area[0] * 10) / 10; row.densityYear = Math.min(v.pop[1], v.area[1]); }
    if (m) {
      row.wbRegion = m.region.id; row.wbRegionLabel = REGION[m.region.id] || m.region.value;
      if (INCOME[m.incomeLevel.id]) { row.income = m.incomeLevel.id; row.incomeLabel = INCOME[m.incomeLevel.id]; }
      if (m.capitalCity) row.capital = m.capitalCity;
    }
    if (id === "TWN") {
      row.wbRegion = "EAS"; row.wbRegionLabel = REGION.EAS; row.capital = "Taipei";
      row.note = "世界銀行沒有臺灣，數字取自臺灣地方包的官方資料：人口與面積為內政部 2025 年底戶籍登記人口與土地面積，GDP 為主計總處 2025 年修正數（官方折合美元）。戶籍人口與世界銀行的年中常住人口口徑不同。地區依地理位置歸入東亞與太平洋；世界銀行未對臺灣做所得分組。";
    }
    if (id === "HKG" || id === "SGP") row.note = "1:110m 國界沒有這個地方的面，地圖上的小圓只標位置，不是邊界。";
    if (PACKS[id]) { row.place = PACKS[id]; }
    regions.push(row);
  }

  for (const f of geo.features) {
    const p = f.properties;
    let id = p.ISO_A3 !== "-99" ? p.ISO_A3 : p.ADM0_A3;
    if (id === "KOS") id = "XKX"; // 世界銀行的科索沃代碼
    if (id === "ATA") continue;   // 南極洲：不畫
    addRegion(id, SHORT[id] || p.NAME_ZHT || p.NAME, p.NAME, p.LABEL_X, p.LABEL_Y, p.MIN_LABEL, cleanGeom(f.geometry));
  }
  for (const s of SMALL) addRegion(s.id, s.name, meta[s.id] ? meta[s.id].name : s.id, s.lon, s.lat, 4, circle(s.lon, s.lat, s.r));
  // 標籤避讓時先放的先贏：人口多的國家排前面。
  regions.sort((a, b) => (b.pop || 0) - (a.pop || 0));

  const capitals = [];
  for (const r of regions) {
    const m = meta[r.id];
    let lon = m && +m.longitude, lat = m && +m.latitude;
    if (r.id === "TWN") { lon = 121.56; lat = 25.04; }
    if (!r.capital || !isFinite(lon) || !isFinite(lat) || (!lon && !lat)) continue;
    capitals.push({ id: r.id, name: r.capital, lon: r2(lon), lat: r2(lat), region: r.id, rank: r.pop || 0 });
  }
  const detail = regions.filter(r => r.place).map(r => ({ id: r.id, name: r.name + "詳細地圖", lon: r.lon, lat: r.lat, region: r.id, note: "點兩下飛過去，卡片上可進入詳細地圖" }));

  fs.mkdirSync(OUT, { recursive: true });
  const sizes = {};
  sizes.geometry = write("geometry.js", "geometry", { type: "FeatureCollection", features },
    "世界國界：Natural Earth 1:110m Admin 0 – Countries（公有領域），去掉南極洲；香港、新加坡用小圓示意位置。");
  sizes.indicators = write("indicators.js", "indicators", { year: 2025, regions },
    "各國數字：World Bank WDI（CC BY 4.0），每國取最近一年有值的資料，年份逐國存在 <欄位>Year；臺灣讀 places/taiwan/indicators.js。");
  const PREC = { pop: 5, gdp: 5, gdppc: 5, density: 4, teu: 4, lpi: 3 };
  const BASIS = {
    gdp: "現價美元（名目，未扣物價）", gdppc: "現價美元（名目，未扣物價）",
    density: "當年人口 ÷ 當年面積", lpi: "世界銀行約每 2–5 年調查一次，其他年份沒有數字"
  };
  const hist = { years, nationalLabel: "全世界", items: {} };
  const ids = new Set(regions.map(r => r.id));
  for (const k of HIST.concat(["density"])) {
    const values = {};
    for (const [id, arr] of Object.entries(series[k])) {
      if (!ids.has(id) || !arr.some(v => v != null)) continue;
      values[id] = arr.map(v => /Share|arable|rents/.test(k) ? (v == null ? null : r2(v)) : sig(v, PREC[k] || 4));
    }
    const item = { values, src: "wdi" };
    const nat = series[k].WLD;
    if (nat && nat.some(v => v != null)) item.national = nat.map(v => /Share|arable|rents/.test(k) ? (v == null ? null : r2(v)) : sig(v, PREC[k] || 4));
    if (BASIS[k]) item.basis = BASIS[k];
    hist.items[k] = item;
  }
  sizes.history = write("history.js", "history", hist,
    "歷年數列：World Bank WDI（CC BY 4.0），" + HIST_FROM + "–" + HIST_TO + " 年每年一格，沒有資料是 null；national 是 WLD（全世界）。臺灣不在世界銀行，沒有歷年數列。");
  sizes.capitals = write("capitals.js", "capitals", { items: capitals }, "首都點位：World Bank 國家資料（capitalCity、longitude、latitude）。");
  sizes.detail = write("detail.js", "detail", { items: detail }, "有詳細地圖的國家（標在國家標籤點上）。");
  sizes.sources = write("sources.js", "sources", {
    items: [
      { id: "ne110", title: "Admin 0 – Countries 1:110m", site: "Natural Earth", date: "v5", version: "5", cadence: "irregular",
        accessed: new Date().toISOString().slice(0, 10), href: "https://www.naturalearthdata.com/downloads/110m-cultural-vectors/", covers: "國界（公有領域）" },
      { id: "wdi", title: "World Development Indicators API", site: "World Bank", date: new Date().toISOString().slice(0, 10),
        accessed: new Date().toISOString().slice(0, 10), cadence: "quarterly", dataYear: HIST_TO,
        api: "https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&mrnev=1",
        fields: ["pop", "gdp", "gdppc", "density", "area", "indShare", "manfShare", "agrShare", "arable", "rents", "teu", "lpi", "wbRegion", "income"],
        href: "https://datahelpdesk.worldbank.org/knowledgebase/articles/889392",
        covers: "人口 SP.POP.TOTL、GDP NY.GDP.MKTP.CD、人均 GDP NY.GDP.PCAP.CD、面積 AG.SRF.TOTL.K2、工業 NV.IND.TOTL.ZS、製造業 NV.IND.MANF.ZS、農林漁 NV.AGR.TOTL.ZS、耕地 AG.LND.ARBL.ZS、自然資源租金 NY.GDP.TOTL.RT.ZS、貨櫃量 IS.SHP.GOOD.TU、物流績效 LP.LPI.OVRL.XQ、地區與所得分組、首都（CC BY 4.0）。" + HIST_FROM + "–" + HIST_TO + " 年歷年數列" },
      { id: "taiwan-pack", title: "臺灣地方包 places/taiwan/indicators.js", site: "內政部、行政院主計總處", date: "2025", dataYear: 2025, cadence: "yearly", from: "taiwan",
        fields: ["pop", "gdp", "gdppc", "density", "area"], covers: "臺灣的人口、面積、GDP、人均 GDP（世界銀行沒有臺灣）；更新跟著臺灣地方包" }
    ]
  }, "出處。");

  const vertices = features.reduce((a, f) => a + JSON.stringify(f.geometry.coordinates).split("],[").length, 0);
  console.log("寫入 places/world/：", JSON.stringify(sizes));
  console.log(regions.length + " 個國家與地區，約 " + vertices + " 個頂點，首都 " + capitals.length + "，詳細地圖 " + detail.length);
  console.log("沒有人口資料：" + regions.filter(r => !r.pop).map(r => r.id + " " + r.name).join("、"));
})().catch(e => { console.error(e); process.exit(1); });
