/* 指標與檔案卡定義：把本地原始資料轉成引擎通用格式。
   需在 indicators.js、points.js、airports.js 之後載入。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return n.toFixed(1) + " 人/km²"; }
  function km2(n) {
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " km²";
  }
  function tonne(n) { return Math.round(n).toLocaleString("zh-Hant") + " 公噸"; }
  function omrMn(n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 百萬里亞爾"; }
  function usdB(n) { return (n / 1e9).toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " 億美元"; }
  function pct(n) { return n.toFixed(1) + "%"; }

  function byRegion(fn) {
    var o = {};
    regions.forEach(function (r) {
      var v = fn(r);
      if (v !== undefined) o[r.id] = v;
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
      ramp: ["#e8eef6", "#b8cce0", "#7a9fbf", "#4a6f94", "#2a4468"],
      year: 2024,
      quality: "official",
      classes: 5,
      legend: "NCSI 2024-12-31 登記人口。11 省加總 5,268,072，差額 0。",
      values: field("pop"),
      total: nat.popRegionsSum, qtyLabel: "已列省人口", shareLabel: "占已列省"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0ebe3", "#d9cbb6", "#b89a72", "#8a6a42", "#5a4328"],
      year: 2024,
      quality: "estimate",
      classes: 5,
      legend: "2024 年底登記人口 ÷ COD-AB 省面積。這是本圖計算，不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "OCHA COD-AB v02 area_sqkm（NCSI GeoStat，非地籍）。全國欄為 11 省加總。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占參考全國"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-gdp",
      format: omrMn,
      ramp: ["#eaf5ef", "#b7dec8", "#6fb890", "#3d8a5e", "#1f5a38"],
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "NCSI 未提供可再散布的完整 11 省地區 GDP／GVA。本版 11 省全部無資料。全國名目 GDP（NCSI 2024）見摘要，不按人口分攤。",
      values: field("grdp"),
      total: null, qtyLabel: "地區 GDP", shareLabel: "—"
    },
    {
      id: "mfg", label: "製造業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "無與官方地區帳戶同口徑的完整 11 省製造業占比表；本版全部無資料。全國製造業占 GDP 見摘要。",
      values: field("mfg")
    },
    {
      id: "agri", label: "椰棗產量", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2023,
      quality: "official",
      classes: 5,
      legend: "農漁水資源部／NCSI 2023 年本地椰棗產量估計（公噸）。中部省不在抽樣範圍→無資料。其餘 10 省入色階。",
      values: field("agri"),
      total: nat.dates2023Listed, qtyLabel: "已列省椰棗", shareLabel: "占已列省"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-ports",
      format: tonne,
      ramp: ["#e6eef6", "#b4cce0", "#6f9ab8", "#3f6f90", "#1f4460"],
      year: 2024,
      quality: "official",
      classes: 5,
      legend: "蘇哈爾 2024 Total FRT（北巴提奈）＋塞拉萊一般貨碼頭 FRT（佐法爾）。無已列可比港的省記 0。杜古姆等殘差與全國 137 Mt 見摘要。",
      values: field("portsCargo"),
      total: nat.portsAssigned, qtyLabel: "已列港 FRT", shareLabel: "占已列港"
    }
  ];

  P.metrics = {
    items: items,
    classes: 5,
    tooltip: ["pop", "grdp", "agri", "portsCargo"],
    compare: ["pop", "grdp", "mfg", "agri", "portsCargo"]
  };

  P.panel = {
    national: [
      {
        type: "ranking",
        metrics: ["pop", "grdp", "agri", "portsCargo"],
        top: 5
      },
      {
        type: "kv",
        title: "全國摘要",
        rows: [
          { label: "登記人口（2024 年底）", field: "pop", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 人"; } },
          { label: "已列 11 省人口", field: "popRegionsSum", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 人"; } },
          { label: "人口差額", field: "popResidual", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 人"; } },
          { label: "面積（COD-AB 加總）", field: "areaKm2", format: function (n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " km²"; } },
          { label: "表面積（刊載／WDI）", field: "areaPublishedKm2", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " km²"; } },
          { label: "名目 GDP（NCSI 2024）", field: "gdpOmrMn", format: function (n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 百萬里亞爾"; } },
          { label: "名目 GDP（NCSI→美元）", field: "gdpUsdNcsi", format: function (n) { return (n / 1e9).toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " 億美元"; } },
          { label: "名目 GDP（WDI 2025）", field: "gdpUsdWdi2025", format: function (n) { return (n / 1e9).toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " 億美元"; } },
          { label: "農林漁占 GDP（NCSI）", field: "agriShare", format: function (n) { return n.toFixed(2) + "%"; } },
          { label: "製造業占 GDP（NCSI）", field: "mfgShare", format: function (n) { return n.toFixed(2) + "%"; } },
          { label: "工業占 GDP（WDI 2025）", field: "wdiIndShare", format: function (n) { return n.toFixed(1) + "%"; } },
          { label: "椰棗產量（2023）", field: "dates2023", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 公噸"; } },
          { label: "椰棗已列省加總", field: "dates2023Listed", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 公噸"; } },
          { label: "椰棗產量（2024 初步）", field: "dates2024Prelim", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 公噸"; } },
          { label: "已列港 FRT（2024）", field: "portsAssigned", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 公噸"; } },
          { label: "全國港口（MTCIT 2024）", field: "portsNationalMtcit", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 公噸"; } },
          { label: "港口殘差（摘要）", field: "portsResidual", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 公噸"; } },
          { label: "塞拉萊貨櫃（2024）", field: "portsSalalahTeu", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " TEU"; } },
          { label: "蘇哈爾貨櫃（2024）", field: "portsSoharTeu", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " TEU"; } }
        ]
      },
      {
        type: "note",
        text: "經濟模式不是省級 GDP：全國產值見上，11 省色階為無資料。產業省表無資料。中部省椰棗為調查範圍外（無資料）。穆桑達姆為飛地，真實座標；與本體之間的阿聯酋陸地為示意 contextLand。"
      }
    ],
    region: {
      stats: ["pop", "density", "areaKm2", "grdp", "mfg", "agri", "portsCargo"]
    }
  };
})(window.MapKitPlace);
