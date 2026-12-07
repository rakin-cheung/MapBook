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
  function idrMiliar(n) { return fmtInt(n) + " 十億盾"; }
  function idrJuta(n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 百萬盾/人"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function teu(n) { return fmtInt(n) + " TEU"; }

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
      year: 2024,
      legend: "製造業占該省當期價 PDRB 比重。本版各省無官方分省表，全部為無資料（斜線）。全國製造業占 GDP 見摘要（世界銀行 2025）。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁占該省當期價 PDRB 比重。本版各省無資料。全國農林漁占 GDP 見摘要（世界銀行 2025）。不是穀物公噸產量。",
      values: field("agri")
    },
    {
      id: "mining", label: "礦業比重", group: "產業",
      format: pct,
      ramp: ["#efe8de", "#d8c4a8", "#b89268", "#8a6840", "#4e3a22"],
      year: 2024,
      legend: "礦業占該省當期價 PDRB 比重。本版各省無資料。",
      values: field("mining")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2024,
      legend: "營造業占該省當期價 PDRB 比重。本版各省無資料。",
      values: field("cons")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "服務業占該省當期價 PDRB 比重。本版各省無資料。全國服務業占 GDP 見摘要（世界銀行 2025）。",
      values: field("svc")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "省內已列港貨運公噸。本版分港噸位待官方表，各省為無資料。全國貨櫃 TEU 見摘要（世界銀行 2024）。",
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
      legend: "Kemendagri Dukcapil 2024-06-30 行政登記人口。全國為 38 省加總。不是 BPS 年中推估。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占本圖 38 省"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "人口 ÷ RBI 溶解幾何陸地面積（人/km²）。這是本圖計算，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "陸地面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2023,
      legend: "RBI 1:50k 縣市界溶解後的幾何陸地面積（km²，示意）。不是官方地籍面積欄。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖 38 省"
    },
    {
      id: "grdp", label: "省別 PDRB", group: "經濟",
      format: idrMiliar,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "地區生產總值當期價（十億盾），BPS 2024 省別帳戶（經 Databoks 轉述核對）。不可用人口占比分攤全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "PDRB", shareLabel: "占本圖 38 省加總"
    },
    {
      id: "gdpPerCapita", label: "人均 PDRB", group: "經濟",
      format: idrJuta,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "人均＝2024 年省別 PDRB（十億盾）×1,000 ÷ 2024-06-30 行政登記人口（百萬盾／人，本圖計算）。不是另刊人均欄；人口口徑是 Dukcapil，不是 BPS。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "省",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占當期價 PDRB）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "mining", color: "#8a6840" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "cons", color: "#8a8478" },
            { metric: "svc", color: "#4f7fa0" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2024 年 PDRB（當期價）" },
            { metric: "gdpPerCapita", label: "人均 PDRB（本圖計算）" },
            { metric: "mfg", label: "製造業比重" },
            { metric: "agri" }, { metric: "svc" }
          ]
        },
        {
          type: "stats", title: "人口與陸地（2024-06-30／RBI 幾何）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "陸地面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（分港待補）", compact: true,
          rows: [
            { metric: "portsCargo", label: "省內已列港合計", share: true }
          ]
        },
        { type: "note", text: "產業與港口色階本版各省為無資料。機場旅客量待補。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（本圖 38 省）",
          rows: [
            ["人口（2024-06-30，38 省加總）", people(nat.pop)],
            ["陸地面積（RBI 幾何示意）", km2(nat.areaKm2)],
            ["2024 年省別 PDRB 加總（當期價）", idrMiliar(nat.grdp)],
            ["2024 年人均 PDRB（本圖以 38 省人口計）", idrJuta(nat.gdpPerCapita)],
            ["全國農林漁占 GDP（世界銀行 2025）", pct(nat.agri)],
            ["全國工業占 GDP（世界銀行 2025）", pct(nat.ind)],
            ["全國製造業占 GDP（世界銀行 2025）", pct(nat.mfg)],
            ["全國服務業占 GDP（世界銀行 2025）", pct(nat.svc)],
            ["全國貨櫃吞吐量（世界銀行 2024）", teu(nat.teu)]
          ]
        },
        { type: "note", text: "38 省 PDRB 加總不一定等於國民帳戶 GDP；差額不攤。產業分省與分港噸位本版待補。全國產業／TEU 不可套到各省。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
