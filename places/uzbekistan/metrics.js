/* 指標、色階、檔案卡。
   需在 indicators.js、points.js、airports.js 之後載入。 */
(function (P) {
  var ind = P.indicators || {};
  var nat = ind.national || {};
  var regions = ind.regions || [];

  function byRegion(fn) {
    var o = {};
    regions.forEach(function (r) { o[r.id] = fn(r); });
    return o;
  }
  function field(k) {
    return byRegion(function (r) { return r[k] != null ? r[k] : null; });
  }
  function people(v) {
    if (v == null) return "—";
    return Math.round(v).toLocaleString("zh-Hant") + " 人";
  }
  function dens(v) {
    if (v == null) return "—";
    return v.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 人/km²";
  }
  function km2(v) {
    if (v == null) return "—";
    return Math.round(v).toLocaleString("zh-Hant") + " km²";
  }
  function blnSoum(v) {
    if (v == null) return "—";
    return Number(v).toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 十億蘇姆";
  }
  function thSoum(v) {
    if (v == null) return "—";
    return Number(v).toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 千蘇姆/人";
  }
  function pct(v) {
    if (v == null) return "—";
    return Number(v).toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + "%";
  }
  function tonne(v) {
    if (v == null) return "—";
    return Math.round(v).toLocaleString("zh-Hant") + " 公噸";
  }

  var items = [
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025, classes: 5,
      legend: "Stat.uz 2025-07-01 常住人口。全國用全國欄；14 區加總差額為 0。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f7f0e8", "#e5d3b5", "#c9a878", "#9a7040", "#5c3a18"],
      year: 2025, classes: 5,
      legend: "本圖用人口÷面積算出；面積為 SIAT 年初土地面積，不是地籍測量。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2, hidden: true,
      year: 2026,
      legend: "SIAT「Yer maydoni」2026 年初欄（千 km²×1000）。全國 448,920 km²。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GRP", group: "經濟", btnIcon: "btn-layer-economy",
      format: blnSoum,
      ramp: ["#e8eef6", "#b7c9e0", "#6f93c4", "#3a6aa8", "#1a3f70"],
      year: 2024, classes: 5,
      legend: "Stat.uz 2024 年區域 GRP（十億蘇姆，當期價初步；含未觀測經濟調整口徑）。這是官方地區產值，不是用人口分攤全國 GDP。全國 GDP 與區加總之差見摘要。",
      values: field("grdp"),
      total: nat.grpRegionsSum, qtyLabel: "GRP 區加總", shareLabel: "占區加總"
    },
    {
      id: "gdpPerCapita", label: "人均 GRP", group: "經濟",
      format: thSoum,
      ramp: ["#eef6ef", "#c5e0c8", "#7fb889", "#3e8f4a", "#1a5a24"],
      year: 2024, classes: 5,
      legend: "Stat.uz 2024 年人均 GRP（千蘇姆／人），用官方刊載欄；與 2025-07-01 人口口徑可能不同，不自行重算。",
      values: field("gdpPerCapita")
    },
    {
      id: "indShare", label: "工業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#f3ebe6", "#e0c8b4", "#c48a62", "#9a5530", "#5c2e14"],
      year: 2024, classes: 5,
      legend: "工業占該區 GRP 結構比重（2024 區域帳戶新聞稿；農林漁＋工業＋營造＋服務≈100%）。不是就業占比。",
      values: field("indShare")
    },
    {
      id: "agriShare", label: "農林漁比重", group: "產業",
      format: pct, hidden: true,
      year: 2024,
      legend: "農林漁占該區 GRP 結構比重（2024）。塔什干市為 0。檔案卡並列；色階主看工業比重與皮棉。",
      values: field("agriShare")
    },
    {
      id: "cotton", label: "皮棉產量", group: "農糧",
      format: tonne,
      ramp: ["#f7f0d8", "#e6d59a", "#c9a84a", "#8f7420", "#5a4a12"],
      year: 2024, classes: 5,
      legend: "SIAT 所有類別農場皮棉原料（paxta xom-ashyosi）2024，公噸。塔什干市為 0。區加總等於全國刊載 2,938,100 公噸。",
      values: field("cotton"),
      total: nat.cottonVisibleSum, qtyLabel: "產量", shareLabel: "占全國"
    },
    {
      id: "wheat", label: "小麥產量", group: "農糧",
      format: tonne, hidden: true,
      year: 2024,
      legend: "SIAT 所有類別農場小麥 2024，公噸。塔什干市為 0。檔案卡並列。",
      values: field("wheat"),
      total: nat.wheatVisibleSum, qtyLabel: "產量", shareLabel: "占全國"
    },
    {
      id: "portsCargo", label: "分區貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "內陸國：無可對本圖 14 單位的官方分區貨運公噸表，各區為無資料（斜線）。不編造噸數。",
      values: field("portsCargo")
    }
  ];

  P.metrics = {
    items: items,
    tooltip: ["pop", "grdp", "gdpPerCapita", "indShare", "cotton"],
    compare: ["pop", "grdp", "gdpPerCapita", "indShare", "agriShare", "cotton", "wheat", "portsCargo"],
    panel: {
      region: [
        {
          type: "stats", title: "概況",
          stats: [
            { metric: "pop" }, { metric: "density" }, { metric: "areaKm2" },
            { metric: "grdp" }, { metric: "gdpPerCapita" },
            { metric: "indShare" }, { metric: "agriShare" },
            { metric: "cotton" }, { metric: "wheat" },
            { metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "indShare", "cotton", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國帳戶與殘差",
          rows: [
            { label: "人口（2025-07-01）", field: "pop" },
            { label: "領土面積", field: "areaKm2" },
            { label: "全國 GDP（十億蘇姆）", field: "grdp" },
            { label: "14 區 GRP 加總", field: "grpRegionsSum" },
            { label: "皮棉全國刊載（公噸）", field: "cotton" },
            { label: "小麥全國刊載（公噸）", field: "wheat" },
            { label: "人口差額（全國−區加總）", field: "popResidual" },
            { label: "面積差額", field: "areaResidual" },
            { label: "GDP−GRP 加總（未分配）", field: "grpResidual" }
          ]
        },
        { type: "note", field: "accountsNote" }
      ]
    }
  };
})(window.MapKitPlace);
