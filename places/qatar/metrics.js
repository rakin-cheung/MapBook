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
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " km²";
  }
  function tonne(n) { return (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 公噸"; }
  function mqar(n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 百萬里亞爾"; }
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
      year: 2025,
      quality: "official",
      classes: 5,
      legend: "PSA 2025 年市人口（Population and Labour Force by Municipality）。8 市加總等於全國欄 3,219,982。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0ebe3", "#d9cbb6", "#b89a72", "#8a6a42", "#5a4328"],
      year: 2025,
      quality: "estimate",
      classes: 5,
      legend: "2025 人口 ÷ COD-AB／HDX 市面積。這是本圖計算，不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "OCHA COD-AB／HDX admin1 area_sqkm（非地籍）。全國欄為 8 市加總。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占參考全國"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-gdp",
      format: mqar,
      ramp: ["#eaf5ef", "#b7dec8", "#6fb890", "#3d8a5e", "#1f5a38"],
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "PSA 未提供可再散布的完整 8 市地區 GDP／GRP；HIES 市級所得本版亦未入開放資料。本版 8 市全部無資料。全國名目 GDP 2024（795,151.9 百萬里亞爾）見摘要，不按人口分攤。",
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
      legend: "無與官方地區帳戶同口徑的完整 8 市製造業占比表；本版全部無資料。全國製造業占 GDP 見摘要。",
      values: field("mfg")
    },
    {
      id: "fish", label: "漁獲上岸", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      quality: "official",
      classes: 5,
      legend: "PSA 2024 年按市／上岸港漁獲公噸。已列上岸市加總 20,376.7 公噸；無上岸港的市記 0。",
      values: field("fish"),
      total: nat.fish, qtyLabel: "漁獲", shareLabel: "占已列上岸"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-ports",
      format: tonne,
      ramp: ["#e6eef6", "#b4cce0", "#6f9ab8", "#3f6f90", "#1f4460"],
      year: 2024,
      quality: "estimate",
      classes: 5,
      legend: "Mwani 三港 2024 一般＋散雜貨運費噸全國約 1,663,314。本版核對到分港絕對噸的只有哈馬德（1,417,554，入沃克拉）；杜哈與沙馬爾（魯韋斯）記無資料；無已列港的市記 0。不把全國數攤市。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "全國一般＋散雜", shareLabel: "—"
    }
  ];

  P.metrics = {
    items: items,
    classes: 5,
    tooltip: ["pop", "grdp", "fish", "portsCargo"],
    compare: ["pop", "grdp", "mfg", "fish", "portsCargo"]
  };

  P.panel = {
    national: [
      {
        type: "ranking",
        metrics: ["pop", "grdp", "fish", "portsCargo"],
        top: 5
      },
      {
        type: "kv",
        title: "全國摘要",
        rows: [
          { label: "人口（2025）", field: "pop", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 人"; } },
          { label: "面積（COD 加總）", field: "areaKm2", format: function (n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " km²"; } },
          { label: "名目 GDP（2024）", field: "gdpMqar", format: function (n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 百萬里亞爾"; } },
          { label: "採礦占 GDP", field: "miningShare", format: function (n) { return n.toFixed(1) + "%"; } },
          { label: "製造業占 GDP", field: "mfgShare", format: function (n) { return n.toFixed(1) + "%"; } },
          { label: "農林漁占 GDP", field: "agriShare", format: function (n) { return n.toFixed(2) + "%"; } },
          { label: "漁獲上岸（2024）", field: "fish", format: function (n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 公噸"; } },
          { label: "農產魚類（2023 全國）", field: "fishPlant2023", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 公噸"; } },
          { label: "港口一般＋散雜（2024）", field: "portsCargo", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 運費噸"; } },
          { label: "其中哈馬德已入圖", field: "portsAssigned", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 運費噸"; } },
          { label: "杜哈＋魯韋斯未分配", field: "portsResidual", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " 運費噸"; } },
          { label: "三港貨櫃（2024）", field: "portsTeu", format: function (n) { return Math.round(n).toLocaleString("zh-Hant") + " TEU"; } }
        ]
      },
      {
        type: "note",
        text: "經濟模式不是市級 GDP：全國產值見上，8 市色階為無資料。產業占比同樣無市表。"
      }
    ],
    region: {
      stats: ["pop", "density", "areaKm2", "grdp", "mfg", "fish", "portsCargo"]
    }
  };
})(window.MapKitPlace);
