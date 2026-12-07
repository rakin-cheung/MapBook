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
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " km²";
  }
  function uahM(n) { return fmtInt(n) + " 百萬₴"; }
  function uah(n) { return fmtInt(n) + " ₴"; }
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
      id: "goods", label: "商品相關就業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2021,
      classes: 5,
      legend: "農林漁＋工業＋營造就業占該區就業比重（SSSU《烏克蘭各州》2021 表 3.3）。這是就業結構，不是 GVA 或純製造業占比。克里米亞／塞瓦斯托波爾無資料。",
      values: field("goods")
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2021,
      classes: 5,
      legend: "穀物及豆類毛收穫量（SSSU《烏克蘭農業》2021，公噸）。24 州加總＝全國欄；基輔市記 0；克里米亞／塞瓦斯托波爾無資料。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國"
    },
    {
      id: "svc", label: "服務就業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2021,
      classes: 5,
      legend: "非農林漁、非工業、非營造的就業占該區就業比重（由表 3.3 殘差算出）。",
      values: field("svc")
    },
    {
      id: "mfg", label: "工業就業比重", group: "產業",
      format: pct,
      ramp: ["#f5e6d8", "#e0c4a0", "#c49a60", "#8a6230", "#4a3010"],
      year: 2021,
      classes: 5,
      legend: "工業（промисловість）就業占該區就業比重（表 3.3）。不是製造業 GVA。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農林漁就業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f0e4", "#c5d8b8", "#8fb87a", "#5a8f45", "#2e5a24"],
      year: 2021,
      classes: 5,
      legend: "農林漁就業占該區就業比重（表 3.3）。",
      values: field("agri")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      classes: 5,
      legend: "該區已列港口 2024 年吞吐合計（USPA，公噸）。其餘未列港見摘要，不攤區。無已列營運港的州為 0；克里米亞／塞瓦斯托波爾無資料。",
      values: field("portsCargo"),
      total: nat.portsDisplayed, qtyLabel: "已列港", shareLabel: "占已列港"
    },
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-people",
      format: people,
      ramp: ["#f0e8de", "#dcc9b0", "#c4a07a", "#9a7048", "#5c3a22"],
      year: 2022,
      classes: 5,
      legend: "2022-01-01 現有人口（SSSU）。全國欄不含克里米亞／塞瓦斯托波爾；該兩單位無資料。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國欄"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0e8de", "#dcc9b0", "#c4a07a", "#9a7048", "#5c3a22"],
      year: 2022,
      classes: 5,
      legend: "每平方公里人口（本圖：人口÷面積）。克里米亞／塞瓦斯托波爾無人口則無密度。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#e8efe4", "#c5d4b8", "#8fa878", "#5a7a45", "#2e4a24"],
      year: 2021,
      classes: 5,
      legend: "土地面積（SSSU《烏克蘭各州》2021 表 1.2，2021-01-01；千公頃×10）。含克里米亞與塞瓦斯托波爾。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GRP", group: "經濟", btnIcon: "btn-layer-economy",
      format: uahM,
      ramp: ["#e8eef6", "#b8cce0", "#7a9fc0", "#4a7098", "#284868"],
      year: 2021,
      classes: 5,
      legend: "地區 GRP（ВРП），當期價（SSSU 區域帳戶 2021，百萬格里夫納）。克里米亞／塞瓦斯托波爾無資料；不把全國殘差分攤上去。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GRP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GRP", group: "經濟",
      format: uah,
      ramp: ["#eef4ea", "#c8dcb8", "#8fb878", "#5a8a48", "#2e5a28"],
      year: 2021,
      classes: 5,
      legend: "人均 GRP（SSSU 區域帳戶 2021，格里夫納／人）。克里米亞／塞瓦斯托波爾無資料。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "州／市",
    tooltip: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "cereal", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar",
          title: "就業結構（2021）",
          parts: [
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
            { label: "地區 GRP", metric: "grdp" },
            { label: "人均 GRP", metric: "gdpPerCapita" },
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
            grdp: "GRP",
            gdpPerCapita: "人均",
            goods: "商品就業",
            cereal: "穀物",
            portsCargo: "港口"
          }
        },
        {
          type: "kv",
          title: "全國摘要",
          rows: [
            { label: "人口（不含克里米亞／塞市）", metric: "pop" },
            { label: "面積（含克里米亞／塞市）", metric: "areaKm2" },
            { label: "GRP（2021）", metric: "grdp" },
            { label: "人均 GRP", metric: "gdpPerCapita" },
            { label: "商品相關就業比重", metric: "goods" },
            { label: "穀物產量", metric: "cereal" },
            { label: "已列港貨運", metric: "portsCargo" }
          ]
        },
        {
          type: "note",
          field: "portsNote",
          text: "全國港口約 " + (nat.ukrainePortsMt != null ? nat.ukrainePortsMt : "—") +
            " Mt（USPA 2024）；圖上已列港約 " +
            (nat.portsDisplayed != null ? (nat.portsDisplayed / 1e6).toFixed(2) : "—") +
            " Mt，未列差額約 " +
            (nat.portsUnspecifiedMt != null ? nat.portsUnspecifiedMt : "—") +
            " Mt 不攤區。GRP 25 單位加總＝全國；克里米亞／塞瓦斯托波爾統計為無資料。人口全國欄不含該兩單位。幾何不是主權認定。"
        }
      ]
    }
  };
})(window.MapKitPlace);
