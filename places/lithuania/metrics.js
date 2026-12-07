/* 指標與檔案卡定義。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function pct(n) { return n.toFixed(1) + "%"; }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return n.toFixed(1) + " 人/km²"; }
  function km2(n) { return fmtInt(n) + " km²"; }
  function mio(n) { return fmtInt(n) + " 百萬歐元"; }
  function eur(n) { return fmtInt(n) + " 歐元"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }

  function field(key) {
    return function (r) { return r[key]; };
  }

  var items = [
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people, classes: 5, quality: "official", cadence: "yearly",
      legend: "年平均人口（人；Eurostat nama_10r_3popgdp 2024，THS×1000，與區域帳戶同口径）。不是 1 月 1 日常住。",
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
      legend: "面積（km²；Eurostat reg_area3 TOTAL，2024）。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: mio, classes: 5, quality: "official", cadence: "yearly",
      legend: "地區 GDP（當期市場價格，百萬歐元；Eurostat／Statistics Lithuania 區域帳戶 2024）。10 個 NUTS-3。Extra-Regio 表上無獨立列、未分攤。",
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
      legend: "商品生產占該區 GVA 比重（Eurostat nama_10r_3gva CP_MEUR，2024）。含農林漁（A）、工業（B–E）、營造（F）。",
      values: field("goods")
    },
    {
      id: "mfg", label: "製造業比重", group: "產業", hidden: true,
      format: pct, classes: 5, quality: "official", cadence: "yearly",
      legend: "製造業（NACE C）占該區 GVA 比重（Eurostat，2024）。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "產業", hidden: true,
      format: pct, classes: 5, quality: "official", cadence: "yearly",
      legend: "農林漁（NACE A）占該區 GVA 比重（Eurostat，2024）。",
      values: field("agri")
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧與資源", btnIcon: "btn-layer-resources",
      format: tonne, classes: 5, quality: "official", cadence: "yearly",
      legend: "穀物（Eurostat apro_cpshr C0000）官方表只有 NUTS-2／全國，沒有 NUTS-3 縣列；10 縣皆為無資料（斜線）。全國與 NUTS-2 數字只寫摘要，不攤縣。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流與港口", btnIcon: "btn-layer-ports",
      format: tonne, classes: 5, quality: "official", cadence: "yearly",
      legend: "海港裝卸毛重公噸（Eurostat mar_go_aa 2024）。克萊佩達＋布廷格皆在克萊佩達縣；其餘縣為 0。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "貨運", shareLabel: "占全國"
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
            { metric: "goods", label: "商品生產比重（2024）" },
            { metric: "mfg", label: "製造業比重（2024）" },
            { metric: "agri", label: "農林漁比重（2024）" }
          ]
        },
        {
          type: "stats", title: "農糧與物流", compact: true,
          stats: [
            { metric: "cereal", label: "穀物（縣級無表）" },
            { metric: "portsCargo", label: "海港貨運 2024", share: true }
          ]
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
          title: "全國摘要",
          rows: [
            ["2024 年平均人口（帳戶）", people(nat.pop)],
            ["10 縣人口加總", people(nat.popRegionsSum)],
            ["人口四捨五入差額", people(nat.popRoundingDiff || 0)],
            ["2025-01-01 常住（僅全國）", people(nat.popJan2025 || 0)],
            ["面積（TOTAL）", km2(nat.areaKm2)],
            ["2024 年 GDP（百萬歐元）", mio(nat.grdp)],
            ["10 縣 GDP 加總", mio(nat.grdpRegionsSum)],
            ["Extra-Regio（未分攤）", mio(nat.extraRegio || 0)],
            ["2024 年人均 GDP", eur(nat.gdpPerCapita)],
            ["2024 年穀物（全國）", tonne(nat.cereal)],
            ["穀物 NUTS-2 首都區", tonne((nat.cerealNuts2 && nat.cerealNuts2.LT01) || 0)],
            ["穀物 NUTS-2 中西區", tonne((nat.cerealNuts2 && nat.cerealNuts2.LT02) || 0)],
            ["海港貨運（全國）", tonne(nat.portsCargo)],
            ["　克萊佩達港", tonne(nat.portsCargoKlaipeda || 0)],
            ["　布廷格碼頭", tonne(nat.portsCargoButinge || 0)],
            ["內河貨運（全國，只列摘要）", tonne(nat.inlandWaterwayT) + "（" + (nat.inlandWaterwayYear || "") + "）"],
            ["世界地圖 WDI 2025 名目 GDP（不作色階）", "約 952 億美元（不作本包色階）"]
          ]
        },
        {
          type: "note",
          text: nat.note || ""
        }
      ]
    }
  };
})(window.MapKitPlace || (window.MapKitPlace = {}));
