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
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " km²";
  }
  function usdM(n) { return fmtInt(n) + " 百萬美元（當期價 VAB）"; }
  function usd(n) { return fmtInt(n) + " 美元（當期價）"; }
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
      id: "mfg", label: "廣義工業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2023,
      legend: "廣義工業（採礦、製造、電氣水與營造）占該省 2023 當期價 VAB 比重（BCE CNAR）。這是結構比重，不是就業結構；也不是僅製造業。",
      values: field("mfg")
    },
    {
      id: "mfgC", label: "製造業比重", group: "產業",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2023,
      legend: "製造業占該省 VAB 比重（BCE 2023）。檔案卡並列；色階主模式用廣義工業。",
      values: field("mfgC")
    },
    {
      id: "extr", label: "採礦油氣比重", group: "產業",
      format: pct,
      ramp: ["#efe6dc", "#d2b8a0", "#b08860", "#8a6038", "#5a3a20"],
      year: 2023,
      legend: "石油、天然氣與礦物開採占 VAB 比重（BCE 2023）。",
      values: field("extr")
    },
    {
      id: "agri", label: "農林漁比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2023,
      legend: "農牧狩獵、林業與漁撈占 VAB 比重（BCE 2023）。農糧主色階另用香蕉公噸。",
      values: field("agri")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2023,
      legend: "商業、運輸、餐旅、資通訊與其他活動占 VAB 比重（BCE 2023；不含公共行政）。",
      values: field("svc")
    },
    {
      id: "gov", label: "公共行政比重", group: "產業",
      format: pct,
      ramp: ["#ebe6f0", "#cfc4dc", "#a090b8", "#706088", "#403858"],
      year: 2023,
      legend: "公共行政與國防占 VAB 比重（BCE 2023）。",
      values: field("gov")
    },
    {
      id: "banana", label: "香蕉產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 5,
      legend: "INEC ESPAC 2024 香蕉（鮮果）公噸（MAG SIPA 轉載）。六省有列；其餘省因表上併入「Otras」或未單列為無資料，不攤配。全國刊載見摘要。",
      values: field("banana"),
      total: nat.banana, qtyLabel: "產量", shareLabel: "占本圖已列省加總"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: 2024,
      legend: "該省已列公用港務局非石油貨運合計（公噸；MIT／SPTMF 2024）。無已列港為 0，不是無資料。TPH 私用與石油港見摘要，不攤省。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "INEC Revisión 2024 推估人口（2024-06-30）。全國用全國欄；省加總差額 0。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2024,
      legend: "人口 ÷ 本圖等積參考面積（人/km²）。這是本圖計算，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2022,
      legend: "本圖 Natural Earth 幾何的 WGS84 等積參考（km²），不是地籍官方面積。全國為本圖 24 省加總。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖全國欄"
    },
    {
      id: "grdp", label: "省級 VAB", group: "經濟",
      format: usdM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      legend: "BCE CNAR 2023 確定版：當期價 VAB（百萬美元）。24 省加總等於全國 VAB。不是用人口占比分攤全國 PIB；稅項等「其他要素」只在摘要。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "VAB", shareLabel: "占全國 VAB"
    },
    {
      id: "gdpPerCapita", label: "人均 VAB", group: "經濟",
      format: usd,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2023,
      classes: 5,
      legend: "本圖計算：2023 VAB（美元）÷ 2023 年中推估人口。幣別為名目美元。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "省",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "banana", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "banana", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 VAB，2023）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "gov", color: "#706088" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2023 VAB（當期價）" },
            { metric: "gdpPerCapita", label: "人均 VAB（2023）" },
            { metric: "mfg", label: "工業比重（廣義）" },
            { metric: "mfgC", label: "其中製造業" },
            { metric: "extr", label: "其中採礦油氣" },
            { metric: "agri" }, { metric: "svc" }, { metric: "gov" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2024／等積參考）", compact: true,
          rows: [
            { metric: "pop", label: "人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "農糧與港口", compact: true,
          rows: [
            { metric: "banana", label: "香蕉產量（2024）", share: true },
            { metric: "portsCargo", label: "已列公用港貨運（2024）", share: true }
          ]
        },
        { type: "note", text: "無已列港的省貨運為 0。未單列香蕉的省為無資料（可能在 Otras）。機場旅客量本版待補。加拉巴戈斯以真實經緯顯示。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "banana", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（24 省）",
          rows: [
            ["人口（2024-06-30 推估）", people(nat.pop)],
            ["本圖等積面積合計", km2(nat.areaKm2)],
            ["常見全國陸域刊載（參考）", (nat.areaOfficialLandNote != null ? km2(nat.areaOfficialLandNote) : "—")],
            ["2023 VAB（當期價）", usdM(nat.grdp)],
            ["2023 全國 PIB（含其他要素）", usdM(nat.pib)],
            ["PIB 其他要素（不攤省）", usdM(nat.otrosPib)],
            ["本圖計算人均 VAB（2023）", usd(nat.gdpPerCapita)],
            ["2024 年本圖已列公用港", tonne(nat.portsCargo)],
            ["2024 年 TPH 私用碼頭（不攤省）", tonne(nat.portsTphResidual)],
            ["2024 年石油等港差額（不攤省）", tonne(nat.portsPetroleumResidual)],
            ["2024 年全國港運合計（含石油）", tonne(nat.portsNationalAll)],
            ["本圖已列香蕉加總（2024）", tonne(nat.banana)],
            ["ESPAC 全國香蕉刊載", tonne(nat.bananaNational)],
            ["香蕉 Otras（不攤省）", tonne(nat.bananaOtras)]
          ]
        },
        { type: "note", text: "VAB 來自 BCE CNAR 2023 確定版；不按人口分攤稅項、Otras 香蕉或私用／石油碼頭。港口為公用港務局非石油公噸。農糧主色階是香蕉公噸，產業另有農林漁 VAB 比重。" }
      ]
    }
  };
})(window.MapKitPlace);
