/* 指標與檔案卡定義：把本地原始資料轉成引擎通用格式。
   需在 indicators.js、points.js、airports.js 之後載入。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function pct(n) { return n.toFixed(1) + "%"; }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return n.toFixed(1) + " 人/km²"; }
  function km2(n) {
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " km²";
  }
  function kshM(n) { return fmtInt(n) + " 百萬先令"; }
  function ksh(n) { return fmtInt(n) + " 先令"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }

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
      year: 2024,
      quality: "estimate",
      classes: 5,
      legend: "KNBS 2019 普查人口推估摘要：2024 年縣級推估。47 縣加總與全國欄之差不攤縣。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0ebe3", "#d9cbb6", "#b89a72", "#8a6a42", "#5a4328"],
      year: 2024,
      quality: "estimate",
      classes: 5,
      legend: "本圖人口密度＝2024 推估人口÷geoBoundaries 參考面積。不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eef2ea", "#cfd9c4", "#9fb48a", "#6f8f55", "#3f5f2a"],
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "geoBoundaries 多邊形等積投影參考面積（含部分水域）。不是地籍官方面積。",
      values: field("areaKm2"),
      total: nat.areaRegionsSum, qtyLabel: "參考面積"
    },
    {
      id: "grdp", label: "地區產值（GCP）", group: "經濟", btnIcon: "btn-layer-econ",
      format: kshM,
      ramp: ["#e8f0e8", "#b7d0b7", "#7aa87a", "#4a7a4a", "#2a4a2a"],
      year: 2023,
      quality: "official",
      classes: 5,
      legend: "KNBS GCP 2024 Table 5：2023 年當期價地區產值（百萬肯亞先令）。官方 Total 13,891,146；縣加總差額不攤。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GCP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GCP", group: "經濟",
      format: ksh,
      ramp: ["#f5eef6", "#dcc6e0", "#b88fbf", "#8a5a94", "#5a2a68"],
      year: 2023,
      quality: "estimate",
      classes: 5,
      legend: "本圖人均 GCP＝該縣 2023 GCP÷同年人口推估。全國摘要另列報告所引 2023 年 KSh 293,229。",
      values: field("gdpPerCapita")
    },
    {
      id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2023,
      quality: "official",
      classes: 5,
      legend: "農林漁＋礦業＋製造＋電力＋供水／廢棄物＋營造 占該縣 2023 GCP 比重（Annexe I÷Table 5）。",
      values: field("goods")
    },
    {
      id: "mfgShare", label: "製造比重", group: "產業",
      format: pct,
      ramp: ["#eef2f6", "#c5d0de", "#8fa3bc", "#5a7394", "#2f4560"],
      year: 2023,
      quality: "official",
      classes: 5,
      legend: "製造業增加值占該縣 2023 GCP 比重（Annexe I）。",
      values: field("mfgShare")
    },
    {
      id: "agriShare", label: "農林漁比重", group: "產業",
      format: pct,
      ramp: ["#eef6ea", "#c5dcb8", "#8fbc7a", "#5a944a", "#2f6028"],
      year: 2023,
      quality: "official",
      classes: 5,
      legend: "農林漁增加值占該縣 2023 GCP 比重（Annexe I）。",
      values: field("agriShare")
    },
    {
      id: "maize", label: "玉米產量", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#f4f0e4", "#ddd2a8", "#c4ad6a", "#9a8438", "#6a5820"],
      year: 2024,
      quality: "prelim",
      classes: 5,
      legend: "KNBS／農業部《國家農業生產報告 2025》Annex 1：2024* 暫定玉米產量（公噸）。縣加總差額不攤。",
      values: field("maize"),
      total: nat.maize, qtyLabel: "產量", shareLabel: "占全國"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-ports",
      format: tonne,
      ramp: ["#e8eef4", "#b8c8d8", "#7a98b0", "#4a6880", "#2a4050"],
      year: 2024,
      quality: "official",
      classes: 5,
      legend: "KPA 2024：蒙巴薩／拉穆／基蘇木已列港公噸合計入縣。無已列港的縣記 0。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "貨運", shareLabel: "占已列"
    }
  ];

  P.metrics = {
    items: items,
    tooltip: ["pop", "grdp", "gdpPerCapita", "goods", "maize", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "maize", "portsCargo"],
    panel: {
      region: [
        {
          type: "kv",
          title: "基本資料",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "面積", metric: "areaKm2" },
            { label: "密度", metric: "density" },
            { label: "地區產值 GCP", metric: "grdp" },
            { label: "人均 GCP", metric: "gdpPerCapita" },
            { label: "商品生產比重", metric: "goods" },
            { label: "製造比重", metric: "mfgShare" },
            { label: "農林漁比重", metric: "agriShare" },
            { label: "玉米產量", metric: "maize" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking",
          title: "排行榜",
          metrics: ["pop", "grdp", "gdpPerCapita", "goods", "maize", "portsCargo"],
          top: 5,
          labels: {
            grdp: "GCP",
            gdpPerCapita: "人均",
            goods: "商品生產",
            maize: "玉米",
            portsCargo: "港口"
          }
        },
        {
          type: "kv",
          title: "全國摘要（本圖 47 縣）",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "參考面積合計", metric: "areaKm2" },
            { label: "GCP（官方 Total）", metric: "grdp" },
            { label: "人均 GCP（縣級色階）", metric: "gdpPerCapita" },
            { label: "玉米（2024*）", metric: "maize" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note",
          text: "GCP 為 KNBS 2024 報告 2023 年當期價。47 縣加總與官方 Total 差額 " +
            (nat.grdpResidual != null ? nat.grdpResidual : "—") +
            " 百萬先令，不攤縣。人口縣加總差額 " +
            (nat.popResidual != null ? nat.popResidual : "—") +
            " 人，不攤縣。全國人均 GDP 報告引述 2023 年 KSh 293,229。港口為蒙巴薩＋拉穆＋基蘇木 2024 公噸。"
        }
      ]
    }
  };
})(window.MapKitPlace);
