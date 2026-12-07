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
  function eurM(n) { return Number(n).toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " 百萬歐元"; }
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
      year: 2024,
      classes: 5,
      legend: "年平均人口（Eurostat nama_10r_3popgdp 2024，THS×1000，與區域帳戶同口径）。不是 1 月 1 日人口。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f4f0ea", "#ddd2c4", "#b39a7c", "#7d6144", "#4a3524"],
      year: 2024,
      classes: 5,
      legend: "人口密度＝帳戶年平均人口 ÷ Eurostat reg_area3 面積。本圖計算，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eef2e8", "#d0dcbd", "#a3bc84", "#6f9150", "#3f5c2c"],
      year: 2024,
      classes: 5,
      legend: "陸域面積（Eurostat reg_area3 TOTAL KM2）。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: eurM,
      ramp: ["#e8eef6", "#c2d2e6", "#7f9fc4", "#4a6f9a", "#2a4468"],
      year: 2024,
      classes: 5,
      legend: "地區 GDP（當期市場價格，百萬歐元；Eurostat nama_10r_3gdp／DZS 區域帳戶 2024）。薩格勒布市與薩格勒布縣分開。Extra-Regio＝0，未分攤。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: eur,
      ramp: ["#eef6f2", "#c5e0d4", "#7fb8a0", "#4a8870", "#2a5544"],
      year: 2024,
      classes: 5,
      legend: "人均 GDP（歐元；Eurostat nama_10r_3gdp EUR_HAB，2024）。官方欄，不是本圖用人口回推。",
      values: field("gdpPerCapita")
    },
    {
      id: "goods", label: "商品生產比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      classes: 5,
      legend: "商品生產占該單位 GVA 比重（Eurostat nama_10r_3gva CP_MEUR，2024）。含農林漁（A）、工業（B–E）、營造（F），不是純製造業。",
      values: field("goods")
    },
    {
      id: "mfgShare", label: "製造業比重", group: "產業",
      format: pct,
      ramp: ["#F7EFE6", "#E6D0B8", "#C9A07A", "#A67848", "#6E4A28"],
      year: 2024,
      classes: 5,
      legend: "製造業（NACE C）占該單位 GVA 比重（Eurostat nama_10r_3gva，2024）。",
      values: field("mfgShare"),
      hidden: true
    },
    {
      id: "agriShare", label: "農林漁比重", group: "產業",
      format: pct,
      ramp: ["#EEF5EA", "#D0E2C4", "#A3C486", "#6F9150", "#3F5C2C"],
      year: 2024,
      classes: 5,
      legend: "農林漁（NACE A）占該單位 GVA 比重（Eurostat nama_10r_3gva，2024）。",
      values: field("agriShare"),
      hidden: true
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧與資源", btnIcon: "btn-layer-resources",
      format: tonne,
      ramp: ["#F4F0E6", "#E0D6B8", "#C4B07A", "#9A8448", "#5C4E28"],
      year: 2024,
      classes: 5,
      legend: "穀物合計產量：Eurostat apro_cpshr 無 NUTS-3 縣表，各單位為無資料。全國欄約 330.96 萬公噸只在摘要，不攤單位。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流與港口", btnIcon: "btn-layer-ports",
      format: tonne,
      ramp: ["#E8F0F6", "#C2D6E6", "#7FA8C4", "#4A6F9A", "#2A4468"],
      year: 2024,
      classes: 5,
      legend: "海港貨運公噸（Eurostat mar_go_aa 2024；千公噸×1000）。已列主要港；無已列港的單位為 0。全國未列差額不攤單位。",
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
            { metric: "goods", label: "商品生產比重" },
            { metric: "mfgShare", label: "製造業比重" },
            { metric: "agriShare", label: "農林漁比重" }
          ]
        },
        {
          type: "stats", title: "農糧與物流", compact: true,
          stats: [
            { metric: "cereal", label: "2024 年穀物產量", share: true },
            { metric: "portsCargo", label: "港口貨運", share: true }
          ]
        },
        { type: "note", text: "薩格勒布市與薩格勒布縣分開。穀物無縣表（無資料）。無已列港的單位港口為 0。島嶼維持真實座標。Extra-Regio＝0，未分攤。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國摘要（21 個 NUTS-3：20 縣＋薩格勒布市）",
          rows: [
            ["2024 年平均人口（帳戶）", people(nat.pop)],
            ["面積（Eurostat reg_area3）", km2(nat.areaKm2)],
            ["2024 年地區 GDP（全國欄）", eurM(nat.grdp)],
            ["2024 年人均 GDP", eur(nat.gdpPerCapita)],
            ["2024 年 Extra-Regio（只列摘要）", eurM(nat.extraRegio || 0)],
            ["2024 年穀物全國欄（縣表待補）", tonne(nat.cereal)],
            ["2024 年海港貨運全國欄", tonne(nat.portsCargo)],
            ["其中本圖已列港", tonne(nat.portsDisplayedSum)],
            ["未列港差額（只在摘要）", tonne(nat.portsResidual)]
          ]
        },
        { type: "note", text: "畫 21 個 NUTS-3：20 個縣（županija）＋薩格勒布市（Grad Zagreb，HR050）獨立，未併入薩格勒布縣（HR065）。人口為 Eurostat 區域帳戶年平均 2024。GDP／GVA／港口為 Eurostat 2024。穀物無縣表，色階全為無資料，全國數不攤。達爾馬提亞與克爾克等島嶼維持真實座標（outPad 放大），無陸橋、無插圖。鄰國為示意陸地。縣徽未取得可再散布授權，用字母板。Extra-Regio＝0，未分攤。" }
      ]
    }
  };
})(window.MapKitPlace);
