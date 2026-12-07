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
  function brlM(n) { return fmtInt(n) + " 百萬雷亞爾"; }
  function brl(n) { return fmtInt(n) + " 雷亞爾"; }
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
      year: 2021,
      legend: "工業（含採礦、製造、公用事業與營造）占該 UF 當期價 VAB 比重（SIDRA 5938，2021）。這是結構比重，不是就業結構；也不是僅製造業。SCR 2024 細表本版未能下載。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林牧比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2021,
      legend: "農林牧占 VAB 比重（SIDRA 5938，2021）。這不是穀物公噸產量；分州產量本版待補。",
      values: field("agri")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2021,
      legend: "服務（不含公共行政、防衛、公教衛）占 VAB 比重（SIDRA 5938，2021）。",
      values: field("svc")
    },
    {
      id: "gov", label: "公共行政比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2021,
      legend: "公共行政、防衛、公教衛與社會安全占 VAB 比重（SIDRA 5938，2021）。",
      values: field("gov")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該州已列港 2024 年貨運合計（公噸；ANTAQ／港務局公開數字）。無已列港州為 0，不是無資料。全國水運 1,320 Mt 見摘要，不攤進各州。",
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
      legend: "IBGE 2024 年 7 月 1 日人口估計（送交 TCU）。全國用 Brasil 欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "人口 ÷ 2022 普查單位面積（人/km²）。這是本圖計算，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2022,
      legend: "2022 年普查單位面積（SIDRA 4714，km²）。全國用 Brasil 欄。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "州／聯邦區 GDP", group: "經濟",
      format: brlM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "州／聯邦區 GDP（當期價，百萬雷亞爾）＝SCR 2024 人均 PIB × 2024-07-01 人口。全國約 11,779,251。不可用人口占比分攤全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: brl,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "SCR 2024 公布的人均 PIB（雷亞爾，當期價）。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "州／聯邦區",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 VAB，2021）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "gov", color: "#706088" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2024 年 GDP（當期價）" },
            { metric: "gdpPerCapita", label: "人均 GDP（SCR 2024）" },
            { metric: "mfg", label: "工業比重（2021）" },
            { metric: "agri" }, { metric: "svc" }, { metric: "gov" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2024-07-01／2022）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2024，已列港）", compact: true,
          rows: [
            { metric: "portsCargo", label: "州內已列港合計", share: true }
          ]
        },
        { type: "note", text: "無已列港的州貨運為 0。機場旅客量本版待補。工業比重是廣義工業 VAB，不是僅製造業。產業年為 2021。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（26 州＋聯邦區）",
          rows: [
            ["人口（2024-07-01）", people(nat.pop)],
            ["面積（2022）", km2(nat.areaKm2)],
            ["2024 年 GDP（當期價）", brlM(nat.grdp)],
            ["2024 年人均 GDP", brl(nat.gdpPerCapita)],
            ["2024 年本圖已列港貨運", tonne(nat.portsCargo)],
            ["2024 年全國水運貨運", (nat.nationalAquaviarioMt != null ? nat.nationalAquaviarioMt.toFixed(0) + " Mt" : "—")],
            ["2024 年全國公共港貨運", (nat.nationalPublicPortsMt != null ? nat.nationalPublicPortsMt.toFixed(2) + " Mt" : "—")]
          ]
        },
        { type: "note", text: "GDP 由 SCR 2024 人均×人口得到；27 單位加總與全國欄差額僅四捨五入。未入圖港口噸數含在全國水運／公共港合計。農糧色階是 VAB 比重，不是穀物公噸產量。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
