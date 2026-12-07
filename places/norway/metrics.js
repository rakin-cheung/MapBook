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
  function nokM(n) { return fmtInt(n) + " 百萬克朗"; }
  function nok(n) { return fmtInt(n) + " 克朗"; }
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
      year: 2023,
      legend: "商品生產占該縣附加價值比重（SSB 11713，2023）。含農林、漁養、採礦、油氣、製造、電氣、水務與營造，不是純製造業。",
      values: field("goods")
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2023,
      legend: "穀物總產量（SSB 04609，2023，公噸，含水 15%）。奧斯陸與維肯官方只公布合計，兩縣標無資料；Troms og Finnmark 抑制。差額與合併列不攤縣。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國欄"
    },
    {
      id: "svc", label: "服務生產比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2023,
      legend: "非商品、非一般政府的服務占該縣附加價值比重（SSB 11713，2023）。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共部門比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2023,
      legend: "一般政府（nr24_5）占該縣附加價值比重（SSB 11713，2023）。",
      values: field("svcPublic")
    },
    {
      id: "mfg", label: "製造業比重", group: "產業",
      format: pct,
      ramp: ["#f5e6d8", "#e0c4a0", "#c49a60", "#8a6230", "#4a3010"],
      year: 2023,
      legend: "製造業（nr23ind）占該縣附加價值比重（SSB 11713，2023）。",
      values: field("mfg")
    },
    {
      id: "agriFish", label: "農林漁養比重", group: "農糧",
      format: pct,
      ramp: ["#e8f0e4", "#c5d8b8", "#8fb87a", "#5a8f45", "#2e5a24"],
      year: 2023,
      legend: "農林＋漁養占該縣附加價值比重（SSB 11713，2023）。",
      values: field("agriFish")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2023,
      legend: "該縣已列港口 2023 年貨運合計（SSB 10916，公噸）。無已列港之縣為 0，不是無資料。全國與未指名港見摘要，不攤進各縣。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "已列港", shareLabel: "占已列港"
    },
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people,
      ramp: ["#f0e8de", "#dcc9b0", "#c4a07a", "#9a7048", "#5c3a22"],
      year: 2023,
      legend: "2023-01-01 人口（SSB 11342）。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0e8de", "#dcc9b0", "#c4a07a", "#9a7048", "#5c3a22"],
      year: 2023,
      legend: "每平方公里陸域人口（SSB 11342 FolkeLandArealKm2）。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "陸域面積", group: "人口",
      format: km2,
      ramp: ["#e8efe4", "#c5d4b8", "#8fa878", "#5a7a45", "#2e4a24"],
      year: 2023,
      legend: "陸域面積（SSB 11342 LandArealKm2，km²）。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "陸域", shareLabel: "占全國陸域"
    },
    {
      id: "grdp", label: "地區 GRDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: nokM,
      ramp: ["#e8eef6", "#b8cce0", "#7a9fc0", "#4a7098", "#284868"],
      year: 2023,
      classes: 5,
      legend: "縣級附加價值／bruttoprodukt，基本價格、當期價（SSB 09391，2023，百萬挪威克朗）。大陸架與斯瓦爾巴不攤入各縣。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GRDP", shareLabel: "占本圖 11 縣"
    },
    {
      id: "gdpPerCapita", label: "人均 GRDP", group: "經濟",
      format: nok,
      ramp: ["#eef4ea", "#c8dcb8", "#8fb878", "#5a8a48", "#2e5a28"],
      year: 2023,
      classes: 5,
      legend: "人均 GRDP＝該縣 GRDP×10⁶÷2023-01-01 人口（本圖由 SSB 09391 與 11342 計算）。不是刊上「BNP per innbygger」欄（若干縣該欄為「.」）。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "縣",
    tooltip: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar",
          title: "產業結構（占附加價值，2023）",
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
            { label: "陸域面積", metric: "areaKm2" },
            { label: "密度", metric: "density" },
            { label: "縣級 GRDP", metric: "grdp" },
            { label: "人均 GRDP", metric: "gdpPerCapita" },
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
            grdp: "GRDP",
            gdpPerCapita: "人均",
            goods: "商品生產",
            cereal: "穀物",
            portsCargo: "港口"
          }
        },
        {
          type: "kv",
          title: "全國摘要（本圖 11 縣）",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "陸域面積", metric: "areaKm2" },
            { label: "GRDP（11 縣）", metric: "grdp" },
            { label: "人均 GRDP", metric: "gdpPerCapita" },
            { label: "商品生產比重", metric: "goods" },
            { label: "穀物產量", metric: "cereal" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note",
          field: "portsNote",
          text: "全國港口約 " + (nat.norwayPortsMt != null ? nat.norwayPortsMt : "—") +
            " Mt（SSB 10916，2023）；未指名港約 " +
            (nat.portsUnspecifiedMt != null ? nat.portsUnspecifiedMt : "—") +
            " Mt 不攤縣。大陸架 " +
            (nat.continentalShelf != null ? fmtInt(nat.continentalShelf) : "—") +
            " 百萬克朗、斯瓦爾巴 " +
            (nat.svalbardGrdp != null ? fmtInt(nat.svalbardGrdp) : "—") +
            " 百萬克朗只在摘要。Oslo＋Viken 穀物合計 " +
            (nat.osloVikenCereal != null ? fmtInt(nat.osloVikenCereal) : "—") +
            " 公噸不攤兩縣。"
        }
      ]
    }
  };
})(window.MapKitPlace);
