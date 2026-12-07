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
  function lkrM(n) { return fmtInt(n) + " 百萬盧比（當期價 PGDP）"; }
  function lkr(n) { return fmtInt(n) + " 盧比／人（當期價）"; }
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
      id: "mfg", label: "廣義工業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      legend: "廣義工業（Industries：採礦、製造、電氣水與營造等）占該省 2024 基本價格 GVA 比重（CBSL ESS）。這是結構比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁占該省基本價格 GVA 比重（CBSL ESS 2024）。農糧主色階另用稻米公噸。",
      values: field("agri")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e8eef8", "#c0d0e8", "#7a98c8", "#3f6aa0", "#1e4068"],
      year: 2024,
      legend: "服務業占該省基本價格 GVA 比重（CBSL ESS 2024）。檔案卡並列。",
      values: field("svc")
    },
    {
      id: "paddy", label: "稻米產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 5,
      legend: "CBSL ESS／DCS 2024 分省 paddy（公噸）。全國 All Island 4,698,454 公噸；9 省加總差額 0。北部、東部有刊載。",
      values: field("paddy"),
      total: nat.paddyProvinceSum, qtyLabel: "稻米", shareLabel: "占分省加總"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該省已列港 2024 貨運合計（CBSL ESS Port Services，公噸）。無已列港之省為 0，不是無資料。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "DCS 普查 2024 Final Report Table 3.2 常住人口（2024-12-19）。9 省加總等於全國 21,781,800。",
      values: field("pop")
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      legend: "本圖用人口÷省面積算出，不是年報已刊密度欄。DCS 刊全國密度 350 人/km²（陸域口徑）見摘要。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "土地",
      format: km2,
      year: 2024,
      legend: "省域面積（km²；常用官方刊載，含內陸水域示意）。全國 65,610。不是地籍。",
      values: field("areaKm2")
    },
    {
      id: "grdp", label: "省級 PGDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: lkrM,
      ramp: ["#f7efe4", "#e2c9a0", "#c99652", "#a06a28", "#6a4210"],
      classes: 5,
      year: 2024,
      legend: "CBSL PGDP 2024 當期市價（百萬盧比；基年 2015；暫定）。不是 WDI 美元 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "PGDP", shareLabel: "占全國 PGDP"
    },
    {
      id: "gdpPerCapita", label: "人均 PGDP", group: "經濟", btnIcon: "btn-layer-income",
      format: lkr,
      ramp: ["#f7efe4", "#e2c9a0", "#c99652", "#a06a28", "#6a4210"],
      classes: 5,
      year: 2024,
      legend: "本圖用省 PGDP÷普查 2024 人口（盧比／人；當期價）。不是 ESS 另刊的 Rs ’000 欄直接轉錄。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    items: items,
    tooltip: ["pop", "grdp", "gdpPerCapita", "mfg", "paddy", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "paddy", "portsCargo"],
    panel: {
      region: [
        {
          type: "kv", title: "本省",
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" },
            { metric: "grdp", label: "省級 PGDP", share: true },
            { metric: "gdpPerCapita", label: "人均 PGDP" },
            { metric: "mfg", label: "廣義工業比重" },
            { metric: "agri", label: "農林漁比重" },
            { metric: "svc", label: "服務業比重" },
            { metric: "paddy", label: "稻米產量", share: true },
            { metric: "portsCargo", label: "港口貨運", share: true }
          ]
        },
        { type: "note", text: "PGDP 為 CBSL 2024 當期市價；產業比重為同機關 ESS 的 GVA 結構。稻米與港口為 2024。世界圖 WDI 美元 GDP 不用作本包色階。" }
      ],
      national: [
        {
          type: "ranking", title: "排行榜",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "paddy", "portsCargo"],
          top: 5,
          labels: { grdp: "PGDP", gdpPerCapita: "人均 PGDP", mfg: "工業比重", paddy: "稻米", portsCargo: "港口" }
        },
        {
          type: "kv", title: "全國摘要（9 省）",
          rows: [
            ["人口（普查 2024）", people(nat.pop)],
            ["面積", km2(nat.areaKm2)],
            ["DCS 刊全國密度（陸域口徑）", dens(nat.densityOfficial)],
            ["2024 全國 PGDP（當期市價）", lkrM(nat.grdp)],
            ["省加總／差額", lkrM(nat.grdpProvinceSum) + "／" + lkrM(nat.grdpResidual)],
            ["全國人均 PGDP（本圖）", lkr(nat.gdpPerCapita)],
            ["全國產業比重 農／工／服（ESS GVA）", pct(nat.agri) + "／" + pct(nat.mfg) + "／" + pct(nat.svc)],
            ["2024 稻米（全國欄）", tonne(nat.paddy)],
            ["稻米分省加總／差額", tonne(nat.paddyProvinceSum) + "／" + tonne(nat.paddyResidual)],
            ["2024 全國港口 discharged＋loaded", tonne(nat.portsCargo)],
            ["已列四港／差額", tonne(nat.portsDisplayed) + "／" + tonne(nat.portsResidual)],
            ["WDI 2025 名目 GDP（僅摘要）", "約 " + (nat.wdiGdpUsdBn * 10).toLocaleString("zh-Hant", {maximumFractionDigits: 0}) + " 億美元（" + nat.wdiGdpUsdBn + " billion USD）"]
          ]
        },
        {
          type: "note",
          text: "單位為現行 9 省。PGDP 新聞稿全國與省加總差額 0，不按人口再分攤。產業比重取 ESS GVA 結構。稻米差額 0。港口已列港與全國 discharged＋loaded 之差額只在摘要。北部、東部皆有官方人口、PGDP、稻米與產業刊載。"
        }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
