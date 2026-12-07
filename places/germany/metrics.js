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
      legend: "生產業（B–E，不含營造）占該邦附加價值比重（VGRdL 2024 年暫定）。這是占附加價值的比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁（A）占該邦附加價值比重（VGRdL 2024 年暫定）。柏林刊上約 0.0%。這不是穀物公噸產量；分邦產量本版待補。",
      values: field("agri")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2024,
      legend: "營造業（F）占該邦附加價值比重（VGRdL 2024 年暫定）。",
      values: field("cons")
    },
    {
      id: "svc", label: "市場服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "市場服務占該邦附加價值比重＝（G–T 服務 − O–T 公共等）／總附加價值（VGRdL 2024 年暫定）。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共等服務比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      legend: "公共與其他服務（O–T）占該邦附加價值比重（VGRdL 2024 年暫定）。",
      values: field("svcPublic")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該邦已列海港 2024 年貨運合計（Destatis，公噸）。內陸無已列海港之邦為 0，不是無資料。全國海港 274.0 Mt 見摘要，不攤進各邦。",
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
      legend: "Destatis 31.12.2024 人口（Zensus 2022 基礎）。全國用刊上 Deutschland 欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "人口 ÷ 官方面積（人/km²）。這是本圖用官方人口與面積算出的密度；刊上亦有 je km² 欄可對照。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2024,
      legend: "Destatis 官方面積（km²，Gebietsstand 31.12.2024）。全國用刊上 Deutschland 欄。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "邦級 GDP", group: "經濟",
      format: eurM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "邦級 GDP，當期價，2024 年暫定（VGRdL，百萬歐元）。全國 4,328,970 百萬歐元。不可用人口占比分攤全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: eur,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "人均 GDP，當期價，2024 年暫定（VGRdL 刊上官方欄，歐元）。不是本圖用年底人口重算。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "邦",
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
            { metric: "grdp", label: "2024 年邦級 GDP（當期價，暫定）" },
            { metric: "gdpPerCapita", label: "2024 年人均 GDP（官方欄，暫定）" },
            { metric: "mfg", label: "工業比重（B–E）" },
            { metric: "agri" }, { metric: "svc" }, { metric: "svcPublic" }
          ]
        },
        {
          type: "stats", title: "人口與面積（31.12.2024）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2024，已列港）", compact: true,
          rows: [
            { metric: "portsCargo", label: "邦內已列海港合計", share: true }
          ]
        },
        { type: "note", text: "內陸邦若無已列海港，貨運為 0。機場旅客量本版待補。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（16 邦）",
          rows: [
            ["人口（31.12.2024）", people(nat.pop)],
            ["面積", km2(nat.areaKm2)],
            ["2024 年 GDP（當期價，暫定）", eurM(nat.grdp)],
            ["2024 年人均 GDP（官方）", eur(nat.gdpPerCapita)],
            ["2024 年本圖已列港貨運", tonne(nat.portsCargo)],
            ["2024 年全國海港貨運", (nat.germanySeaportsMt != null ? nat.germanySeaportsMt.toFixed(1) + " Mt" : "—")]
          ]
        },
        { type: "note", text: "未入圖港口噸數含在全國 274.0 Mt，不攤進各邦。農業色階是附加價值比重，不是穀物公噸產量。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
