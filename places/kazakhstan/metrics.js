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
  function mlnTenge(v) {
    if (v == null) return "—";
    return Number(v).toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 百萬堅戈";
  }
  function thTenge(v) {
    if (v == null) return "—";
    return Number(v).toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 千堅戈/人";
  }
  function pct(v) {
    if (v == null) return "—";
    return Number(v).toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + "%";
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
      year: 2024, classes: 5,
      legend: "BNS 2024 年年初常住人口（城＋鄉加總）。全國用全國欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f7f0e8", "#e5d3b5", "#c9a878", "#9a7040", "#5c3a18"],
      year: 2024, classes: 5,
      legend: "本圖用人口÷面積算出；面積為年鑑表 1.2（土地資源委員會），不是地籍測量。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2, hidden: true,
      year: 2024,
      legend: "BNS《2024 年哈薩克各州》表 1.2 領土（km²）。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GRP", group: "經濟", btnIcon: "btn-layer-economy",
      format: mlnTenge,
      ramp: ["#e8eef6", "#b7c9e0", "#6f93c4", "#3a6aa8", "#1a3f70"],
      year: 2024, classes: 5,
      legend: "BNS 2024 年區域 GRP（百萬堅戈，市場價格；含未觀測經濟，已更新）。這是官方地區產值，不是用人口分攤全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GRP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GRP", group: "經濟",
      format: thTenge,
      ramp: ["#eef6ef", "#c5e0c8", "#7fb889", "#3e8f4a", "#1a5a24"],
      year: 2024, classes: 5,
      legend: "BNS 2024 年人均 GRP（千堅戈／人），用官方刊載欄；與年初人口口徑可能不同，不自行重算。",
      values: field("gdpPerCapita")
    },
    {
      id: "indShare", label: "工業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#f3ebe6", "#e0c8b4", "#c48a62", "#9a5530", "#5c2e14"],
      year: 2024, classes: 5,
      legend: "工業 GVA（採礦＋製造＋電氣＋供水等合計）占該區 GRP 比重（BNS 2024）。不是就業占比。",
      values: field("indShare")
    },
    {
      id: "agriShare", label: "農林漁比重", group: "產業",
      format: pct, hidden: true,
      year: 2024,
      legend: "農林漁 GVA 占該區 GRP 比重（BNS 2024）。檔案卡並列；色階主看工業比重與小麥。",
      values: field("agriShare")
    },
    {
      id: "wheat", label: "小麥產量", group: "農糧",
      format: tonne,
      ramp: ["#f7f0d8", "#e6d59a", "#c9a84a", "#8f7420", "#5a4a12"],
      year: 2024, classes: 5,
      legend: "BNS 2024 主要農作物總收穫量「其中：小麥」（精製後重量，公噸）。表無列或「—」為 0（無案件）。全國刊載與可見加總之差不攤區。",
      values: field("wheat"),
      total: nat.wheatVisibleSum, qtyLabel: "產量", shareLabel: "占本圖可見加總"
    },
    {
      id: "portsCargo", label: "港運貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "內陸國：無可對本圖 20 單位的官方分港裝卸公噸表，各區為無資料（斜線）。全國海運／沿岸約 280 萬公噸只寫摘要，不攤區、不編造。",
      values: field("portsCargo")
    }
  ];

  P.metrics = {
    items: items,
    tooltip: ["pop", "grdp", "gdpPerCapita", "indShare", "wheat"],
    compare: ["pop", "grdp", "gdpPerCapita", "indShare", "agriShare", "wheat", "portsCargo"],
    panel: {
      region: [
        {
          type: "stats", title: "概況",
          stats: [
            { metric: "pop" }, { metric: "density" }, { metric: "areaKm2" },
            { metric: "grdp" }, { metric: "gdpPerCapita" },
            { metric: "indShare" }, { metric: "agriShare" }, { metric: "wheat" },
            { metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "indShare", "wheat", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國帳戶與殘差",
          rows: [
            { label: "人口（2024 年初）", field: "pop" },
            { label: "領土面積", field: "areaKm2" },
            { label: "全國 GDP／GRP 合計", field: "grdp" },
            { label: "人均 GRP（千堅戈）", field: "gdpPerCapita" },
            { label: "工業占 GDP", field: "indShare" },
            { label: "農林漁占 GDP", field: "agriShare" },
            { label: "小麥全國刊載（公噸）", field: "wheat" },
            { label: "小麥可見加總", field: "wheatVisibleSum" },
            { label: "海運全國（百萬公噸）", field: "seaCargoMt" },
            { label: "人口差額（全國−區加總）", field: "popResidual" },
            { label: "面積差額", field: "areaResidual" },
            { label: "GRP 差額（百萬堅戈）", field: "grpResidual" }
          ]
        },
        { type: "note", field: "accountsNote" }
      ]
    }
  };

  nat.accountsNote = "區域 GRP 加總應對齊全國 GDP；差額只寫摘要，不按人口或其他占比攤區。海運全國數與分區港運無資料不可互改。曼吉斯套小麥表無列，作 0。";
})(window.MapKitPlace);
