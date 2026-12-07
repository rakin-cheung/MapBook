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
      legend: "工業與能源（B–E，不含營造）占該省附加價值比重（CBS 85925NED 2024 年暫定）。這是占附加價值的比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁（A）占該省附加價值比重（CBS 85925NED 2024 年暫定）。這不是穀物公噸產量；分省產量本版待補。",
      values: field("agri")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2024,
      legend: "營造業（F）占該省附加價值比重（CBS 85925NED 2024 年暫定）。",
      values: field("cons")
    },
    {
      id: "svc", label: "市場服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "市場與其他服務占該省附加價值比重＝（總附加價值 − A − B–E − F − O–Q）／總附加價值（CBS 85925NED 2024 年暫定）。含 G–N 與 R–U。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共等服務比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      legend: "公共行政、教育與照護（O–Q）占該省附加價值比重（CBS 85925NED 2024 年暫定）。",
      values: field("svcPublic")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      quality: "prelim",
      legend: "該省已列海港區 2024 年貨運合計（CBS 85598NED，公噸，暫定）。無已列海港之省為 0，不是無資料。全國海港合計見摘要，不攤進各省。",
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
      legend: "CBS 2025-01-01 人口（70072NED）。全國用刊上 Nederland 欄（＝12 省加總）。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2025,
      legend: "CBS 刊上人口密度（人/km²，相對陸地面積）。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "陸地面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2025,
      legend: "CBS 陸地面積（km²，Land；70072NED）。全國用刊上 Nederland 欄。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "省級 GDP", group: "經濟",
      format: eurM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "省級 GDP（市場價格），當期價，2024 年暫定（CBS 85924NED，百萬歐元）。全國欄含 Extra-Regio；本圖各省加總不含 Extra-Regio。不可用人口占比分攤全國 GDP。",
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
      legend: "人均 GDP，當期價，2024 年暫定（CBS 85924NED 刊上官方欄，歐元）。不是本圖用 2025-01-01 人口重算。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "省",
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
            { metric: "grdp", label: "2024 年省級 GDP（當期價，暫定）" },
            { metric: "gdpPerCapita", label: "2024 年人均 GDP（官方欄，暫定）" },
            { metric: "mfg", label: "工業比重（B–E）" },
            { metric: "agri" }, { metric: "svc" }, { metric: "svcPublic" }
          ]
        },
        {
          type: "stats", title: "人口與陸地（2025-01-01）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "陸地面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2024，已列港區，暫定）", compact: true,
          rows: [
            { metric: "portsCargo", label: "省內已列海港區合計", share: true }
          ]
        },
        { type: "note", text: "無已列海港區之省貨運為 0。機場旅客量本版待補。加勒比王國屬地不在本圖。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國摘要（歐洲荷蘭 12 省）",
          rows: [
            ["人口（2025-01-01）", people(nat.pop)],
            ["陸地面積", km2(nat.areaKm2)],
            ["2024 年 GDP 全國欄（含 Extra-Regio，暫定）", eurM(nat.grdp)],
            ["其中 Extra-Regio（未攤入 12 省）", eurM(nat.extraRegioGdp)],
            ["2024 年人均 GDP（官方）", eur(nat.gdpPerCapita)],
            ["2024 年本圖已列港區貨運", tonne(nat.portsCargo)],
            ["2024 年全國海港貨運", (nat.netherlandsSeaportsMt != null ? nat.netherlandsSeaportsMt.toFixed(1) + " Mt" : "—")]
          ]
        },
        { type: "note", text: "Extra-Regio 與「其餘／未知」港口噸數只寫在摘要，不攤進 12 省。阿魯巴、庫拉索、聖馬丁與 BES（博奈爾、聖尤斯特歇斯、薩巴）不在本圖框。農業色階是附加價值比重，不是穀物公噸產量。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
