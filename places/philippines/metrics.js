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
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " km²";
  }
  function bnPesosFromThou(n) {
    return (n / 1e6).toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 十億披索";
  }
  function pesos(n) { return fmtInt(n) + " 披索"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function thouPesos(n) { return fmtInt(n) + " 千披索"; }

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
      classes: 5,
      legend: "PSA 2025 年各區 GRDP 工業（Industry）占當期價比重。農林漁與服務見檔案卡。",
      values: field("ind")
    },
    {
      id: "agri", label: "農林漁比重", group: "產業",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2025,
      legend: "PSA 2025 AFF 占 GRDP 比重。",
      values: field("agri")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2025,
      legend: "PSA 2025 Services 占 GRDP 比重。",
      values: field("svc")
    },
    {
      id: "rice", label: "糙米產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2025,
      classes: 5,
      legend: "PSA 2025 年各區糙米（palay）產量（公噸）。NCR 未列於區域表，為無資料。",
      values: field("rice"),
      total: nat.rice, qtyLabel: "糙米", shareLabel: "占全國欄"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      classes: 5,
      legend: "該區已列港 2024 年公噸合計。無已列港之區為 0。PPA 未列港與私人碼頭差額不攤區；宿霧為 PortCalls 轉引 CPA。",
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
      legend: "PSA 2024 年人口普查（2024-07-01）各區總人口。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "人口÷陸域面積（本圖計算；面積為 OpenSTAT 刊上欄）。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "陸域面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2024,
      legend: "PSA OpenSTAT 陸域面積（km²）。全國欄 300,000 km²。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國欄"
    },
    {
      id: "grdp", label: "地區生產總值", group: "經濟",
      format: bnPesosFromThou,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      legend: "PSA 2025 年各區 GRDP，當期市場價（原表千披索；圖上顯示為十億披索）。不是按人口分攤全國 GDP。殘差不入圖。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GRDP", shareLabel: "占全國欄"
    },
    {
      id: "gdpPerCapita", label: "人均 GRDP", group: "經濟",
      format: pesos,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      legend: "PSA 2025 年每人 GRDP，當期價（披索）。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "區",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "ind", "rice", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "ind", "rice", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 GRDP）",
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
            { label: "GRDP", metric: "grdp" },
            { label: "人均 GRDP", metric: "gdpPerCapita" },
            { label: "糙米", metric: "rice" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking", title: "排行榜",
          metrics: ["pop", "grdp", "gdpPerCapita", "ind", "rice", "portsCargo"],
          top: 5,
          labels: { grdp: "GRDP", gdpPerCapita: "人均", ind: "工業", rice: "糙米", portsCargo: "港口" }
        },
        {
          type: "kv", title: "全國摘要",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "面積", metric: "areaKm2" },
            { label: "GRDP", metric: "grdp" },
            { label: "人均 GRDP", metric: "gdpPerCapita" },
            { label: "工業比重", value: pct(nat.ind) },
            { label: "農林漁比重", value: pct(nat.agri) },
            { label: "服務業比重", value: pct(nat.svc) },
            { label: "糙米產量", metric: "rice" },
            { label: "本圖已列港貨運", metric: "portsCargo" },
            { label: "PPA 全國貨運 2024", value: tonne(nat.ppaCargo) },
            { label: "GRDP 四捨五入差額", value: thouPesos(nat.grdpResidual || 0) }
          ]
        },
        {
          type: "note",
          field: "portsOtherNote",
          text: nat.portsOtherNote || ""
        }
      ]
    }
  };
})(window.MapKitPlace);
