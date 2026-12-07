/* 指標與檔案卡定義：把本地原始資料轉成引擎通用格式。
   需在 indicators.js、points.js、airports.js 之後載入。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var pts = P.points || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return n.toFixed(1) + " 人/km²"; }
  function km2(n) {
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " km²";
  }
  function kRial(n) { return fmtInt(n) + " 千里亞爾／年"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function pct(n) { return n.toFixed(1) + "%"; }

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
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-pop",
      format: people,
      ramp: ["#e8eef6", "#b8cce0", "#7a9fbf", "#4a6f94", "#2a4468"],
      year: 1404,
      quality: "estimate",
      classes: 5,
      legend: "SCI 1404 年省級人口推估（經公開轉引）。31 省加總比全國欄多 1,000 人，差額不攤省。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0ebe3", "#d9cbb6", "#b89a72", "#8a6a42", "#5a4328"],
      year: 1404,
      quality: "estimate",
      classes: 5,
      legend: "SCI 1404 人口 ÷ 公開參考面積。這是本圖計算，不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "公開參考陸域面積（非地籍官方面積）。全國參考欄與世界銀行陸域並陳於摘要。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占參考全國"
    },
    {
      id: "hhIncomeUrban", label: "都市家戶年收入", group: "經濟", btnIcon: "btn-layer-gdp",
      format: kRial,
      ramp: ["#eaf5ef", "#b7dec8", "#6fb890", "#3d8a5e", "#1f5a38"],
      year: 1402,
      quality: "official",
      classes: 5,
      legend: "SCI 家戶收支調查 1402：都市家戶平均年收入（千里亞爾）。這不是地區 GDP，不可加總。SCI 省級 GRP 1402 帳戶存在，但本版無完整可再散布水準表。",
      values: field("hhIncomeUrban")
    },
    {
      id: "hhIncomeRural", label: "農村家戶年收入", group: "經濟",
      format: kRial,
      ramp: ["#eef6ea", "#c5deb0", "#8fb86a", "#5e8a3d", "#385a1f"],
      year: 1402,
      quality: "official",
      classes: 5,
      legend: "SCI 家戶收支調查 1402：農村家戶平均年收入（千里亞爾）。這不是地區 GDP，不可加總。",
      values: field("hhIncomeRural")
    },
    {
      id: "mfg", label: "製造業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#f6eee8", "#e0c8b8", "#bf907a", "#94604a", "#68402a"],
      year: null,
      quality: "official",
      classes: 5,
      legend: "31 省製造業／產業附加價值比重本版待補（未能取得可再散布的 SCI 區域帳戶產業表）。地圖顯示無資料。",
      values: field("mfg")
    },
    {
      id: "wheat", label: "小麥產量", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#f5f0e6", "#ddd0a8", "#b8a06a", "#8a7040", "#5a4828"],
      year: null,
      quality: "official",
      classes: 5,
      legend: "分省小麥產量本版待補（農業部年鑑完整表未能離線核對）。地圖顯示無資料。",
      values: field("wheat")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-port",
      format: tonne,
      ramp: ["#e8f0f6", "#b8d0e0", "#7a9fbf", "#4a6f94", "#2a4468"],
      year: 1402,
      quality: "official",
      classes: 5,
      legend: "該省 PMO 1402 已列港裝卸合計（公噸）。無已列港之省為 0，不是無資料。全國與未標點港見摘要。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "貨運", shareLabel: "占全國"
    }
  ];

  P.metrics = {
    regionNoun: "省",
    items: items,
    tooltip: ["pop", "hhIncomeUrban", "portsCargo"],
    compare: ["pop", "hhIncomeUrban", "hhIncomeRural", "portsCargo", "density"],
    panel: {
      region: [
        {
          type: "stats",
          title: "本省",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "密度", metric: "density" },
            { label: "面積", metric: "areaKm2" },
            { label: "都市家戶年收入", metric: "hhIncomeUrban" },
            { label: "農村家戶年收入", metric: "hhIncomeRural" },
            { label: "港口貨運", metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "hhIncomeUrban", "hhIncomeRural", "mfg", "wheat", "portsCargo"],
          top: 5
        },
        {
          type: "kv",
          title: "全國摘要（本圖 31 省）",
          rows: [
            { label: "人口（SCI 1404）", value: people(nat.pop) },
            { label: "面積（公開參考）", value: km2(nat.areaKm2) },
            { label: "面積（世界銀行，對照）", value: km2(nat.areaWbKm2) },
            { label: "都市家戶年收入（HIES 1402）", value: kRial(nat.hhIncomeUrban) },
            { label: "農村家戶年收入（HIES 1402）", value: kRial(nat.hhIncomeRural) },
            { label: "港口貨運全國（PMO 1402）", value: tonne(nat.portsCargo) },
            { label: "圖上已列港合計", value: tonne(nat.portsDisplayed) },
            { label: "其餘未標點港（摘要）", value: tonne(nat.portsOther) },
            { label: "人口差額（全國−省加總）", value: fmtInt(nat.popResidual) + " 人" },
            { label: "面積差額（參考全國−省加總）", value: nat.areaResidual.toFixed(1) + " km²" }
          ]
        },
        {
          type: "note",
          text: "SCI 有 1402 省級 GRP 帳戶，但本版無完整可再散布水準表；經濟色階是 HIES 家戶年收入，不是 GDP，不可加總，也不按人口分攤全國 GDP。阿布穆薩等島依 Natural Earth 幾何入霍爾木茲甘，不是主權認定。"
        }
      ]
    }
  };
})(window.MapKitPlace);
