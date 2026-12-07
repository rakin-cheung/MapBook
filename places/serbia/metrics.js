/* 指標與檔案卡定義。 */
window.MapKitPlace = window.MapKitPlace || {};
(function () {
  var P = window.MapKitPlace;
  var ind = P.indicators || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};
  function field(k) {
    var o = {};
    regions.forEach(function (r) { o[r.id] = r[k] != null ? r[k] : null; });
    return o;
  }
  function people(n) {
    if (n == null || !isFinite(n)) return "—";
    return Math.round(n).toLocaleString("zh-Hant") + " 人";
  }
  function dens(n) {
    if (n == null || !isFinite(n)) return "—";
    return Number(n).toFixed(1) + " 人/km²";
  }
  function km2(n) {
    if (n == null || !isFinite(n)) return "—";
    return Number(n).toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " km²";
  }
  function mio(n) {
    if (n == null || !isFinite(n)) return "—";
    return Number(n).toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " 百萬歐元";
  }
  function eur(n) {
    if (n == null || !isFinite(n)) return "—";
    return Math.round(n).toLocaleString("zh-Hant") + " 歐元";
  }
  function pct(n) {
    if (n == null || !isFinite(n)) return "—";
    return Number(n).toFixed(1) + "%";
  }
  function tonne(n) {
    if (n == null || !isFinite(n)) return "—";
    if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(3).replace(/\.?0+$/, "") + " Mt";
    return Math.round(n).toLocaleString("zh-Hant") + " 公噸";
  }

  var items = [
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people, classes: 5, quality: "official", cadence: "yearly",
      legend: "年平均人口（人；Eurostat nama_10r_3popgdp 2024，THS×1000，與區域帳戶同口径）。不含科索沃。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口", hidden: true,
      format: dens, classes: 5, quality: "estimate", cadence: "yearly",
      legend: "本圖用人口÷面積估算，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口", hidden: true,
      format: km2, classes: 5, quality: "official", cadence: "yearly",
      legend: "面積（km²；SORS 2024-01-01，Republic Geodetic Authority）。不含科索沃。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: mio, classes: 5, quality: "official", cadence: "yearly",
      legend: "地區 GDP（當期市場價格，百萬歐元；Eurostat／SORS 區域帳戶 2024）。四個 NUTS-2。不含科索沃。Extra-Regio 未分攤。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: eur, classes: 5, quality: "official", cadence: "yearly",
      legend: "人均 GDP（歐元；Eurostat nama_10r_3gdp EUR_HAB，2024）。官方欄，不是本圖用人口回推。",
      values: field("gdpPerCapita")
    },
    {
      id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct, classes: 5, quality: "official", cadence: "yearly",
      legend: "商品生產占該區 GVA 比重（Eurostat nama_10r_3gva CP_MEUR，2023；2024 僅 TOTAL）。含農林漁（A）、工業（B–E）、營造（F）。",
      values: field("goods")
    },
    {
      id: "mfg", label: "製造業比重", group: "產業", hidden: true,
      format: pct, classes: 5, quality: "official", cadence: "yearly",
      legend: "製造業（NACE C）占該區 GVA 比重（Eurostat，2023）。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "產業", hidden: true,
      format: pct, classes: 5, quality: "official", cadence: "yearly",
      legend: "農林漁（NACE A）占該區 GVA 比重（Eurostat，2023）。",
      values: field("agri")
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧與資源", btnIcon: "btn-layer-resources",
      format: tonne, classes: 5, quality: "official", cadence: "yearly",
      legend: "穀物（Eurostat apro_cpshr C0000，2024；千公噸×1000）。四區有列。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國"
    },
    {
      id: "portsCargo", label: "內河／港口貨運", group: "物流與港口", btnIcon: "btn-layer-ports",
      format: tonne, classes: 5, cadence: "yearly",
      legend: "內陸國。無已核對的 NUTS-2／分港內河公噸表；各區為無資料（不是 0）。全國內河貨運只寫摘要，未分攤。",
      values: field("portsCargo")
    }
  ];

  P.metrics = {
    items: items,
    tooltip: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    panel: {
      region: [
        {
          type: "stats", title: "人口與土地", compact: true,
          stats: [
            { metric: "pop", label: "2024 年平均人口" },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "經濟與產業", compact: true,
          stats: [
            { metric: "grdp", label: "2024 年地區 GDP", share: true },
            { metric: "gdpPerCapita", label: "人均 GDP" },
            { metric: "goods", label: "商品生產比重（2023）" },
            { metric: "mfg", label: "製造業比重（2023）" },
            { metric: "agri", label: "農林漁比重（2023）" }
          ]
        },
        {
          type: "stats", title: "農糧與物流", compact: true,
          stats: [
            { metric: "cereal", label: "2024 年穀物產量", share: true },
            { metric: "portsCargo", label: "內河／港口分區貨運" }
          ]
        },
        {
          type: "note",
          text: "四個 NUTS-2；帳戶不含科索沃。科索沃不畫成可選區。Extra-Regio 未分攤。內河分區無資料。"
        }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
          top: 5
        },
        {
          type: "kv",
          title: "全國摘要（4 個 NUTS-2；不含科索沃）",
          rows: [
            ["人口（帳戶年平均 2024）", people(nat.pop)],
            ["四區人口加總差額", String(nat.popRoundingDiff != null ? nat.popRoundingDiff : "—")],
            ["本圖面積（四區，不含科索沃）", km2(nat.areaKm2)],
            ["SORS 全國領土刊載（含科索沃）", km2(nat.areaOfficialTotalInclKosovo)],
            ["科索沃面積（不入可選區）", km2(nat.areaKosovoNotDrawn)],
            ["2024 年 GDP（百萬歐元）", mio(nat.grdp)],
            ["四區 GDP 加總", mio(nat.grdpRegionsSum)],
            ["Extra-Regio（未分攤）", mio(nat.extraRegio)],
            ["2024 年人均 GDP", eur(nat.gdpPerCapita)],
            ["2024 年穀物", tonne(nat.cereal)],
            ["穀物四區差額", tonne(nat.cerealDiff)],
            ["內河貨運（全國，只列摘要）", tonne(nat.inlandWaterwayT) + "（" + (nat.inlandWaterwayYear || "") + "）"],
            ["帳戶是否含科索沃", nat.kosovoInAccounts ? "含" : "不含（自 1999 年起 SORS 無科索沃資料）"]
          ]
        },
        {
          type: "note",
          text: nat.note || ""
        }
      ]
    }
  };
})();
