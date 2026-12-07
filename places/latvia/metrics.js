/* 指標與檔案卡。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var nat = ind.national || {};
  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function pct(n) { return n.toFixed(1) + "%"; }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return n.toFixed(1) + " 人/km²"; }
  function km2(n) { return fmtInt(n) + " km²"; }
  function mio(n) { return (Math.round(n * 100) / 100).toLocaleString("zh-Hant") + " 百萬歐元"; }
  function eur(n) { return fmtInt(n) + " 歐元"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function field(key) { return function (r) { return r[key]; }; }
  var items = [
    { id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people", format: people, classes: 5, quality: "official", cadence: "yearly", src: "pop", legend: "年平均人口（人；Eurostat nama_10r_3popgdp 2023，千人×1000）。2024 五區沒有列。", field: "pop", total: nat.pop, qtyLabel: "人口", shareLabel: "占全國" },
    { id: "density", label: "人口密度", group: "人口", hidden: true, format: dens, classes: 5, quality: "estimate", cadence: "yearly", legend: "本圖用 2023 年平均人口÷2024 年面積估算，不是年報已刊欄。", field: "density" },
    { id: "areaKm2", label: "面積", group: "人口", hidden: true, format: km2, classes: 5, quality: "official", cadence: "yearly", src: "area-2024", legend: "總表面積（km²；Eurostat reg_area3 TOTAL，2024）。", field: "areaKm2", total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國" },
    { id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-economy", format: mio, classes: 5, quality: "official", cadence: "yearly", src: "gdp", legend: "地區 GDP（當期市場價格，百萬歐元；Eurostat nama_10r_3gdp 2023）。2024 五區未公布，不用全國數分攤。", field: "grdp", total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國" },
    { id: "gdpPerCapita", label: "人均 GDP", group: "經濟", btnIcon: "btn-layer-economy", format: eur, classes: 5, quality: "official", cadence: "yearly", src: "gdp", legend: "人均 GDP（歐元；Eurostat nama_10r_3gdp EUR_HAB，2023）。官方欄。", field: "gdpPerCapita" },
    { id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry", format: pct, classes: 5, quality: "official", cadence: "yearly", src: "gva", legend: "商品生產占該區 GVA（Eurostat nama_10r_3gva CP_MEUR，2023）。含農林漁 A、工業 B–E、營造 F。", field: "goods" },
    { id: "mfg", label: "製造業比重", group: "產業", hidden: true, format: pct, classes: 5, quality: "official", cadence: "yearly", src: "gva", legend: "製造業（NACE C）占該區 GVA（Eurostat，2023）。", field: "mfg" },
    { id: "agri", label: "農林漁比重", group: "產業", hidden: true, format: pct, classes: 5, quality: "official", cadence: "yearly", src: "gva", legend: "農林漁（NACE A）占該區 GVA（Eurostat，2023）。", field: "agri" },
    { id: "cereal", label: "穀物產量", group: "農糧與資源", btnIcon: "btn-layer-resources", format: tonne, classes: 5, quality: "official", cadence: "yearly", src: "cereal", legend: "穀物（Eurostat apro_cpshr）沒有 NUTS-3 列。五區為無資料，全國數只寫摘要。", field: "cereal", total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國" },
    { id: "portsCargo", label: "港口貨運", group: "物流與港口", btnIcon: "btn-layer-ports", format: tonne, classes: 5, quality: "official", cadence: "yearly", src: "ports", legend: "海港裝卸毛重公噸（Eurostat mar_go_aa 2024）。無表列港的區為 0。與 2023 地區帳不同年。", field: "portsCargo", total: nat.portsCargo, qtyLabel: "貨運", shareLabel: "占全國" }
  ];
  var rows = [["2023 年平均人口","1,881,540 人"],["五區人口加總","1,881,550 人"],["人口四捨五入差額","-10 人"],["2024 年平均人口（僅全國）","1,864,900 人"],["面積 TOTAL（2024）","64,594 km²"],["2023 年 GDP","39,564.22 百萬歐元"],["五區 GDP 加總","39,505.63 百萬歐元"],["Extra-Regio LVZZ（2023，未分攤）","58.59 百萬歐元"],["2024 年 GDP（僅全國，不作色階）","40,359.43 百萬歐元"],["2023 年人均 GDP","21,000 歐元"],["2024 年人均 GDP（僅全國）","21,600 歐元"],["2024 年穀物（全國）","3,152,400 公噸"],["2023 年穀物（全國）","2,715,900 公噸"],["海港貨運（全國，2024）","33,577,000 公噸"],["世界地圖 WDI 2025 名目 GDP（不作色階）","約 486 億美元"]];
  P.metrics = {
    items: items,
    tooltip: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    panel: {
      region: [
        { type: "stats", title: "人口與土地", compact: true, stats: [
          { metric: "pop", label: "2023 年平均人口" },
          { metric: "density", label: "人口密度（本圖估算）" },
          { metric: "areaKm2", label: "面積（2024）" }
        ]},
        { type: "stats", title: "經濟與產業", compact: true, stats: [
          { metric: "grdp", label: "2023 年地區 GDP", share: true },
          { metric: "gdpPerCapita", label: "人均 GDP" },
          { metric: "goods", label: "商品生產比重（2023）" },
          { metric: "mfg", label: "製造業比重" },
          { metric: "agri", label: "農林漁比重" }
        ]},
        { type: "stats", title: "農糧與物流", compact: true, stats: [
          { metric: "cereal", label: "穀物（五區無表）" },
          { metric: "portsCargo", label: "海港貨運 2024", share: true }
        ]}
      ],
      national: [
        { type: "ranking", metrics: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"], top: 5 },
        { type: "kv", title: "全國摘要", rows: rows.map(function (pair) {
          return [pair[0], pair[1]];
        }) },
        { type: "note", text: nat.note || "" }
      ]
    }
  };
})(window.MapKitPlace || (window.MapKitPlace = {}));
