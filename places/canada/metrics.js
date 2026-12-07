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
  function cadM(n) { return fmtInt(n) + " 百萬加元"; }
  function cad(n) { return fmtInt(n) + " 加元"; }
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
      legend: "製造業（NAICS 31–33）占該省／地區 All industries 鏈式（2017）基本價格 GDP 比重（StatCan 36-10-0402-01，2024）。當期美元產業列在省級為「..」。這是結構比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁獵（NAICS 11）占 All industries 鏈式（2017）基本價格 GDP 比重（StatCan 36-10-0402-01，2024）。這不是穀物公噸產量；分省產量本版待補。",
      values: field("agri")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2024,
      legend: "營造業（NAICS 23）占 All industries 鏈式（2017）基本價格 GDP 比重（StatCan 36-10-0402-01，2024）。",
      values: field("cons")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "服務生產產業（T003）占 All industries 鏈式（2017）基本價格 GDP 比重（StatCan 36-10-0402-01，2024）。",
      values: field("svc")
    },
    {
      id: "gov", label: "公共行政比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      legend: "公共行政（NAICS 91）占 All industries 鏈式（2017）基本價格 GDP 比重（StatCan 36-10-0402-01，2024）。",
      values: field("gov")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該省／地區已列 Canada Port Authority 港 2024 年貨運合計（Transport Canada Table M17，公噸；初步）。無已列港省區為 0，不是無資料。全國 CPA 361.0 Mt 見摘要，不攤進各區。",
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
      legend: "Statistics Canada 2025 年 7 月 1 日人口估計（表 17-10-0005-01）。全國用 Canada 欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2025,
      legend: "人口 ÷ 2021 普查陸地面積（人/km²）。陸地面積不含淡水；這是本圖計算，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "陸地面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2021,
      legend: "2021 年普查陸地面積（表 98-10-0001，km²），不含淡水。全國用 Canada 欄。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "省／地區 GDP", group: "經濟",
      format: cadM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "省／地區 GDP（市場價格、當期價，百萬加元），StatCan 表 36-10-0222-01，2024 年。全國 Canada 欄 3,109,092。不可用人口占比分攤全國 GDP；Outside Canada 不攤入。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: cad,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "人均 GDP＝2024 年省／地區 GDP（當期價）×1e6 ÷ 2025-07-01 人口（本圖計算，加元）。不是另刊人均欄。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "省／地區",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占鏈式基本價格 GDP，2024）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "cons", color: "#8a8478" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "gov", color: "#706088" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2024 年 GDP（當期價，市場價格）" },
            { metric: "gdpPerCapita", label: "人均 GDP（本圖計算）" },
            { metric: "mfg", label: "製造業比重" },
            { metric: "agri" }, { metric: "svc" }, { metric: "gov" }
          ]
        },
        {
          type: "stats", title: "人口與陸地（2025-07-01／2021 普查）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "陸地面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2024 初步，已列港）", compact: true,
          rows: [
            { metric: "portsCargo", label: "區內已列 CPA 港合計", share: true }
          ]
        },
        { type: "note", text: "無已列 CPA 港的省／地區貨運為 0。機場旅客量本版待補。產業比重用鏈式量，當期美元產業列在省級為抑制。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（10 省＋3 地區）",
          rows: [
            ["人口（2025-07-01）", people(nat.pop)],
            ["陸地面積（2021 普查）", km2(nat.areaKm2)],
            ["2024 年 GDP（當期價，Canada 欄）", cadM(nat.grdp)],
            ["2024 年人均 GDP（本圖計算）", cad(nat.gdpPerCapita)],
            ["Outside Canada GDP（未攤入）", cadM(nat.outsideCanadaGdp || 0)],
            ["2024 年本圖已列港貨運", tonne(nat.portsCargo)],
            ["2024 年全國 CPA 港貨運", (nat.cpaPortsMt != null ? nat.cpaPortsMt.toFixed(1) + " Mt" : "—")]
          ]
        },
        { type: "note", text: "Canada 欄 GDP 含 Outside Canada（約 783 百萬加元），未攤進 13 區。未入圖 CPA 港噸數含在全國 361.0 Mt。農糧色階是 GDP 比重，不是穀物公噸產量。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
