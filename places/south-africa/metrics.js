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
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 0 }) + " km²";
  }
  function zarM(n) { return fmtInt(n) + " 百萬蘭特"; }
  function zar(n) { return fmtInt(n) + " 蘭特"; }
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
      legend: "初級＋次級產業占該省 GDP（市場價）比重（Stats SA P0441.2，2024）。含農林漁、採礦、製造、公用與營造等，不是純製造業。稅減補貼另列。",
      values: field("goods")
    },
    {
      id: "maize", label: "商業玉米產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "商業玉米產量（CEC／Abstract TABLE 8，2023/24 產季，公噸）。9 省加總與全國欄一致。",
      values: field("maize"),
      total: nat.maize, qtyLabel: "玉米", shareLabel: "占全國"
    },
    {
      id: "svc", label: "三級產業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "三級產業占該省 GDP（市場價）比重（Stats SA P0441.2，2024）。不含稅減補貼。",
      values: field("svc")
    },
    {
      id: "primary", label: "初級產業比重", group: "產業",
      format: pct,
      ramp: ["#e8f0e4", "#c5d8b8", "#8fb87a", "#5a8f45", "#2e5a24"],
      year: 2024,
      legend: "初級產業（農林漁＋採礦等）占該省 GDP（市場價）比重（Stats SA P0441.2，2024）。",
      values: field("primary")
    },
    {
      id: "secondary", label: "次級產業比重", group: "產業",
      format: pct,
      ramp: ["#f5e6d8", "#e0c4a0", "#c49a60", "#8a6230", "#4a3010"],
      year: 2024,
      legend: "次級產業（製造、公用、營造等）占該省 GDP（市場價）比重（Stats SA P0441.2，2024）。",
      values: field("secondary")
    },
    {
      id: "taxes", label: "稅減補貼比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      legend: "稅減補貼（taxes less subsidies on products）占該省 GDP（市場價）比重（Stats SA P0441.2，2024）。",
      values: field("taxes")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該省已列港口 2024 年貨運合計（Africa Ports 轉載 TNPA 八港，含貨櫃 TEU×13.5 t）。無已列港的省為 0。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "已列港", shareLabel: "占已列港"
    },
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people,
      ramp: ["#f0e8de", "#dcc9b0", "#c4a07a", "#9a7048", "#5c3a22"],
      year: 2024,
      legend: "2024 年中常住人口（Stats SA P0302）。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0e8de", "#dcc9b0", "#c4a07a", "#9a7048", "#5c3a22"],
      year: 2024,
      legend: "每平方公里人口（本圖：P0302÷刊上面積）。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#e8efe4", "#c5d4b8", "#8fa878", "#5a7a45", "#2e4a24"],
      year: 2024,
      legend: "土地面積（Stats SA 刊載，km²）。不是地籍官方面積。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: zarM,
      ramp: ["#e8eef6", "#b8cce0", "#7a9fc0", "#4a7098", "#284868"],
      year: 2024,
      classes: 5,
      legend: "省別 GDP，當期市場價（Stats SA P0441.2，2024，百萬蘭特）。9 省加總＝全國。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: zar,
      ramp: ["#eef4ea", "#c8dcb8", "#8fb878", "#5a8a48", "#2e5a28"],
      year: 2024,
      classes: 5,
      legend: "人均 GDP：本圖省別 GDP÷P0302 2024 年中人口（蘭特）。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "省",
    tooltip: ["pop", "grdp", "gdpPerCapita", "goods", "maize", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "maize", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar",
          title: "產業結構（占 GDP，2024）",
          parts: [
            { metric: "goods", color: "#A86A3C" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "taxes", color: "#706088" }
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
            { label: "商業玉米", metric: "maize" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking",
          title: "排行榜",
          metrics: ["pop", "grdp", "gdpPerCapita", "goods", "maize", "portsCargo"],
          top: 5,
          labels: {
            grdp: "GDP",
            gdpPerCapita: "人均",
            goods: "商品生產",
            maize: "玉米",
            portsCargo: "港口"
          }
        },
        {
          type: "kv",
          title: "全國摘要（本圖 9 省）",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "面積", metric: "areaKm2" },
            { label: "GDP（9 省）", metric: "grdp" },
            { label: "人均 GDP", metric: "gdpPerCapita" },
            { label: "商品生產比重", metric: "goods" },
            { label: "商業玉米", metric: "maize" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note",
          field: "portsNote",
          text: "八港合計約 " + (nat.africaPortsMt != null ? nat.africaPortsMt : "—") +
            " Mt（Africa Ports 轉載 TNPA CY2024，含貨櫃 TEU×13.5）。TNPA 官網 TOTAL CARGO EXCL VEHICLES 約 " +
            (nat.tnpaBulkMt != null ? Number(nat.tnpaBulkMt).toFixed(2) : "—") +
            " Mt（散雜貨通關噸，貨櫃另列 TEU），口徑不同只寫摘要。萊索托與史瓦帝尼不入本圖統計。人口 9 省加總較全國欄多 2 人，不攤省。"
        }
      ]
    }
  };
})(window.MapKitPlace);
