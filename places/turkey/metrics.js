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
  function tryM(n) { return fmtInt(n) + " 百萬里拉"; }
  function tryPer(n) { return fmtInt(n) + " 里拉"; }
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
      legend: "工業占該省 GDP 比重。本版未匯入 TurkStat 省級 A10 機讀表，各省為無資料。全國摘要另列全國結構約數。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁占該省 GDP 比重。本版省級為無資料；不是穀物公噸產量。",
      values: field("agri")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "服務業占該省 GDP 比重。本版省級為無資料。",
      values: field("svc")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "省內已列港務局 2024 年貨運公噸（TÜRKLİM Top 10）。無已列港為 0，不是把全國噸數攤進各省。",
      values: field("portsCargo"),
      total: nat.portsCargo,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "TurkStat ADNKS，2024 年底常住／登記人口。81 省加總＝全國。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "人口 ÷ 本圖估算面積（人/km²）。面積不是 TurkStat 官方欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#efe8de", "#d9cbb8", "#b8a48c", "#8f7a60", "#5c4c3a"],
      year: 2024,
      legend: "本圖以 Natural Earth 省界幾何估算的面積（km²），不是官方面積。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖"
    },
    {
      id: "grdp", label: "省 GDP", group: "經濟",
      format: tryM,
      ramp: ["#e8f0f7", "#b7cfe3", "#6f9fc4", "#3a6f9a", "#1a4060"],
      year: 2024,
      classes: 5,
      legend: "TurkStat 2024 省級 GDP（當期價，百萬里拉）。不是用人口占比分攤全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: tryPer,
      ramp: ["#eaf6ef", "#c5e6d2", "#7fbf9a", "#3e8f62", "#1a5a38"],
      year: 2024,
      classes: 5,
      legend: "本圖用官方省 GDP÷2024 ADNKS 人口算出（里拉／人）。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    items: items,
    tooltip: ["pop", "grdp", "gdpPerCapita", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（省級本版待補）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "svc", color: "#4f7fa0" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2024 年省 GDP（當期價）" },
            { metric: "gdpPerCapita", label: "2024 年人均 GDP（本圖計算）" },
            { metric: "mfg", label: "工業比重" },
            { metric: "agri" }, { metric: "svc" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2024 年底／本圖估算）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積（估算）" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2024，已列港務局）", compact: true,
          rows: [
            { metric: "portsCargo", label: "省內已列港務局合計", share: true }
          ]
        },
        { type: "note", text: "無已列港務局之省，貨運為 0。機場旅客量本版待補。產業比重待匯入 TurkStat 省級 A10 表。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（81 省）",
          rows: [
            ["人口（2024 年底 ADNKS）", people(nat.pop)],
            ["面積（81 省估算加總）", km2(nat.areaKm2)],
            ["2024 年 GDP（當期價）", tryM(nat.grdp)],
            ["2024 年人均 GDP（本圖）", tryPer(nat.gdpPerCapita)],
            ["全國產業結構約數（農／工／服）", (nat.agri != null ? nat.agri.toFixed(1) + "% / " + nat.mfg.toFixed(1) + "% / " + nat.svc.toFixed(1) + "%" : "—")],
            ["2024 年本圖已列港貨運", tonne(nat.portsCargo)],
            ["2024 年全國港口貨運", (nat.nationalPortsMt != null ? nat.nationalPortsMt.toFixed(1) + " Mt" : "—")]
          ]
        },
        { type: "note", text: "全國港口差額與未入機的省級產業比重都不攤進各省。歐洲土耳其與安納托利亞按真實經緯入圖。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
