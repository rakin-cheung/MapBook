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
  function leiM(n) { return fmtInt(n) + " 百萬列伊"; }
  function lei(n) { return fmtInt(n) + " 列伊"; }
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
      id: "mfg", label: "工業比重（B-E）", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      legend: "工業（NACE B-E：礦業、製造、能源）占該縣 GVA 比重（Eurostat nama_10r_3gva，2024 初步）。2024 年 C 製造業全縣缺列，故不用純製造業。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "產業",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁（NACE A）占該縣 GVA 比重（2024 初步）。",
      values: field("agri")
    },
    {
      id: "cons", label: "營造比重", group: "產業",
      format: pct,
      ramp: ["#efe8e0", "#d8c8b8", "#b89878", "#8a6a4a", "#5a4030"],
      year: 2024,
      legend: "營造（NACE F）占該縣 GVA 比重（2024 初步）。",
      values: field("cons")
    },
    {
      id: "svc", label: "市場服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "市場服務（G-J + K-N）占該縣 GVA 比重（2024 初步）。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共與其他服務比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      legend: "公共與其他服務（O-U）占該縣 GVA 比重（2024 初步）。",
      values: field("svcPublic")
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "穀物籽粒（cereale boabe）產量（INS TEMPO AGR109A，2024，公噸）。布加勒斯特為 0。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國欄"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該縣已列港口 2024 年貨運合計（Eurostat mar_go_aa，公噸）。無已列港之縣為 0，不是無資料。圖爾恰港 2024 無列值，該縣為無資料。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      legend: "Eurostat 2025-01-01 通常居住人口（NUTS-3）。全國用刊上 RO 欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2025,
      legend: "人口 ÷ 面積（人/km²）。本圖用 2025-01-01 人口與 2015 年總面積算出。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2015,
      legend: "Eurostat demo_r_d3area 總面積（km²，2015）。全國用刊上 RO 欄。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "縣級 GDP", group: "經濟",
      format: leiM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "縣級 GDP，當期市場價，2024 年初步（Eurostat nama_10r_3gdp，百萬列伊）。Extra-Regio 不入圖。不可用人口占比分攤全國。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國欄"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: lei,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "該縣 2024 年 GDP（列伊）÷ 2025-01-01 人口。由同一套官方 GDP 與人口算出，不是另行分攤全國殘差。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "縣",
    tooltip: ["pop", "grdp", "gdpPerCapita", "mfg", "cereal", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "cereal", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 GVA，2024）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "cons", color: "#8a8478" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "svcPublic", color: "#706088" }
          ]
        },
        {
          type: "kv", title: "基本資料",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "面積", metric: "areaKm2" },
            { label: "密度", metric: "density" },
            { label: "縣級 GDP", metric: "grdp" },
            { label: "人均 GDP", metric: "gdpPerCapita" },
            { label: "穀物產量", metric: "cereal" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking",
          title: "排行榜",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "cereal", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國摘要",
          rows: [
            { label: "人口（2025-01-01）", metric: "pop" },
            { label: "面積（2015）", metric: "areaKm2" },
            { label: "GDP（2024 初步）", metric: "grdp" },
            { label: "人均 GDP", metric: "gdpPerCapita" },
            { label: "工業比重（B-E）", metric: "mfg" },
            { label: "穀物（2024）", metric: "cereal" },
            { label: "已列港貨運（2024）", metric: "portsCargo" }
          ]
        },
        {
          type: "note",
          text: "全國主要港約 " + (nat.romaniaSeaportsMt != null ? nat.romaniaSeaportsMt : "—") +
            " Mt（Eurostat mar_go_aa，2024）。Extra-Regio GDP " +
            (nat.extraRegioGdp != null ? fmtInt(nat.extraRegioGdp) : "—") +
            " 百萬列伊只在摘要，不攤縣。布加勒斯特不併入伊爾福夫。"
        }
      ]
    }
  };
})(window.MapKitPlace);
