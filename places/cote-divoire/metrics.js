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
  function fcfaBn(n) {
    return (n == null || isNaN(n)) ? "—" : fmtInt(n) + " 十億西非法郎";
  }
  function usdBn(n) {
    return (n == null || isNaN(n)) ? "—" : (Math.round(n * 10) / 10).toLocaleString("zh-Hant") + " 億美元";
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
      year: 2021,
      classes: 5,
      legend: "ANStat RGPH 2021 常住（HOMME＋FEMME 加總）。14 區加總等於全國欄 29,389,150，差額 0。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2021,
      legend: "普查人口 ÷ 本圖區面積（人/km²）。這是本圖相除，不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2021,
      legend: "geo-ref 普查結構區面積（km²）。14 區加總 321,653；ANStat 全國欄 322,467，差額 814 只寫摘要。不是地籍。",
      values: field("areaKm2"),
      total: nat.areaUnitsSum != null ? nat.areaUnitsSum : nat.areaKm2,
      qtyLabel: "面積", shareLabel: "占本圖區加總"
    },
    {
      id: "grdp", label: "地區 GDP（待補）", group: "經濟", btnIcon: "btn-layer-gdp",
      format: function () { return "無資料"; },
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: null,
      classes: 5,
      legend: "ANStat 全國帳戶無已再散布的 14 區 GDP／GVA。不按人口分攤全國 PIB。全國名目 GDP 見摘要。",
      values: field("grdp")
    },
    {
      id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: null,
      legend: "尚無官方 14 區 GVA 產業比重可再散布表，各區為無資料。",
      values: field("goods")
    },
    {
      id: "cocoa", label: "可可產量", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2023,
      classes: 5,
      legend: "CCC 2023 可可：官方刊地區（région）表，本圖加總至 14 區。未列地區的區記 0。CSV 合計 1,822,442 公噸（年鑑刊 1,822,441）。",
      values: field("cocoa"),
      total: nat.cocoa, qtyLabel: "產量", shareLabel: "占全國刊載"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口", btnIcon: "btn-layer-port",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      classes: 5,
      legend: "該區已列港貨運合計（公噸；PAA＋PASP 2024）。無已列港為 0，不是無資料。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    }
  ];

  P.metrics = {
    regionNoun: "區",
    tooltip: ["pop", "density", "cocoa", "portsCargo", "areaKm2"],
    compare: ["pop", "cocoa", "portsCargo", "density", "areaKm2"],
    items: items,
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { metric: "pop", label: "人口（2021 普查）", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" },
            { metric: "grdp", label: "地區 GDP" },
            { metric: "goods", label: "商品生產比重" },
            { metric: "cocoa", label: "可可（2023）", share: true },
            { metric: "portsCargo", label: "已列港貨運（2024）", share: true }
          ]
        },
        {
          type: "note",
          text: "地區 GDP 與產業分區表本版無資料。可可為 CCC 地區表加總。無已列港的區貨運為 0。機場旅客量待補。"
        }
      ],
      national: [
        {
          type: "ranking",
          title: "排行榜",
          metrics: ["pop", "cocoa", "portsCargo", "density", "areaKm2"],
          top: 5,
          labels: { pop: "人口", cocoa: "可可", portsCargo: "港口", density: "密度", areaKm2: "面積" }
        },
        {
          type: "kv",
          title: "全國摘要（本圖 14 區）",
          rows: [
            { label: "人口（2021 普查）", metric: "pop" },
            { label: "面積（區加總）", metric: "areaKm2" },
            { label: "已列港貨運（2024）", metric: "portsCargo" },
            { label: "可可（2023，區加總）", metric: "cocoa" }
          ]
        },
        {
          type: "note",
          text: "全國名目 GDP：ANStat 2023 確定 " + fcfaBn(nat.gdp2023FcfaBn) +
            "；2024 暫定 " + fcfaBn(nat.gdp2024FcfaBn) +
            "。世界圖 WDI 2025 約 " + usdBn(nat.gdpWdi2025UsdBn) +
            " 只寫摘要，不作色階。地區 GDP 待補，不攤區。人口差額 0；面積區加總較 ANStat 全國欄少 " +
            (nat.areaResidual != null ? Number(nat.areaResidual).toLocaleString("zh-Hant") : "—") +
            " km²；已列港差額 0。" +
            (nat.cocoaNote ? (" " + nat.cocoaNote) : "")
        }
      ]
    }
  };
})(window.MapKitPlace);
