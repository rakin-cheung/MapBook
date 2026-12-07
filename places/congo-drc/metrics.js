/* 指標與檔案卡定義：把本地原始資料轉成引擎通用格式。
   需在 indicators.js、points.js、airports.js 之後載入。 */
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
  function km2(n) { return fmtInt(n) + " km²"; }
  function dens(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 人/km²"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function pct(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10) + "%"; }
  function cdfBn(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 十億剛果法郎"; }
  function usdBn(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 億美元"; }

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
      year: 2019,
      classes: 5,
      legend: "INS Annuaire 2020 Tableau 28 推估人口（2019；千人×1000）。26 省加總等於全國欄，差額 0。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2019,
      legend: "Tableau 28 人口 ÷ 面積（人/km²）。這是本圖用兩欄相除。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2019,
      legend: "INS Annuaire 2020 Tableau 28 面積（km²）。省加總與全國欄差額見摘要，不攤省。不是地籍。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國欄"
    },
    {
      id: "grdp", label: "地區 GDP（待補）", group: "經濟", btnIcon: "btn-layer-gdp",
      format: function () { return "無資料"; },
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: null,
      classes: 5,
      legend: "INS／BCC 尚無已公布可再散布的 26 省 GDP／GVA。不把舊 11 省表拆到新省，也不按人口分攤全國 PIB。全國名目 GDP 見摘要。",
      values: field("grdp")
    },
    {
      id: "goods", label: "產業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: null,
      legend: "尚無官方 26 省 GVA 產業比重可再散布表，各省為無資料。",
      values: field("goods")
    },
    {
      id: "cassava", label: "木薯產量", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: null,
      classes: 5,
      legend: "未取得可再散布的 26 省農產表；各省色階為無資料。全國數若有只寫摘要，不攤省。",
      values: field("cassava")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口", btnIcon: "btn-layer-port",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      classes: 5,
      legend: "該省已列 BCC／SCTP 港貨運合計（公噸；Matadi＋Boma＋Kinshasa 2024）。無已列港為 0，不是無資料。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    }
  ];

  P.metrics = {
    regionNoun: "省",
    tooltip: ["pop", "density", "portsCargo", "areaKm2"],
    compare: ["pop", "portsCargo", "density", "areaKm2"],
    items: items,
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { metric: "pop", label: "人口（2019 推估）", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" },
            { metric: "grdp", label: "地區 GDP" },
            { metric: "goods", label: "產業比重" },
            { metric: "cassava", label: "木薯產量" },
            { metric: "portsCargo", label: "已列港貨運（2024）", share: true }
          ]
        },
        {
          type: "note",
          text: "地區 GDP、產業與農糧省表本版無資料。無已列港的省貨運為 0。機場旅客量待補。"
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
          title: "全國摘要（本圖 26 省）",
          rows: [
            { label: "人口（2019 推估）", metric: "pop" },
            { label: "面積（Tableau 28 全國欄）", metric: "areaKm2" },
            { label: "已列港貨運（2024）", metric: "portsCargo" }
          ]
        },
        {
          type: "note",
          text: "全國名目 GDP：BCC 2024（p） " + cdfBn(nat.gdp2024CdfBn) +
            "（約 " + usdBn(nat.gdp2024UsdBn) + "）。世界圖 WDI 2025 約 " + usdBn(nat.gdpWdi2025UsdBn) +
            " 只寫摘要，不作色階、不攤省。地區 GDP 待補。" +
            (nat.areaResidualKm2 ? (" 面積省加總差額 " + fmtInt(nat.areaResidualKm2) + " km² 只寫摘要。") : " 人口差額 0。")
        }
      ]
    }
  };
})(window.MapKitPlace);
