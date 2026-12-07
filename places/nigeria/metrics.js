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
  function nairaB(n) { return (n / 1e9).toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 十億奈拉"; }
  function kt(n) { return n.toLocaleString("zh-Hant", { maximumFractionDigits: 1 }) + " 千公噸"; }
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
      year: 2022,
      quality: "estimate",
      classes: 5,
      legend: "NBS Annual Abstract 2023 Table 10：2022 年州級人口推估。37 單位加總與全國欄之差不攤州。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0ebe3", "#d9cbb6", "#b89a72", "#8a6a42", "#5a4328"],
      year: 2022,
      quality: "estimate",
      classes: 5,
      legend: "本圖人口密度＝NBS 2022 推估人口÷HDX 參考面積。不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eef2ea", "#cfd9c4", "#9fb48a", "#6f8f55", "#3f5f2a"],
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "HDX COD-AB 參考陸域面積（km²），不是地籍官方面積。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占參考全國"
    },
    {
      id: "hhExpenditure", label: "家計總消費支出", group: "經濟", btnIcon: "btn-layer-gdp",
      format: nairaB,
      ramp: ["#eaf5ef", "#b7dec8", "#6fb890", "#3d8a5e", "#1f5a38"],
      year: "2018/19",
      quality: "official",
      classes: 5,
      legend: "NBS NLSS 2018/19（Consumption Expenditure Pattern 2019）Table 12：州級家計食品＋非食品總支出（奈拉）。這不是地區 GDP，不可加總成全國 GDP。博爾諾無代表樣本，官方排除＝無資料。NBS 完整 State GDP（36＋FCT）尚未發布。",
      values: field("hhExpenditure"),
      total: nat.hhExpenditure, qtyLabel: "已列州支出", shareLabel: "占已列合計"
    },
    {
      id: "mfg", label: "製造業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: null,
      quality: "estimate",
      classes: 5,
      legend: "無與官方地區帳戶同口徑的完整 37 單位製造業占比表；本版全部無資料。",
      values: field("mfg")
    },
    {
      id: "cassava", label: "木薯產量", group: "農糧",
      format: kt,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: "2022/23",
      quality: "official",
      classes: 5,
      legend: "NASS 2022/23 主季木薯收穫量（千公噸）。表上抑制／缺列的州畫無資料。州加總與全國欄差額不攤。",
      values: field("cassava"),
      total: nat.cassavaKt, qtyLabel: "木薯", shareLabel: "占全國欄"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-ports",
      format: tonne,
      ramp: ["#e6eef6", "#b4cce0", "#6f9ab8", "#3f6f90", "#1f4460"],
      year: 2024,
      quality: "estimate",
      classes: 5,
      legend: "NPA 2024 全國吞吐約 1.033 億公噸只寫摘要。本版無同一口徑分港絕對公噸，故有港州（拉哥斯、河流、三角洲、克羅斯河）記無資料；無已列港的州記 0。不把全國數攤州。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "全國吞吐", shareLabel: "—"
    }
  ];

  P.metrics = {
    items: items,
    classes: 5,
    tooltip: ["pop", "hhExpenditure", "cassava", "portsCargo", "density"],
    compare: ["pop", "hhExpenditure", "cassava", "portsCargo", "density", "areaKm2"],
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { metric: "hhExpenditure", label: "家計總消費支出（2018/19）", share: true },
            { metric: "cassava", label: "木薯（2022/23）", share: true },
            { metric: "portsCargo", label: "港口貨運（分港待補）" }
          ]
        },
        {
          type: "stats", title: "人口與面積", compact: true,
          rows: [
            { metric: "pop", label: "人口（2022 推估）", share: true },
            { metric: "density", label: "人口密度（本圖）" },
            { metric: "areaKm2", label: "參考面積", share: true }
          ]
        }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "hhExpenditure", "cassava", "portsCargo"],
          top: 5,
          labels: { pop: "人口", hhExpenditure: "家計支出", cassava: "木薯", portsCargo: "港口" }
        },
        {
          type: "note",
          text: "經濟色階是家計總消費支出，不是 State GDP。完整 36＋FCT 官方 State GDP 尚未發布；全國 GDP 見世界地圖，不按人口分攤到州。"
        },
        {
          type: "kv",
          rows: [
            ["2022 推估人口（全國欄）", people(nat.pop)],
            ["37 單位人口加總", people(nat.popRegionsSum)],
            ["人口差額（不攤）", (nat.popResidual > 0 ? "+" : "") + fmtInt(nat.popResidual) + " 人"],
            ["2018/19 家計總支出（表合計）", nairaB(nat.hhExpenditure)],
            ["2022/23 木薯全國欄", nat.cassavaKt != null ? kt(nat.cassavaKt) : "—"],
            ["木薯州加總／差額", kt(nat.cassavaRegionsSumKt) + "／" + (nat.cassavaResidualKt != null ? kt(nat.cassavaResidualKt) : "—")],
            ["NPA 2024 全國港口吞吐", tonne(nat.portsCargo)],
            ["NPA 2023 全國港口吞吐", tonne(nat.portsCargo2023)],
            ["參考面積／世界銀行陸域", km2(nat.areaKm2) + "／" + km2(nat.areaWbKm2)]
          ]
        }
      ]
    }
  };
})(window.MapKitPlace);
