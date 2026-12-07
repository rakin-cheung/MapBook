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
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " km²";
  }
  function nzdM(n) { return fmtInt(n) + " 百萬紐元"; }
  function nzd(n) { return fmtInt(n) + " 紐元"; }
  function head(n) { return fmtInt(n) + " 頭"; }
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
      id: "goods", label: "次級產業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      legend: "次級（林漁礦＋水電廢＋製造＋營造）占該區 GDP 比重（Stats NZ 區域 GDP Table 2，年迄 2024）。不是純製造業。",
      values: field("goods")
    },
    {
      id: "dairy", label: "乳牛總數", group: "農糧",
      format: head,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "乳牛總數（Stats NZ 農牧生產統計 Table 4，年迄 2024-06；刊上為千頭，本圖換算頭）。S＝抑制＝無資料；—＝0。塔斯曼／納爾遜為兩區相加。",
      values: field("dairy"),
      total: nat.dairy, qtyLabel: "乳牛", shareLabel: "占全國欄"
    },
    {
      id: "wheat", label: "小麥產量", group: "農糧",
      format: tonne,
      ramp: ["#f4edd8", "#e2d4a8", "#c4a868", "#9a7a38", "#5a4a1e"],
      year: 2024,
      legend: "小麥收穫量（Table 8，公噸，年迄 2024-06）。多數北島區為抑制（無資料）。",
      values: field("wheat"),
      total: nat.wheat, qtyLabel: "小麥", shareLabel: "占全國欄"
    },
    {
      id: "svc", label: "服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "服務業各列合計占該區 GDP 比重（2024；不含 GST 列）。",
      values: field("svc")
    },
    {
      id: "agriShare", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f0e4", "#c5d8b8", "#8fb87a", "#5a8f45", "#2e5a24"],
      year: 2024,
      legend: "Agriculture 列占該區 GDP 比重（2024）。不含林漁礦。",
      values: field("agriShare")
    },
    {
      id: "mfgShare", label: "製造比重", group: "產業",
      format: pct,
      ramp: ["#f0e6dc", "#d8c0a8", "#b88858", "#8a5a30", "#4a2e14"],
      year: 2024,
      legend: "Manufacturing 占該區 GDP 比重（2024）。",
      values: field("mfgShare")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2025,
      legend: "該區已列海港 2025 年進出口毛重合計（Stats NZ Overseas Cargo，公噸）。無已列港之區為 0，不是無資料。全國海港合計見摘要，未列港不攤區。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      legend: "Stats NZ 2025-06-30 常住人口推估（暫定）。塔斯曼／納爾遜已合併。全國欄含未劃入區域者。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國欄"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2025,
      legend: "人口 ÷ 本圖計算陸域面積（人/km²）。面積非官方地籍。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "陸域面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2026,
      legend: "本圖以 Natural Earth 幾何（查塔姆經度展開）用 WGS84 橢球計算的陸域面積。不是官方地籍面積。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖 15 區"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟",
      format: nzdM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      legend: "地區 GDP，當期價，年迄 2025-03（Stats NZ，暫定，百萬紐元）。不可用人口占比分攤全國或 discrepancy。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國欄"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: nzd,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      legend: "人均 GDP（Stats NZ 刊列，年迄 2025-03；人口為年迄 6 月估）。受通勤影響。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "區域",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "goods", "dairy", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "dairy", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 GDP，2024）",
          parts: [
            { metric: "agriShare", color: "#5a8f45" },
            { metric: "goods", color: "#A86A3C" },
            { metric: "svc", color: "#4f7fa0" }
          ]
        },
        {
          type: "kv", title: "基本資料",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "陸域面積", metric: "areaKm2" },
            { label: "密度", metric: "density" },
            { label: "地區 GDP", metric: "grdp" },
            { label: "人均 GDP", metric: "gdpPerCapita" },
            { label: "乳牛總數", metric: "dairy" },
            { label: "小麥產量", metric: "wheat" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking", title: "排行榜",
          metrics: ["pop", "grdp", "gdpPerCapita", "goods", "dairy", "portsCargo"],
          top: 5,
          labels: { grdp: "GDP", gdpPerCapita: "人均", goods: "次級產業", dairy: "乳牛", portsCargo: "港口" }
        },
        {
          type: "kv", title: "全國摘要",
          rows: [
            { label: "人口（全國欄）", metric: "pop" },
            { label: "本圖陸域面積", metric: "areaKm2" },
            { label: "地區 GDP 全國欄", metric: "grdp" },
            { label: "人均 GDP", metric: "gdpPerCapita" },
            { label: "次級產業比重", metric: "goods" },
            { label: "乳牛總數", metric: "dairy" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note",
          field: "portsNote",
          text: "全國海港進出口毛重見港口出處；Statistical discrepancy 與未劃入區域人口只在摘要。庫克／紐埃／托克勞／羅斯不入圖。"
        }
      ]
    }
  };
})(window.MapKitPlace);
