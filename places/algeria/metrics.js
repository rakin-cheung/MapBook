/* 指標與檔案卡定義：把本地原始資料轉成引擎通用格式。
   需在 indicators.js、points.js、airports.js 之後載入。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var pts = P.points || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return n.toFixed(1) + " 人/km²"; }
  function km2(n) {
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " km²";
  }
  function kt(n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " 千公噸"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function pct(n) { return n.toFixed(1) + "%"; }
  function usdB(n) { return (n / 1e9).toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 十億美元"; }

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
      year: 2008,
      quality: "official",
      classes: 5,
      legend: "ONS RGPH 2008：普通與集體住戶常住人口。48 省加總等於全國欄 34,080,030。較新全國估計只寫摘要，不回推到省。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國普查"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0ebe3", "#d9cbb6", "#b89a72", "#8a6a42", "#5a4328"],
      year: 2008,
      quality: "estimate",
      classes: 5,
      legend: "本圖人口密度＝RGPH 2008 人口÷參考面積。不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eef2ea", "#cfd9c4", "#9fb48a", "#6f8f55", "#3f5f2a"],
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "48 省參考陸域面積（km²），不是地籍官方面積。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占參考全國"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-gdp",
      format: usdB,
      ramp: ["#eaf5ef", "#b7dec8", "#6fb890", "#3d8a5e", "#1f5a38"],
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "ONS／DGPP 未提供可再散布的完整省級 PIB；ENCV 2011 家計支出只按大區。本版 48 省全部無資料。全國 GDP 見摘要，不按人口分攤。",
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
      legend: "無與官方地區帳戶同口徑的完整 48 省製造業占比表；本版全部無資料。",
      values: field("mfg")
    },
    {
      id: "cereals", label: "冬穀產量", group: "農糧",
      format: kt,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: "2018/19",
      quality: "official",
      classes: 5,
      legend: "MADR Serie B 2019：冬穀合計產量（公擔÷10000＝千公噸）。廷杜夫為 0。省加總與全國欄差額不攤省。",
      values: field("cereals"),
      total: nat.cerealsKt, qtyLabel: "冬穀", shareLabel: "占全國欄"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-ports",
      format: tonne,
      ramp: ["#e6eef6", "#b4cce0", "#6f9ab8", "#3f6f90", "#1f4460"],
      year: 2023,
      quality: "estimate",
      classes: 5,
      legend: "全國 2023 年約 1.26 億公噸只寫摘要。本版核對到同年分港絕對公噸的只有斯基克達（23,691,031 公噸）；其他有港省記無資料；無已列港的省記 0。不把全國數攤省。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "全國吞吐", shareLabel: "—"
    }
  ];

  P.metrics = {
    items: items,
    classes: 5,
    tooltip: ["pop", "cereals", "portsCargo", "density"],
    compare: ["pop", "cereals", "portsCargo", "density", "areaKm2"],
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { label: "人口（2008）", metric: "pop" },
            { label: "密度", metric: "density" },
            { label: "面積", metric: "areaKm2" },
            { label: "冬穀", metric: "cereals" },
            { label: "港口貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note",
          text: "經濟／產業：無可用省級 GDP 或產業占比表，顯示無資料。建制為 48 省，不拆 2019 年新省。"
        }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "cereals", "portsCargo"],
          top: 5
        },
        {
          type: "kv",
          rows: [
            { label: "普查人口（2008）", field: "pop" },
            { label: "年中人口（2023）", field: "popMid2023" },
            { label: "年初人口（2024）", field: "popJan2024" },
            { label: "參考面積", field: "areaKm2" },
            { label: "世界銀行陸域", field: "areaWbKm2" },
            { label: "全國 GDP（美元，WDI）", field: "gdpUsd" },
            { label: "冬穀全國欄", field: "cerealsKt" },
            { label: "港口全國（2023）", field: "portsCargo" },
            { label: "已核對分港合計", field: "portsAssigned" },
            { label: "未分配港口差額", field: "portsResidual" }
          ]
        },
        {
          type: "note",
          field: "gdpNote"
        },
        {
          type: "note",
          text: "Wilaya 建制：" + (nat.wilayaVintage || "48") + "。西撒哈拉不入本圖統計。"
        }
      ]
    }
  };

  // formatters for national kv numeric fields
  var natFmt = {
    pop: people,
    popMid2023: people,
    popJan2024: people,
    areaKm2: km2,
    areaWbKm2: km2,
    gdpUsd: usdB,
    cerealsKt: kt,
    portsCargo: tonne,
    portsAssigned: tonne,
    portsResidual: tonne
  };
  P.metrics.nationalFormats = natFmt;
})(window.MapKitPlace);
