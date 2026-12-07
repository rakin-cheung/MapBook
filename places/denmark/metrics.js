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
  function dkkM(n) { return fmtInt(n) + " 百萬克朗"; }
  function dkk(n) { return fmtInt(n) + " 克朗"; }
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
      year: 2025,
      legend: "商品生產占該區 BVT 比重（DST NRBP10，2025 初步）。含農林漁、採礦、工業、公用與營造，不是純製造業。",
      values: field("goods")
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "穀物（籽粒）總產量（DST HST77，2024，公噸）。5 區加總與全國欄一致。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國"
    },
    {
      id: "svc", label: "服務生產比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2025,
      legend: "非商品、非公共行政教育健康的服務占該區 BVT 比重（DST NRBP10，2025 初步）。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共部門比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2025,
      legend: "公共行政、教育與健康（O_Q）占該區 BVT 比重（DST NRBP10，2025 初步）。",
      values: field("svcPublic")
    },
    {
      id: "mfg", label: "工業比重", group: "產業",
      format: pct,
      ramp: ["#f5e6d8", "#e0c4a0", "#c49a60", "#8a6230", "#4a3010"],
      year: 2025,
      legend: "工業（C Industri）占該區 BVT 比重（DST NRBP10，2025 初步）。",
      values: field("mfg")
    },
    {
      id: "agriFish", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f0e4", "#c5d8b8", "#8fb87a", "#5a8f45", "#2e5a24"],
      year: 2025,
      legend: "農林漁（A）占該區 BVT 比重（DST NRBP10，2025 初步）。",
      values: field("agriFish")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該區已列港口 2024 年貨運合計（DST SKIB101，公噸）。其餘港口見摘要，不攤進各大區。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "已列港", shareLabel: "占已列港"
    },
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people,
      ramp: ["#f0e8de", "#dcc9b0", "#c4a07a", "#9a7048", "#5c3a22"],
      year: 2025,
      legend: "2025-01-01 常住人口（DST FOLK1A 2025K1）。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0e8de", "#dcc9b0", "#c4a07a", "#9a7048", "#5c3a22"],
      year: 2025,
      legend: "每平方公里人口（本圖：FOLK1A÷ARE207）。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#e8efe4", "#c5d4b8", "#8fa878", "#5a7a45", "#2e4a24"],
      year: 2025,
      legend: "面積（DST ARE207，2025，km²）。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: dkkM,
      ramp: ["#e8eef6", "#b8cce0", "#7a9fc0", "#4a7098", "#284868"],
      year: 2025,
      classes: 5,
      legend: "地區 GDP（B.1*g），當期市場價（DST NRHP，2025 初步，百萬丹麥克朗）。區外（Extra-Regio）不攤入各大區。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占本圖 5 區"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: dkk,
      ramp: ["#eef4ea", "#c8dcb8", "#8fb878", "#5a8a48", "#2e5a28"],
      year: 2025,
      classes: 5,
      legend: "人均 GDP：DST NRHP 刊上「Pr. indbygger, løbende priser」（千克朗）×1000，2025 初步。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "大區",
    tooltip: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar",
          title: "產業結構（占 BVT，2025 初步）",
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
          title: "全國摘要（本圖 5 大區）",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "面積", metric: "areaKm2" },
            { label: "GDP（5 區）", metric: "grdp" },
            { label: "人均 GDP", metric: "gdpPerCapita" },
            { label: "商品生產比重", metric: "goods" },
            { label: "穀物產量", metric: "cereal" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note",
          field: "portsNote",
          text: "全國港口約 " + (nat.denmarkPortsMt != null ? nat.denmarkPortsMt : "—") +
            " Mt（DST SKIB101，2024）；其餘未列港約 " +
            (nat.portsUnspecifiedMt != null ? nat.portsUnspecifiedMt : "—") +
            " Mt 不攤區。區外（Uden for regioner）GDP " +
            (nat.extraRegio != null ? fmtInt(nat.extraRegio) : "—") +
            " 百萬克朗只在摘要。格陵蘭與法羅群島不入本圖。"
        }
      ]
    }
  };
})(window.MapKitPlace);
