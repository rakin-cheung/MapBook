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
      year: 2023,
      legend: "工業（不含營造）占該區 GVA（基本價格）比重（CSO Table 3.1，2023 初步）。這是占附加價值的比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2023,
      legend: "農林漁占該區 GVA（基本價格）比重（CSO Table 3.1，2023 初步）。這不是穀物公噸產量；分區產量本版待補。",
      values: field("agri")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2023,
      legend: "營造業占該區 GVA（基本價格）比重（CSO Table 3.1，2023 初步）。",
      values: field("cons")
    },
    {
      id: "svc", label: "市場服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2023,
      legend: "市場與其他服務占該區 GVA 比重＝（GHI＋J＋K＋L＋MN＋RST）／該區 A10 總額（CSO Table 3.1，2023 初步）。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共等服務比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2023,
      legend: "公共行政、教育與健康（OPQ）占該區 GVA 比重（CSO Table 3.1，2023 初步）。",
      values: field("svcPublic")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2023,
      legend: "該區已列港口 2023 年貨運合計（CSO SPT Table 5A，公噸）。無已列港之區為 0，不是無資料。全國港口合計見摘要，不攤進各區。不含北愛爾蘭港口。",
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
      legend: "CSO 區域帳戶 2023 年人口欄（Table 2.1）。全國用 State 欄（＝8 區加總）。不含北愛爾蘭。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      year: 2023,
      legend: "人口密度＝人口÷本圖幾何面積（人/km²）。不是 CSO 刊上官方密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積（幾何）", group: "人口",
      format: km2,
      year: 2023,
      legend: "GISCO NUTS 2024 多邊形幾何估算面積（km²），不是官方面積欄。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "區域 GDP", group: "經濟",
      format: eurM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      quality: "prelim",
      legend: "區域 GDP（市場價格），當期價，2023 年初步（CSO Table 4.1，百萬歐元）。不可用人口占比分攤全國 GDP。全國欄無 Extra-Regio。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國欄"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: eur,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      quality: "prelim",
      legend: "人均 GDP，當期價，2023 年初步（CSO Table 4.1 刊上官方欄，歐元）。不是本圖用其他人口重算。",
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
          type: "bar", title: "產業結構（占 GVA，2023 初步）",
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
            { metric: "grdp", label: "2023 年區域 GDP（當期價，初步）" },
            { metric: "gdpPerCapita", label: "2023 年人均 GDP（官方欄，初步）" },
            { metric: "mfg", label: "工業比重（不含營造）" },
            { metric: "agri" }, { metric: "svc" }, { metric: "svcPublic" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2023）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度（幾何）" },
            { metric: "areaKm2", label: "面積（幾何估算）" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2023，已列港）", compact: true,
          rows: [
            { metric: "portsCargo", label: "區內已列港口合計", share: true }
          ]
        },
        { type: "note", text: "無已列港之區貨運為 0。機場旅客量本版待補。北愛爾蘭不在本圖。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國摘要（愛爾蘭共和國 8 區）",
          rows: [
            ["人口（2023）", people(nat.pop)],
            ["面積（幾何估算）", km2(nat.areaKm2)],
            ["2023 年 GDP 全國欄（初步）", eurM(nat.grdp)],
            ["2023 年 GVA 基本價格全國欄", eurM(nat.gvaBasic)],
            ["A10 統計差異（未攤入 8 區）", eurM(nat.statDiscrepancyGva)],
            ["2023 年人均 GDP（官方）", eur(nat.gdpPerCapita)],
            ["2023 年本圖已列港貨運", tonne(nat.portsCargo)],
            ["2023 年全國港口貨運", (nat.irelandPortsMt != null ? nat.irelandPortsMt.toFixed(1) + " Mt" : "—")]
          ]
        },
        { type: "note", text: "統計差異與未入圖小港噸數只寫在摘要，不攤進 8 區。北愛爾蘭與英國數字不在本圖。農業色階是附加價值比重，不是穀物公噸產量。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
