/* 指標與檔案卡定義。 */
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
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " km²";
  }
  function usd(n) { return fmtInt(n) + " 美元"; }
  function usdB(n) { return ((n / 1e8)).toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " 億美元"; }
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
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people,
      ramp: ["#f2ebe3", "#e0d0bc", "#c4a882", "#8f6b45", "#5a3d24"],
      year: 2025,
      classes: 5,
      legend: "常住人口（U.S. Census Bureau Vintage 2025，PRM-EST2025-POP，2025-07-01）。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全島"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      year: 2025,
      classes: 5,
      ramp: ["#f4f0ea", "#ddd2c4", "#b39a7c", "#7d6144", "#4a3524"],
      legend: "人口密度＝2025-07-01 人口 ÷ Gazetteer 2024 陸域面積。本圖計算，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "陸域面積", group: "人口",
      format: km2,
      year: 2024,
      classes: 5,
      ramp: ["#eef2e8", "#d0dcbd", "#a3bc84", "#6f9150", "#3f5c2c"],
      legend: "陸域面積（U.S. Census Gazetteer 2024 ALAND，km²）。含水域另計，本圖色階用陸域。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全島"
    },
    {
      id: "medianHH", label: "家庭所得中位數", group: "經濟", btnIcon: "btn-layer-economy",
      format: usd,
      year: 2024,
      classes: 5,
      ramp: ["#e8eef6", "#c2d2e6", "#7f9fc4", "#4a6f9a", "#2a4468"],
      legend: "家庭所得中位數（ACS／PRCS 2020–2024 五年估計，2024 年物價美元，表 B19013）。這是每戶收入水準，不是市鎮 GDP；島嶼 GDP 不按人口分攤。",
      values: field("medianHH")
    },
    {
      id: "pcIncome", label: "人均所得", group: "經濟",
      format: usd,
      year: 2024,
      classes: 5,
      ramp: ["#eef6f2", "#c5e0d4", "#7fb8a0", "#4a8870", "#2a5544"],
      legend: "人均所得（ACS／PRCS 2020–2024 五年估計，2024 年物價美元，表 B19301）。不是人均 GDP。",
      values: field("pcIncome")
    },
    {
      id: "goods", label: "商品相關就業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      year: 2024,
      classes: 5,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      legend: "農林漁礦＋營造＋製造占民間就業比重（ACS／PRCS 2020–2024，表 C24050）。是就業結構，不是 GDP 產業占比。",
      values: field("goods")
    },
    {
      id: "mfg", label: "製造業就業比重", group: "產業",
      format: pct,
      year: 2024,
      classes: 5,
      ramp: ["#f5e6d8", "#e0c4a0", "#c49a60", "#8a6230", "#4a3010"],
      legend: "製造業占民間就業比重（ACS／PRCS 2020–2024，C24050）。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁就業比重", group: "產業",
      format: pct,
      year: 2024,
      classes: 5,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      legend: "農林漁礦占民間就業比重（ACS／PRCS 2020–2024，C24050）。不是農作物公噸。",
      values: field("agri")
    },
    {
      id: "svc", label: "服務就業比重", group: "產業",
      format: pct,
      year: 2024,
      classes: 5,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      legend: "非商品相關就業占民間就業比重（ACS／PRCS 2020–2024，C24050 推算）。",
      values: field("svc")
    },
    {
      id: "coffee", label: "咖啡產量", group: "農糧", btnIcon: "btn-layer-resources",
      format: function (n) { return fmtInt(n) + " cwt"; },
      year: 2022,
      classes: 5,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      legend: "市鎮咖啡／農作物公噸本版無已核對可再散布表（USDA 2022 農業普查以 8 農業區為主）。各市鎮為無資料；全島咖啡採收只寫摘要。",
      values: field("coffee")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-ports",
      format: tonne,
      year: 2023,
      classes: 5,
      ramp: ["#e8eef6", "#c2d2e6", "#7f9fc4", "#4a6f9a", "#2a4468"],
      legend: "已列港貨運公噸（USDOT MFN／USACE WCSC CY2023 短噸改公噸）。聖胡安、蓬塞入圖；未列港市鎮為 0；全島殘差只寫摘要，不攤。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "已列港", shareLabel: "占已列"
    }
  ];

  P.metrics = {
    items: items,
    tooltip: ["pop", "density", "medianHH", "pcIncome", "goods", "coffee", "portsCargo"],
    compare: ["pop", "medianHH", "pcIncome", "goods", "coffee", "portsCargo"],
    panel: {
      region: [
        {
          type: "stats", title: "人口與土地", compact: true,
          stats: [
            { metric: "pop", label: "2025-07-01 常住" },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "陸域面積" }
          ]
        },
        {
          type: "stats", title: "收入與產業（不是市鎮 GDP）", compact: true,
          stats: [
            { metric: "medianHH", label: "家庭所得中位數" },
            { metric: "pcIncome", label: "人均所得" },
            { metric: "goods", label: "商品相關就業" },
            { metric: "mfg", label: "製造業就業" },
            { metric: "agri", label: "農林漁就業" }
          ]
        },
        {
          type: "stats", title: "農糧與物流", compact: true,
          stats: [
            { metric: "coffee", label: "咖啡產量（市鎮）" },
            { metric: "portsCargo", label: "港口貨運" }
          ]
        },
        { type: "note", text: "波多黎各是美國非建制領地，不是主權國家。市鎮無官方 GDP；島嶼 GDP 不按人口分攤。咖啡市鎮產量無資料。機場旅客量待補。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "medianHH", "pcIncome", "goods", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全島摘要（78 市鎮）",
          rows: [
            ["地位", "美國非建制領地（不是主權國家）"],
            ["2025-07-01 常住", people(nat.pop)],
            ["陸域面積", km2(nat.areaKm2)],
            ["世界總圖 WDI 2025 名目 GDP（參考）", usdB(nat.gdpWdi2025)],
            ["BEA GDP 2022 當期價（百萬美元）", fmtInt(nat.gdpBea2022M) + " 百萬"],
            ["JP 產品總額 FY2024p（百萬美元）", nat.productoBrutoJpFy2024M.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 百萬"],
            ["USDA 2022 咖啡採收（全島）", fmtInt(nat.coffeeCwt2022) + " cwt"],
            ["2023 已列港貨運", tonne(nat.portsCargo)],
            ["2023 全島港運（只列摘要）", tonne(nat.portsIslandTotalT2023)],
            ["2023 未列港殘差（只列摘要）", tonne(nat.portsResidualT2023)]
          ]
        },
        { type: "note", text: "WDI／BEA／JP 產品總額口徑不同，不可互算成市鎮 GDP。人口差額不攤市鎮。Vieques、Culebra 以真實座標繪製；Mona 島屬馬亞圭斯市鎮幾何。相連陸地（多明尼加、美屬維京等）不可選。字母板代替市徽。" }
      ]
    }
  };
})(window.MapKitPlace);
