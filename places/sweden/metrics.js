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
  function sekM(n) { return fmtInt(n) + " 百萬克朗"; }
  function sek(n) { return fmtInt(n) + " 克朗"; }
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
      id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      legend: "商品生產（A01-F43）占該縣 GRDP 比重（SCB 2024 區域帳戶）。含農林漁、採礦製造、能源與營造，不是純製造業。縣級無更細拆分。",
      values: field("goods")
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "主要穀物總產量（SCB SkordarL2 2024，公噸）。部分作物－縣為「..」抑制，縣合計不含抑制格，低於全國欄；差額不攤縣。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國欄"
    },
    {
      id: "svc", label: "服務生產比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "服務生產（G45-T98）占該縣 GRDP 比重（SCB 2024）。不含 OFMHIO 公共部門。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共部門比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      legend: "公共部門與 NPISH（OFMHIO）占該縣 GRDP 比重（SCB 2024）。",
      values: field("svcPublic")
    },
    {
      id: "unalloc", label: "未分行業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2024,
      legend: "未分行業（Y0114）占該縣 GRDP 比重（SCB 2024）。",
      values: field("unalloc")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該縣已列港口 2024 年貨運合計（Trafikanalys Tabell 21，公噸，含內河）。無已列港之縣為 0，不是無資料。全國約 167.35 Mt 見摘要，不攤進各縣。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "SCB 2024-12-31 年底人口。全國用刊上 Sweden 欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "人口 ÷ 陸域面積（人/km²）。本圖用 2024-12-31 人口與 2024-01-01 陸域面積算出。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "陸域面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2024,
      legend: "SCB 陸域面積（km²，2024-01-01）。全國用刊上 Sweden 欄。不含內陸大湖與領海水域。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "縣級 GRDP", group: "經濟",
      format: sekM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "縣級 GRDP（BRP），當期價，2024 年（SCB 區域帳戶，百萬瑞典克朗）。Extra-Regio 不入圖。不可用人口占比分攤全國。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GRDP", shareLabel: "占全國欄"
    },
    {
      id: "gdpPerCapita", label: "人均 GRDP", group: "經濟",
      format: sek,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "人均 GRDP，當期價，2024 年（SCB 刊上「千克朗」×1000，本圖以克朗顯示）。受通勤影響。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "縣",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 GRDP，2024）",
          parts: [
            { metric: "goods", color: "#A86A3C" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "svcPublic", color: "#706088" },
            { metric: "unalloc", color: "#8a8478" }
          ]
        },
        {
          type: "kv", title: "基本資料",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "陸域面積", metric: "areaKm2" },
            { label: "密度", metric: "density" },
            { label: "縣級 GRDP", metric: "grdp" },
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
          labels: { grdp: "GRDP", gdpPerCapita: "人均", goods: "商品生產", cereal: "穀物", portsCargo: "港口" }
        },
        {
          type: "kv", title: "全國摘要",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "陸域面積", metric: "areaKm2" },
            { label: "GRDP", metric: "grdp" },
            { label: "人均 GRDP", metric: "gdpPerCapita" },
            { label: "商品生產比重", metric: "goods" },
            { label: "穀物產量", metric: "cereal" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note", field: "portsNote",
          text: "全國港口貨運（含內河）約 " + (nat.swedenPortsMt != null ? nat.swedenPortsMt : "—") + " Mt；純海運約 " + (nat.swedenSeagoingMt != null ? nat.swedenSeagoingMt : "—") + " Mt（Trafikanalys 2024）。Extra-Regio " + (nat.extraRegio != null ? nat.extraRegio.toLocaleString("zh-Hant") : "—") + " 百萬克朗只在摘要。本圖已列十大港；其餘不攤進各縣。"
        }
      ]
    }
  };
})(window.MapKitPlace);
