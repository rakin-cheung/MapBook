/* 指標與檔案卡定義：把本地原始資料轉成引擎通用格式。
   需在 indicators.js、points.js、airports.js 之後載入。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var pts = P.points || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function pct(n) { return n.toFixed(1) + "%"; }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return n.toFixed(1) + " 人/km²"; }
  function km2(n) {
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " km²";
  }
  function solesK(n) { return fmtInt(n) + " 千蘇爾（當期價 VAB）"; }
  function soles(n) { return fmtInt(n) + " 蘇爾（當期價）"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }

  function byRegion(fn) {
    var o = {};
    regions.forEach(function (r) {
      var v = fn(r);
      if (v != null) o[r.id] = v;
    });
    return o;
  }
  function field(k) {
    return byRegion(function (r) { return r[k] != null ? r[k] : null; });
  }

  var items = [
    {
      id: "mfg", label: "工業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2025,
      legend: "廣義工業（採礦油氣、製造、電氣水與營造）占該單位 2025E/ 當期價 VAB 比重（INEI）。這是結構比重，不是就業結構；也不是僅製造業。",
      values: field("mfg")
    },
    {
      id: "mfgC", label: "製造業比重", group: "產業",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2025,
      legend: "製造業占該單位 VAB 比重（INEI 2025E/）。檔案卡並列；色階主模式用廣義工業。",
      values: field("mfgC")
    },
    {
      id: "extr", label: "採礦油氣比重", group: "產業",
      format: pct,
      ramp: ["#efe6dc", "#d2b8a0", "#b08860", "#8a6038", "#5a3a20"],
      year: 2025,
      legend: "石油、天然氣與礦物開採占 VAB 比重（INEI 2025E/）。",
      values: field("extr")
    },
    {
      id: "agri", label: "農林比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2025,
      legend: "農牧狩獵與林業占 VAB 比重（INEI 2025E/）。農糧主色階另用稻穀公噸。",
      values: field("agri")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2025,
      legend: "商業、運輸、餐旅、資通訊與其他活動占 VAB 比重（INEI 2025E/；不含公共行政）。",
      values: field("svc")
    },
    {
      id: "gov", label: "公共行政比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2025,
      legend: "公共行政與國防占 VAB 比重（INEI 2025E/）。",
      values: field("gov")
    },
    {
      id: "rice", label: "稻穀產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2023,
      classes: 5,
      legend: "MIDAGRI 2023 稻穀（cáscara）產量（公噸）。無列產單位為 0，不是無資料。全國刊載約見摘要。",
      values: field("rice"),
      total: nat.rice, qtyLabel: "產量", shareLabel: "占本圖可見加總"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該單位已列公用碼頭貨運合計（公噸；APN 2024）。無已列港為 0，不是無資料。全國含私用見摘要，不攤單位。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      legend: "INEI 推估人口（2025-06-30）。全國用全國欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2025,
      legend: "人口 ÷ 本圖所用參考面積（人/km²）。這是本圖計算。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2013,
      legend: "INEI 領土表部門面積（km²）；利馬拆分見摘要。不是地籍官方面積。全國為本圖 26 單位加總。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖全國欄"
    },
    {
      id: "grdp", label: "單位 VAB", group: "經濟",
      format: solesK,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      legend: "INEI 2025E/：當期價 VAB（千蘇爾，miles de soles）。26 單位加總等於全國 VAB。不是用人口占比分攤全國 PBI；稅項殘差只在摘要。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "PIB", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 VAB", group: "經濟",
      format: soles,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      legend: "本圖計算：VAB（蘇爾）÷ 2025 年中推估人口。幣別為名目蘇爾，不是美元。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "部門／明細單位",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "rice", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "rice", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 VAB，2025E/）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "gov", color: "#706088" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2025E/ VAB（當期價）" },
            { metric: "gdpPerCapita", label: "人均 VAB" },
            { metric: "mfg", label: "工業比重（廣義）" },
            { metric: "mfgC", label: "其中製造業" },
            { metric: "extr", label: "其中採礦油氣" },
            { metric: "agri" }, { metric: "svc" }, { metric: "gov" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2025／領土表）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "農糧與港口", compact: true,
          rows: [
            { metric: "rice", label: "稻穀產量（2023）", share: true },
            { metric: "portsCargo", label: "已列公用港貨運（2024）", share: true }
          ]
        },
        { type: "note", text: "無已列港的單位貨運為 0。機場旅客量本版待補。工業比重是廣義工業 VAB。利馬省與卡亞俄標籤較密，請放大檢視。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "rice", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（26 明細單位）",
          rows: [
            ["人口（2025-06-30 推估）", people(nat.pop)],
            ["本圖面積合計", km2(nat.areaKm2)],
            ["2025E/ VAB（當期價）", solesK(nat.grdp)],
            ["2025E/ 全國 PBI（含稅）", solesK(nat.pibNational)],
            ["產品稅＋進口關稅（不攤單位）", solesK(nat.pibResidualTaxes)],
            ["本圖計算人均 VAB", soles(nat.gdpPerCapita)],
            ["2024 年本圖已列公用港", tonne(nat.portsCargo)],
            ["2024 年全國港口（含私用）", (nat.nationalPortsMt != null ? nat.nationalPortsMt.toFixed(1) + " Mt" : "—")],
            ["私用等差額（不攤單位）", (nat.portsPrivateResidual != null ? tonne(nat.portsPrivateResidual) : "—")],
            ["本圖可見稻穀加總（2023）", tonne(nat.rice)],
            ["MIDAGRI 全國稻穀刊載", (nat.riceNational != null ? tonne(nat.riceNational) : "—")]
          ]
        },
        { type: "note", text: "VAB 來自 INEI 2025E/；不按人口分攤稅項或私用碼頭。港口為公用碼頭公噸。農糧主色階是稻穀公噸，產業另有農林 VAB 比重。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
