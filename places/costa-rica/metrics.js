/* 指標與檔案卡定義。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};

  function fmtInt(n) {
    if (n == null || isNaN(n)) return "—";
    return Math.round(n).toLocaleString("zh-Hant");
  }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return (n == null ? "—" : n.toFixed(1) + " 人/km²"); }
  function km2(n) {
    return n == null ? "—" : n.toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " km²";
  }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function crcBn(n) {
    if (n == null) return "—";
    return (n / 1000).toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 十億科朗";
  }
  function usdB(n) {
    if (n == null) return "—";
    return (n / 1e9).toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 億美元";
  }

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

  P.metrics = {
    items: [
      {
        id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-pop",
        format: people,
        ramp: ["#e8eef6", "#b8cce0", "#7a9fbf", "#4a6f94", "#2a4468"],
        year: 2025,
        quality: "official",
        classes: 5,
        legend: "INEC《Estimaciones y proyecciones subnacionales…》Kit C3：2025-06-30 省人口（推估）。7 省加總與全國欄之四捨五入差額只寫摘要，不攤省。",
        values: field("pop"),
        total: nat.popRegionsSum, qtyLabel: "已列省人口", shareLabel: "占已列省"
      },
      {
        id: "density", label: "人口密度", group: "人口",
        format: dens,
        ramp: ["#f0ebe3", "#d9cbb6", "#b89a72", "#8a6a42", "#5a4328"],
        year: 2025,
        quality: "estimate",
        classes: 5,
        legend: "2025-06-30 人口 ÷ IGN／SNIT DTA 2025 省面積。這是本圖計算，不是年報已刊密度欄。",
        values: field("density")
      },
      {
        id: "areaKm2", label: "面積", group: "人口",
        format: km2,
        year: 2025,
        quality: "official",
        classes: 5,
        legend: "IGN／SNIT《División Territorial Administrativa 2025》省面積（km²）。蓬塔雷納斯含可可斯島。全國欄為 7 省加總。",
        values: field("areaKm2"),
        total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占參考全國"
      },
      {
        id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-gdp",
        format: crcBn,
        ramp: ["#eaf5ef", "#b7dec8", "#6fb890", "#3d8a5e", "#1f5a38"],
        year: null,
        quality: "estimate",
        classes: 5,
        legend: "BCCR 有 PIB cantonal 互動系列，但本版未取得可再散布的完整省級加總表；7 省全部無資料。全國當期價 PIB（BCCR 2024）與世界圖 WDI 美元 GDP 只寫摘要，不按人口分攤。",
        values: field("grdp"),
        total: null
      },
      {
        id: "goods", label: "廣義工業占 GVA", group: "產業",
        format: function (n) { return n == null ? "—" : n.toFixed(1) + "%"; },
        ramp: ["#f6efe8", "#e0c9b0", "#c4926a", "#9a6238", "#6a3a18"],
        year: null,
        quality: "estimate",
        classes: 5,
        legend: "無完整可再散布的省級產業占比表；本版 7 省無資料。",
        values: field("goods")
      },
      {
        id: "banana", label: "出口香蕉產量", group: "農糧與資源", btnIcon: "btn-layer-agri",
        format: tonne,
        ramp: ["#eef6e8", "#c5dfb0", "#8fbf6a", "#5a9140", "#355c24"],
        year: 2023,
        quality: "official",
        classes: 5,
        legend: "SEPSA《Boletín Estadístico Agropecuario》N°34 Cuadro 4／Corbana：2023* 出口香蕉公噸，縣加總至省。未列產區記 0；「Desconocido」殘差只寫摘要。",
        values: field("banana"),
        total: nat.bananaRegionsSum, qtyLabel: "已列省產量", shareLabel: "占已列省"
      },
      {
        id: "portsCargo", label: "港口貨運量", group: "物流與港口", btnIcon: "btn-layer-port",
        format: tonne,
        ramp: ["#e8f0f6", "#b7cfe0", "#6f9ab8", "#3d6a8a", "#1f4058"],
        year: 2024,
        quality: "official",
        classes: 5,
        legend: "ARESEP 開放資料 2024 年合計：JAPDEVA（利蒙省）與 INCOP（蓬塔雷納斯／卡爾德拉）。無已列港記 0。",
        values: field("portsCargo"),
        total: nat.portsRegionsSum, qtyLabel: "已列港合計", shareLabel: "占已列港"
      }
    ],
    tooltip: ["pop", "grdp", "banana", "portsCargo"],
    compare: ["pop", "grdp", "banana", "portsCargo", "density"],
    panel: {
      region: [
        {
          type: "stats",
          title: "人口與面積",
          compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats",
          title: "經濟／農糧／港口",
          compact: true,
          rows: [
            { metric: "grdp", label: "地區 GDP（待補）" },
            { metric: "goods", label: "廣義工業占比（待補）" },
            { metric: "banana", label: "出口香蕉（2023*）", share: true },
            { metric: "portsCargo", label: "已列港貨運（2024）", share: true }
          ]
        },
        { type: "note", text: "地區 GDP 與產業占比本版無省表。無已列港的省貨運為 0。機場旅客量待補。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "goods", "banana", "portsCargo"],
          top: 5
        },
        {
          type: "kv",
          title: "全國摘要（7 省）",
          rows: [
            ["人口（2025-06-30）", people(nat.pop)],
            ["7 省人口加總", people(nat.popRegionsSum)],
            ["人口差額（不攤）", fmtInt(nat.popResidual) + " 人"],
            ["面積（DTA 2025 加總）", km2(nat.areaKm2)],
            ["全國 PIB 2024（BCCR）", crcBn(nat.gdpNationalCrcMn)],
            ["WDI 2025 名目 GDP（摘要）", usdB(nat.gdpWdiUsd)],
            ["出口香蕉 2023*（全國）", tonne(nat.banana)],
            ["香蕉已列省加總", tonne(nat.bananaRegionsSum)],
            ["香蕉 Desconocido（不攤）", tonne(nat.bananaUnknown)],
            ["已列港貨運 2024", tonne(nat.portsCargo)]
          ]
        },
        {
          type: "note",
          text: "地區 GDP 無表：不按人口分攤。香蕉「Desconocido」與人口四捨五入差額只寫摘要。WDI 美元 GDP 不作色階。"
        }
      ]
    }
  };
})(window.MapKitPlace);
