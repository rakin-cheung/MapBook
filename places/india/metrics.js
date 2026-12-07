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
  function crore(n) { return fmtInt(n) + " 億盧比"; } // ₹ crore displayed as 億盧比 roughly? Actually crore = 10 million = 千萬; better label ₹ crore
  function inrCrore(n) { return "₹ " + fmtInt(n) + " crore"; }
  function inr(n) { return "₹ " + fmtInt(n); }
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
      year: 2023,
      legend: "工業（採礦＋製造＋電氣公用）占該邦／區 NSVA 比重（NSO 2023-24）。這是淨附加價值比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2023,
      legend: "農林漁占該邦／區 NSVA 比重（NSO 2023-24）。不是穀物公噸產量。",
      values: field("agri")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2023,
      legend: "營造業占該邦／區 NSVA 比重（NSO 2023-24）。",
      values: field("cons")
    },
    {
      id: "svc", label: "市場服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2023,
      legend: "貿易旅館、運輸通訊、金融、不動產專業與其他服務占 NSVA 比重（NSO 2023-24）。不含公共行政。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共行政比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2023,
      legend: "公共行政占該邦／區 NSVA 比重（NSO 2023-24）。",
      values: field("svcPublic")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2023,
      legend: "該邦已列主要港 2023-24 進出貨運合計（MoPSW PDMP，公噸）。無主要港者為 0，不是無資料。全國 12 主要港約 8.18 億公噸見摘要。",
      values: field("portsCargo"),
      total: pts.nationalTotal,
      shareLabel: "占全國 12 主要港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "MoHFW 技術組推估之 2024 年人口（NCRB 附錄轉載）。全國為本圖 36 區加總。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占本圖 36 區"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "推估人口 ÷ 官方面積（人/km²）。這是本圖用官方推估與面積算出的密度，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2024,
      legend: "通行官方面積（km²）。全國為本圖 36 區加總。查謨－克什米爾／拉達克面積口徑見限制說明。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖 36 區加總"
    },
    {
      id: "grdp", label: "邦級 GSDP", group: "經濟",
      format: inrCrore,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      quality: "prelim",
      legend: "GSDP，當期價，2023-24（RBI／NSO，₹ crore）。古吉拉特等刊上為「—」者無資料。不可用人口占比分攤。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GSDP", shareLabel: "占已刊邦加總"
    },
    {
      id: "gdpPerCapita", label: "人均 NSDP", group: "經濟",
      format: inr,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      quality: "prelim",
      legend: "人均淨邦內生產（NSDP），當期價，2023-24（RBI Table 19，₹）。不是本圖用推估人口重算。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "邦／區",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 NSVA，2023-24）",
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
            { metric: "grdp", label: "2023-24 年 GSDP（當期價）" },
            { metric: "gdpPerCapita", label: "2023-24 年人均 NSDP" },
            { metric: "mfg", label: "工業比重" },
            { metric: "agri" }, { metric: "svc" }, { metric: "svcPublic" }
          ]
        },
        {
          type: "stats", title: "人口與面積（推估人口 2024；面積通行官方）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2023-24）", compact: true,
          rows: [
            { metric: "portsCargo", label: "邦內主要港進出合計", share: true }
          ]
        },
        { type: "note", text: "無主要港的邦／區貨運為 0。機場旅客量本版待補。GSDP 若無資料則經濟色階為斜線。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "本圖 36 邦／區",
          rows: [
            ["推估人口（2024）", people(nat.pop)],
            ["面積（36 區加總）", km2(nat.areaKm2)],
            ["2023-24 已刊 GSDP 加總（當期價）", nat.grdp != null ? inrCrore(nat.grdp) : "—"],
            ["2023-24 本圖已列主要港貨運", tonne(nat.portsCargo)]
          ]
        },
        {
          type: "kv", title: "全國口徑（未攤進各邦）",
          rows: [
            ["2023-24 全國 12 主要港貨運（MoPSW）", nat.portsMajorNationalT != null ? tonne(nat.portsMajorNationalT) : "—"],
            ["GSDP 缺列（本圖無資料）", (nat.gsdpMissing || []).join("、") || "—"]
          ]
        },
        { type: "note", text: "已刊邦 GSDP 加總不是全國 GDP。缺列邦不可用人口分攤。農業色階是 NSVA 比重，不是穀物產量。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
