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
  function copBn(n) { return fmtInt(n) + " 十億披索（當期價）"; }
  function cop(n) { return fmtInt(n) + " 披索（當期價）"; }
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
      legend: "廣義工業／商品生產（採礦、製造、公用事業與營造：CIIU B+C+D+E+F）占該省 2024 年當期價 VAB 比重（DANE 初步）。這是結構比重，不是就業結構；也不是僅製造業。",
      values: field("mfg")
    },
    {
      id: "mfgC", label: "製造業比重", group: "產業",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      legend: "製造業（CIIU C）占該省 VAB 比重（DANE 2024 初步）。檔案卡並列；色階主模式用廣義工業。",
      values: field("mfgC")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁（CIIU A）占 VAB 比重（DANE 2024 初步）。農糧主色階另用水稻公噸產量。",
      values: field("agri")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "服務（不含公共行政／公教衛）占 VAB 比重（DANE 2024 初步）。",
      values: field("svc")
    },
    {
      id: "gov", label: "公共行政比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      legend: "公共行政、防衛、公教衛與義務社會安全（O+P+Q）占 VAB 比重（DANE 2024 初步）。",
      values: field("gov")
    },
    {
      id: "rice", label: "水稻產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 5,
      legend: "UPRA EVA 2024 省級水稻產量（公噸；市鎮加總）。無列產省為 0，不是無資料。全國刊載約見摘要。",
      values: field("rice"),
      total: nat.rice, qtyLabel: "產量", shareLabel: "占本圖可見加總"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該省已列港口區貨運合計（公噸；SuperTransporte 2024 暫定）。無已列港區為 0，不是無資料。全國與馬格達萊納河其餘見摘要，不攤省。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港區",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "DANE 人口推估 2024（HDX COD 省級表）。全國用全國欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "人口 ÷ 本圖所用參考面積（人/km²）。這是本圖計算。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2021,
      legend: "公開參考面積（km²；常見 MGN／IGAC 量級）。不是地籍官方面積。全國為本圖 33 單位加總。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖全國欄"
    },
    {
      id: "grdp", label: "省級 PIB", group: "經濟",
      format: copBn,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "DANE 2024 初步：當期市場價省級 PIB（十億披索，miles de millones）。33 單位加總等於全國欄（四捨五入差見摘要）。不是用人口占比分攤。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "PIB", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 PIB", group: "經濟",
      format: cop,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "DANE 2024 初步：省級 PIB 按官方推估人口計算的人均（披索，當期價）。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "省／首都區",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "rice", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "rice", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 VAB，2024）",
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
            { metric: "grdp", label: "2024 年 PIB（當期價）" },
            { metric: "gdpPerCapita", label: "人均 PIB" },
            { metric: "mfg", label: "工業比重（廣義）" },
            { metric: "mfgC", label: "其中製造業" },
            { metric: "agri" }, { metric: "svc" }, { metric: "gov" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2024／參考面積）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "農糧與港口（2024）", compact: true,
          rows: [
            { metric: "rice", label: "水稻產量", share: true },
            { metric: "portsCargo", label: "已列港區貨運", share: true }
          ]
        },
        { type: "note", text: "無已列港區的省貨運為 0。機場旅客量本版待補。工業比重是廣義工業 VAB。聖安德烈斯以真實座標入圖。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "rice", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（32 省＋波哥大）",
          rows: [
            ["人口（2024 推估）", people(nat.pop)],
            ["本圖參考面積合計", km2(nat.areaKm2)],
            ["2024 年 PIB（當期價）", copBn(nat.grdp)],
            ["2024 年人均 PIB", cop(nat.gdpPerCapita)],
            ["2024 年本圖已列港區", tonne(nat.portsCargo)],
            ["2024 年全國港口貨運", (nat.nationalPortsMt != null ? nat.nationalPortsMt.toFixed(1) + " Mt" : "—")],
            ["馬格達萊納河其餘（不攤省）", (nat.rioMagdalenaOther != null ? tonne(nat.rioMagdalenaOther) : "—")],
            ["本圖可見水稻加總", tonne(nat.rice)],
            ["EVA 全國水稻刊載", (nat.riceNationalEva != null ? tonne(nat.riceNationalEva) : "—")]
          ]
        },
        { type: "note", text: "PIB 來自 DANE 2024 初步；不按人口分攤。港口為港口區公噸。農糧主色階是水稻公噸，產業另有農林漁 VAB 比重。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
