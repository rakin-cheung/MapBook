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
  function km2(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 100) / 100).toLocaleString("zh-Hant") + " km²"; }
  function dens(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 人/km²"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function pct(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10) + "%"; }
  function mioEur(n) {
    if (n == null || isNaN(n)) return "—";
    return (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 百萬歐元";
  }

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
      year: 2025,
      classes: 5,
      legend: "STATEC《人口數字》2025 年版 Tableau 2：2025-01-01 RNPP 常住人口。12 州加總等於全國欄，差額 0。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2025,
      legend: "本圖人口 ÷ 州面積（人/km²）。面積用 STATEC 常用州面積刊載。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2018,
      legend: "STATEC 領土細分常用州面積（km²）。12 州加總 2,586.36；全國刊載 2,586。不是本圖多邊形等積推估。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國刊載"
    },
    {
      id: "grdp", label: "地區 GDP（無表）", group: "經濟", btnIcon: "btn-layer-gdp",
      format: function () { return "無資料"; },
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: null,
      classes: 5,
      legend: "盧森堡在 NUTS 1／2／3 皆為全國單一區，STATEC／Eurostat 無 12 州 GDP／GVA。不按人口分攤全國 GDP。全國名目 GDP 見摘要。",
      values: field("grdp")
    },
    {
      id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: null,
      legend: "尚無官方 12 州 GVA 產業比重可再散布表，各州為無資料。全國產業結構見摘要。",
      values: field("goods")
    },
    {
      id: "cereals", label: "穀物產量", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 5,
      legend: "STATEC 2024 全國穀物有刊載，但無完整 12 州產量表；各州色階為無資料。全國公噸見摘要，不攤州。",
      values: field("cereals"),
      total: nat.cereals, qtyLabel: "產量", shareLabel: "占全國刊載"
    },
    {
      id: "portsCargo", label: "港埠貨運", group: "港口", btnIcon: "btn-layer-port",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      classes: 5,
      legend: "該州已列內河港貨運合計（公噸；Port de Mertert 2024 港埠綜合貨運）。無已列港為 0，不是無資料。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    }
  ];

  P.metrics = {
    regionNoun: "州",
    tooltip: ["pop", "density", "portsCargo", "areaKm2"],
    compare: ["pop", "portsCargo", "density", "areaKm2"],
    items: items,
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { metric: "pop", label: "人口（2025-01-01）", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" },
            { metric: "grdp", label: "地區 GDP" },
            { metric: "goods", label: "商品生產比重" },
            { metric: "cereals", label: "穀物產量" },
            { metric: "portsCargo", label: "已列港貨運（2024）", share: true }
          ]
        },
        {
          type: "note",
          text: "地區 GDP 與產業／穀物分州表本版無資料。無已列港的州貨運為 0。機場旅客量待補。"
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
          title: "全國摘要（本圖 12 州）",
          rows: [
            { label: "人口（2025-01-01）", metric: "pop" },
            { label: "面積（全國刊載）", metric: "areaKm2" },
            { label: "已列港貨運（2024）", metric: "portsCargo" },
            { label: "全國穀物（2024）", metric: "cereals" }
          ]
        },
        {
          type: "note",
          text: "全國名目 GDP：Eurostat／STATEC 2024 當期市價 " + mioEur(nat.gdp2024MioEur) +
            "（約對照世界圖 WDI 2025 名義 GDP 約 1,012 億美元，本包不作色階）。" +
            "全國 GVA " + mioEur(nat.gva2024MioEur) +
            "（農林漁 " + mioEur(nat.agriGva2024MioEur) +
            "；工業 B–E " + mioEur(nat.indBE2024MioEur) +
            "；製造 " + mioEur(nat.mfg2024MioEur) +
            "；營建 " + mioEur(nat.construction2024MioEur) +
            "）。州級 GDP 無表，不攤州。人口差額 0；面積州加總較全國刊載多 0.36 km²。" +
            " Eurostat 內河貨運 2024 年 5,261 千公噸只寫摘要，與梅爾特港埠綜合貨運口徑不同。" +
            (nat.cerealsNote ? (" " + nat.cerealsNote) : "")
        }
      ]
    }
  };
})(window.MapKitPlace);
