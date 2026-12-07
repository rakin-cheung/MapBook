/* 指標與檔案卡定義。需在 indicators.js、points.js 之後載入。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function pct(n) { return n.toFixed(1) + "%"; }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return n.toFixed(1) + " 人/km²"; }
  function km2(n) {
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " km²";
  }
  function tyDong(n) { return fmtInt(n) + " 億越盾"; }
  function vnd(n) { return fmtInt(n) + " 越盾"; }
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
      id: "mfg", label: "工業／製造業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      legend: "34 省級單位的 GRDP 產業比重（農／工／服）在《年鑑 2025》附錄未刊完整結構表，本版不編造，畫成無資料。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "產業",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "同上，農業占 GRDP 比重本版無官方 34 單位表。",
      values: field("agri")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e8eef6", "#c5d4e8", "#8aa4c8", "#4a6e9a", "#243f66"],
      year: 2024,
      legend: "同上，服務業占 GRDP 比重本版無官方 34 單位表。",
      values: field("svc")
    },
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people,
      ramp: ["#f2ebe0", "#e0d0b8", "#c4a882", "#9a7a4e", "#5c4528"],
      classes: 5,
      year: 2025,
      legend: "2025 年平均人口（年鑑附錄表 5／表 6，初步）。不是戶籍時點人口。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f2ebe0", "#e0d0b8", "#c4a882", "#9a7a4e", "#5c4528"],
      classes: 5,
      year: 2025,
      legend: "本圖用 2025 年平均人口 ÷ 官方陸域面積。面積時點 2024-12-31。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "陸域面積", group: "人口",
      format: km2,
      ramp: ["#f2ebe0", "#e0d0b8", "#c4a882", "#9a7a4e", "#5c4528"],
      year: 2024,
      legend: "年鑑附錄表 5：陸域面積（2024-12-31，依農業與環境部決定）。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GRDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: tyDong,
      ramp: ["#eef1f6", "#cfd8e6", "#9aaec8", "#5f7aa0", "#2f4566"],
      classes: 5,
      year: 2024,
      legend: "地區 GRDP（億越盾）：年鑑附錄表 43 的 2024 年初步人均（百萬越盾）× 表 6 的 2024 年平均人口重建。不是按人口分攤全國 GDP。34 省加總與全國重建值之差只在摘要。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GRDP", shareLabel: "占全國重建"
    },
    {
      id: "gdpPerCapita", label: "人均 GRDP", group: "經濟",
      format: vnd,
      ramp: ["#eef6f0", "#cfe6d6", "#9ac8aa", "#5f9a70", "#2f6640"],
      classes: 5,
      year: 2024,
      legend: "年鑑附錄表 43：GRDP 人均，2024 年初步（刊上為百萬越盾／人，本圖換成越盾）。2025 年估計只在全國摘要。",
      values: field("gdpPerCapita")
    },
    {
      id: "rice", label: "稻米產量", group: "農糧", btnIcon: "btn-layer-resources",
      format: tonne,
      ramp: ["#f4f0e4", "#e2d7b4", "#c4b078", "#9a8648", "#5c4e24"],
      classes: 5,
      year: 2024,
      legend: "年鑑附錄表 79：全年稻米產量（公噸，2024）。",
      values: field("rice"),
      total: nat.rice, qtyLabel: "稻米", shareLabel: "占全國"
    },
    {
      id: "freight", label: "貨運量（省域）", group: "物流",
      format: tonne,
      ramp: ["#eef2f6", "#d0dae6", "#9aadc4", "#5f7a96", "#2f4458"],
      classes: 5,
      year: 2024,
      legend: "年鑑附錄表 134：省域貨運量（公噸），不含中央國企。這不是海港吞吐量。",
      values: field("freight"),
      total: nat.freight, qtyLabel: "貨運", shareLabel: "占全國"
    },
    {
      id: "portsCargo", label: "已列港貨運", group: "港口",
      format: tonne,
      ramp: ["#eef2f6", "#d0dae6", "#9aadc4", "#5f7a96", "#2f4458"],
      classes: 5,
      year: 2024,
      legend: "本圖已列港口貨運歸入所在省／市；無已列港的省為 0。全國海事系統約 864.4 Mt 與已列港口徑不同，差額不攤省。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "已列港", shareLabel: "占已列"
    }
  ];

  P.metrics = {
    regionNoun: "省／市",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "rice", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "rice", "freight", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "kv", title: "基本資料",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "陸域面積", metric: "areaKm2" },
            { label: "密度", metric: "density" },
            { label: "地區 GRDP", metric: "grdp" },
            { label: "人均 GRDP", metric: "gdpPerCapita" },
            { label: "稻米產量", metric: "rice" },
            { label: "省域貨運", metric: "freight" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note",
          text: "產業比重（農／工／服）本版無 34 單位官方表，不編造。"
        }
      ],
      national: [
        {
          type: "ranking", title: "排行榜",
          metrics: ["pop", "grdp", "gdpPerCapita", "rice", "portsCargo"],
          top: 5,
          labels: { grdp: "GRDP", gdpPerCapita: "人均", rice: "稻米", portsCargo: "港口" }
        },
        {
          type: "kv", title: "全國摘要",
          rows: [
            { label: "人口（2025 平均）", metric: "pop" },
            { label: "陸域面積", metric: "areaKm2" },
            { label: "GRDP（2024 重建）", metric: "grdp" },
            { label: "人均 GRDP（2024）", metric: "gdpPerCapita" },
            { label: "稻米（2024）", metric: "rice" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note", field: "portsNote",
          text: "單位：2025-07-01 起 34 省級。全國海港系統約 " + (nat.vmaPortsMt != null ? nat.vmaPortsMt : "—") + " Mt（2024）。本圖已列港合計 " + (nat.portsCargo != null ? fmtInt(nat.portsCargo) : "—") + " 公噸；差額與其他港不攤省。GRDP 全國重建與 34 省加總差額約 " + (nat.grdpResidual != null ? fmtInt(nat.grdpResidual) : "—") + " 億越盾，只在摘要。產業比重本版無 34 單位官方表。"
        }
      ]
    }
  };
})(window.MapKitPlace);
