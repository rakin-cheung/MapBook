/* 指標與檔案卡定義。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var pts = P.points || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};
  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function pct(n) { return n.toFixed(1) + "%"; }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return n.toFixed(1) + " 人/km²"; }
  function km2(n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " km²"; }
  function rdMm(n) { return fmtInt(n) + " 百萬 RD$（當期價）"; }
  function rd(n) { return fmtInt(n) + " RD$（當期價）"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function byRegion(fn) {
    var o = {}; regions.forEach(function (r) { var v = fn(r); if (v != null) o[r.id] = v; }); return o;
  }
  function field(k) { return byRegion(function (r) { return r[k] != null ? r[k] : null; }); }
  function fieldAllowNull(k) {
    var o = {}; regions.forEach(function (r) { o[r.id] = r[k] != null ? r[k] : null; }); return o;
  }
  var items = [
    { id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry", format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"], year: 2024, quality: "estimate", classes: 5,
      legend: "本版無已核對的規劃區產業附加價值比重表。各區為無資料（斜線）。", values: fieldAllowNull("goods") },
    { id: "mfg", label: "製造業比重", group: "產業", format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"], year: 2024, quality: "estimate",
      legend: "區域製造業比重待補。", values: fieldAllowNull("mfg") },
    { id: "agri", label: "農林漁比重", group: "農糧", format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"], year: 2024, quality: "estimate",
      legend: "區域農林漁比重待補。", values: fieldAllowNull("agri") },
    { id: "rice", label: "稻米產量", group: "農糧", btnIcon: "btn-layer-agri", format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"], year: 2024, quality: "estimate", classes: 5,
      legend: "本版無已核對可再散布的規劃區／省級稻米產量表。各區為無資料。", values: fieldAllowNull("rice"),
      total: nat.rice, qtyLabel: "產量", shareLabel: "占全國" },
    { id: "portsCargo", label: "港口貨運", group: "港口", btnIcon: "btn-layer-ports", format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"], year: 2024, quality: "official", classes: 5,
      legend: "該區已列港口貨運合計（公噸；APORDOM 2024）。無已列港的區為 0，不是無資料。",
      values: field("portsCargo"), total: pts.displayedTotal, shareLabel: "占本圖已列港", qtyLabel: "貨運" },
    { id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people", format: people,
      ramp: ["#f2ebe3", "#e0cfc0", "#c4a288", "#9a7358", "#6b4a35"], year: 2022, quality: "official", classes: 5,
      legend: "ONE《X Censo 2022》常住人口，按 Ley 345-22 規劃區。全國 10,771,504。",
      values: field("pop"), total: nat.pop, qtyLabel: "人口", shareLabel: "占全國" },
    { id: "density", label: "人口密度", group: "人口", format: dens,
      ramp: ["#f2ebe3", "#e0cfc0", "#c4a288", "#9a7358", "#6b4a35"], year: 2022, quality: "official",
      legend: "本圖密度＝2022 普查人口÷IGN 2022 規劃區面積。", values: field("density") },
    { id: "areaKm2", label: "面積", group: "土地", format: km2,
      ramp: ["#eef2e8", "#d0d9c0", "#a8b888", "#7a9060", "#4e6038"], year: 2022, quality: "official",
      legend: "IGN 2022 規劃區面積（km²）。全國 48,186.74。",
      values: field("areaKm2"), total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國" },
    { id: "grdp", label: "區域 GDP（估計）", group: "經濟", btnIcon: "btn-layer-economy", format: rdMm,
      ramp: ["#e8eef6", "#c0d0e4", "#7a9cc0", "#3d6a98", "#1e4060"], year: 2024, quality: "estimate", classes: 5,
      legend: "財政經濟部《PIB Regional 2015-2024》2024 比重 × WDI NY.GDP.MKTP.CN 2024（百萬 RD$）。不是 BCRD 省級國民帳戶。Extra-región 不入區。",
      values: field("grdp"), total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國 LCU" },
    { id: "gdpPerCapita", label: "人均區域 GDP", group: "經濟", format: rd,
      ramp: ["#e8eef6", "#c0d0e4", "#7a9cc0", "#3d6a98", "#1e4060"], year: 2024, quality: "estimate", classes: 5,
      legend: "本圖人均＝區域 GDP 估計×1,000,000÷2022 普查人口。跨年（經濟 2024／人口 2022）。",
      values: field("gdpPerCapita") }
  ];
  P.metrics = {
    items: items,
    tooltip: ["pop", "grdp", "gdpPerCapita", "goods", "rice", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "rice", "portsCargo"],
    panel: {
      region: [{ type: "kv", title: "基本資料", rows: [
        { label: "人口", metric: "pop" }, { label: "面積", metric: "areaKm2" }, { label: "密度", metric: "density" },
        { label: "區域 GDP（估計）", metric: "grdp" }, { label: "人均區域 GDP", metric: "gdpPerCapita" },
        { label: "商品生產比重", metric: "goods" }, { label: "稻米產量", metric: "rice" },
        { label: "已列港貨運", metric: "portsCargo" }]}],
      national: [
        { type: "ranking", title: "排行榜",
          metrics: ["pop", "grdp", "gdpPerCapita", "goods", "rice", "portsCargo"], top: 5,
          labels: { grdp: "區域GDP", gdpPerCapita: "人均", goods: "產業", rice: "稻米", portsCargo: "港口" } },
        { type: "kv", title: "全國摘要（本圖 10 規劃區）", rows: [
          { label: "人口（2022 普查）", metric: "pop" }, { label: "面積（IGN）", metric: "areaKm2" },
          { label: "全國 GDP（WDI LCU）", metric: "grdp" }, { label: "人均（本圖）", metric: "gdpPerCapita" },
          { label: "已列港貨運", metric: "portsCargo" }]},
        { type: "note", text: "地區 GDP＝財政經濟部 2024 比重 × WDI 2024 當期本幣全國 GDP。Extra-región 不攤區。區域產業與稻米產量待補。港口 APORDOM 2024。" }
      ]
    }
  };
})(window.MapKitPlace);
