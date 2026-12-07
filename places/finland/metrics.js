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
  function eurM(n) { return fmtInt(n) + " 百萬歐元"; }
  function eur(n) { return fmtInt(n) + " 歐元"; }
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
      id: "goods", label: "次級生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      legend: "次級生產（BTF：採礦、製造、能源、營造）占該省 GVA 比重（StatFin 12bd，2024）。不是純製造業。",
      values: field("goods")
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "主要穀物總產量（Luke 2024：小麥、黑麥、大麥、燕麥、黑小麥、穀物混作；公噸）。全國用刊上 WHOLE COUNTRY；省加總與全國欄可有四捨五入差額。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國欄"
    },
    {
      id: "svc", label: "服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "服務（GTT，含公共）占該省 GVA 比重（StatFin 12bd，2024）。",
      values: field("svc")
    },
    {
      id: "agriFish", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f0e4", "#c5d8b8", "#8fb87a", "#5a8f45", "#2e5a24"],
      year: 2024,
      legend: "農林漁（A）占該省 GVA 比重（StatFin 12bd，2024）。",
      values: field("agriFish")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該省已列港口 2024 年對外海運貨運合計（StatFin 12it，公噸）。無已列港之省為 0，不是無資料。全國約 86.14 Mt 見摘要，其餘港不攤省。",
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
      legend: "StatFin 11ra 2025-12-31 年底人口。全國用刊上 WHOLE COUNTRY 欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2025,
      legend: "人口 ÷ 陸域面積（人/km²）。本圖用 2025-12-31 人口與 2025 陸域面積算出。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "陸域面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2025,
      legend: "StatFin 11ra 陸域面積（km²，2025）。全國用刊上 WHOLE COUNTRY 欄。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "省級 GRDP", group: "經濟",
      format: eurM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "省級 GDP（B1GMH），當期市場價，2024 年（StatFin 12bd，百萬歐元）。Extra-Regio 不入圖。不可用人口占比分攤全國。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GRDP", shareLabel: "占全國欄"
    },
    {
      id: "gdpPerCapita", label: "人均 GRDP", group: "經濟",
      format: eur,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "人均 GDP，當期價，2024 年（StatFin 12bc，歐元）。受通勤影響。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "省",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 GVA，2024）",
          parts: [
            { metric: "agriFish", color: "#5a8f45" },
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
            { label: "省級 GRDP", metric: "grdp" },
            { label: "人均 GRDP", metric: "gdpPerCapita" },
            { label: "穀物產量", metric: "cereal" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking", title: "排行榜",
          metrics: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
          top: 5,
          labels: { grdp: "GRDP", gdpPerCapita: "人均", goods: "次級生產", cereal: "穀物", portsCargo: "港口" }
        },
        {
          type: "kv", title: "全國摘要",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "陸域面積", metric: "areaKm2" },
            { label: "GRDP", metric: "grdp" },
            { label: "人均 GRDP", metric: "gdpPerCapita" },
            { label: "次級生產比重", metric: "goods" },
            { label: "穀物產量", metric: "cereal" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note", field: "portsNote",
          text: "全國對外海運貨運約 " + (nat.finlandPortsMt != null ? nat.finlandPortsMt : "—") + " Mt（StatFin 12it，2024）。Extra-Regio " + (nat.extraRegio != null ? nat.extraRegio.toLocaleString("zh-Hant") : "—") + " 百萬歐元只在摘要。本圖已列港；其餘不攤進各省。"
        }
      ]
    }
  };
})(window.MapKitPlace);
