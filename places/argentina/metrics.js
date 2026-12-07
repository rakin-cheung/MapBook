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
  function arsM(n) { return fmtInt(n) + " 百萬披索（2004 年價）"; }
  function ars(n) { return fmtInt(n) + " 披索（2004 年價）"; }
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
      year: 2024,
      legend: "工業（含採礦、製造、公用事業與營造）占該管轄區 2024 年固定價 VAB 比重（CEPAL base 2004，（2）初步）。這是結構比重，不是就業結構；也不是僅製造業。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁占 VAB 比重（CEPAL 2024（2））。這不是穀物公噸產量；分省產量本版待補。",
      values: field("agri")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "服務（不含公共行政、公教衛）占 VAB 比重（CEPAL 2024（2））。",
      values: field("svc")
    },
    {
      id: "gov", label: "公共行政比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      legend: "公共行政、防衛、公教衛與義務社會安全占 VAB 比重（CEPAL 2024（2））。",
      values: field("gov")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該省／市非貨櫃貨運合計（公噸；SSPYMM 2024）。無表列貨運為 0，不是無資料。全國非貨櫃約見摘要，不攤進各省。不含貨櫃 TEU。",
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
      legend: "INDEC 2024 年 7 月 1 日管轄區人口估計。全國用全國欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "人口 ÷ 本圖所用面積（人/km²）。火地島面積僅 Isla Grande。這是本圖計算。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2020,
      legend: "IGN 官方面積（km²）。火地島為 Isla Grande 20,698；南極與南大西洋島嶼不入本圖。全國大陸面積見摘要。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖全國欄"
    },
    {
      id: "grdp", label: "省／市 VAB", group: "經濟",
      format: arsM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "CEPAL 2024（2）初步：2004 年固定價基本價格 VAB（百萬披索）。24 單位加總為已分配全國；「未分配」殘差不攤入。不是各省自編 PBG 當期價。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "VAB", shareLabel: "占已分配全國"
    },
    {
      id: "gdpPerCapita", label: "人均 VAB", group: "經濟",
      format: ars,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "該區 2024 年固定價 VAB ÷ 2024-07-01 人口（披索，2004 年價）。本圖計算。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "省／市",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 VAB，2024）",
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
            { metric: "grdp", label: "2024 年 VAB（2004 年價）" },
            { metric: "gdpPerCapita", label: "人均 VAB（本圖）" },
            { metric: "mfg", label: "工業比重（2024）" },
            { metric: "agri" }, { metric: "svc" }, { metric: "gov" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2024-07-01／IGN）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2024，非貨櫃）", compact: true,
          rows: [
            { metric: "portsCargo", label: "省／市非貨櫃合計", share: true }
          ]
        },
        { type: "note", text: "無表列非貨櫃貨運的省為 0。機場旅客量本版待補。工業比重是廣義工業 VAB。馬爾維納斯／福克蘭不在可選區內。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（23 省＋CABA）",
          rows: [
            ["人口（2024-07-01）", people(nat.pop)],
            ["大陸面積（IGN，不含南極／南大西洋島）", km2(nat.areaKm2)],
            ["2024 年已分配 VAB（2004 年價）", arsM(nat.grdp)],
            ["2024 年「未分配」殘差（不攤入）", (nat.noDistribuido != null ? arsM(nat.noDistribuido) : "—")],
            ["2024 年人均 VAB（已分配／人口）", ars(nat.gdpPerCapita)],
            ["2024 年本圖已列港非貨櫃", tonne(nat.portsCargo)],
            ["2024 年全國非貨櫃貨運", (nat.nationalNcMt != null ? nat.nationalNcMt.toFixed(1) + " Mt" : "—")]
          ]
        },
        { type: "note", text: "VAB 來自 CEPAL 2024（2）初步；24 單位加總為已分配全國，「No distribuido」不攤入。港口為非貨櫃公噸。農糧色階是 VAB 比重，不是穀物公噸產量。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
