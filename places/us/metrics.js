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
  function usdM(n) { return fmtInt(n) + " 百萬美元"; }
  function usd(n) { return "US$" + fmtInt(n); }
  function ton(n) { return fmtInt(n) + " 短噸"; }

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
      year: 2024,
      legend: "製造業（BEA SAGDP2 Line 12）占該州 GDP 比重（2024 年當期美元）。這是占 GDP 的比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁（SAGDP2 Line 3）占該州 GDP 比重（2024）。這不是穀物公噸產量。",
      values: field("agri")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2024,
      legend: "營造業（SAGDP2 Line 11）占該州 GDP 比重（2024）。",
      values: field("cons")
    },
    {
      id: "svc", label: "民間服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "民間服務提供產業（SAGDP2 Line 92，見表註 3）占該州 GDP 比重（2024）。",
      values: field("svc")
    },
    {
      id: "gov", label: "政府比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      legend: "政府與政府企業（SAGDP2 Line 83）占該州 GDP 比重（2024）。",
      values: field("gov")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: ton,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2023,
      legend: "該州已列 Top25 海港 2023 年合計（USACE／BTS，短噸）。內陸無列港州為 0，不是無資料。全國 Top25 約 18.7 億短噸見摘要。",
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
      legend: "Census Vintage 2024 州居民人口估計。全國本圖 50 州＋DC 加總與 United States 列相同（不含波多黎各與海外領土）。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占本圖 51 區"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "居民人口 ÷ Cartographic Boundary 州面積（人/km²）。這是本圖用官方人口與界線面積算出的密度，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2024,
      legend: "Census Cartographic Boundary 2024 州 ALAND+AWATER（km²）。全國為 51 區加總。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖 51 區加總"
    },
    {
      id: "grdp", label: "州 GDP", group: "經濟",
      format: usdM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "州 GDP，當期美元，2024 年（BEA SAGDP2，百萬美元）。51 區合計約 29.22 兆美元。不可用人口占比分攤含海外活動的全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占本圖 51 區總額"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: usd,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      quality: "prelim",
      legend: "人均 GDP＝州 GDP（美元）÷ Census 2024 居民人口（本圖計算）。職場所在地 GDP ÷ 居民人口，通勤區（如 DC）會偏高。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "州",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 GDP，2024）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "cons", color: "#8a8478" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "gov", color: "#706088" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2024 年州 GDP（當期美元）" },
            { metric: "gdpPerCapita", label: "2024 年人均 GDP（本圖計算）" },
            { metric: "mfg", label: "製造業比重" },
            { metric: "agri" }, { metric: "svc" }, { metric: "gov" }
          ]
        },
        {
          type: "stats", title: "人口與面積（人口 2024；面積 CB 2024）", compact: true,
          rows: [
            { metric: "pop", label: "居民人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2023，本圖已列 Top25）", compact: true,
          rows: [
            { metric: "portsCargo", label: "州內已列港合計", share: true }
          ]
        },
        { type: "note", text: "內陸州若無已列 Top25 港，貨運為 0。紐約／紐澤西港整列歸紐約州。機場旅客量本版待補。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "本圖 50 州＋DC",
          rows: [
            ["居民人口（2024）", people(nat.pop)],
            ["面積（51 區加總）", km2(nat.areaKm2)],
            ["2024 年 GDP（當期美元）", usdM(nat.grdp)],
            ["2024 年人均 GDP（51 區加總推算）", usd(nat.gdpPerCapita)],
            ["2023 年已列港貨運加總", ton(nat.portsCargo)]
          ]
        },
        {
          type: "kv", title: "全國口徑（含海外活動，未攤入圖上各州）",
          rows: [
            ["2024 年美國 GDP（BEA 全國，含海外活動）", nat.usInclOverseasGdp != null ? usdM(nat.usInclOverseasGdp) : "—"],
            ["其中海外活動（全國－各州加總）", nat.overseasGdp != null ? usdM(nat.overseasGdp) : "—"],
            ["2023 年 Top25 港口貨運（BTS）", nat.top25PortsShortTons != null ? (nat.top25PortsShortTons / 1e9).toFixed(2) + " 億短噸" : "—"]
          ]
        },
        { type: "note", text: "海外活動與海外領土不攤進圖上 51 區。農業色階是 GDP 比重，不是分州穀物公噸產量。阿拉斯加、夏威夷按真實位置入圖。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
