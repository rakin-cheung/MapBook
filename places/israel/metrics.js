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
  function nis(n) { return fmtInt(n) + " 謝克爾／月"; }
  function jobs(n) { return fmtInt(n) + " 職"; }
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
      year: null,
      legend: "分區製造業占附加價值比重本版待補（CBS 不編分區 GDP／GVA 產業表）。全國產業結構見摘要；地圖顯示無資料。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: null,
      legend: "分區農林漁比重／穀物產量本版待補。全國農林漁约占 GDP 1.3%（WDI 2024）只寫在摘要。",
      values: field("agri")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2023,
      legend: "該區已列港 2023 年貨運合計（ASPA 經公開報導轉引，公噸）。無已列港之區為 0，不是無資料。全國已列三港合計見摘要。",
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
      legend: "CBS 表 2.17：2023-12-31 各區總人口（含外國人）。可選 6 區加總 9,410,100；全國 9,914,700 的差額是「猶太與撒瑪利亞地區」，只寫摘要。",
      values: field("pop"),
      total: 9410100, qtyLabel: "人口", shareLabel: "占可選 6 區"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2023,
      legend: "2023-12-31 人口 ÷ CBS 官方面積（人/km²）。這是本圖計算。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2022,
      legend: "CBS 地理年鑑表 1.1（2022）官方面積（km²）。全國陸地 21,643。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占陸地"
    },
    {
      id: "avgGrossIncome", label: "受雇者月毛收入（平均）", group: "經濟",
      format: nis,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2021,
      classes: 5,
      legend: "CBS HES 2021 Table 8：按居住區的受雇者月毛收入平均（謝克爾）。全國 10,928。這是收入水準，不是地區 GDP，也不可加總成全國 GDP。",
      values: field("avgGrossIncome")
    },
    {
      id: "medGrossIncome", label: "受雇者月毛收入（中位數）", group: "經濟",
      format: nis,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2021,
      classes: 5,
      legend: "CBS HES 2021 Table 8：按居住區的受雇者月毛收入中位數（謝克爾）。全國 8,135。",
      values: field("medGrossIncome")
    },
    {
      id: "employeeJobs", label: "受雇職位數", group: "經濟",
      format: jobs,
      ramp: ["#e8eef6", "#c0d0e4", "#7f9fc4", "#4f6fa0", "#2a4068"],
      year: 2024,
      classes: 5,
      legend: "CBS 雇主人口統計 2024：按工作地的受雇職位數。全國 4,321.5 千；「猶太與撒瑪利亞」127.6 千只寫摘要。這不是 GDP。",
      values: field("employeeJobs"),
      total: 4193900, qtyLabel: "職缺", shareLabel: "占可選 6 區"
    }
  ];

  P.metrics = {
    regionNoun: "統計區",
    tooltip: ["pop", "density", "avgGrossIncome", "employeeJobs", "portsCargo"],
    compare: ["pop", "avgGrossIncome", "employeeJobs", "portsCargo", "density"],
    items: items,
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { metric: "avgGrossIncome", label: "受雇者月毛收入平均（2021）" },
            { metric: "medGrossIncome", label: "受雇者月毛收入中位數（2021）" },
            { metric: "employeeJobs", label: "受雇職位數（2024，工作地）", share: true },
            { metric: "portsCargo", label: "已列港貨運（2023）", share: true }
          ]
        },
        {
          type: "stats", title: "人口與面積（2023／2022）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "官方面積" }
          ]
        },
        { type: "note", text: "分區產業比重本版無資料。這不是 GDP；全國 GDP 人均見全國摘要。東耶路撒冷／戈蘭高地落在對應官方區內，爭端見說明。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "avgGrossIncome", "employeeJobs", "portsCargo"],
          top: 6
        },
        {
          type: "kv", title: "全國（本圖 6 統計區＋摘要列）",
          rows: [
            ["人口（2023-12-31，全國）", people(nat.pop)],
            ["可選 6 區人口加總", people(9410100)],
            ["猶太與撒瑪利亞地區人口（摘要列）", people(nat.judeaSamariaPop)],
            ["陸地官方面積", km2(nat.areaKm2)],
            ["2023 全國 GDP 人均（CBS，僅摘要）", fmtInt(nat.gdpPerCapitaNis) + " 謝克爾"],
            ["2021 受雇者月毛收入平均／中位數", nis(nat.avgGrossIncome) + "／" + nis(nat.medGrossIncome)],
            ["2024 受雇職位數（全國）", jobs(nat.employeeJobs)],
            ["其中猶太與撒瑪利亞（摘要列）", jobs(nat.judeaSamariaJobs)],
            ["2024 農林漁占 GDP（WDI，全國）", pct(nat.agriShareGdpWb)],
            ["2023 本圖已列三港貨運", tonne(nat.portsCargo)]
          ]
        },
        { type: "note", text: "爭端說明：以色列在官方統計與行政中納入東耶路撒冷、戈蘭高地，並另列「猶太與撒瑪利亞地區」以色列定居點；相關地區地位有國際爭議；本圖只呈現統計與資料來源範圍，不作主權或政治地位認定。「猶太與撒瑪利亞」數列不攤進其他區。全國 GDP 不按人口分攤到 6 區。加薩不列為可選以色列區。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
