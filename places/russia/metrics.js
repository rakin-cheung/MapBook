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
  function rubM(n) { return fmtInt(n) + " 百萬盧布"; }
  function rub(n) { return fmtInt(n) + " 盧布"; }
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
      legend: "生產業（B–E）占該主體 GRP 比重（Rosstat／EMISS 61497，2024 年當期價）。這是占 GRP 的比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁（A）占該主體 GRP 比重（2024）。這不是穀物公噸產量；分主體產量本版待補。",
      values: field("agri")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2024,
      legend: "營造業（F）占該主體 GRP 比重（2024）。",
      values: field("cons")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "服務業（G–T）占該主體 GRP 比重（2024）。",
      values: field("svc")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "主體已列海港貨運本版待補；目前為 0，不是無資料斜線，也不是把全國噸數攤進各主體。可開港口圖層看位置。",
      values: field("portsCargo"),
      total: 0,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "Rosstat／EMISS 61751，2024-01-01 常住人口。全國用「未計入新主體」欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "人口 ÷ 主體面積（人/km²）。本圖用官方人口與面積算出。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2024,
      legend: "Rosstat 年鑑口径主體面積（km²）。全國為本圖 84 主體加總。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GRP", group: "經濟",
      format: rubM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "地區總生產（ВРП），當期價，2024（Rosstat／EMISS 61497，百萬盧布）。全國用「未計入新主體」列。不可用人口占比分攤。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GRP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GRP", group: "經濟",
      format: rub,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "人均 GRP＝官方 GRP（盧布）÷ 2024-01-01 人口。這是本圖派生值，不是另刊官方人均欄。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "主體",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 GRP，2024）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "cons", color: "#8a8478" },
            { metric: "svc", color: "#4f7fa0" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2024 年地區 GRP（當期價）" },
            { metric: "gdpPerCapita", label: "2024 年人均 GRP（本圖派生）" },
            { metric: "mfg", label: "工業比重（B–E）" },
            { metric: "agri" }, { metric: "svc" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2024-01-01）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（待補）", compact: true,
          rows: [
            { metric: "portsCargo", label: "主體內已列海港合計", share: true }
          ]
        },
        { type: "note", text: "若此區標「爭議」，見卡片說明。港口噸數與機場旅客量本版待補。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（未計入新主體；本圖 84 主體）",
          rows: [
            ["人口（2024-01-01）", people(nat.pop)],
            ["面積（本圖加總）", km2(nat.areaKm2)],
            ["2024 年 GRP 合計（當期價）", rubM(nat.grdp)],
            ["2024 年人均 GRP（本圖派生）", rub(nat.gdpPerCapita)],
            ["港口貨運", "待補"]
          ]
        },
        { type: "note", text: "全國人口與 GRP 用「未計入新主體」列。爭議區（克里米亞、塞瓦斯托波爾）有帳戶但已標明。頓涅茨克等四區不入圖。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
