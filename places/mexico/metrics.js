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
  function mxnM(n) { return fmtInt(n) + " 百萬披索"; }
  function mxn(n) { return fmtInt(n) + " 披索"; }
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
      id: "mfg", label: "製造業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2023,
      legend: "製造業（SCIAN 31–33）占該實體 VAB（初＋二＋三級活動合計，2018 年固定價）比重（INEGI PIBE 開放資料 2023 初步）。這是結構比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "初級活動比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2023,
      legend: "初級活動（Actividades primarias）占 VAB（初＋二＋三）比重（INEGI PIBE 開放資料 2023 初步，2018 年固定價）。這不是穀物公噸產量；分州產量本版待補。",
      values: field("agri")
    },
    {
      id: "sec", label: "二級活動比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2023,
      legend: "二級活動（Actividades secundarias，含製造、營造、礦業等）占 VAB 比重（INEGI PIBE 2023 初步）。",
      values: field("sec")
    },
    {
      id: "svc", label: "三級活動比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2023,
      legend: "三級活動（Actividades terciarias）占 VAB 比重（INEGI PIBE 2023 初步）。",
      values: field("svc")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該實體已列主要港 2024 年商業貨運合計（SEMAR，公噸）。無已列港實體為 0，不是無資料。全國商業港 169.8 Mt 見摘要，不攤進各區。",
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
      legend: "INEGI 抽樣普查間調查 2025（EIC 2025）《Panorama sociodemográfico》，參考時點 2025-10-15。全國用全國欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2025,
      legend: "人口 ÷ 《Panorama》領土表面積（人/km²）。這是本圖計算，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "領土面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2025,
      legend: "INEGI EIC 2025《Panorama》領土表 Superficie total (km²)。全國 1,957,193.7 km²。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "州／實體 GDP", group: "經濟",
      format: mxnM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "PIB a precios de mercado，2018 年固定價（百萬披索），INEGI PIBE 2024（2025-12-05 公報 Cuadro 1；原表為 miles de millones，本圖×1000）。全國 25,365,000。不可用人口占比分攤全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: mxn,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "人均 GDP＝2024 年實體 GDP（2018 年固定價）×1e6 ÷ 2025-10-15 人口（本圖計算，披索）。不是另刊人均欄；人口與 GDP 年份不同。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "州／實體",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（初／二／三級占 VAB，2023 初步）",
          parts: [
            { metric: "agri", color: "#5f9a5a" },
            { metric: "sec", color: "#8a8478" },
            { metric: "svc", color: "#4f7fa0" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2024 年 GDP（2018 年固定價）" },
            { metric: "gdpPerCapita", label: "人均 GDP（本圖計算）" },
            { metric: "mfg", label: "製造業比重" },
            { metric: "agri" }, { metric: "sec" }, { metric: "svc" }
          ]
        },
        {
          type: "stats", title: "人口與領土（2025-10-15／Panorama）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "領土面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2024，已列港）", compact: true,
          rows: [
            { metric: "portsCargo", label: "區內已列港合計", share: true }
          ]
        },
        { type: "note", text: "無已列港的實體貨運為 0。機場旅客量本版待補。產業比重為 2023 初步 VAB；GDP 規模為 2024 年固定價。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（31 州＋墨西哥城）",
          rows: [
            ["人口（2025-10-15，EIC）", people(nat.pop)],
            ["領土面積（Panorama）", km2(nat.areaKm2)],
            ["2024 年 GDP（2018 年固定價）", mxnM(nat.grdp)],
            ["2024 年 GDP（當期價，全國欄）", mxnM(33506847)],
            ["2024 年人均 GDP（固定價／本圖）", mxn(nat.gdpPerCapita)],
            ["2024 年本圖已列港貨運", tonne(nat.portsCargo)],
            ["2024 年全國商業港貨運", tonne(nat.nationalPortsCommercial || 0)]
          ]
        },
        { type: "note", text: "固定價全國 25,365（千億）與 32 區加總 25,366 差 1，未調整各區。當期價全國欄不攤進各區。農糧色階是 VAB 比重，不是穀物公噸。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
