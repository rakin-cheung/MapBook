/* 指標與檔案卡定義。需在 indicators.js、points.js、airports.js 之後載入。 */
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
  function dhM(n) { return fmtInt(n) + " 百萬迪拉姆"; }
  function dh(n) { return fmtInt(n) + " 迪拉姆"; }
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
      id: "goods", label: "次級產業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      classes: 5,
      legend: "次級產業（工業＋營造等）占該區 PIB 比重（HCP comptes régionaux 2024*）。不是純製造業。",
      values: field("goods")
    },
    {
      id: "svc", label: "三級產業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      classes: 5,
      legend: "三級產業占該區 PIB 比重（HCP 2024*）。",
      values: field("svc")
    },
    {
      id: "primShare", label: "一級產業比重", group: "產業",
      format: pct,
      ramp: ["#e8f0e4", "#c5d8b8", "#8fb87a", "#5a8f45", "#2e5a24"],
      year: 2024,
      classes: 5,
      legend: "一級產業占該區 PIB 比重（HCP 2024*）。",
      values: field("primShare")
    },
    {
      id: "primary", label: "一級產業附加價值", group: "農糧",
      format: dhM,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 5,
      legend: "一級產業附加價值（農林漁等，百萬迪拉姆，HCP comptes régionaux 2024*）。農糧主色階。",
      values: field("primary"),
      total: nat.primary, qtyLabel: "一級 VA", shareLabel: "占全國一級"
    },
    {
      id: "cereal", label: "穀物產量（已列區）", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 3,
      legend: "2023–24 農業季三大穀物預估：全國 31.2 Mqx。僅公布三區占比（非斯－梅克內斯 37.1%、拉巴特－薩累－蓋尼特拉 28.9%、丹吉爾－得土安－胡塞馬 18.2%）；其餘區無完整表，標無資料，不估算。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國預估"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      classes: 5,
      legend: "已列港 2024 貨運公噸：ANP 各港＋丹吉爾地中海港（TMPA）。無已列港之區為 0。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "已列港", shareLabel: "占已列港"
    },
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people,
      ramp: ["#f0e8de", "#dcc9b0", "#c4a07a", "#9a7048", "#5c3a22"],
      year: 2024,
      classes: 5,
      legend: "RGPH 2024 法定人口（2024-09-01，HCP）。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0e8de", "#dcc9b0", "#c4a07a", "#9a7048", "#5c3a22"],
      year: 2024,
      classes: 5,
      legend: "每平方公里人口（本圖：RGPH÷表列面積）。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#e8efe4", "#c5d4b8", "#8fa878", "#5a7a45", "#2e4a24"],
      year: 2015,
      classes: 5,
      legend: "區域面積（維基百科法文區表 Superficie，km²；含南方爭議地帶口徑）。不是地籍。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖合計"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: dhM,
      ramp: ["#e8eef6", "#b8cce0", "#7a9fc0", "#4a7098", "#284868"],
      year: 2024,
      classes: 5,
      legend: "地區 GDP，當期市場價（HCP comptes régionaux 2024*，百萬迪拉姆）。飛地（Enclaves）不攤入各區。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國（含飛地）"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: dh,
      ramp: ["#eef4ea", "#c8dcb8", "#8fb878", "#5a8a48", "#2e5a28"],
      year: 2024,
      classes: 5,
      legend: "人均 GDP（HCP 刊載 PIB par tête，2024*，迪拉姆）。用帳戶人口口徑，不是本圖自行用 RGPH 相除。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "區",
    tooltip: ["pop", "grdp", "gdpPerCapita", "goods", "primary", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "primary", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar",
          title: "產業結構（占 PIB，2024*）",
          parts: [
            { metric: "primShare", color: "#5a8f45" },
            { metric: "goods", color: "#A86A3C" },
            { metric: "svc", color: "#4f7fa0" }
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
            { label: "一級產業 VA", metric: "primary" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking",
          title: "排行榜",
          metrics: ["pop", "grdp", "gdpPerCapita", "goods", "primary", "portsCargo"],
          top: 5,
          labels: {
            grdp: "GDP",
            gdpPerCapita: "人均",
            goods: "次級產業",
            primary: "一級 VA",
            portsCargo: "港口"
          }
        },
        {
          type: "kv",
          title: "全國摘要（HCP 12 區＋飛地）",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "面積", metric: "areaKm2" },
            { label: "GDP（含飛地）", metric: "grdp" },
            { label: "人均 GDP", metric: "gdpPerCapita" },
            { label: "次級產業比重", metric: "goods" },
            { label: "一級產業 VA", metric: "primary" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note",
          field: "portsNote",
          text: "ANP 港約 " + (nat.anpMt != null ? nat.anpMt : "—") +
            " Mt（2024）；丹吉爾地中海港約 " +
            (nat.tangerMedMt != null ? nat.tangerMedMt : "—") +
            " Mt（TMPA，另計）。飛地 GDP " +
            (nat.enclavesGdp != null ? fmtInt(nat.enclavesGdp) : "—") +
            " 百萬迪拉姆只寫摘要。西撒哈拉主權有國際爭議；南方兩區依 HCP 統計口徑入圖，不是主權認定。休達／梅利利亞為西班牙，作示意陸地。"
        }
      ]
    }
  };
})(window.MapKitPlace);
