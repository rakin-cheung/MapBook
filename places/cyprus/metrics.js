/* 指標與檔案卡。一區等於 Eurostat 全國／CY000。 */
(function (P) {
  "use strict";
  var nat = (P.indicators && P.indicators.national) || {};
  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function num(n) { return typeof n === "number" && isFinite(n); }
  function pct(n) { return num(n) ? n.toFixed(1) + "%" : "—"; }
  function people(n) { return num(n) ? fmtInt(n) + " 人" : "—"; }
  function mio(n) { return num(n) ? (Math.round(n * 100) / 100).toLocaleString("zh-Hant") + " 百萬歐元" : "—"; }
  function eur(n) { return num(n) ? fmtInt(n) + " 歐元" : "—"; }
  function tonne(n) { return num(n) ? fmtInt(n) + " 公噸" : "—"; }
  var items = [
    { id: "pop", label: "人口", group: "人口", classes: 5, quality: "official", cadence: "yearly", src: "cy-pop", legend: "1 月 1 日人口（人；Eurostat demo_pjan，2024-01-01）。政府管治範圍的統計人口。", field: "pop", btnIcon: "btn-layer-people", format: people },
    { id: "grdp", label: "GDP", group: "經濟", classes: 5, quality: "prelim", cadence: "yearly", src: "cy-gdp", legend: "CY000 GDP（當期市場價格，百萬歐元；Eurostat nama_10r_3gdp 2024，暫定）。NUTS 只有這一區。", field: "grdp", btnIcon: "btn-layer-economy", format: mio },
    { id: "gdpPerCapita", label: "人均 GDP", group: "經濟", classes: 5, quality: "prelim", cadence: "yearly", src: "cy-gdp", legend: "人均 GDP（歐元；Eurostat nama_10r_3gdp EUR_HAB，2024）。官方欄，不是用 1 月 1 日人口回除。", field: "gdpPerCapita", btnIcon: "btn-layer-economy", format: eur },
    { id: "goods", label: "商品生產比重", group: "產業", classes: 5, quality: "prelim", cadence: "yearly", src: "cy-gva", legend: "商品生產占 GVA（Eurostat nama_10_a10，2024，暫定）。含農林漁 A、工業 B–E、營造 F。", field: "goods", btnIcon: "btn-layer-industry", format: pct },
    { id: "mfg", label: "製造業比重", group: "產業", classes: 5, quality: "prelim", cadence: "yearly", src: "cy-gva", legend: "製造業（NACE C）占 GVA（Eurostat nama_10_a10，2024，暫定）。", field: "mfg", hidden: true, format: pct },
    { id: "agri", label: "農林漁比重", group: "產業", classes: 5, quality: "prelim", cadence: "yearly", src: "cy-gva", legend: "農林漁（NACE A）占 GVA（Eurostat nama_10_a10，2024，暫定）。", field: "agri", hidden: true, format: pct },
    { id: "cereal", label: "穀物產量", group: "農糧與資源", classes: 5, quality: "official", cadence: "yearly", src: "cy-cereal", legend: "穀物收穫量（Eurostat apro_cpshr C0000，2024，EU 標準濕度）。只有一區，故該區等於全國。", field: "cereal", btnIcon: "btn-layer-resources", format: tonne },
    { id: "portsCargo", label: "港口貨運", group: "物流與港口", classes: 5, quality: "official", cadence: "yearly", src: "cy-ports", legend: "海港裝卸毛重（Eurostat mar_go_aa，2024，全國合計）。沒有拆成港口點。", field: "portsCargo", btnIcon: "btn-layer-ports", format: tonne }
  ];
  P.metrics = {
    items: items,
    tooltip: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    panel: {
      region: [
        { type: "stats", title: "人口與經濟", compact: true, stats: [
          { metric: "pop", label: "2024-01-01 人口" },
          { metric: "grdp", label: "2024 年 GDP" },
          { metric: "gdpPerCapita", label: "人均 GDP" }
        ]},
        { type: "stats", title: "產業、農糧、港口", compact: true, stats: [
          { metric: "goods", label: "商品生產比重" },
          { metric: "mfg", label: "製造業比重" },
          { metric: "agri", label: "農林漁比重" },
          { metric: "cereal", label: "穀物" },
          { metric: "portsCargo", label: "海港貨運" }
        ]}
      ],
      national: [
        { type: "ranking", metrics: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"], top: 5 },
        { type: "kv", title: "全國摘要", rows: [["2024-01-01 人口","966,365 人"],["2025-01-01 人口（不作色階）","982,966 人"],["NUTS 總表面積（不入可選區）","9,253 km²"],["2024 年 GDP（暫定）","34,770.17 百萬歐元"],["2024 年人均 GDP","35,700 歐元"],["2024 年穀物","28,030 公噸"],["海港貨運（2024）","8,945,000 公噸"],["世界圖 WDI 2025 人口（不作色階）","1,370,754 人"],["世界圖 WDI 2025 名目 GDP（不作色階）","約 412 億美元"]] },
        { type: "note", text: nat.note || "" }
      ]
    }
  };
})(window.MapKitPlace || (window.MapKitPlace = {}));
