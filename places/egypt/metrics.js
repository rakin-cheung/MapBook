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
  function egpM(n) { return fmtInt(n) + " 百萬埃及鎊"; }
  function egp(n) { return fmtInt(n) + " 埃及鎊"; }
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
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-pop",
      format: people,
      ramp: ["#e8eef6", "#b8cce0", "#7a9fbf", "#4a6f94", "#2a4468"],
      year: 2024,
      legend: "CAPMAS 2024/1/1 境內人口估計（Statistical Yearbook 2024）。27 省加總等於全國欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f3efe6", "#e0d4bc", "#c4a878", "#9a7a48", "#5c4524"],
      year: 2024,
      legend: "本圖人口密度＝CAPMAS 2024/1/1 人口÷CAPMAS 總面積參考值。不是年報已刊「有人居住密度」。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eef2ea", "#cfd9c4", "#9fb48a", "#6f8f55", "#3f5f2a"],
      year: null,
      legend: "CAPMAS 總面積參考系列（km²），不是地籍官方面積。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: egpM,
      ramp: ["#f7ecd8", "#e8c98a", "#d4a03a", "#a87820", "#6a4a10"],
      year: "2020/21",
      legend: "MPED Total Governorate GDP，會計年度 2020/2021（網站年標 2021/2020），百萬埃及鎊。全國欄為 Total Egypt；27 省加總與全國之差只寫摘要，不攤省。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "GDP", shareLabel: "占全國欄"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: egp,
      ramp: ["#eef6f2", "#c5ddd0", "#88b8a0", "#4f8f70", "#2a5a45"],
      year: "2020/21",
      legend: "人均＝該省地區 GDP（2020/21）÷ CAPMAS 2024/1/1 人口。兩套年份不同，僅供相對比較。",
      values: field("gdpPerCapita")
    },
    {
      id: "mfg", label: "製造業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: "2020/21",
      legend: "Manufacturing Industries 附加價值占該省 Total Governorate GDP 比重（MPED 2020/21）。不是完整產業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "產業",
      format: pct,
      ramp: ["#e8f0e4", "#c5d8b8", "#8fb87a", "#5a8f45", "#2e5a24"],
      year: "2020/21",
      legend: "Agriculture 附加價值占該省 Total Governorate GDP 比重（MPED 2020/21）。",
      values: field("agri")
    },
    {
      id: "agriGva", label: "農業附加價值", group: "農糧",
      format: egpM,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: "2020/21",
      legend: "Agriculture 附加價值（MPED 2020/21，百萬埃及鎊）。本版未取得可核對的分省穀物公噸，故不以產量回推。",
      values: field("agriGva"),
      total: nat.agriGva, qtyLabel: "農業 GVA", shareLabel: "占已列合計"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-ports",
      format: tonne,
      ramp: ["#e6eef6", "#b4cce0", "#6f9ab8", "#3f6f90", "#1f4460"],
      year: 2023,
      legend: "已列港公噸合計（亞歷山大、杜姆亞特，2023 年政府報道經媒體轉載）。無已列港的省為 0；全國其餘噸數只寫摘要。",
      values: field("portsCargo"),
      total: nat.portsCargo, qtyLabel: "已列港貨運", shareLabel: "占已列"
    }
  ];

  P.metrics = {
    items: items,
    classes: 5,
    tooltip: ["pop", "grdp", "gdpPerCapita", "mfg", "agriGva", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "agriGva", "portsCargo"],
    panel: {
      region: [
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "地區 GDP（2020/21）", share: true },
            { metric: "gdpPerCapita", label: "人均 GDP（GDP÷2024 人口）" },
            { metric: "portsCargo", label: "已列港貨運（2023）", share: true }
          ]
        },
        {
          type: "stats", title: "人口與面積", compact: true,
          rows: [
            { metric: "pop", label: "人口（2024/1/1）", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "產業（地區帳戶）", compact: true,
          rows: [
            { metric: "mfg", label: "製造業占 GDP" },
            { metric: "agri", label: "農業占 GDP" },
            { metric: "agriGva", label: "農業附加價值", share: true }
          ]
        },
        { type: "note", text: "全國 GDP 不按人口分攤。殘差與關稅只寫全國摘要。分省穀物產量本版待補。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "agriGva", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國（本圖 27 省）",
          rows: [
            ["人口（2024/1/1）", people(nat.pop)],
            ["面積（CAPMAS 總面積欄）", km2(nat.areaKm2)],
            ["全國 Total Governorate GDP（2020/21）", egpM(nat.grdp)],
            ["27 省 GDP 加總", egpM(nat.grdpRegionsSum)],
            ["未分配殘差（僅摘要）", egpM(nat.gdpResidual)],
            ["關稅 CustomFees（僅摘要）", egpM(nat.customFees)],
            ["含關稅全國 GDP（僅摘要）", egpM(nat.gdpWithFees)],
            ["已列港貨運合計（2023）", tonne(nat.portsCargo)],
            ["全國海港約（2023）", fmtInt(nat.portsNationalMt) + " 百萬公噸"],
            ["未列／未拆分港（僅摘要）", fmtInt(nat.portsUnallocatedMt) + " 百萬公噸"]
          ]
        },
        { type: "note", text: "殘差與關稅不攤進 27 省。蘇伊士運河經濟區與紅海港合計等未拆分噸數只寫摘要。加薩不入統計。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
