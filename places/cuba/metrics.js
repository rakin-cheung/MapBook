/* 指標與檔案卡定義。 */
window.MapKitPlace = window.MapKitPlace || {};
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var pts = P.points || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};

  function fmtInt(n) {
    if (n == null || isNaN(n)) return "—";
    return Math.round(n).toLocaleString("zh-Hant");
  }
  function people(n) { return fmtInt(n) + " 人"; }
  function km2(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 100) / 100).toLocaleString("zh-Hant") + " km²"; }
  function dens(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 人/km²"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function pct(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10) + "%"; }
  function mmp(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 百萬披索（MMP）"; }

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
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-pop",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "ONEI《Anuario Demográfico de Cuba 2024》人口有效數（población efectiva）2024。15 省＋青年島加總等於全國欄 9,748,007，差額 0。自 2021 年起刊載為有效人口。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "本圖用有效人口 ÷ ONEI 刊載面積（人/km²）。與年鑑密度欄同口徑來源。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2024,
      legend: "ONEI《Anuario Demográfico de Cuba 2024》表 1.6 面積（km²）。16 單位加總等於全國欄 109,884.01 km²。不是本圖多邊形等積推估，也不是地籍。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GDP（無表）", group: "經濟", btnIcon: "btn-layer-gdp",
      format: function () { return "無資料"; },
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: null,
      classes: 5,
      legend: "ONEI 國民帳戶章無已公布、可再散布的省級 PIB／VAB。不按人口分攤全國 PIB。全國 2024 年當期市價 PIB 見摘要。世界圖 WDI 古巴 GDP 年份為 2020，未用作本包色階。",
      values: field("grdp")
    },
    {
      id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: null,
      legend: "尚無官方省級 GVA／產業比重可再散布完整表，各單位為無資料。",
      values: field("goods")
    },
    {
      id: "sugarcane", label: "甘蔗產量", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2023,
      classes: 5,
      legend: "ONEI AEC 2024 農業章表 9.5（AZCUBA）只刊全國甘蔗（zafra 2022/2023）。各省年鑑有局部列，但無可再散布的完整 16 單位同年表；各單位色階為無資料。全國產量只寫摘要，不攤省。",
      values: field("sugarcane"),
      total: nat.sugarcane, qtyLabel: "產量", shareLabel: "占全國刊載"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口", btnIcon: "btn-layer-port",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      classes: 5,
      legend: "無可再散布的官方分港公噸表；各省／特別市記 0（不是無資料）。全國海運貨運見摘要殘差，不攤到港或省。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    }
  ];

  P.metrics = {
    regionNoun: "省／特別市",
    tooltip: ["pop", "density", "portsCargo", "areaKm2"],
    compare: ["pop", "portsCargo", "density", "areaKm2"],
    items: items,
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { metric: "pop", label: "人口（2024 有效）", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" },
            { metric: "grdp", label: "地區 GDP" },
            { metric: "goods", label: "商品生產比重" },
            { metric: "sugarcane", label: "甘蔗產量" },
            { metric: "portsCargo", label: "已列港貨運", share: true }
          ]
        },
        {
          type: "note",
          text: "地區 GDP、產業比重、甘蔗分省表本版無資料。無已列港公噸的單位貨運為 0。關塔那摩省依 ONEI 統計單元；不另畫美國海軍基地為可選區。"
        }
      ],
      national: [
        {
          type: "ranking",
          title: "排行榜",
          metrics: ["pop", "portsCargo", "density", "areaKm2"],
          top: 5,
          labels: { pop: "人口", portsCargo: "港口", density: "密度", areaKm2: "面積" }
        },
        {
          type: "kv",
          title: "全國摘要（15 省＋青年島）",
          rows: [
            { label: "人口（2024 有效）", metric: "pop" },
            { label: "面積（ONEI）", metric: "areaKm2" },
            { label: "已列港貨運（分港無表）", metric: "portsCargo" },
            { label: "甘蔗（zafra 2022/23）", metric: "sugarcane" }
          ]
        },
        {
          type: "note",
          text: "全國 PIB（ONEI 2024 當期市價）" + mmp(nat.gdp2024Mmp) +
            "。無省級 PIB 表，不攤省。世界圖 WDI 古巴名目 GDP 約 1,073.5 億美元、年份 2020，未用作本包色階。" +
            "全國海運貨運殘差 " + tonne(nat.portsResidual) +
            "（ONEI AEC 2024 表 13.10 口徑 10,046.9 千公噸）。人口／面積差額 0。"
        }
      ]
    }
  };
})(window.MapKitPlace);
