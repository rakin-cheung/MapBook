/* 指標與檔案卡定義：把本地原始資料轉成引擎通用格式。
   需在 indicators.js、points.js、airports.js 之後載入。 */
window.MapKitPlace = window.MapKitPlace || {};
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var pts = P.points || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};

  function fmtInt(n) {
    if (n == null || isNaN(n)) return "—";
    return Math.round(n).toLocaleString("zh-Hant");
  }
  function people(n) { return fmtInt(n) + " 人"; }
  function km2(n) { return fmtInt(n) + " km²"; }
  function dens(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 人/km²"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function pct(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10) + "%"; }
  function ghsBn(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 億塞地（GH¢ bn）"; }
  function usdBn(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 億美元"; }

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
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-pop",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2021,
      classes: 5,
      legend: "GSS 2021 人口與住房普查 Table 5.18 常住人口。16 區加總等於全國欄，差額 0。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2021,
      legend: "普查人口 ÷ 普查面積（人/km²）。這是本圖用 Table 5.18 兩欄相除，與刊載密度欄一致口徑。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2021,
      legend: "GSS 2021 PHC Table 5.18 面積（km²）。16 區加總等於全國欄 238,533 km²。不是本圖多邊形等積推估。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GDP（待公布）", group: "經濟", btnIcon: "btn-layer-gdp",
      format: function () { return "無資料"; },
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: null,
      classes: 5,
      legend: "GSS 尚無已公布的 16 區 GDP／GVA（官方說明約於 2026 年重基後才編）。不把舊 10 區表拆到新區，也不按人口分攤全國 GDP。全國名目 GDP 見摘要。",
      values: field("grdp")
    },
    {
      id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: null,
      legend: "尚無官方 16 區 GVA 產業比重可再散布表，各區為無資料。",
      values: field("goods")
    },
    {
      id: "maize", label: "玉米產量", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 5,
      legend: "MoFA Facts & Figures 2024 只刊載玉米「前五區」而非完整 16 區表；各區色階為無資料。全國 2024* 玉米見摘要，不攤區。",
      values: field("maize"),
      total: nat.maize, qtyLabel: "產量", shareLabel: "占全國刊載"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口", btnIcon: "btn-layer-port",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      classes: 5,
      legend: "該區已列 GPHA 港貨運合計（公噸；Tema＋Takoradi 2024）。無已列港為 0，不是無資料。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    }
  ];

  P.metrics = {
    regionNoun: "區",
    tooltip: ["pop", "density", "portsCargo", "areaKm2"],
    compare: ["pop", "portsCargo", "density", "areaKm2"],
    items: items,
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { metric: "pop", label: "人口（2021 普查）", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" },
            { metric: "grdp", label: "地區 GDP" },
            { metric: "goods", label: "商品生產比重" },
            { metric: "maize", label: "玉米產量" },
            { metric: "portsCargo", label: "已列港貨運（2024）", share: true }
          ]
        },
        {
          type: "note",
          text: "地區 GDP 與產業／玉米分區表本版無資料。無已列港的區貨運為 0。機場旅客量待補。"
        }
      ],
      national: [
        {
          type: "ranking",
          title: "排行榜",
          metrics: ["pop", "portsCargo", "density", "areaKm2"],
          top: 5,
          labels: { pop: "人口", portsCargo: "港口", density: "密度", areaKm2: "面積" }
        },
        {
          type: "kv",
          title: "全國摘要（本圖 16 區）",
          rows: [
            { label: "人口（2021 普查）", metric: "pop" },
            { label: "面積（Table 5.18）", metric: "areaKm2" },
            { label: "已列港貨運（2024）", metric: "portsCargo" },
            { label: "全國玉米（2024*）", metric: "maize" }
          ]
        },
        {
          type: "note",
          text: "全國名目 GDP：GSS 2024 修訂 " + ghsBn(nat.gdp2024GhsBn) +
            "；2025 暫定 " + ghsBn(nat.gdp2025GhsBn) + "（約 " + usdBn(nat.gdp2025UsdBn) +
            "）。地區 GDP 待公布，不攤區。人口／面積／已列港差額均為 0。" +
            (nat.cocoaNote ? (" " + nat.cocoaNote) : "")
        }
      ]
    }
  };
})(window.MapKitPlace);
