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
  function gtqM(n) { return fmtInt(n) + " 百萬格查馬爾（當期價 PIB）"; }
  function gtq(n) { return fmtInt(n) + " 格查馬爾（當期價）"; }
  function qq(n) { return fmtInt(n) + " 公擔（qq）"; }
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
      id: "mfg", label: "廣義工業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      legend: "廣義工業（採礦、製造、電氣水與營造）占該省 2024 當期價 PIB 比重（BANGUAT）。這是結構比重，不是就業結構；也不是僅製造業。",
      values: field("mfg")
    },
    {
      id: "mfgC", label: "製造業比重", group: "產業",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      legend: "製造業占該省 PIB 比重（BANGUAT 2024）。檔案卡並列；色階主模式用廣義工業。",
      values: field("mfgC")
    },
    {
      id: "extr", label: "採礦比重", group: "產業",
      format: pct,
      ramp: ["#efe6dc", "#d2b8a0", "#b08860", "#8a6038", "#5a3a20"],
      year: 2024,
      legend: "礦山與採石占 PIB 比重（BANGUAT 2024）。",
      values: field("extr")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農牧狩獵、林業與漁撈占 PIB 比重（BANGUAT 2024）。農糧主色階另用玉米公擔。",
      values: field("agri")
    },
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people,
      ramp: ["#e8f1f8", "#b7d0e6", "#6fa0c8", "#3a6f9e", "#1a4060"],
      classes: 5,
      year: 2024,
      legend: "INE 人口推估 2024（兩性合計；Guate en Datos 轉載）。全國為 22 省加總。",
      values: field("pop")
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#e8f1f8", "#b7d0e6", "#6fa0c8", "#3a6f9e", "#1a4060"],
      year: 2024,
      legend: "本圖用人口÷省面積算出，不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "土地",
      format: km2,
      year: 2024,
      legend: "Guate en Datos／INE 地理框架省多邊形（km²），不是地籍官方面積。全國為本圖 22 省加總。",
      values: field("areaKm2")
    },
    {
      id: "grdp", label: "省級 PIB", group: "經濟", btnIcon: "btn-layer-economy",
      format: gtqM,
      ramp: ["#f7efe4", "#e2c9a0", "#c99652", "#a06a28", "#6a4210"],
      classes: 5,
      year: 2024,
      legend: "BANGUAT 2024 當期價省級 PIB（百萬格查馬爾；初步）。不是 WDI 美元 GDP。Extrarregional 見摘要。",
      values: field("grdp")
    },
    {
      id: "gdpPerCapita", label: "人均 PIB", group: "經濟", btnIcon: "btn-layer-income",
      format: gtq,
      ramp: ["#f7efe4", "#e2c9a0", "#c99652", "#a06a28", "#6a4210"],
      classes: 5,
      year: 2024,
      legend: "BANGUAT《PIB Per Cápita por departamento》2024（格查馬爾；當期價）。官方刊載，不是本圖自行除人口。",
      values: field("gdpPerCapita")
    },
    {
      id: "maize", label: "玉米產量", group: "農糧", btnIcon: "btn-layer-agri",
      format: qq,
      ramp: ["#eaf6ea", "#c5e4c5", "#7fbf7f", "#3e8f3e", "#1c5a1c"],
      classes: 5,
      year: 2023,
      legend: "MAGA DIGEGR 2023 年玉米估計產量（公擔 qq）。22 省加總等於全國刊載；不另換算公噸以免與其他口徑混淆。",
      values: field("maize")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-ports",
      format: tonne,
      ramp: ["#e8eef6", "#b8c8de", "#7a94b8", "#4a6a90", "#2a4060"],
      classes: 5,
      year: 2024,
      legend: "該省已列港 2024 年裝卸合計（公噸；CPN，經 Guate en Datos 轉載）。無已列港為 0，不是無資料。",
      values: field("portsCargo")
    }
  ];

  P.metrics = {
    items: items,
    tooltip: ["pop", "grdp", "gdpPerCapita", "mfg", "maize", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "maize", "portsCargo"],
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 PIB，2024）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "extr", color: "#8a6038" },
            { metric: "mfgC", color: "#C48A58" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2024 年 PIB（當期價）" },
            { metric: "gdpPerCapita", label: "人均 PIB（官方刊載）" },
            { metric: "mfg", label: "工業比重（廣義）" },
            { metric: "mfgC", label: "其中製造業" },
            { metric: "extr", label: "其中採礦" },
            { metric: "agri", label: "農林漁比重" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2024）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "農糧與港口", compact: true,
          rows: [
            { metric: "maize", label: "玉米產量（2023）", share: true },
            { metric: "portsCargo", label: "已列港貨運（2024）", share: true }
          ]
        },
        { type: "note", text: "無已列港的省貨運為 0。機場旅客量本版待補。工業比重是廣義工業占 PIB。Extrarregional 不攤省。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "maize", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（22 省）",
          rows: [
            ["人口（2024 推估）", people(nat.pop)],
            ["本圖省面積合計", km2(nat.areaKm2)],
            ["常見全國面積刊載（參考）", (nat.areaOfficialNote != null ? km2(nat.areaOfficialNote) : "—")],
            ["2024 PIB 全國（當期價）", gtqM(nat.grdp)],
            ["22 省 PIB 加總", gtqM(nat.grdpSumDepts)],
            ["Extrarregional（不攤省）", gtqM(nat.extrarregional)],
            ["人均 PIB（全國刊載）", gtq(nat.gdpPerCapita)],
            ["玉米（2023，省加總＝全國）", qq(nat.maize)],
            ["已列港貨運（2024）", tonne(nat.portsCargo)],
            ["全國港運刊載（同口徑）", tonne(nat.portsNational)]
          ]
        },
        { type: "note", text: "PIB 來自 BANGUAT 2024 初步區域帳戶（百萬格查馬爾）；Extrarregional 不按人口分攤。世界圖 WDI 美元 GDP 不作本包色階。貝里斯等鄰國為示意陸地，不是主權判斷。" }
      ]
    }
};
})(window.MapKitPlace);
