/* 指標定義、色階、檔案卡。 */
window.MapKitPlace = window.MapKitPlace || {};
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var pts = P.points || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function pct(n) { return (Math.round(n * 1000) / 1000).toFixed(n >= 10 ? 1 : 2) + "%"; }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return n.toFixed(1) + " 人/km²"; }
  function km2(n) {
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " km²";
  }
  function clpBn(n) { return fmtInt(n) + " 十億披索（鏈接體積，2018）"; }
  function clp(n) { return fmtInt(n) + " 披索"; }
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
      id: "agriShare", label: "農林牧漁比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024, classes: 5,
      legend: "農林牧漁（Silvoagropecuario）占該區 GDP 比重（ODEPA／Banco Central 2024，當期價參與度）。這不是製造業或採礦比重；本版未入分區工礦服務完整表。",
      values: field("agriShare")
    },
    {
      id: "wheat", label: "小麥產量", group: "農糧",
      format: tonne,
      ramp: ["#f7f0d8", "#e6d59a", "#c9a84a", "#8f7420", "#5a4a12"],
      year: 2024,
      legend: "ODEPA／INE 2023/24 農業年：麵包小麥＋硬質小麥公噸。無列產區為 0。全國刊載與可見加總之差（含 Otras）不攤區。",
      values: field("wheat"),
      total: nat.wheatVisibleSum, qtyLabel: "產量", shareLabel: "占本圖可見加總"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該區已列港公噸合計（DIRECTEMAR 2024 表 2.10）。無已列港為 0，不是無資料。全國合計與 Otros／南極相關殘差見摘要，不攤區。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024, classes: 5,
      legend: "INE 普查 2024 常住人口（已普查人數）。全國用全國欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "人口 ÷ 本圖所用面積（人/km²）。麥哲倫面積不含南極主張。這是本圖計算。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2018,
      legend: "區表面積（km²）。麥哲倫不含南極主張；主張不入本圖。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖全國欄"
    },
    {
      id: "grdp", label: "地區 PIB", group: "經濟",
      format: clpBn,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024, classes: 5,
      legend: "Banco Central 2024：鏈接體積 PIB（miles de millones de pesos，參考 2018）。Extrarregional 不攤入。不是按人口分攤全國 GDP。",
      values: field("grdp"),
      total: nat.pibSubtotal, qtyLabel: "PIB", shareLabel: "占官方區域化小計"
    },
    {
      id: "gdpPerCapita", label: "人均 PIB", group: "經濟",
      format: clp,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024, classes: 5,
      legend: "該區 2024 鏈接體積 PIB×10⁹ ÷ 普查 2024 人口（披索）。本圖計算。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "大區",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "agriShare", "wheat", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "agriShare", "wheat", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "stats", title: "概況",
          stats: [
            { metric: "pop" }, { metric: "density" }, { metric: "areaKm2" },
            { metric: "grdp" }, { metric: "gdpPerCapita" },
            { metric: "agriShare" }, { metric: "wheat" }, { metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "agriShare", "wheat", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國帳戶與殘差",
          rows: [
            { label: "普查人口（2024）", field: "pop" },
            { label: "本圖面積加總", field: "areaKm2" },
            { label: "全國 PIB（鏈接體積）", field: "grdp" },
            { label: "區域化小計", field: "pibSubtotal" },
            { label: "Extrarregional", field: "pibExtra" },
            { label: "已列港貨運", field: "portsCargo" },
            { label: "全國港運（表 2.10）", field: "nationalPortsMt" },
            { label: "港運未點名殘差（公噸）", field: "portsResidual" },
            { label: "小麥全國刊載", field: "wheat" },
            { label: "小麥 Otras", field: "wheatOtras" }
          ]
        },
        {
          type: "note", field: "accountsNote"
        }
      ]
    }
  };

  // Attach note text onto national for note block
  nat.accountsNote = "Extrarregional 與港口 Otros／南極相關殘差只寫摘要，不攤進 16 區。鏈接體積序列不可簡單加總。產業色階是農林牧漁比重，不是工礦完整結構。";
})(window.MapKitPlace);
