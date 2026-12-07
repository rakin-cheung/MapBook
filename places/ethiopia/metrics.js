/* 指標與檔案卡定義：把本地原始資料轉成引擎通用格式。
   需在 indicators.js、points.js、airports.js 之後載入。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function people(n) { return n == null ? "—" : fmtInt(n) + " 人"; }
  function dens(n) { return n == null ? "—" : n.toFixed(1) + " 人/km²"; }
  function km2(n) {
    return n == null ? "—" : n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " km²";
  }
  function tonne(n) { return n == null ? "—" : fmtInt(n) + " 公噸"; }
  function pct(n) { return n == null ? "—" : n.toFixed(1) + "%"; }
  function usdB(n) {
    return n == null ? "—" : (n / 1e9).toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 億美元";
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
      ramp: ["#e8eef6", "#b8cce0", "#7a9fbf", "#4a6f94", "#2a4468"],
      year: 2025, quality: "estimate", classes: 5,
      legend: "ESS 2025-07-01 區域推估人口。14 區加總與全國欄差額不攤區。PDF 的 SNNP 列為四個南部後繼區合計，不另畫。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0ebe3", "#d9cbb6", "#b89a72", "#8a6a42", "#5a4328"],
      year: 2025, quality: "estimate", classes: 5,
      legend: "本圖人口密度＝2025 推估人口÷COD 參考面積。不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2, hidden: true,
      year: 2025, quality: "estimate", classes: 5,
      legend: "HDX COD-AB ADM1 area_sqkm 參考面積。不是地籍官方面積。全國摘要另列 WDI 表面積。",
      values: field("areaKm2"),
      total: nat.areaRegionsSum, qtyLabel: "參考面積"
    },
    {
      id: "grdp", label: "地區 GDP（待補）", group: "經濟", btnIcon: "btn-layer-econ",
      format: function (n) { return n == null ? "—" : String(n); },
      ramp: ["#e8f0e8", "#b7d0b7", "#7aa87a", "#4a7a4a", "#2a4a2a"],
      year: null, quality: "estimate", classes: 5,
      legend: "未取得可再散布的官方區域 GDP／GVA 表。各區為無資料（斜線）。全國 WDI 2025 名目 GDP 只寫摘要，不按人口分攤。這不是 GDP 色階。",
      values: field("grdp")
    },
    {
      id: "goods", label: "商品生產比重", group: "產業",
      format: pct,
      ramp: ["#f3ebe6", "#e0c8b4", "#c48a62", "#9a5530", "#5c2e14"],
      year: null, quality: "estimate", classes: 5,
      legend: "缺與 14 區同口徑的官方產業占比表；各區為無資料。",
      values: field("goods")
    },
    {
      id: "teff", label: "苔麩產量", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#f7f0d8", "#e6d59a", "#c9a84a", "#8f7420", "#5a4a12"],
      year: 2022, quality: "official", classes: 5,
      legend: "ESS ASS Meher 2021/22 私人農戶苔麩（公擔×0.1＝公噸）。提格雷／阿法爾／阿迪斯阿貝巴／中部／南部／西南為無資料；SNNP 列只寫摘要。貝尼山古爾為報告所刊前一年代理值。",
      values: field("teff"),
      total: nat.teff, qtyLabel: "全國苔麩", shareLabel: "占全國"
    },
    {
      id: "portsCargo", label: "分區貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: null, quality: "estimate", classes: 5,
      legend: "內陸國：無可對本圖 14 單位的官方分區乾港／貨運公噸表，各區為無資料（斜線）。不編造噸數。",
      values: field("portsCargo")
    }
  ];

  P.metrics = {
    items: items,
    tooltip: ["pop", "teff", "density"],
    compare: ["pop", "density", "teff", "grdp", "goods", "portsCargo"],
    panel: {
      region: [
        {
          type: "stats", title: "概況",
          stats: [
            { metric: "pop" }, { metric: "density" }, { metric: "areaKm2" },
            { metric: "grdp" }, { metric: "goods" },
            { metric: "teff" }, { metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "teff", "density"],
          top: 5
        },
        {
          type: "kv", title: "全國帳戶與殘差",
          rows: [
            { label: "人口（2025-07）", field: "pop" },
            { label: "14 區人口加總", field: "popRegionsSum" },
            { label: "人口差額（不攤）", field: "popResidual" },
            { label: "WDI 表面積 (km²)", field: "areaKm2" },
            { label: "14 區參考面積加總", field: "areaRegionsSum" },
            { label: "全國名目 GDP（美元）", field: "gdpUsd" },
            { label: "苔麩全國（公噸）", field: "teff" },
            { label: "苔麩已入圖區加總", field: "teffRegionsSum" },
            { label: "苔麩 SNNP 摘要殘差", field: "teffSnnpResidualTonnes" }
          ]
        },
        {
          type: "note", field: "gdpNote"
        },
        {
          type: "note", field: "portsNote"
        }
      ]
    }
  };
})(window.MapKitPlace);
