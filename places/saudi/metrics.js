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
  function sar(n) { return fmtInt(n) + " 里亞爾／月"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function sarM(n) { return fmtInt(n) + " 百萬里亞爾"; }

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
      id: "mfg", label: "製造業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: null,
      legend: "行政區製造業占附加價值比重本版待補（GASTAT 未見可比分區表）。全國產業結構見摘要；地圖顯示無資料。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: null,
      legend: "行政區農林漁比重／穀物產量本版待補。全國農林漁 GVA 2024 初步約占 GDP 2.5%，只寫在摘要。",
      values: field("agri")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該行政區已列港 2024 年總處理貨運合計（GASTAT 海事運輸統計 Table 8，公噸）。無已列港行政區為 0，不是無資料。全國合計見摘要。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2022,
      classes: 5,
      legend: "GASTAT 人口 2010–2022 行政區數列之 2022 年。全國 32,175,224。2024 年中全國估計另見摘要，未攤到各區。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國（2022）"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2022,
      legend: "2022 人口 ÷ Natural Earth 幾何面積（人/km²）。這是本圖計算，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "幾何面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2022,
      legend: "Natural Earth 10m admin-1 幾何估算（km²），不是 GASTAT 官方面積欄。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖"
    },
    {
      id: "hhIncomeMedian", label: "每戶可支配所得（中位數）", group: "經濟",
      format: sar,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "GASTAT HIES 2024：每戶每月可支配所得中位數（里亞爾）。全國 7,362。這是每戶收入水準，不是地區 GDP，也不可加總成全國 GDP。",
      values: field("hhIncomeMedian")
    },
    {
      id: "hhIncomeMean", label: "每戶可支配所得（平均）", group: "經濟",
      format: sar,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "GASTAT HIES 2024：每戶每月可支配所得平均（里亞爾）。全國 11,839。平均數會被高所得拉高；主色階用中位數。",
      values: field("hhIncomeMean")
    }
  ];

  P.metrics = {
    regionNoun: "行政區",
    tooltip: ["pop", "density", "hhIncomeMedian", "hhIncomeMean", "portsCargo"],
    compare: ["pop", "hhIncomeMedian", "hhIncomeMean", "portsCargo", "density"],
    items: items,
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { metric: "hhIncomeMedian", label: "每戶可支配所得中位數（2024）" },
            { metric: "hhIncomeMean", label: "每戶可支配所得平均（2024）" },
            { metric: "portsCargo", label: "已列港貨運（2024）", share: true }
          ]
        },
        {
          type: "stats", title: "人口與面積（2022／幾何）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "幾何面積" }
          ]
        },
        { type: "note", text: "行政區產業比重與穀物產量本版無資料。這不是 GDP；全國 GDP 見全國摘要。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "hhIncomeMedian", "hhIncomeMean", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（本圖 13 行政區）",
          rows: [
            ["人口（2022 行政區數列）", people(nat.pop)],
            ["人口（2024 年中估計，僅全國）", people(nat.pop2024)],
            ["本圖幾何面積合計", km2(nat.areaKm2)],
            ["2024 全國名目 GDP（初步，僅摘要）", sarM(nat.gdpNationalM)],
            ["2024 每戶所得中位數／平均", sar(nat.hhIncomeMedian) + "／" + sar(nat.hhIncomeMean)],
            ["2024 農林漁 GVA（全國）", sarM(nat.agriGvaM) + "（約占 GDP " + nat.agriShareGdp + "%）"],
            ["2024 本圖已列港處理貨運", tonne(nat.portsCargo)],
            ["2024 全國港口處理貨運", tonne(nat.nationalPortsHandled)]
          ]
        },
        { type: "note", text: "全國 GDP 不按人口分攤到 13 區。地區色階是家計調查每戶所得。已列 11 港加總等於全國 Table 8 合計。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
