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
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 0 }) + " km²";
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
      id: "mfg", label: "工業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      legend: "工業（製造業、採礦及其他）占該區附加價值比重（Insee 2024 年暫定）。這是占附加價值的比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農業、林業與漁業占該區附加價值比重（Insee 2024 年暫定）。法蘭西島刊上為 0.0%。這不是穀物公噸產量；Agreste 分區產量本版待補。",
      values: field("agri")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2024,
      legend: "營造業占該區附加價值比重（Insee 2024 年暫定）。",
      values: field("cons")
    },
    {
      id: "svc", label: "主要市場服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "主要市場服務占該區附加價值比重（Insee 2024 年暫定）。不含公共行政／教育／衛生／社福。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共行政等比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      legend: "公共行政、國防、教育、衛生與社福占該區附加價值比重（Insee 2024 年暫定）。",
      values: field("svcPublic")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該區海港 2024 年進出貨運合計（SDES，公噸，含 tare）。內陸無海港大區為 0，不是無資料。全國法國（含海外）325.5 Mt 見摘要，不攤進各區。",
      values: field("portsCargo"),
      total: pts.nationalTotal,
      shareLabel: "占本圖本土已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2026,
      classes: 5,
      legend: "Décret 2025-1362 認證的人口市鎮數（自 2026-01-01 適用）。全國本土用刊上 Métropole 欄。不含海外省。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占本土 13 區"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2026,
      legend: "法定人口 ÷ 官方面積（人/km²）。這是本圖用官方人口與面積算出的密度，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2026,
      legend: "Insee 區域通行官方面積（km²）。全國為本圖 13 區加總，不含海外省。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖 13 區加總"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟",
      format: eurM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "區域 GDP，當期價，2024 年暫定（Insee，百萬歐元）。全國本土總額 2,862,998 百萬歐元。不可用人口占比分攤全國（含海外）GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占本土 13 區總額"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: eur,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "人均 GDP，當期價，2024 年暫定（Insee 刊上官方欄，歐元）。不是本圖用法定人口重算；法定人口與帳戶用人口估計不是同一套。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "大區",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占附加價值，2024 暫定）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "cons", color: "#8a8478" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "svcPublic", color: "#706088" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2024 年地區 GDP（當期價，暫定）" },
            { metric: "gdpPerCapita", label: "2024 年人均 GDP（官方欄，暫定）" },
            { metric: "mfg", label: "工業比重" },
            { metric: "agri" }, { metric: "svc" }, { metric: "svcPublic" }
          ]
        },
        {
          type: "stats", title: "人口與面積（法定人口自 2026-01-01；面積 Insee）", compact: true,
          rows: [
            { metric: "pop", label: "人口市鎮數", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2024）", compact: true,
          rows: [
            { metric: "portsCargo", label: "區內海港進出合計", share: true }
          ]
        },
        { type: "note", text: "內陸大區若無海港，貨運為 0。機場旅客量本版待補。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "本土 13 區（本圖範圍）",
          rows: [
            ["法定人口（市鎮數，自 2026-01-01）", people(nat.pop)],
            ["面積（13 區加總）", km2(nat.areaKm2)],
            ["2024 年 GDP（當期價，暫定）", eurM(nat.grdp)],
            ["2024 年人均 GDP（本土，官方）", eur(nat.gdpPerCapita)],
            ["2024 年本土海港貨運（本圖已列港加總）", tonne(nat.portsCargo)]
          ]
        },
        {
          type: "kv", title: "全國口徑（含海外，未入圖）",
          rows: [
            ["2024 年法國 GDP（含 Saint-Martin，暫定）", nat.franceInclOverseasGdp != null ? eurM(nat.franceInclOverseasGdp) : "—"],
            ["2024 年全國海運貨運（含海外、不含 Mayotte）", nat.franceInclOverseasPortsMt != null ? nat.franceInclOverseasPortsMt.toFixed(1) + " Mt" : "—"]
          ]
        },
        { type: "note", text: "海外省 GDP 與貨運不攤進圖上 13 區。Mayotte 2024 年區域 GDP 刊上為 nd。農業色階是附加價值比重，不是 Agreste 穀物公噸產量。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
