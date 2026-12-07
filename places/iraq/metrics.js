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
  function kIqd(n) { return n.toFixed(1) + " 千第納爾／月"; }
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
      year: 2024,
      quality: "official",
      classes: 5,
      legend: "COSIT 2024 人口與住宅普查。18 省加總等於全國欄 46,118,793。哈拉布賈併入蘇萊曼尼亞。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0ebe3", "#d9cbb6", "#b89a72", "#8a6a42", "#5a4328"],
      year: 2024,
      quality: "estimate",
      classes: 5,
      legend: "2024 普查人口 ÷ 公開參考面積。這是本圖計算，不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "公開參考陸域面積（非地籍）。巴格達用常用刊載 4,555 km²；蘇萊曼尼亞含哈拉布賈 889。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占參考全國"
    },
    {
      id: "hhIncome", label: "家戶月收入", group: "經濟", btnIcon: "btn-layer-gdp",
      format: kIqd,
      ramp: ["#eaf5ef", "#b7dec8", "#6fb890", "#3d8a5e", "#1f5a38"],
      year: 2024,
      quality: "official",
      classes: 5,
      legend: "IHSES-III 2024 表 8-1：平均家戶月收入（千伊拉克第納爾）。這不是地區 GDP，不可加總成全國 GDP。",
      values: field("hhIncome")
    },
    {
      id: "hhIncomePc", label: "人均月收入", group: "經濟",
      format: kIqd,
      ramp: ["#eef6ea", "#c5deb0", "#8fb86a", "#5e8a3d", "#385a1f"],
      year: 2024,
      quality: "official",
      classes: 5,
      legend: "IHSES-III 2024 表 8-1：平均每人月收入（千第納爾）。全國欄 201.4。不是每人 GDP。",
      values: field("hhIncomePc")
    },
    {
      id: "mfg", label: "製造業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#f6eee8", "#e0c8b8", "#bf907a", "#94604a", "#68402a"],
      year: null,
      quality: "official",
      classes: 5,
      legend: "18 省製造業／產業附加價值比重本版待補（無完整可再散布省表）。地圖顯示無資料。",
      values: field("mfg")
    },
    {
      id: "wheat", label: "小麥產量", group: "農糧", btnIcon: "btn-layer-agri",
      format: tonne,
      ramp: ["#f5f0e6", "#ddd0a8", "#b8a06a", "#8a7040", "#5a4828"],
      year: 2024,
      quality: "official",
      classes: 5,
      legend: "COSIT《小麥與大麥 2024》表 3。不含庫爾德斯坦三省；該三省為無資料。全國 5,234,171 公噸。",
      values: field("wheat"),
      total: nat.wheat, qtyLabel: "產量", shareLabel: "占全國"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-port",
      format: tonne,
      ramp: ["#e8f0f6", "#b8d0e0", "#7a9fbf", "#4a6f94", "#2a4468"],
      year: 2024,
      quality: "official",
      classes: 5,
      legend: "該省 GCPI／COSIT 2024 已列港進＋出公噸。無已列港之省為 0，不是無資料。全國見摘要。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "貨運", shareLabel: "占全國"
    }
  ];

  P.metrics = {
    regionNoun: "省",
    items: items,
    tooltip: ["pop", "hhIncome", "hhIncomePc", "wheat", "portsCargo"],
    compare: ["pop", "hhIncome", "hhIncomePc", "wheat", "portsCargo", "density"],
    panel: {
      region: [
        {
          type: "stats",
          title: "本省",
          rows: [
            { label: "人口", metric: "pop" },
            { label: "密度", metric: "density" },
            { label: "面積", metric: "areaKm2" },
            { label: "家戶月收入", metric: "hhIncome" },
            { label: "人均月收入", metric: "hhIncomePc" },
            { label: "小麥產量", metric: "wheat" },
            { label: "港口貨運", metric: "portsCargo" }
          ]
        }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "hhIncome", "hhIncomePc", "mfg", "wheat", "portsCargo"],
          top: 5
        },
        {
          type: "kv",
          title: "全國摘要（本圖 18 省）",
          rows: [
            { label: "人口（COSIT 2024 普查）", value: people(nat.pop) },
            { label: "面積（公開參考加總）", value: km2(nat.areaKm2) },
            { label: "面積（世界銀行，對照）", value: km2(nat.areaWbKm2) },
            { label: "家戶月收入（IHSES-III）", value: kIqd(nat.hhIncome) },
            { label: "人均月收入（IHSES-III）", value: kIqd(nat.hhIncomePc) },
            { label: "小麥全國（COSIT 2024）", value: tonne(nat.wheat) },
            { label: "港口進＋出全國（2024）", value: tonne(nat.portsCargo) },
            { label: "圖上已列港合計", value: tonne(nat.portsDisplayed) },
            { label: "其餘未標點港（摘要）", value: tonne(nat.portsOther) },
            { label: "人口差額（全國−省加總）", value: fmtInt(nat.popResidual) + " 人" },
            { label: "小麥差額（全國−已列省）", value: fmtInt(nat.wheatResidual) + " 公噸" }
          ]
        },
        {
          type: "note",
          text: "COSIT 有全國 GDP，但本版無完整可再散布 18 省 GRP；經濟色階是 IHSES-III 家戶／人均月收入，不是 GDP，不可加總，也不按人口分攤全國產值。哈拉布賈在 2024 普查口徑併入蘇萊曼尼亞。庫爾德斯坦三省在收入調查有列；小麥報告未涵蓋故農糧無資料。界線依 Natural Earth，不是主權認定。"
        }
      ]
    }
  };
})(window.MapKitPlace);
