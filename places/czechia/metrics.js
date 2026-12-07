/* 指標定義、檔案卡、排行榜。 */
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
  function czkM(n) { return fmtInt(n) + " 百萬克朗"; }
  function czk(n) { return fmtInt(n) + " 克朗"; }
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
      id: "mfg", label: "工業等比重（B–F）", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024,
      legend: "次級產業 (B–E)+F（採礦、製造、能源、供水、營造）占該縣附加價值比重（Eurostat nama_10r_3gva 2024）。這是占附加價值的比重，不是就業結構，也不是純製造業。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "農糧",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "農林漁（A）占該縣附加價值比重（Eurostat 2024）。農糧模式主色階用穀物公噸，此欄供檔案卡對照。",
      values: field("agri")
    },
    {
      id: "svc", label: "市場服務比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2024,
      legend: "市場服務 (G–J)+(K–N) 占該縣附加價值比重（Eurostat 2024）。",
      values: field("svc")
    },
    {
      id: "svcPublic", label: "公共等服務比重", group: "產業",
      format: pct,
      ramp: ["#ece8f3", "#d0c8e0", "#a090c0", "#706088", "#4a3a60"],
      year: 2024,
      legend: "公共行政、教育、健康與其他服務（O–U）占該縣附加價值比重（Eurostat 2024）。",
      values: field("svcPublic")
    },
    {
      id: "cereal", label: "穀物產量", group: "農糧",
      format: tonne,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      classes: 5,
      legend: "穀物（對穀）產量，2024（CZSO，公噸）。含小麥、黑麥、大麥、燕麥、小黑麥、籽粒玉米等。",
      values: field("cereal"),
      total: nat.cereal, qtyLabel: "穀物", shareLabel: "占全國"
    },
    {
      id: "portsCargo", label: "內河港貨運", group: "物流",
      format: tonne,
      ramp: ["#e8f0f4", "#b8d0dc", "#7aa0b4", "#4a7088", "#2a4860"],
      year: 2024,
      classes: 5,
      legend: "捷克無海港。Eurostat 內河分港近年多為保密，本版各縣為無資料（斜線），不是 0。全國內河貨運只寫摘要。",
      values: field("portsCargo")
    },
    {
      id: "pop", label: "年底人口", group: "人口",
      format: people,
      ramp: ["#f0eae2", "#d8c8b4", "#b89878", "#8f6a48", "#5c3e28"],
      year: 2024,
      classes: 5,
      legend: "常住人口 2024-12-31（CZSO）。不是區域帳戶用的年平均人口。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f0eae2", "#d8c8b4", "#b89878", "#8f6a48", "#5c3e28"],
      year: 2024,
      legend: "年底人口÷官方面積。不是年報已刊密度欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "土地",
      format: km2,
      ramp: ["#eef2ea", "#d0dcc8", "#a8bc98", "#789068", "#4a6040"],
      year: 2024,
      legend: "CZSO 2024-01-01 官方面積（km²）。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占全國"
    },
    {
      id: "grdp", label: "縣 HDP", group: "經濟",
      format: czkM,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "縣級 HDP（地區 GDP，市場價格），當期價，2024（CZSO，百萬克朗）。14 縣加總＝全國欄−Extra-Regio／未分配差額。不可用人口占比分攤全國 GDP 或殘差。",
      values: field("grdp"),
      total: nat.grdpKrajeSum, qtyLabel: "HDP（14 縣）", shareLabel: "占 14 縣合計"
    },
    {
      id: "gdpPerCapita", label: "人均 HDP", group: "經濟",
      format: czk,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2024,
      classes: 5,
      legend: "人均 HDP，當期價，2024（CZSO 刊上官方欄，克朗；帳戶用年平均人口）。",
      values: field("gdpPerCapita")
    }
  ];

  P.metrics = {
    regionNoun: "縣",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "cereal", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "mfg", "cereal", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占附加價值，2024）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "svc", color: "#4f7fa0" },
            { metric: "svcPublic", color: "#706088" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "grdp", label: "2024 年縣 HDP（當期價）" },
            { metric: "gdpPerCapita", label: "2024 年人均 HDP（官方欄）" },
            { metric: "mfg", label: "工業等比重（B–F）" },
            { metric: "agri" }, { metric: "svc" }, { metric: "svcPublic" },
            { metric: "cereal", label: "2024 年穀物（對穀）產量" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2024 年底／官方）", compact: true,
          rows: [
            { metric: "pop", label: "年底人口", share: true },
            { metric: "density", label: "人口密度（本圖計算）" },
            { metric: "areaKm2", label: "官方面積" }
          ]
        },
        {
          type: "stats", title: "內河港貨運", compact: true,
          rows: [
            { metric: "portsCargo", label: "縣內已列內河港合計" }
          ]
        },
        { type: "note", text: "捷克無海港。分港噸數近年多為保密，各縣為無資料。機場旅客量本版待補。Extra-Regio／未分配不攤入各縣。" }
      ],
      national: [
        {
          type: "ranking",
          metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "cereal", "portsCargo"],
          top: 5
        },
        {
          type: "kv", title: "全國摘要（14 縣）",
          rows: [
            ["年底人口（2024-12-31）", people(nat.pop)],
            ["官方面積（2024-01-01）", km2(nat.areaKm2)],
            ["2024 年 HDP 全國欄", czkM(nat.grdp)],
            ["2024 年 14 縣 HDP 合計", czkM(nat.grdpKrajeSum)],
            ["2024 年 Extra-Regio／未分配（只列摘要）", czkM(nat.extraRegio)],
            ["2024 年人均 HDP（官方）", czk(nat.gdpPerCapita)],
            ["2024 年穀物（對穀）全國", tonne(nat.cereal)],
            ["2024 年全國內河貨運（不分港）", tonne(nat.inlandWaterwayT2024)]
          ]
        },
        { type: "note", text: "捷克無海岸；內河分港近年多保密，物流色階無資料。人口是年底常住。面積是官方。農糧色階是穀物公噸。縣徽未取得可再散布授權，用字母板。Extra-Regio／未分配不攤入各縣。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
