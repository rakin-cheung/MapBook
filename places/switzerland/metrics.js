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
  function chfM(n) { return fmtInt(n) + " 百萬瑞士法郎"; }
  function chf(n) { return fmtInt(n) + " 瑞士法郎"; }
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
      id: "mfg", label: "工業等比重（BCF）", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2022,
      quality: "prelim",
      legend: "採礦、製造與營造（官方分組 BCF）占該州附加價值比重（FSO GVA 2022p）。這是占附加價值的比重，不是就業結構，也不是純製造業。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2022,
      quality: "prelim",
      legend: "農林漁（A）占該州附加價值比重（FSO GVA 2022p）。這不是穀物公噸產量；分州產量本版待補。",
      values: field("agri")
    },
    {
      id: "svc", label: "市場服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2022,
      quality: "prelim",
      legend: "市場服務（GHIJ＋K＋LMNRS）占該州附加價值比重（FSO GVA 2022p）。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共等服務比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2022,
      quality: "prelim",
      legend: "公共行政（O）與公用事業／教育／健康等（DEPQ）占該州附加價值比重（FSO GVA 2022p）。",
      values: field("svcPublic")
    },
    {
      id: "portsCargo", label: "萊茵河港貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2023,
      legend: "該州已列萊茵河港 2023 年水側貨運合計（SRH，公噸）。瑞士無海港。無已列河港之州為 0，不是無資料。全國萊茵港合計見摘要，不攤進各州。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2022,
      classes: 5,
      legend: "由同次 FSO 州 GDP ÷ 州人均 GDP 得出的 2022 年平均人口（與人均欄口徑一致）。不是 STATPOP 年底常住；STATPOP 分州待補。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2022,
      legend: "本圖計算：年平均人口 ÷ 幾何估算面積（人/km²）。不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積（幾何）", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2022,
      legend: "本圖以 Natural Earth 州界幾何估算的面積（km²），不是 FSO 官方面積欄。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "州 GDP", group: "經濟",
      format: chfM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2022,
      classes: 5,
      quality: "prelim",
      legend: "州 GDP（市場價格），當期價，2022p 暫定（FSO，百萬瑞士法郎）。26 州加總等於全國欄。不可用人口占比分攤全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國欄"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: chf,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2022,
      classes: 5,
      quality: "prelim",
      legend: "人均 GDP，當期價，2022p 暫定（FSO 刊上官方欄，瑞士法郎）。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "州",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占附加價值，2022p）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "svcPublic", color: "#706088" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2022 年州 GDP（當期價，暫定）" },
            { metric: "gdpPerCapita", label: "2022 年人均 GDP（官方欄，暫定）" },
            { metric: "mfg", label: "工業等比重（BCF）" },
            { metric: "agri" }, { metric: "svc" }, { metric: "svcPublic" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2022 年平均／幾何）", compact: true,
          rows: [
            { metric: "pop", label: "年平均人口", share: true },
            { metric: "density", label: "人口密度（本圖計算）" },
            { metric: "areaKm2", label: "面積（幾何估算）" }
          ]
        },
        {
          type: "stats", title: "萊茵河港貨運（2023，已列港）", compact: true,
          rows: [
            { metric: "portsCargo", label: "州內已列萊茵河港合計", share: true }
          ]
        },
        { type: "note", text: "瑞士無海港。無已列萊茵河港之州貨運為 0。機場旅客量本版待補。巴塞爾歐洲機場主跑道在法國，未畫為瑞士境內點。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國摘要（26 州）",
          rows: [
            ["年平均人口（2022，GDP÷人均）", people(nat.pop)],
            ["面積（幾何估算）", km2(nat.areaKm2)],
            ["2022 年 GDP 全國欄（當期價，暫定）", chfM(nat.grdp)],
            ["2022 年人均 GDP（官方）", chf(nat.gdpPerCapita)],
            ["2023 年本圖已列萊茵河港貨運", tonne(nat.portsCargo)],
            ["2023 年萊茵河港全國合計", (nat.rhinePortsMt2023 != null ? nat.rhinePortsMt2023.toFixed(2) + " Mt" : "—")],
            ["2024 年萊茵河港全國合計", (nat.rhinePortsMt2024 != null ? nat.rhinePortsMt2024.toFixed(2) + " Mt" : "—")]
          ]
        },
        { type: "note", text: "瑞士無海岸；物流用萊茵河港（內河）。人口目前不是 STATPOP 年底常住。面積是幾何估算。農業色階是附加價值比重，不是穀物公噸產量。州徽未取得可再散布授權，用字母板。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
