/* 指標與檔案卡。地區色階無資料；全國數字只在摘要。 */
(function (P) {
  "use strict";
  function people(n) { return Math.round(n).toLocaleString("zh-Hant") + " 人"; }
  function pct(n) { return typeof n === "number" && isFinite(n) ? n.toFixed(1) + "%" : "—"; }
  function dash() { return "—"; }
  var items = [
    { id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people", classes: 5, cadence: "yearly", legend: "沒有與 geoBoundaries ADM1 同一套代碼的官方分區人口。各區無資料。全國人口只在摘要。", field: "pop", format: people },
    { id: "localEcon", label: "地區經濟（無地區帳）", group: "經濟", btnIcon: "btn-layer-economy", classes: 5, cadence: "yearly", legend: "沒有官方地區經濟帳。這不是 GDP。各區無資料，不把全國 GDP 按人口攤開。", field: "localEcon", format: dash },
    { id: "goods", label: "產業占比", group: "產業", btnIcon: "btn-layer-industry", classes: 5, cadence: "yearly", legend: "沒有與本圖行政區同一層的官方產業占比。全國工業占比只在摘要。", field: "goods", format: pct },
    { id: "cereal", label: "農糧", group: "農糧與資源", btnIcon: "btn-layer-resources", classes: 5, cadence: "yearly", legend: "沒有與本圖行政區同一層的官方農糧產量。各區無資料。", field: "cereal", format: dash },
    { id: "portsCargo", label: "港口貨運", group: "物流與港口", btnIcon: "btn-layer-ports", classes: 5, cadence: "yearly", legend: "沒有能對到各行政區的官方港口貨運。全國貨櫃量只在摘要。", field: "portsCargo", format: dash }
  ];
  P.metrics = {
    items: items,
    tooltip: ["pop", "localEcon", "goods", "cereal", "portsCargo"],
    compare: ["pop", "localEcon", "goods", "cereal", "portsCargo"],
    panel: {
      region: [
        { type: "stats", title: "這一級沒有官方分區帳", compact: true, stats: [
          { metric: "pop", label: "人口" },
          { metric: "localEcon", label: "地區經濟（無地區帳）" },
          { metric: "goods", label: "產業占比" },
          { metric: "cereal", label: "農糧" },
          { metric: "portsCargo", label: "港口貨運" }
        ]}
      ],
      national: [
        { type: "ranking", metrics: ["pop", "localEcon", "goods", "cereal", "portsCargo"], top: 5 },
        { type: "kv", title: "全國摘要", rows: [["人口 2025 · 不作色階","648 萬人"],["面積 2024 · 不作色階","342,000 km²"],["名目 GDP 2025 · 不作色階","約 163 億美元"],["人均 GDP 2025 · 不作色階","2,515 美元"],["工業占比 2025 · 不作色階","35.61%"],["製造業占比 2020 · 不作色階","12.85%"],["農林漁占比 2025 · 不作色階","10.11%"],["貨櫃量 2024 · 不作色階","1,046,064 TEU"]] },
        { type: "note", text: "全國數字來自世界銀行 WDI，與世界圖相同，不上色，也不分攤到各區。" }
      ]
    }
  };
})(window.MapKitPlace || (window.MapKitPlace = {}));
