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
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 0 }) + " km²";
  }
  function yi(n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 億元"; }
  function yuan(n) { return fmtInt(n) + " 元"; }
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
      id: "mfg", label: "工業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      legend: "工業增加值占該省地區生產總值比重（《中國統計年鑑2025》表3-9，2024 初步核算）。這是占地區 GDP 的比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "第一產業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "第一產業構成（占地區生產總值，合計=100；表3-9）。這不是穀物公噸產量；分省產量本版待補。",
      values: field("agri")
    },
    {
      id: "cons", label: "建築業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2024,
      legend: "建築業增加值占該省地區生產總值比重（表3-9，2024）。",
      values: field("cons")
    },
    {
      id: "svc", label: "第三產業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "第三產業構成（占地區生產總值；表3-9）。",
      values: field("svc")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該省本圖已列港口 2024 年貨物吞吐量合計（交通運輸部，公噸）。內陸未列港省份為 0，不是無資料。全國港口總量見摘要，不攤進各省。",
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
      legend: "年末常住人口（表2-5，2024）。全國欄含現役軍人；分省未含。不含臺灣、香港、澳門。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "相對全國欄（含軍人）"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "年末人口 ÷ 通行陸地面積（人/km²）。這是本圖用官方人口與通行面積算出的密度，不是年鑑已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2024,
      legend: "通行陸地面積（km²）。全國為本圖 31 省加總，不含臺灣、香港、澳門。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖 31 省加總"
    },
    {
      id: "grdp", label: "地區生產總值", group: "經濟",
      format: yi,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "地區生產總值，現價，2024 年初步核算（表3-9，億元）。31 省加總不等於全國 GDP。不可用人口占比分攤全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "地區 GDP", shareLabel: "占本圖 31 省加總"
    },
    {
      id: "gdpPerCapita", label: "人均地區生產總值", group: "經濟",
      format: yuan,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "人均地區生產總值，現價，2024 年初步核算（表3-9 刊上官方欄，元）。不是本圖用年末人口重算。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "省級政區",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占地區 GDP，2024 初步核算）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "cons", color: "#8a8478" },
            { metric: "svc", color: "#4f7fa0" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2024 年地區生產總值（現價，初步核算）" },
            { metric: "gdpPerCapita", label: "2024 年人均地區生產總值（官方欄）" },
            { metric: "mfg", label: "工業比重" },
            { metric: "agri" }, { metric: "svc" }, { metric: "cons" }
          ]
        },
        {
          type: "stats", title: "人口與面積（年末人口 2024；面積為通行陸地面積）", compact: true,
          rows: [
            { metric: "pop", label: "年末常住人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2024）", compact: true,
          rows: [
            { metric: "portsCargo", label: "省內已列港吞吐量合計", share: true }
          ]
        },
        { type: "note", text: "內陸省若無本圖已列港，貨運為 0。機場旅客量本版待補。臺灣、香港、澳門不在本包可選區。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "本圖 31 省（大陸省級政區）",
          rows: [
            ["年末人口（全國欄，含軍人）", people(nat.pop)],
            ["31 省人口加總（不含軍人）", nat.popRegionsSum != null ? people(nat.popRegionsSum) : "—"],
            ["面積（31 省加總）", km2(nat.areaKm2)],
            ["2024 年地區 GDP 加總（現價，初步核算）", yi(nat.grdp)],
            ["2024 年本圖已列港貨運", tonne(nat.portsCargo)]
          ]
        },
        {
          type: "kv", title: "全國口徑（對照，不攤進各省）",
          rows: [
            ["2024 年全國 GDP（表3-1，初步核算）", nat.chinaNationalGdpYi != null ? yi(nat.chinaNationalGdpYi) : "—"],
            ["2024 年全國港口貨物吞吐量", nat.chinaNationalPortsWanT != null ? fmtInt(nat.chinaNationalPortsWanT) + " 萬噸" : "—"]
          ]
        },
        { type: "note", text: "地區 GDP 加總 ≠ 全國 GDP。臺灣、香港、澳門不入本圖可選區、不併入 31 省數字。農業色階是第一產業構成，不是穀物公噸產量。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
