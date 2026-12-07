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
  function audM(n) { return fmtInt(n) + " 百萬澳元"; }
  function aud(n) { return fmtInt(n) + " 澳元"; }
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
      year: 2025,
      legend: "製造業（ANZSIC C）占該州／領地 Total all industries 當期價 GVA 比重（ABS State Accounts 2025-26）。這是結構比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "mining", label: "礦業比重", group: "產業",
      format: pct,
      ramp: ["#efe8de", "#d8c4a8", "#b89268", "#8a6840", "#4e3a22"],
      year: 2025,
      legend: "礦業（ANZSIC B）占 Total all industries 當期價 GVA 比重（ABS State Accounts 2025-26）。",
      values: field("mining")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2025,
      legend: "農林漁（ANZSIC A）占 Total all industries 當期價 GVA 比重（ABS State Accounts 2025-26）。這不是穀物公噸產量；分州產量本版待補。",
      values: field("agri")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2025,
      legend: "營造業（ANZSIC E）占 Total all industries 當期價 GVA 比重（ABS State Accounts 2025-26）。",
      values: field("cons")
    },
    {
      id: "svc", label: "其餘產業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2025,
      legend: "扣除農林漁、礦業、製造、營造、公共行政後之其餘產業占 Total all industries 當期價 GVA 比重（含電氣水、批發零售、金融等；本圖計算）。",
      values: field("svc")
    },
    {
      id: "gov", label: "公共行政比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2025,
      legend: "公共行政與安全（ANZSIC O）占 Total all industries 當期價 GVA 比重（ABS State Accounts 2025-26）。",
      values: field("gov")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2023,
      legend: "該州／領地已列港 2023-24 年國際海運貨重合計（BITRE ASF Table 1.4，公噸）。無已列港州區為 0，不是無資料。全國國際貨重 1,558.2 Mt 見摘要，不攤進各區。",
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
      legend: "ABS 2025 年 6 月 30 日 ERP（National, state and territory population, June 2025）。全國含 Other Territories；圖上 8 區不含。",
      values: field("pop"),
      total: nat.statesPop, qtyLabel: "人口", shareLabel: "占本圖 8 區"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2025,
      legend: "人口 ÷ ABS ASGS Ed.4（2026）STE 陸地面積（人/km²）。這是本圖計算，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "陸地面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2026,
      legend: "ABS ASGS Edition 4（2026）STE AREASQKM26（Albers，km²）。不含 Other Territories。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖 8 區"
    },
    {
      id: "grdp", label: "州／領地 GSP", group: "經濟",
      format: audM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      quality: "prelim",
      legend: "Gross State Product（當期價，百萬澳元），ABS State Accounts 2025-26 Table 1。全國 Australia 欄 2,938,497。不可用人口占比分攤全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GSP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GSP", group: "經濟",
      format: aud,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      quality: "prelim",
      legend: "人均 GSP＝2025-26 年州／領地 GSP（當期價）×1e6 ÷ 2025-06-30 ERP（本圖計算，澳元）。不是另刊人均欄。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "州／領地",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "mining", "agri", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "mining", "agri", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占當期價 GVA，2025-26）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "mining", color: "#8a6840" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "cons", color: "#8a8478" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "gov", color: "#706088" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2025-26 年 GSP（當期價）" },
            { metric: "gdpPerCapita", label: "人均 GSP（本圖計算）" },
            { metric: "mfg", label: "製造業比重" },
            { metric: "mining", label: "礦業比重" },
            { metric: "agri" }, { metric: "svc" }, { metric: "gov" }
          ]
        },
        {
          type: "stats", title: "人口與陸地（2025-06-30／ASGS 2026）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "陸地面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2023-24 國際貨重，已列港）", compact: true,
          rows: [
            { metric: "portsCargo", label: "區內已列港合計", share: true }
          ]
        },
        { type: "note", text: "無已列港的州／領地貨運為 0。機場旅客量本版待補。產業比重用當期價 GVA；svc 為其餘產業殘差。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "mining", "agri", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（本圖 6 州＋2 領地）",
          rows: [
            ["人口（2025-06-30，含 Other Territories）", people(nat.pop)],
            ["本圖 8 區人口", people(nat.statesPop)],
            ["Other Territories 人口（未入圖）", people(nat.otherTerritoriesPop || 0)],
            ["本圖 8 區陸地面積（ASGS 2026）", km2(nat.areaKm2)],
            ["2025-26 年 GSP（當期價，Australia 欄）", audM(nat.grdp)],
            ["2025-26 年人均 GSP（本圖以 8 區人口計）", aud(nat.gdpPerCapita)],
            ["2023-24 年本圖已列港國際貨重", tonne(nat.portsCargo)],
            ["2023-24 年全國港口國際貨重", (nat.bitreIntlMt != null ? nat.bitreIntlMt.toFixed(1) + " Mt" : "—")]
          ]
        },
        { type: "note", text: "8 區 GSP 加總等於全國 Australia 欄。Other Territories（Jervis Bay、Christmas、Cocos、Norfolk）人口約 5,011 人未攤進圖上單元。農糧色階是 GVA 比重，不是穀物公噸產量。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
