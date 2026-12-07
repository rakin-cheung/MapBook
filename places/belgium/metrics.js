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
  function eurM(n) { return fmtInt(n) + " 百萬歐元"; }
  function eur(n) { return fmtInt(n) + " 歐元"; }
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
      legend: "工業與能源（B–E，不含營造）占該區附加價值比重（Eurostat nama_10r_3gva 2024 年暫定）。這是占附加價值的比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁（A）占該區附加價值比重（Eurostat nama_10r_3gva 2024 年暫定）。這不是穀物公噸產量；分區產量本版待補。",
      values: field("agri")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2024,
      legend: "營造業（F）占該區附加價值比重（Eurostat nama_10r_3gva 2024 年暫定）。",
      values: field("cons")
    },
    {
      id: "svc", label: "市場服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "市場與其他服務占該區附加價值比重＝（總附加價值 − A − B–E − F − O–Q）／總附加價值（Eurostat nama_10r_3gva 2024 年暫定）。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共等服務比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      legend: "公共行政、教育與照護（O–Q）占該區附加價值比重（Eurostat nama_10r_3gva 2024 年暫定）。",
      values: field("svcPublic")
    },
    {
      id: "portsCargo", label: "港口貨運（可獨歸省）", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      quality: "prelim",
      legend: "僅計可獨歸一省的港：根特（東法蘭德斯）、奧斯坦德（西法蘭德斯）。安特衛普－布魯日合併碼跨兩省，不攤進省級色階（見摘要與港點）。無已列可獨歸港之區為 0，不是無資料。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港（含合併碼）",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      legend: "Statbel 2025-01-01 法定居民。全國欄＝11 區加總。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2025,
      legend: "Statbel Kerncijfers 2025 刊上人口密度（人/km²）。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積（由密度回推）", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2025,
      legend: "本圖用 2025-01-01 人口 ÷ Kerncijfers 刊上密度算出的面積（km²），不是地籍官方面積欄。全國面積用 Statbel 陸域總面積 30,689 km²。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國欄"
    },
    {
      id: "grdp", label: "區域 GDP", group: "經濟",
      format: eurM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "區域 GDP（市場價格），當期價，2024 年暫定（Eurostat nama_10r_3gdp／NAI，百萬歐元）。全國欄含 Extra-Regio；本圖 11 區加總不含 Extra-Regio。不可用人口占比分攤全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國欄"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: eur,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "人均 GDP，當期價，2024 年暫定（Eurostat nama_10r_3gdp 刊上 EUR_HAB，歐元）。不是本圖用 2025-01-01 人口重算。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "區",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占附加價值，2024 暫定）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "cons", color: "#8a8478" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "svcPublic", color: "#706088" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2024 年區域 GDP（當期價，暫定）" },
            { metric: "gdpPerCapita", label: "2024 年人均 GDP（官方欄，暫定）" },
            { metric: "mfg", label: "工業比重（B–E）" },
            { metric: "agri" }, { metric: "svc" }, { metric: "svcPublic" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2025-01-01）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積（由密度回推）" }
          ]
        },
        {
          type: "stats", title: "港口貨運（可獨歸省，2024）", compact: true,
          rows: [
            { metric: "portsCargo", label: "區內可獨歸港合計", share: true }
          ]
        },
        { type: "note", text: "安特衛普－布魯日合併港噸數不攤進省級色階。機場旅客量本版待補。語言社群不是本圖著色單位。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國摘要（10 省＋布魯塞爾首都區）",
          rows: [
            ["人口（2025-01-01）", people(nat.pop)],
            ["陸域總面積（Statbel）", km2(nat.areaKm2)],
            ["2024 年 GDP 全國欄（含 Extra-Regio，暫定）", eurM(nat.grdp)],
            ["其中 Extra-Regio（未攤入 11 區）", eurM(nat.extraRegioGdp)],
            ["2024 年人均 GDP（官方）", eur(nat.gdpPerCapita)],
            ["2024 年安特衛普－布魯日港（合併碼）", (nat.antwerpBrugesMt != null ? nat.antwerpBrugesMt.toFixed(1) + " Mt" : "—")],
            ["2024 年全國海港貨運", (nat.belgiumSeaportsMt != null ? nat.belgiumSeaportsMt.toFixed(1) + " Mt" : "—")]
          ]
        },
        { type: "note", text: "Extra-Regio 與安特衛普－布魯日合併碼只寫在摘要／港點，不攤進 11 區色階。農業色階是附加價值比重，不是穀物公噸產量。面積分區由人口÷刊上密度回推。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
