/* 指標與檔案卡定義：把本地原始資料轉成引擎通用格式。
   需在 indicators.js、points.js、airports.js 之後載入。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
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
      id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      classes: 3,
      legend: "商品生產占該區 GVA 比重（Eurostat nama_10r_3gva，2024 初步）。含農林漁、工業（B-E）、營造，不是純製造業。",
      values: field("goods")
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 3,
      legend: "穀物合計（C0000）產量（Eurostat apro_cpshr，2024，公噸，EU 標準濕度）。13 區加總與全國欄一致。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國"
    },
    {
      id: "svc", label: "服務生產比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      classes: 3,
      legend: "非商品、非公共行政教育健康的服務占該區 GVA 比重（Eurostat nama_10r_3gva，2024 初步）。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共部門比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      classes: 3,
      legend: "公共行政、教育與健康（O-Q）占該區 GVA 比重（Eurostat nama_10r_3gva，2024 初步）。",
      values: field("svcPublic")
    },
    {
      id: "mfg", label: "製造業比重", group: "產業",
      format: pct,
      ramp: ["#f5e6d8", "#e0c4a0", "#c49a60", "#8a6230", "#4a3010"],
      year: 2024,
      classes: 3,
      legend: "製造業（C）占該區 GVA 比重（Eurostat nama_10r_3gva，2024 初步）。",
      values: field("mfg")
    },
    {
      id: "agriFish", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f0e4", "#c5d8b8", "#8fb87a", "#5a8f45", "#2e5a24"],
      year: 2024,
      classes: 3,
      legend: "農林漁（A）占該區 GVA 比重（Eurostat nama_10r_3gva，2024 初步）。",
      values: field("agriFish")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      classes: 3,
      legend: "該區已列港口 2024 年貨運合計（Eurostat mar_go_aa TOTAL，公噸）。其餘港口見摘要，不攤進各區。無已列港的區為 0。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "已列港", shareLabel: "占已列港"
    },
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people,
      ramp: ["#f0e8de", "#dcc9b0", "#c4a07a", "#9a7048", "#5c3a22"],
      year: 2025,
      classes: 3,
      legend: "2025-01-01 常住人口（Eurostat demo_r_d2jan）。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0e8de", "#dcc9b0", "#c4a07a", "#9a7048", "#5c3a22"],
      year: 2025,
      classes: 3,
      legend: "每平方公里人口（本圖：demo_r_d2jan÷Eurostat L0008 陸域面積）。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#e8efe4", "#c5d4b8", "#8fa878", "#5a7a45", "#2e4a24"],
      year: 2010,
      classes: 3,
      legend: "陸域面積（Eurostat demo_r_d3area L0008，2010，km²）。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: eurM,
      ramp: ["#e8eef6", "#b8cce0", "#7a9fc0", "#4a7098", "#284868"],
      year: 2024,
      classes: 3,
      legend: "地區 GDP（B1GQ），當期市場價（Eurostat nama_10r_2gdp，2024 初步，百萬歐元）。Extra-Regio 不攤入各區。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占本圖 13 區"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: eur,
      ramp: ["#eef4ea", "#c8dcb8", "#8fb878", "#5a8a48", "#2e5a28"],
      year: 2024,
      classes: 3,
      legend: "人均 GDP：Eurostat nama_10r_2gdp 刊上 EUR_HAB，2024 初步。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "區",
    tooltip: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar",
          title: "產業結構（占 GVA，2024 初步）",
          parts: [
            { metric: "goods", color: "#A86A3C" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "svcPublic", color: "#706088" }
          ]
        },
        {
          type: "kv",
          title: "基本資料",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "面積", metric: "areaKm2" },
            { label: "密度", metric: "density" },
            { label: "地區 GDP", metric: "grdp" },
            { label: "人均 GDP", metric: "gdpPerCapita" },
            { label: "穀物產量", metric: "cereal" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking",
          title: "排行榜",
          metrics: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
          top: 5,
          labels: {
            grdp: "GDP",
            gdpPerCapita: "人均",
            goods: "商品生產",
            cereal: "穀物",
            portsCargo: "港口"
          }
        },
        {
          type: "kv",
          title: "全國摘要（本圖 13 區）",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "面積", metric: "areaKm2" },
            { label: "GDP（13 區）", metric: "grdp" },
            { label: "人均 GDP", metric: "gdpPerCapita" },
            { label: "商品生產比重", metric: "goods" },
            { label: "穀物產量", metric: "cereal" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note",
          field: "portsNote",
          text: "全國港口約 " + (nat.portugalPortsMt != null ? nat.portugalPortsMt : "—") +
            " Mt（Eurostat mar_go_aa，2024）；其餘未列港約 " +
            (nat.portsUnspecifiedMt != null ? nat.portsUnspecifiedMt : "—") +
            " Mt 不攤區。Extra-Regio（PTZZ）GDP " +
            (nat.extraRegio != null ? fmtInt(nat.extraRegio) : "—") +
            "希臘帳戶未另列 Extra-Regio；13 區加總與全國僅四捨五入差。群島按真實座標入圖。"
        }
      ]
    }
  };
})(window.MapKitPlace);
