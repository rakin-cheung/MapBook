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
  function taka(n) { return fmtInt(n) + " 塔卡／月"; }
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
      legend: "8 區製造業占附加價值比重本版待補（BBS 不編分區 GDP／GVA 產業表）。全國產業結構見摘要；地圖顯示無資料。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: null,
      legend: "8 區農林漁占附加價值比重本版待補。農糧色階改看稻米產量。",
      values: field("agri")
    },
    {
      id: "rice", label: "稻米產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 5,
      legend: "BBS 農年鑑 2023-24：Aus＋Aman＋Boro 分區合計（公噸）。全國 Total Rice 40,697,000 公噸；分區加總差額只寫摘要。",
      values: field("rice"),
      total: nat.riceDivisionSum, qtyLabel: "稻米", shareLabel: "占分區加總"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該區已列港 2023-24 貨運合計（SYB 表 7.43，公噸）。無已列港之區為 0，不是無資料。全國已列兩港合計見摘要。",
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
      legend: "BBS 普查 2022 調整後人口（Pocketbook 2025 表 2.3）。8 區加總等於全國調整後欄 169,828,912。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2022,
      legend: "調整後人口 ÷ 分區陸域（人/km²）。這是本圖計算。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2022,
      legend: "BBS／普查系統分區陸域（km²）。全國約 147,570。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "hhIncome", label: "家戶月均名目收入", group: "經濟",
      format: taka,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2022,
      classes: 5,
      legend: "BBS HIES 2022 表 4.5：各行政區家戶月均名目收入（塔卡）。全國 32,422。這是收入水準，不是地區 GDP，也不可加總成全國 GDP。BBS 不編分區 GDP。",
      values: field("hhIncome")
    },
    {
      id: "hhConsumption", label: "家戶月均消費支出", group: "經濟",
      format: taka,
      ramp: ["#e8eef6", "#c0d0e4", "#7f9fc4", "#4f6fa0", "#2a4068"],
      year: 2022,
      classes: 5,
      legend: "BBS HIES 2022 表 4.5：各行政區家戶月均消費支出（塔卡）。全國 30,603。這不是 GDP。",
      values: field("hhConsumption")
    }
  ];

  P.metrics = {
    regionNoun: "行政區",
    tooltip: ["pop", "density", "hhIncome", "rice", "portsCargo"],
    compare: ["pop", "hhIncome", "hhConsumption", "rice", "portsCargo", "density"],
    items: items,
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { metric: "hhIncome", label: "家戶月均名目收入（2022）" },
            { metric: "hhConsumption", label: "家戶月均消費支出（2022）" },
            { metric: "rice", label: "稻米產量（2023-24）", share: true },
            { metric: "portsCargo", label: "已列港貨運（2023-24）", share: true }
          ]
        },
        {
          type: "stats", title: "人口與面積（2022）", compact: true,
          rows: [
            { metric: "pop", label: "人口（調整後）", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "陸域面積" }
          ]
        },
        { type: "note", text: "分區產業比重本版無資料。經濟色階不是 GDP；全國 GDP 只寫在全國摘要，不按人口分攤。" }
      ],
      national: [
        {
          type: "ranking", title: "排行榜",
          metrics: ["pop", "hhIncome", "hhConsumption", "rice", "portsCargo"],
          top: 5,
          labels: { hhIncome: "家戶收入", hhConsumption: "家戶消費", rice: "稻米", portsCargo: "港口" }
        },
        {
          type: "kv", title: "全國摘要（8 行政區）",
          rows: [
            ["人口（2022 調整後）", people(nat.pop)],
            ["人口（2022 枚舉）", people(nat.popEnumerated)],
            ["陸域面積", km2(nat.areaKm2)],
            ["2024-25 全國名目 GDP（僅摘要）", fmtInt(nat.gdpMillionBdt) + " 百萬塔卡"],
            ["2024-25 人均 GDP（僅摘要）", fmtInt(nat.gdpPerCapitaUsd) + " 美元"],
            ["2022 家戶月均收入／消費", taka(nat.hhIncome) + "／" + taka(nat.hhConsumption)],
            ["2022 每人月均收入（僅摘要）", taka(nat.hhIncomePerMember)],
            ["2023-24 稻米（全國欄）", tonne(nat.rice)],
            ["稻米分區加總／差額", tonne(nat.riceDivisionSum) + "／" + tonne(nat.riceResidual)],
            ["2023-24 已列兩港貨運", tonne(nat.portsCargo)]
          ]
        },
        {
          type: "note",
          text: "BBS 不編分區 GDP，經濟色階用 HIES 家戶收入／消費。全國 GDP 不按人口分攤。佩拉港無年鑑公噸，未列入。產業比重本版無 8 區表。稻米分區加總與全國欄差額（約 " + fmtInt(nat.riceResidual) + " 公噸）只在摘要。"
        }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
