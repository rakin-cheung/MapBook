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
  function aedM(n) { return fmtInt(n) + " 百萬迪拉姆"; }
  function aed(n) { return fmtInt(n) + " 迪拉姆"; }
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
      year: 2023,
      legend: "製造業占該酋 2023 名目 GDP 比重。目前僅阿布達比（SCAD）與拉斯海瑪（CSS）有活動別表；其餘為無資料。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2023,
      legend: "農林漁占該酋 2023 名目 GDP 比重。目前僅阿布達比與拉斯海瑪有表；分酋穀物產量本版待補。",
      values: field("agri")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2023,
      legend: "本圖已列有公噸的港：阿布達比港口群 2023 一般貨物（SCAD）＋富查伊拉 2023 油品吞吐量。杜拜／沙迦／拉斯海瑪為無資料（有港但缺可比公噸）。阿治曼、烏姆蓋萬＝0。口徑不一，不是全國海運總噸。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列公噸港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      legend: "2023 年各酋人口（阿布達比 SCAD 普查修訂；其餘為各酋統計估計）。烏姆蓋萬本版無 2023 分列＝無資料。全國 FCSA 數見摘要。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占本圖已列酋"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2023,
      legend: "2023 人口 ÷ 本圖所用分酋面積（人/km²）。這是本圖計算，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2023,
      legend: "公開統計常用分酋面積（杜拜用 dubai.ae 4,114 km²）。全國陸域見摘要。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖"
    },
    {
      id: "grdp", label: "地區 GDP（名目）", group: "經濟",
      format: aedM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      legend: "各酋統計中心 2023 名目 GDP（當期價、百萬迪拉姆）。烏姆蓋萬無資料。不是按人口分攤的全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占本圖已列酋"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: aed,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      legend: "該酋 2023 名目 GDP ÷ 該酋 2023 人口（迪拉姆）。缺人口或 GDP 者為無資料。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "酋長國",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "portsCargo", "density"],
    items: items,
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "地區 GDP（2023 名目）", share: true },
            { metric: "gdpPerCapita", label: "人均 GDP（2023）" },
            { metric: "portsCargo", label: "已列港貨運（2023）", share: true }
          ]
        },
        {
          type: "stats", title: "人口與面積（2023）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "產業比重（有表者）", compact: true,
          rows: [
            { metric: "mfg", label: "製造業占 GDP" },
            { metric: "agri", label: "農林漁占 GDP" }
          ]
        },
        { type: "note", text: "全國 GDP 不按人口分攤。烏姆蓋萬人口／GDP 本版無 2023 分列。港口公噸口徑見圖例。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（本圖 7 酋長國）",
          rows: [
            ["本圖已列酋人口合計（缺烏姆蓋萬）", people(nat.pop)],
            ["全國人口 2023（FCSA，約）", people(nat.pop2023Fcsa)],
            ["全國人口 2024（FCSC）", people(nat.pop2024Fcsa)],
            ["本圖分酋面積合計", km2(nat.areaKm2)],
            ["全國陸域面積（FCSC）", km2(nat.areaOfficialKm2)],
            ["本圖已列六酋 GDP 合計（2023）", aedM(nat.grdp)],
            ["全國名目 GDP 2023（WB LCU）", aedM(nat.gdpNational2023)],
            ["全國名目 GDP 2024（FCSC）", aedM(nat.gdpNational2024)],
            ["未分配殘差（全國2023−已列六酋，僅摘要）", aedM(nat.gdpResidual)],
            ["本圖已列公噸港貨運合計", tonne(nat.portsCargo)]
          ]
        },
        { type: "note", text: "殘差含烏姆蓋萬與口徑差，不攤進七酋。傑貝阿里 TEU 見港口點，不計入公噸合計。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
