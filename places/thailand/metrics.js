/* 指標與檔案卡定義：把本地原始資料轉成引擎通用格式。
   需在 indicators.js、points.js、airports.js 之後載入。 */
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
  function km2(n) {
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " km²";
  }
  function thbM(n) { return fmtInt(n) + " 百萬銖"; }
  function thb(n) { return fmtInt(n) + " 銖"; }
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
      id: "ind", label: "工業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2025,
      legend: "工業（含營造）占該府 GPP 比重。本版各省無 NESDC 分府產業全表，全部為無資料（斜線）。全國工業占 GDP 見摘要（世界銀行 2025）。",
      values: field("ind")
    },
    {
      id: "agri", label: "農林漁比重", group: "產業",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2025,
      legend: "農林漁占該府 GPP 比重。本版各省無資料。全國農林漁占 GDP 見摘要（世界銀行 2025）。",
      values: field("agri")
    },
    {
      id: "mfg", label: "製造業比重", group: "產業",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2025,
      legend: "製造業占該府 GPP 比重。本版各省無資料。全國製造業占 GDP 見摘要（世界銀行 2025）。",
      values: field("mfg")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2025,
      legend: "服務業占該府 GPP 比重。本版各省無資料。全國服務業占 GDP 見摘要（世界銀行 2025）。",
      values: field("svc")
    },
    {
      id: "rice", label: "主要季稻產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "主要季稻（ข้าวนาปี／Major Rice）產量（NSO 年鑑表 11.4，2024，公噸）。不含二季稻。77 府加總等於全國欄。",
      values: field("rice"),
      total: nat.rice, qtyLabel: "稻穀", shareLabel: "占全國欄"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該府已列港口會計年度 2024 貨運合計（PAT／NSO 表 15.15，公噸）。本圖僅曼谷港與林查班港。無已列港之府為 0，不是無資料。其餘港不攤進各府。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "NSO 年鑑表 1.5：2024 年登記人口（內政部）。全國用刊上 Whole Kingdom 欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "刊上密度（人/km²）。面積＝人口÷密度（本圖反算）。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2024,
      legend: "面積＝登記人口÷刊上密度（km²）。不是另刊地籍官方面積。全國＝全國人口÷128.5。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "府別 GPP", group: "經濟",
      format: thbM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      quality: "prelim",
      legend: "府別 GPP（ผลิตภัณฑ์จังหวัด），當期市場價格，2023 年初步（NESDC／NSO 年鑑表 10.14，百萬泰銖）。殘差不入圖。不可用人口占比分攤全國。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GPP", shareLabel: "占全國欄"
    },
    {
      id: "gdpPerCapita", label: "人均 GPP", group: "經濟",
      format: thb,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      quality: "prelim",
      legend: "人均 GPP，當期價，2023 年初步（刊上官方欄，銖）。NESDC 推估人口口徑，與本圖登記人口不同；受通勤影響。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "府",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "ind", "rice", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "ind", "rice", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 GPP；本版府級待補）",
          parts: [
            { metric: "agri", color: "#3e8f4a" },
            { metric: "ind", color: "#A86A3C" },
            { metric: "svc", color: "#4f7fa0" }
          ]
        },
        {
          type: "kv", title: "基本資料",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "面積", metric: "areaKm2" },
            { label: "密度", metric: "density" },
            { label: "府別 GPP", metric: "grdp" },
            { label: "人均 GPP", metric: "gdpPerCapita" },
            { label: "主要季稻", metric: "rice" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking", title: "排行榜",
          metrics: ["pop", "grdp", "gdpPerCapita", "ind", "rice", "portsCargo"],
          top: 5,
          labels: { grdp: "GPP", gdpPerCapita: "人均", ind: "工業", rice: "季稻", portsCargo: "港口" }
        },
        {
          type: "kv", title: "全國摘要",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "面積", metric: "areaKm2" },
            { label: "GPP", metric: "grdp" },
            { label: "人均 GPP", metric: "gdpPerCapita" },
            { label: "主要季稻", metric: "rice" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note", field: "portsNote",
          text: "全國產業占比（世界銀行 2025）：農林漁 " + (nat.agri != null ? nat.agri.toFixed(1) : "—") + "%、工業 " + (nat.ind != null ? nat.ind.toFixed(1) : "—") + "%、製造 " + (nat.mfg != null ? nat.mfg.toFixed(1) : "—") + "%、服務 " + (nat.svc != null ? nat.svc.toFixed(1) : "—") + "%。GPP 殘差 " + (nat.residualGpp != null ? nat.residualGpp.toLocaleString("zh-Hant") : "—") + " 百萬銖只在摘要。已列港貨運約 " + (pts.displayedTotal != null ? Math.round(pts.displayedTotal / 1e6).toLocaleString("zh-Hant") : "—") + " Mt（曼谷＋林查班）；貨櫃約 " + (nat.portsTeu != null ? Math.round(nat.portsTeu / 1000).toLocaleString("zh-Hant") : "—") + " 千 TEU。其餘港不攤府。"
        }
      ]
    }
  };
})(window.MapKitPlace);
