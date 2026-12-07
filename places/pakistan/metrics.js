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
  function pkr(n) { return fmtInt(n) + " 盧比／月"; }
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
      id: "mfg", label: "製造業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: null,
      legend: "5 單位製造業占附加價值比重本版待補（PBS 不編省級 GRP／GVA 產業表）。全國產業結構見摘要；地圖顯示無資料。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: null,
      legend: "5 單位農林漁占附加價值比重本版待補。農糧色階改看小麥產量。",
      values: field("agri")
    },
    {
      id: "wheat", label: "小麥產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 5,
      legend: "MNFS Cap 2024／分區作物表 2023-24：分省小麥產量（公噸）。全國欄 31,814,740 公噸；伊斯蘭堡未列種麥為 0。",
      values: field("wheat"),
      total: nat.wheatProvinceSum, qtyLabel: "小麥", shareLabel: "占分省加總"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該單位已列港 FY 2023-24 貨運合計（公噸）。無已列港之單位為 0，不是無資料。三港合計見摘要。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      legend: "PBS 普查 2023 Table 1。5 單位加總等於全國欄 241,499,431（不含阿扎德克什米爾與 Gilgit-Baltistan）。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占本圖全國欄"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2023,
      legend: "普查人口 ÷ Table 1 陸域（人/km²）。這是本圖計算。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2023,
      legend: "PBS 普查 2023 Table 1 陸域（km²）。全國 796,096。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "hhIncome", label: "家戶月均名目收入", group: "經濟",
      format: pkr,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2019,
      classes: 5,
      legend: "PBS HIES 2018-19：家戶月均名目收入（盧比）。這不是地區 GDP，不可加總。伊斯蘭堡無分列＝無資料。",
      values: field("hhIncome")
    },
    {
      id: "hhConsumption", label: "家戶月均消費支出", group: "經濟",
      format: pkr,
      ramp: ["#e8eef6", "#c5d4e8", "#8aa3c8", "#4f6f9a", "#2a4466"],
      year: 2019,
      classes: 5,
      legend: "PBS HIES 2018-19：家戶月均消費支出（盧比）。不是 GDP。伊斯蘭堡無分列＝無資料。",
      values: field("hhConsumption")
    }
  ];

  P.metrics = {
    items: items,
    tooltip: ["pop", "hhIncome", "wheat", "portsCargo"],
    compare: ["pop", "hhIncome", "hhConsumption", "wheat", "portsCargo"],
    panel: {
      region: [
        {
          type: "stats", title: "基本資料",
          rows: [
            { metric: "pop", label: "人口（普查 2023）", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "陸域面積" },
            { metric: "hhIncome", label: "家戶月均收入" },
            { metric: "hhConsumption", label: "家戶月均消費" },
            { metric: "wheat", label: "小麥產量", share: true },
            { metric: "portsCargo", label: "已列港貨運", share: true }
          ]
        },
        { type: "note", text: "分省產業比重本版無資料。經濟色階不是 GDP；全國 GDP 只寫在全國摘要，不按人口分攤。阿扎德克什米爾與 Gilgit-Baltistan 不是可選區。" }
      ],
      national: [
        {
          type: "ranking", title: "排行榜",
          metrics: ["pop", "hhIncome", "hhConsumption", "wheat", "portsCargo"],
          top: 5,
          labels: { hhIncome: "家戶收入", hhConsumption: "家戶消費", wheat: "小麥", portsCargo: "港口" }
        },
        {
          type: "kv", title: "全國摘要（本圖 5 單位）",
          rows: [
            ["人口（2023，4 省＋ICT）", people(nat.pop)],
            ["阿扎德克什米爾人口（僅摘要）", people(nat.ajkPop)],
            ["Gilgit-Baltistan 人口（僅摘要）", people(nat.gbPop)],
            ["含 AJK／GB 合計（僅摘要）", people(nat.popWithAjkGb)],
            ["陸域面積（Table 1）", km2(nat.areaKm2)],
            ["2024-25 全國名目 GDP（僅摘要）", fmtInt(nat.gdpMillionPkr) + " 百萬盧比"],
            ["全國產業比重 農／工／服（僅摘要）", pct(nat.agri) + "／" + pct(nat.ind) + "／" + pct(nat.svc)],
            ["2018-19 家戶月均收入／消費", pkr(nat.hhIncome) + "／" + pkr(nat.hhConsumption)],
            ["2023-24 小麥（全國欄）", tonne(nat.wheat)],
            ["小麥分省加總／差額", tonne(nat.wheatProvinceSum) + "／" + tonne(nat.wheatResidual)],
            ["2023-24 已列三港貨運", tonne(nat.portsCargo)]
          ]
        },
        {
          type: "note",
          text: "PBS 不編省級 GDP，經濟色階用 HIES 家戶收入／消費。全國 GDP 不按人口分攤。阿扎德克什米爾與 Gilgit-Baltistan 人口只在摘要；整個查謨－克什米爾地位有國際爭議；本圖不作主權或政治地位認定。印度管治區見印度包。產業比重本版無 5 單位表。"
        }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
