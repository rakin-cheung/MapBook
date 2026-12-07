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
  function usdB(n) { return (n / 1e9).toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " 億美元"; }
  function mkd(n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 百萬第納爾"; }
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
      year: 2021,
      quality: "official",
      classes: 5,
      legend: "CSB 2021 年普查省人口。6 省加總 4,381,139；「非標明」4,578 不入色階。",
      values: field("pop"),
      total: nat.popRegionsSum, qtyLabel: "已列省人口", shareLabel: "占已列省"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0ebe3", "#d9cbb6", "#b89a72", "#8a6a42", "#5a4328"],
      year: 2021,
      quality: "estimate",
      classes: 5,
      legend: "2021 普查人口 ÷ HDX 省面積。這是本圖計算，不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "OCHA COD-AB／HDX admin1 area_sqkm（非地籍）。全國欄為 6 省加總。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占參考全國"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-gdp",
      format: mkd,
      ramp: ["#eaf5ef", "#b7dec8", "#6fb890", "#3d8a5e", "#1f5a38"],
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "CSB 未提供可再散布的完整 6 省地區 GDP／GRP；HIES 省級所得本版亦未入開放資料。本版 6 省全部無資料。全國名目 GDP（WDI 2025）見摘要，不按人口分攤。",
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
      legend: "無與官方地區帳戶同口徑的完整 6 省製造業占比表；本版全部無資料。全國製造業占 GDP 見摘要。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農糧／資源", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "無完整可核對的 6 省農產或漁獲上岸表；本版全部無資料。全國捕撈漁獲見摘要。",
      values: field("agri")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-ports",
      format: tonne,
      ramp: ["#e6eef6", "#b4cce0", "#6f9ab8", "#3f6f90", "#1f4460"],
      year: 2024,
      quality: "official",
      classes: 5,
      legend: "KPA 2024 一般貨公噸：舒韋赫（首都省）＋杜哈港（傑赫拉）＋舒艾巴（艾哈邁迪）。無已列港的省記 0。熟料與油輪碼頭不併入本色階。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "三港一般貨", shareLabel: "占三港一般貨"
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
          { label: "普查人口（2021）", field: "pop", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 人"; } },
          { label: "已列 6 省人口", field: "popRegionsSum", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 人"; } },
          { label: "普查非標明", field: "popResidual", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 人"; } },
          { label: "全國推估（2025 年初）", field: "popEst2025", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 人"; } },
          { label: "面積（HDX 加總）", field: "areaKm2", format: function (n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " km²"; } },
          { label: "表面積（WDI 2024）", field: "areaWbKm2", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " km²"; } },
          { label: "名目 GDP（WDI 2025）", field: "gdpUsd", format: function (n) { return (n / 1e9).toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " 億美元"; } },
          { label: "名目 GDP（本幣）", field: "gdpMkd", format: function (n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 百萬第納爾"; } },
          { label: "工業占 GDP", field: "indShare", format: function (n) { return n.toFixed(1) + "%"; } },
          { label: "製造業占 GDP", field: "mfgShare", format: function (n) { return n.toFixed(1) + "%"; } },
          { label: "農林漁占 GDP", field: "agriShare", format: function (n) { return n.toFixed(1) + "%"; } },
          { label: "捕撈漁獲（WDI 2024）", field: "fishCapture", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 公噸"; } },
          { label: "港口一般貨（2024）", field: "portsCargo", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 公噸"; } },
          { label: "舒艾巴熟料（另列）", field: "portsClinker", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 公噸"; } },
          { label: "三港貨櫃（2024）", field: "portsTeu", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " TEU"; } }
        ]
      },
      {
        type: "note",
        text: "經濟模式不是省級 GDP：全國產值見上，6 省色階為無資料。產業與農糧省表同樣無資料。"
      }
    ],
    region: {
      stats: ["pop", "density", "areaKm2", "grdp", "mfg", "agri", "portsCargo"]
    }
  };
})(window.MapKitPlace);
