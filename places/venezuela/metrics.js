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
  function km2(n) {
    return (n == null || isNaN(n)) ? "—" :
      n.toLocaleString("zh-Hant", { maximumFractionDigits: 0 }) + " km²";
  }
  function dens(n) {
    return (n == null || isNaN(n)) ? "—" :
      (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 人/km²";
  }
  function tonne(n) { return n == null || isNaN(n) ? "—" : fmtInt(n) + " 公噸"; }
  function pct(n) { return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10) + "%"; }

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
      legend: "INE《人口推估 2015–2030》2025-06-30。23 州＋首都區＋聯邦屬地加總等於全國，差額 0。不含埃塞奎博。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2025,
      legend: "本圖人口 ÷ 本圖所用面積（人/km²）。面積為不含埃塞奎博的官方常用刊載。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2025,
      legend: "實體聯邦官方面積（km²），不含 Guayana Esequiba。25 單位加總見摘要；與傳統全國刊載之差額不攤單位。不是本圖多邊形等積推估。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖加總"
    },
    {
      id: "grdp", label: "地區 GDP（無表）", group: "經濟", btnIcon: "btn-layer-gdp",
      format: function () { return "無資料"; },
      ramp: ["#eaf5ef", "#b7dec8", "#6fb890", "#3d8a5e", "#1f5a38"],
      year: null,
      classes: 5,
      legend: "BCV 未公布可再散布的州／單位 GDP／GVA。25 單位全部無資料。不按人口分攤全國 GDP。世界圖 WDI 美元與任何全國本幣數只寫摘要。",
      values: field("grdp")
    },
    {
      id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: null,
      legend: "尚無官方州／單位 GVA 產業比重可再散布表；各單位為無資料。不把全國石油／礦產產量攤到州。",
      values: field("goods")
    },
    {
      id: "cereals", label: "穀物／農糧產量", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: null,
      classes: 5,
      legend: "尚無完整官方州級農糧公噸可再散布表；各單位為無資料。全國數若有也不攤州。",
      values: field("cereals")
    },
    {
      id: "portsCargo", label: "港埠貨運", group: "港口", btnIcon: "btn-layer-port",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: null,
      classes: 5,
      legend: "未取得官方完整「港口×年」公噸表；各單位為無資料（null），不是假 0。全國／分港殘差只寫摘要。",
      values: field("portsCargo")
    }
  ];

  var wdiBn = nat.wdiGdpUsd2025 != null
    ? (nat.wdiGdpUsd2025 / 1e9).toLocaleString("zh-Hant", { maximumFractionDigits: 1 })
    : "—";

  P.metrics = {
    regionNoun: "州／單位",
    tooltip: ["pop", "density", "areaKm2"],
    compare: ["pop", "density", "areaKm2"],
    items: items,
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { metric: "pop", label: "人口（2025-06-30）", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" },
            { metric: "grdp", label: "地區 GDP" },
            { metric: "goods", label: "商品生產比重" },
            { metric: "cereals", label: "穀物／農糧" },
            { metric: "portsCargo", label: "港埠貨運" }
          ]
        },
        {
          type: "note",
          text: "地區 GDP、產業、農糧、港口分單位表本版無資料。埃塞奎博不在可選單位內。"
        }
      ],
      national: [
        {
          type: "ranking",
          title: "排行榜",
          metrics: ["pop", "density", "areaKm2"],
          top: 5,
          labels: { pop: "人口", density: "密度", areaKm2: "面積" }
        },
        {
          type: "kv",
          title: "全國摘要（本圖 23 州＋首都區＋聯邦屬地）",
          rows: [
            { label: "人口（2025-06-30）", metric: "pop" },
            { label: "面積（本圖加總）", metric: "areaKm2" }
          ]
        },
        {
          type: "note",
          text:
            "經濟：BCV 無州級可再散布 GDP；色階全無資料。世界圖 WDI 2025 名目 GDP 約 " +
            wdiBn +
            " 億美元只寫摘要，不作色階、不攤州。本幣全國數本版未下載到可核對 BCV 表，故不刊載，以免與改值後玻利瓦單位混淆。" +
            " 面積本圖加總 " +
            km2(nat.areaKm2) +
            "；傳統全國刊載約 " +
            km2(nat.areaNationalTrad) +
            "（差額只寫摘要）。主張中的埃塞奎博約 " +
            km2(nat.essequiboClaimKm2Note) +
            " 不入圖。人口差額 0。港口／農糧／產業分單位待補。"
        }
      ]
    }
  };
})(window.MapKitPlace);
