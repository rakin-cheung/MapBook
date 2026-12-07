/* 世界地圖的指標與檔案卡。數值來自 indicators.js 與 history.js（都由 tools/build-world.js 產生）。
   每國最近一年有值的資料年份不同：數字帶上 year，引擎會在比最新年份舊的數字旁標年份，舊很多的變淡。
   history: true 的指標有歷年數列，可以用時間軸看某一年、看「變化」，卡片上有小折線。 */
(function (P) {
  "use strict";
  var regions = (P.indicators && P.indicators.regions) || [];

  /* 數字 + 年份 */
  function field(key) {
    var out = {};
    regions.forEach(function (r) {
      if (r[key] == null) return;
      out[r.id] = { v: r[key], year: r[key + "Year"] || null };
    });
    return out;
  }
  function nf(v, d) { return v.toLocaleString("zh-Hant", { maximumFractionDigits: d, minimumFractionDigits: d }); }
  function people(v) {
    if (v >= 1e8) return nf(v / 1e8, 2) + " 億人";
    if (v >= 1e4) return nf(v / 1e4, v >= 1e6 ? 0 : 1) + " 萬人";
    return nf(v, 0) + " 人";
  }
  function usd(v) {
    if (v >= 1e12) return nf(v / 1e12, 2) + " 兆美元";
    if (v >= 1e8) return nf(v / 1e8, 0) + " 億美元";
    return nf(v / 1e4, 0) + " 萬美元";
  }
  function perHead(v) { return nf(v, 0) + " 美元"; }
  function dens(v) { return nf(v, v < 10 ? 1 : 0) + " 人/km²"; }
  function km2(v) { return v >= 1e4 ? nf(v / 1e4, 1) + " 萬 km²" : nf(v, 0) + " km²"; }
  function pct(v) { return nf(v, 1) + "%"; }
  function teu(v) { return v >= 1e4 ? nf(v / 1e4, v >= 1e6 ? 0 : 1) + " 萬 TEU" : nf(v, 0) + " TEU"; }
  function lpi(v) { return nf(v, 2) + " 分"; }
  var SEQ = ["#f3e7c6", "#e3c48c", "#cf9c5f", "#b0703f", "#86492c", "#572a1c"];
  var GREEN = ["#eef0dc", "#c9d6a6", "#97b277", "#628a57", "#3d6346", "#1f3d33"];
  var IRON = ["#efe6d6", "#d2c0a4", "#a99377", "#7d6b58", "#55493f", "#2f2925"];
  var FIELD = ["#f2ecc8", "#d9d08c", "#b5b35e", "#88913f", "#5d6c2c", "#38461d"];
  var SEA = ["#e8f0ec", "#bcd5d0", "#8bb6b6", "#5f9298", "#3b6d79", "#1f4656"];
  var PP = { change: "diff", changeUnit: "個百分點" };
  function mk(o, extra) { return Object.assign(o, extra || {}); }

  P.metrics = {
    regionNoun: "國家或地區",
    tooltip: ["pop", "gdppc"],
    compare: ["pop", "gdp", "gdppc", "density", "area", "indShare", "agrShare", "teu"],
    items: [
      { id: "pop", label: "人口", group: "人口", format: people, ramp: SEQ, classes: 6, history: true,
        legend: "人口（世界銀行；多為 2025 年）", values: field("pop") },
      { id: "density", label: "人口密度", group: "人口", format: dens, ramp: SEQ, classes: 6, history: true,
        legend: "人口密度＝人口 ÷ 面積（多為 2024 年）", values: field("density") },
      { id: "area", label: "面積", group: "人口", hidden: true, format: km2, values: field("area") },
      { id: "gdp", label: "GDP", group: "經濟", format: usd, ramp: GREEN, classes: 6, history: true,
        legend: "GDP（現價美元，名目；多為 2025 年）", values: field("gdp") },
      { id: "gdppc", label: "人均 GDP", group: "經濟", format: perHead, ramp: GREEN, classes: 6, history: true,
        legend: "人均 GDP（現價美元，名目；多為 2025 年）", values: field("gdppc") },
      mk({ id: "indShare", label: "工業占 GDP", group: "產業", format: pct, ramp: IRON, classes: 6, history: true,
        legend: "工業（含營建）附加價值占 GDP（世界銀行）", values: field("indShare") }, PP),
      mk({ id: "manfShare", label: "製造業占 GDP", group: "產業", format: pct, ramp: IRON, classes: 6, history: true,
        legend: "製造業附加價值占 GDP（世界銀行）", values: field("manfShare") }, PP),
      mk({ id: "agrShare", label: "農林漁占 GDP", group: "農糧與資源", format: pct, ramp: FIELD, classes: 6, history: true,
        legend: "農業、林業、漁業附加價值占 GDP（世界銀行）", values: field("agrShare") }, PP),
      mk({ id: "arable", label: "耕地占陸地", group: "農糧與資源", format: pct, ramp: FIELD, classes: 6, history: true,
        legend: "耕地占陸地面積（世界銀行，引用 FAO）", values: field("arable") }, PP),
      mk({ id: "rents", label: "自然資源租金占 GDP", group: "農糧與資源", format: pct, ramp: IRON, classes: 6, history: true,
        legend: "石油、天然氣、煤、礦產、森林租金合計占 GDP（世界銀行）", values: field("rents") }, PP),
      { id: "teu", label: "貨櫃吞吐量", group: "物流與港口", format: teu, ramp: SEA, classes: 6, history: true,
        legend: "港口貨櫃吞吐量（TEU，世界銀行引用 UNCTAD）；內陸國沒有", values: field("teu") },
      { id: "lpi", label: "物流績效指數", group: "物流與港口", format: lpi, ramp: SEA, classes: 5, history: true,
        change: "diff", changeUnit: "分", changeDigits: 2, staleAfter: 5,
        legend: "物流績效指數 LPI（1–5 分，世界銀行調查，約每 2–5 年一次）", values: field("lpi") },
      { id: "wbRegion", label: "世界分區", group: "分類", field: "wbRegion",
        legend: "世界銀行地區分類（臺灣依地理位置歸入東亞與太平洋）",
        categories: [
          { id: "EAS", label: "東亞與太平洋", color: "#d39b55" },
          { id: "ECS", label: "歐洲與中亞", color: "#8fae8b" },
          { id: "LCN", label: "拉丁美洲與加勒比海", color: "#c98585" },
          { id: "MEA", label: "中東與北非", color: "#d6c07a" },
          { id: "NAC", label: "北美", color: "#86a6c4" },
          { id: "SAS", label: "南亞", color: "#b49bc8" },
          { id: "SSF", label: "撒哈拉以南非洲", color: "#b88d63" }
        ] },
      { id: "income", label: "所得分組", group: "分類", field: "income",
        legend: "世界銀行所得分組（依人均國民所得）",
        categories: [
          { id: "HIC", label: "高所得", color: "#3d6346" },
          { id: "UMC", label: "中高所得", color: "#7fa267" },
          { id: "LMC", label: "中低所得", color: "#d1b770" },
          { id: "LIC", label: "低所得", color: "#b0603f" }
        ] }
    ],
    panel: {
      region: [
        { type: "stats", title: "基本數字", rows: [{ metric: "pop" }, { metric: "gdp" }, { metric: "gdppc" }, { metric: "density" }, { metric: "area" }] },
        { type: "stats", title: "產業與資源", rows: [{ metric: "indShare" }, { metric: "manfShare" }, { metric: "agrShare" }, { metric: "arable" }, { metric: "rents" }] },
        { type: "stats", title: "物流與港口", rows: [{ metric: "teu" }, { metric: "lpi" }] },
        { type: "kv", title: "分類", rows: [
          { label: "首都", field: "capital" },
          { label: "世界銀行地區", field: "wbRegionLabel" },
          { label: "所得分組", field: "incomeLabel" },
          { label: "英文名稱", field: "nameEn" }
        ] },
        { type: "note", field: "note" }
      ],
      national: [
        { type: "ranking", title: "排行榜", metrics: ["pop", "gdp", "gdppc", "density", "indShare", "agrShare", "teu"], top: 10,
          labels: { pop: "人口", gdp: "GDP", gdppc: "人均", density: "密度", indShare: "工業", agrShare: "農業", teu: "貨櫃" } },
        { type: "trend", title: "全世界趨勢", metrics: ["pop", "gdp", "gdppc", "indShare", "agrShare", "teu"] },
        { type: "kv", title: "這張圖", rows: [
          ["國家與地區", regions.length + " 個"],
          ["有詳細地圖", regions.filter(function (r) { return r.place; }).map(function (r) { return r.name; }).join("、")],
          ["資料", "世界銀行 WDI；臺灣用官方資料"]
        ] }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
