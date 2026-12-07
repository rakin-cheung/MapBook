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
    return Number(n).toLocaleString("zh-Hant", { maximumFractionDigits: 0 }) + " km²";
  }
  function mio(n) {
    if (n == null || !isFinite(n)) return "—";
    return Number(n).toLocaleString("zh-Hant", { maximumFractionDigits: 0 }) + " 百萬 BYN";
  }
  function byn(n) {
    if (n == null || !isFinite(n)) return "—";
    return Math.round(n).toLocaleString("zh-Hant") + " BYN";
  }
  function pct(n) {
    if (n == null || !isFinite(n)) return "—";
    return Number(n).toFixed(1) + "%";
  }
  function tonne(n) {
    if (n == null || !isFinite(n)) return "—";
    if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(2).replace(/\.?0+$/, "") + " Mt";
    return Math.round(n).toLocaleString("zh-Hant") + " 公噸";
  }

  var items = [
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people, classes: 5, quality: "official", cadence: "yearly",
      legend: "Belstat 2025-01-01 常住人口。明斯克市與明斯克州分開。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口", hidden: true,
      format: dens, classes: 5, quality: "estimate", cadence: "yearly",
      legend: "本圖以人口÷面積計算，不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口", hidden: true,
      format: km2, classes: 5, quality: "official", cadence: "yearly",
      legend: "Belstat 2025 土地面積（千公頃×10＝km²）。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GRP", group: "經濟", btnIcon: "btn-layer-economy",
      format: mio, classes: 5, quality: "official", cadence: "yearly",
      legend: "Belstat 2024 年當期市價地區總產值（ВРП），百萬白俄羅斯盧布。不是世界圖 WDI 美元 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GRP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GRP", group: "經濟", btnIcon: "btn-layer-economy",
      format: byn, classes: 5, quality: "estimate", cadence: "yearly",
      legend: "本圖以 2024 年 GRP ÷ 2025-01-01 人口；不是另刊人均欄。",
      values: field("gdpPerCapita")
    },
    {
      id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct, classes: 5, cadence: "yearly",
      legend: "本版無七單位完整可再散布產業 GVA 表；各區無資料。",
      values: field("goods")
    },
    {
      id: "mfg", label: "製造業比重", group: "產業", hidden: true,
      format: pct, classes: 5, cadence: "yearly",
      legend: "待補。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "產業", hidden: true,
      format: pct, classes: 5, cadence: "yearly",
      legend: "待補。",
      values: field("agri")
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧與資源", btnIcon: "btn-layer-resources",
      format: tonne, classes: 5, cadence: "yearly",
      legend: "全國 2024 約 830 萬公噸只寫摘要；完整分州表未入本版，各區無資料。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國"
    },
    {
      id: "portsCargo", label: "內河／港運貨運", group: "物流與港口", btnIcon: "btn-layer-ports",
      format: tonne, classes: 5, cadence: "yearly",
      legend: "內陸國；無分區官方表。各區無資料（不是 0）。",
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
            { metric: "pop", label: "2025-01-01 人口" },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "經濟與產業", compact: true,
          stats: [
            { metric: "grdp", label: "2024 年地區 GRP", share: true },
            { metric: "gdpPerCapita", label: "人均 GRP（本圖計算）" },
            { metric: "goods", label: "商品生產比重" },
            { metric: "mfg", label: "製造業比重" },
            { metric: "agri", label: "農林漁比重" }
          ]
        },
        {
          type: "stats", title: "農糧與物流", compact: true,
          stats: [
            { metric: "cereal", label: "穀物產量", share: true },
            { metric: "portsCargo", label: "內河／港運分區貨運" }
          ]
        },
        {
          type: "note",
          text: "6 州＋明斯克市。產業／穀物分區與物流無完整可再散布表。人均為 GRP÷人口。"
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
          title: "全國摘要（6 州＋明斯克市）",
          rows: [
            ["2025-01-01 人口", people(nat.pop)],
            ["七單位人口加總差額", String(nat.popRoundingDiff != null ? nat.popRoundingDiff : "—")],
            ["面積（km²）", km2(nat.areaKm2)],
            ["面積加總差額", km2(nat.areaDiff)],
            ["2024 年 GRP（百萬 BYN）", mio(nat.grdp)],
            ["七區 GRP 加總差額", mio(nat.grdpDiff)],
            ["人均 GRP（本圖計算）", byn(nat.gdpPerCapita)],
            ["2024 年穀物（全國，只列摘要）", tonne(nat.cereal)],
            ["分區穀物／產業／物流", "無完整可再散布表 → 各區無資料"],
            ["世界圖 WDI 2025 約（不作色階）", "934 億美元"]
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
