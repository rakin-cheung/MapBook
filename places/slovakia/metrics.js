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
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people,
      ramp: ["#f2ebe3", "#e0d0bc", "#c4a882", "#8f6b45", "#5a3d24"],
      year: 2025,
      classes: 5,
      legend: "常住人口（ŠÚSR STATdata om7012rr，U_OM_0003，2025-01-01；省＝所屬區加總）。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f4f0ea", "#ddd2c4", "#b39a7c", "#7d6144", "#4a3524"],
      year: 2025,
      classes: 5,
      legend: "人口密度＝2025-01-01 人口 ÷ Eurostat 官方面積。本圖計算，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eef2e8", "#d0dcbd", "#a3bc84", "#6f9150", "#3f5c2c"],
      year: 2024,
      classes: 5,
      legend: "陸域面積（Eurostat demo_r_d3area／reg_area3 TOTAL，km²）。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: eurM,
      ramp: ["#e8eef6", "#c2d2e6", "#7f9fc4", "#4a6f9a", "#2a4468"],
      year: 2024,
      classes: 5,
      legend: "地區 GDP（當期市場價格，百萬歐元；Eurostat nama_10r_3gdp／ŠÚSR 區域帳戶 2024 估計 e）。布拉提斯拉瓦獨立。表上無 Extra-Regio，未分攤。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: eur,
      ramp: ["#eef6f2", "#c5e0d4", "#7fb8a0", "#4a8870", "#2a5544"],
      year: 2024,
      classes: 5,
      legend: "人均 GDP（歐元；Eurostat nama_10r_3gdp EUR_HAB，2024 估計 e）。官方欄，不是本圖用 1 月 1 日人口回推。",
      values: field("gdpPerCapita")
    },
    {
      id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      classes: 5,
      legend: "商品生產占該區 GVA 比重（Eurostat nama_10r_3gva CP_MEUR，2024 估計）。含農林漁（A）、工業（B–E）、營造（F），不是純製造業。",
      values: field("goods")
    },
    {
      id: "mfg", label: "製造業比重", group: "產業",
      format: pct,
      ramp: ["#f5e6d8", "#e0c4a0", "#c49a60", "#8a6230", "#4a3010"],
      year: 2024,
      classes: 5,
      legend: "製造業（C）占該區 GVA 比重（Eurostat nama_10r_3gva，2024 估計）。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁比重", group: "產業",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 5,
      legend: "農林漁（A）占該區 GVA 比重（Eurostat nama_10r_3gva，2024 估計）。不是穀物公噸。",
      values: field("agri")
    },
    {
      id: "svc", label: "服務生產比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      classes: 5,
      legend: "非商品、非公共行政教育健康的服務占該區 GVA 比重（Eurostat nama_10r_3gva，2024 估計）。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共部門比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2024,
      classes: 5,
      legend: "公共行政、教育與健康（O–Q）占該區 GVA 比重（Eurostat nama_10r_3gva，2024 估計）。",
      values: field("svcPublic")
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 5,
      legend: "穀物合計（ŠÚSR STATdata pl3007rr，AGROPROD_11111 Cereals，2024，公噸）。8 省加總與全國欄一致。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-ports",
      format: tonne,
      ramp: ["#e8eef6", "#c2d2e6", "#7f9fc4", "#4a6f9a", "#2a4468"],
      year: 2024,
      classes: 5,
      legend: "斯洛伐克無海岸。分省／分港內河公噸本版無已核對表（Eurostat iww_go_aport 2023–2024 無刊載），各單位為無資料。全國內河貨運只寫摘要。",
      values: field("portsCargo")
    }
  ];

  P.metrics = {
    items: items,
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    panel: {
      region: [
        {
          type: "stats", title: "人口與土地", compact: true,
          stats: [
            { metric: "pop", label: "2025-01-01 常住" },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "經濟與產業", compact: true,
          stats: [
            { metric: "grdp", label: "2024 年地區 GDP", share: true },
            { metric: "gdpPerCapita", label: "人均 GDP" },
            { metric: "goods", label: "商品生產比重" },
            { metric: "mfg", label: "製造業比重" },
            { metric: "agri", label: "農林漁比重" }
          ]
        },
        {
          type: "stats", title: "農糧與物流", compact: true,
          stats: [
            { metric: "cereal", label: "2024 年穀物產量", share: true },
            { metric: "portsCargo", label: "港口／內河貨運" }
          ]
        },
        { type: "note", text: "斯洛伐克無海港。分省內河公噸本版無資料。機場旅客量待補。表上無 Extra-Regio，未分攤。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國摘要（8 個 NUTS-3／kraje）",
          rows: [
            ["2025-01-01 常住", people(nat.pop)],
            ["面積", km2(nat.areaKm2)],
            ["2024 年地區 GDP（全國欄）", eurM(nat.grdp)],
            ["2024 年人均 GDP", eur(nat.gdpPerCapita)],
            ["2024 年 Extra-Regio（只列摘要）", eurM(nat.extraRegio || 0)],
            ["2024 年穀物全國欄", tonne(nat.cereal)],
            ["2024 年全國內河貨運（只列摘要）", nat.inlandWaterwayT2024 != null ? tonne(nat.inlandWaterwayT2024) : "—"]
          ]
        },
        { type: "note", text: "斯洛伐克無海岸；物流色階因無已核對分省／分港公噸而全為無資料。人口為 ŠÚSR 2025-01-01。GDP／GVA 為 2024 估計（e）。穀物為 ŠÚSR 2024 穀物合計。省徽未取得可再散布授權，用字母板。Extra-Regio 與內河全國數不攤入各單位。布拉提斯拉瓦依帳戶獨立，未併入鄰省。" }
      ]
    }
  };
})(window.MapKitPlace);
