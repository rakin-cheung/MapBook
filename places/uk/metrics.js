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
  function gbpM(n) { return fmtInt(n) + " 百萬英鎊"; }
  function gbp(n) { return "£" + fmtInt(n); }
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
      year: 2024,
      legend: "製造業（SIC C 10–33）占該區 GVA 比重（ONS Table 1c，2024 年當期價）。這是占 GVA 的比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁（SIC A）占該區 GVA 比重（ONS 2024）。倫敦刊上約 0.0%。這不是穀物公噸產量。",
      values: field("agri")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2024,
      legend: "營造業（SIC F）占該區 GVA 比重（ONS 2024）。",
      values: field("cons")
    },
    {
      id: "svc", label: "市場服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "服務業 G–T 扣除公共行政／教育／衛生（O+P+Q）後占該區 GVA 比重（ONS 2024）。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共行政等比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      legend: "公共行政、教育、衛生與社福（SIC O+P+Q）占該區 GVA 比重（ONS 2024）。",
      values: field("svcPublic")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該區已列海港 2024 年雙向貨運合計（DfT PORT0101，公噸）。內陸無海港區為 0，不是無資料。全國主要港口 421.0 Mt 見摘要。",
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
      legend: "ONS 區域帳戶用居民人口（Table 6，2024）。全國英國與本圖 12 區加總相同（不含皇屬地）。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占本圖 12 區"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "居民人口 ÷ ONS ITL1 BGC 面積（人/km²）。這是本圖用官方人口與界線面積算出的密度，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2021,
      legend: "ONS Open Geography ITL1（January 2021）BGC Shape__Area（EPSG:27700）換算 km²。全國為 12 區加總。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖 12 區加總"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟",
      format: gbpM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "區域 GDP，當期市場價格，2024 年暫定（ONS Table 5，百萬英鎊）。12 區合計 2,858,867 百萬英鎊。不可用人口占比分攤含 Extra-Regio 的全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占本圖 12 區總額"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: gbp,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "人均 GDP，當期市場價格，2024 年暫定（ONS Table 7 官方欄）。職場所在地 GDP ÷ 居民人口，通勤區（如倫敦）會偏高。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "區",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 GVA，2024）",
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
            { metric: "mfg", label: "製造業比重" },
            { metric: "agri" }, { metric: "svc" }, { metric: "svcPublic" }
          ]
        },
        {
          type: "stats", title: "人口與面積（人口 2024；面積 ITL1 2021 界）", compact: true,
          rows: [
            { metric: "pop", label: "居民人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2024，本圖已列港）", compact: true,
          rows: [
            { metric: "portsCargo", label: "區內已列港雙向合計", share: true }
          ]
        },
        { type: "note", text: "內陸區若無已列海港，貨運為 0。機場旅客量本版待補。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "本圖 12 個 ITL1",
          rows: [
            ["居民人口（2024）", people(nat.pop)],
            ["面積（12 區加總）", km2(nat.areaKm2)],
            ["2024 年 GDP（當期價，暫定）", gbpM(nat.grdp)],
            ["2024 年人均 GDP（12 區加總推算）", gbp(nat.gdpPerCapita)],
            ["2024 年已列港貨運加總", tonne(nat.portsCargo)]
          ]
        },
        {
          type: "kv", title: "全國口徑（含 Extra-Regio，未攤入圖上各區）",
          rows: [
            ["2024 年英國 GDP（含 Extra-Regio，暫定）", nat.ukInclExtraGdp != null ? gbpM(nat.ukInclExtraGdp) : "—"],
            ["其中 Extra-Regio", nat.extraRegioGdp != null ? gbpM(nat.extraRegioGdp) : "—"],
            ["2024 年英國人均 GDP（官方）", nat.ukGdpPerCapita != null ? gbp(nat.ukGdpPerCapita) : "—"],
            ["2024 年全國主要港口貨運", nat.ukMajorPortsMt != null ? nat.ukMajorPortsMt.toFixed(1) + " Mt" : "—"]
          ]
        },
        { type: "note", text: "Extra-Regio、皇屬地與海外領土不攤進圖上 12 區。農業色階是 GVA 比重，不是分區穀物公噸產量。蘇格蘭用 ONS ITL1，不與蘇格蘭政府另刊 GDP 混算。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
