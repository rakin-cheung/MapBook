/* 指標與檔案卡：需在 indicators.js、points.js 之後載入。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var pts = P.points || {};
  var aps = P.airports || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};
  var emp = ind.employment || {};
  var riceMeta = ind.rice || {};
  var popMeta = ind.population || {};
  var univMeta = ind.universities || {};
  var farmMeta = ind.farmland || {};
  var unempMeta = ind.unemployment || {};
  var fertMeta = ind.fertility || {};
  var gdpMeta = ind.gdp || {};
  var tradeMeta = ind.trade || {};
  var incomeMeta = ind.householdIncome || {};

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return fmtInt(n) + " 人/km²"; }
  function km2(n) {
    return n.toLocaleString("zh-Hant", { minimumFractionDigits: 2, maximumFractionDigits: 4 }) + " km²";
  }
  function pct(n) { return n.toFixed(2) + "%"; }
  function thousand(n) { return fmtInt(n) + " 千人"; }
  function tonne(n) {
    if (n >= 10000) return (n / 10000).toFixed(n >= 100000 ? 1 : 2) + " 萬公噸";
    return fmtInt(n) + " 公噸";
  }
  function teu(n) {
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " TEU";
  }
  function pax(n) { return fmtInt(n) + " 人次"; }
  function ha(n) { return n.toLocaleString("zh-Hant") + " 公頃"; }
  function schools(n) { return fmtInt(n) + " 所"; }
  function tfrPeople(n) { return n.toFixed(3) + " 人"; }
  function unempPct(n) {
    return ((Math.round(n * 10) === n * 10) ? n.toFixed(1) : n.toFixed(2)) + "%";
  }
  function twdMillion(n) { return fmtInt(n) + " 百萬新臺幣"; }
  function usdMillion(n) { return fmtInt(n) + " 百萬美元"; }
  function twdWan(n) { return (n / 10000).toFixed(1) + " 萬元"; }

  function byRegion(fn) {
    var o = {};
    regions.forEach(function (r) { o[r.id] = fn(r); });
    return o;
  }
  function field(name) {
    return byRegion(function (r) { return r[name] == null ? null : r[name]; });
  }

  var empMissing = { status: "missing", why: "人力資源調查範圍為臺灣地區，不含金門縣與連江縣" };
  function empField(name) {
    return byRegion(function (r) { return r[name] == null ? empMissing : r[name]; });
  }

  var riceValues = byRegion(function (r) {
    if (r.riceZero) return { status: "zero", why: "年報總計表為「—」" };
    return r.rice == null ? null : r.rice;
  });
  var paddyValues = byRegion(function (r) {
    if (r.riceZero) return { status: "zero", why: "年報總計表為「—」" };
    return r.paddy == null ? null : r.paddy;
  });
  var riceHaValues = byRegion(function (r) {
    if (r.riceZero) return { status: "zero", why: "年報總計表為「—」" };
    return r.riceHa == null ? null : r.riceHa;
  });

  var univValues = byRegion(function (r) {
    if (r.univZero) return { status: "zero", why: "教育部縣市表校數為 0" };
    return r.univ == null ? null : r.univ;
  });
  var farmValues = byRegion(function (r) {
    if (r.farmMissing) return { status: "missing", why: "年報為「—」（無數值或數值無統計）" };
    return r.farmHa == null ? null : r.farmHa;
  });
  var unempValues = byRegion(function (r) {
    return r.unemp == null ? empMissing : r.unemp;
  });

  var cargo = {};
  (pts.items || []).forEach(function (pt) {
    if (pt.region) cargo[pt.region] = (cargo[pt.region] || 0) + (pt.rt || 0);
  });
  var cargoValues = byRegion(function (r) {
    return cargo[r.id] != null ? cargo[r.id] : { status: "missing", why: "本圖沒有已列在此縣市的國際商港" };
  });

  var incMedian = incomeMeta.median || {};
  var incMean = incomeMeta.mean || {};
  var incomeValues = byRegion(function (r) {
    if (incMedian[r.id] == null) return { status: "missing", why: "家庭收支調查範圍不含金門縣與連江縣" };
    return { v: incMedian[r.id], extra: incMean[r.id] != null ? "平均數 " + twdWan(incMean[r.id]) : null };
  });
  var incomeMeanValues = byRegion(function (r) {
    return incMean[r.id] == null ? { status: "missing", why: "調查範圍不含金門縣與連江縣" } : incMean[r.id];
  });

  P.metrics = {
    regionNoun: "縣市",
    tooltip: ["pop", "density", "income"],
    badgeRank: "rice",
    badgeLegend: "稻米產區（糙米年產量較高的縣市）",
    markerKicker: "產區",
    items: [
      {
        id: "pop", label: "人口", group: "人口",
        format: people, ramp: ["#f3ead8", "#e0d0b0", "#c4a878", "#8f7048", "#4f381c"],
        year: popMeta.year, classes: 5,
        legend: "戶籍登記人口（" + (popMeta.date || "2025-12-31") + "）",
        values: field("pop"), total: nat.pop, shareLabel: "占全國戶籍人口", qtyLabel: "人口"
      },
      {
        id: "density", label: "人口密度", group: "人口",
        format: dens, ramp: ["#f7f0de", "#edd3a4", "#d49a5b", "#b15a2a", "#6b2a12"],
        year: popMeta.year, classes: 5,
        legend: "人口密度（年刊表十：戶籍人口÷土地面積，2025.12.31，人/km²）",
        values: field("density")
      },
      {
        id: "area", label: "土地面積", group: "人口", hidden: true,
        format: km2,
        year: popMeta.year,
        legend: "土地面積（年刊表十，2025 年底，不含另列的東沙、南沙）",
        values: field("areaKm2"),
        total: nat.areaKm2Counties, shareLabel: "占 22 縣市面積", qtyLabel: "面積"
      },
      {
        id: "income", label: "每戶可支配所得（中位數）", group: "收入",
        format: twdWan, ramp: ["#eaf0e2", "#c3d6a6", "#8fb86a", "#d99a3c", "#b1572a"],
        year: incomeMeta.year, classes: 5,
        legend: "家庭可支配所得中位數（2025 年，家庭收支調查，新臺幣；滑過另附平均數）。這不是縣市 GDP；主計總處不編縣市別 GDP。金門、連江不在調查範圍。",
        values: incomeValues, qtyLabel: "可支配所得"
      },
      {
        id: "incomeMean", label: "每戶可支配所得（平均數）", group: "收入", hidden: true,
        format: twdWan, year: incomeMeta.year,
        legend: "家庭可支配所得平均數（2025 年，家庭收支調查，新臺幣）",
        values: incomeMeanValues
      },
      {
        id: "empInd", label: "工業就業者占比", group: "行業結構",
        format: pct, ramp: ["#f0e6d6", "#d7b896", "#A86A3C", "#7a4a22", "#4a2c14"],
        year: emp.year, classes: 5,
        legend: "工業就業者占該縣市就業者的百分比（2025 年，人力資源調查；不是 GDP 比重）",
        values: empField("indPct")
      },
      {
        id: "empAgri", label: "農林漁牧占比", group: "行業結構",
        format: pct, ramp: ["#e8f0d8", "#b8d08a", "#5f9a5a", "#3d7340", "#1f4a24"],
        year: emp.year, classes: 5,
        legend: "農林漁牧業就業者占比（2025 年，人力資源調查；不是農業產值比重）",
        values: empField("agriPct")
      },
      {
        id: "empSvc", label: "服務業占比", group: "行業結構",
        format: pct, ramp: ["#e4eef4", "#a8c4d6", "#4f7fa0", "#2f5a78", "#1a3548"],
        year: emp.year, classes: 5,
        legend: "服務業就業者占比（2025 年，人力資源調查；不是服務業 GDP 比重）",
        values: empField("svcPct")
      },
      {
        id: "empMfg", label: "製造業占比", group: "行業結構",
        format: pct, ramp: ["#f0e6d6", "#d7b896", "#A86A3C", "#7a4a22", "#4a2c14"],
        year: emp.year, classes: 5,
        legend: "製造業就業者占比（工業的一部分；2025 年，人力資源調查）",
        values: empField("mfgPct")
      },
      {
        id: "empTot", label: "就業者人數", group: "行業結構", hidden: true,
        format: thousand,
        year: emp.year,
        legend: "就業者人數（2025 年，千人，四捨五入）",
        values: empField("empTot"),
        total: emp.nationalTotal, shareLabel: "占臺灣地區就業者", qtyLabel: "就業者"
      },
      {
        id: "rice", label: "稻米產量（糙米）", group: "農糧",
        format: tonne, ramp: ["#eef3d8", "#c5d98a", "#7eaa48", "#4f7a2a", "#2a4a16"],
        year: riceMeta.year, classes: 5,
        legend: "稻米產量（糙米、含陸稻，2025 年一、二期作合計，公噸；不是精白米或稻穀）",
        values: riceValues, total: riceMeta.nationalBrown, shareLabel: "占全國糙米產量", qtyLabel: "糙米",
        marker: { icon: "rice", min: 50000 },
        short: "稻", color: "#4f7a2a",
        rank: "rice"
      },
      {
        id: "paddy", label: "稻穀產量", group: "農糧", hidden: true,
        format: tonne,
        year: riceMeta.year,
        legend: "稻穀產量（2025 年一、二期作合計，公噸）",
        values: paddyValues, total: riceMeta.nationalPaddy, shareLabel: "占全國稻穀產量", qtyLabel: "稻穀"
      },
      {
        id: "riceHa", label: "稻米收穫面積", group: "農糧", hidden: true,
        format: ha,
        year: riceMeta.year,
        legend: "稻米收穫面積（2025 年一、二期作合計，公頃）",
        values: riceHaValues, total: riceMeta.nationalHarvestHa, shareLabel: "占全國收穫面積", qtyLabel: "收穫面積"
      },
      {
        id: "portsCargo", label: "已列港口貨運", group: "港口",
        format: tonne, ramp: ["#e8eef4", "#9bb3c8", "#4f7fa0", "#2c5670", "#163848"],
        year: pts.year, classes: 5,
        legend: "本圖已列國際商港 2025 年貨物吞吐量加總（公噸）。沒有已列港口的縣市為無資料，不是吞吐量為零。",
        values: cargoValues, total: pts.nationalTotal, shareLabel: "占 7 座國際商港合計", qtyLabel: "吞吐量"
      },
      {
        id: "univ", label: "大專校院數", group: "教育",
        format: schools, ramp: ["#e8eef6", "#b7c6de", "#6e86b3", "#3d5a86", "#1e3458"],
        year: univMeta.year, classes: 5,
        legend: "大專校院校數（114 學年度，依校本部所在地；含大學、獨立學院與專科學校，不含宗教研修學院、空大及進修學校）",
        values: univValues, total: univMeta.nationalTotal, shareLabel: "占全國大專校院", qtyLabel: "校數"
      },
      {
        id: "farmHa", label: "農耕土地面積", group: "農糧",
        format: ha, ramp: ["#eef3d8", "#c5d98a", "#7eaa48", "#4f7a2a", "#2a4a16"],
        year: farmMeta.year, classes: 5,
        legend: "農耕土地面積（114 年底，公頃：不論種植與否，可栽培作物之耕地，含耕作地與長期休閒地）。連江縣年報為「—」，不是零。",
        values: farmValues, total: farmMeta.nationalTotal, shareLabel: "占全國農耕土地", qtyLabel: "農耕土地"
      },
      {
        id: "unemp", label: "失業率", group: "勞動",
        format: unempPct, ramp: ["#f7f0de", "#edd3a4", "#d49a5b", "#b15a2a", "#6b2a12"],
        year: unempMeta.year, classes: 5,
        legend: "失業率（2025 年年平均，人力資源調查；臺灣地區，不含金門縣與連江縣）",
        values: unempValues
      },
      {
        id: "tfr", label: "總和生育率", group: "人口",
        format: tfrPeople, ramp: ["#f4e8ee", "#d7b0c4", "#b06a8e", "#7a3a5c", "#4a1e34"],
        year: fertMeta.year, classes: 5,
        legend: "育齡婦女總生育率（2025 年，按發生日期；官方縣市表以千分位年齡別生育率加總，本圖改寫為「人」，例如總計欄 695＝0.695 人）",
        values: field("tfr")
      }
    ],
    panel: {
      region: [
        {
          type: "stats", title: "人口與面積（2025.12.31）",
          rows: [
            { metric: "pop", label: "戶籍登記人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "area", label: "土地面積", share: true }
          ]
        },
        {
          type: "stats", title: "家庭可支配所得（2025 年，家庭收支調查）", compact: true,
          rows: [
            { metric: "income", label: "中位數" },
            { metric: "incomeMean", label: "平均數" }
          ]
        },
        { type: "note", text: "可支配所得代替縣市 GDP（主計總處不編縣市別 GDP）。縣市樣本有限，官方註明不宜據以嚴謹排名；金門、連江不在調查範圍。" },
        {
          type: "bar", title: "就業者行業結構（2025 年）",
          parts: [
            { metric: "empAgri", color: "#5f9a5a" },
            { metric: "empInd", color: "#A86A3C" },
            { metric: "empSvc", color: "#4f7fa0" }
          ]
        },
        {
          type: "stats", title: "就業者（2025 年，千人）",
          rows: [
            { metric: "empTot", label: "就業者合計", share: true },
            { metric: "empAgri", label: "農林漁牧占比" },
            { metric: "empInd", label: "工業占比" },
            { metric: "empMfg", label: "其中：製造業占比" },
            { metric: "empSvc", label: "服務業占比" }
          ]
        },
        {
          type: "stats", title: "稻米（2025 年）", compact: true,
          rows: [
            { metric: "rice", label: "糙米產量", share: true },
            { metric: "paddy", label: "稻穀產量", share: true },
            { metric: "riceHa", label: "收穫面積", share: true }
          ]
        },
        {
          type: "features", title: "國際商港（2025 年吞吐量）",
          source: "points", match: "region", valueField: "rt",
          valueFormat: function (v) { return tonne(v); },
          empty: "本圖沒有已列在此縣市的國際商港"
        },
        {
          type: "stats", title: "大專、耕地、失業與生育（2025 年）", compact: true,
          rows: [
            { metric: "univ", label: "大專校院（校本部）", share: true },
            { metric: "farmHa", label: "農耕土地面積", share: true },
            { metric: "unemp", label: "失業率（年平均）" },
            { metric: "tfr", label: "總和生育率" }
          ]
        }
      ],
      national: [
        { type: "ranking", title: "排行榜", metrics: ["pop", "income", "empInd", "rice", "portsCargo", "density"], top: 5, labels: { "income": "家戶所得", "empInd": "工業就業", "rice": "稻米", "portsCargo": "港口" } },
        {
          type: "kv",
          rows: [
            ["範圍", "現行統計資料涵蓋的 22 縣市（本島、澎湖、金門、馬祖）"],
            ["戶籍人口", people(nat.pop) + "（2025.12.31）"],
            ["土地面積", km2(nat.areaKm2) + "（含另列東沙、南沙 " + km2((nat.dongshaKm2 || 0) + (nat.nanshaKm2 || 0)) + "）"],
            ["人口密度", dens(nat.density)],
            ["稻米糙米", tonne(riceMeta.nationalBrown) + "（2025 年；稻穀 " + tonne(riceMeta.nationalPaddy) + "）"],
            ["國際商港貨運", tonne(pts.nationalTotal) + "（2025 年，7 港合計）"],
            ["國際商港貨櫃", (pts.nationalTeu != null ? teu(pts.nationalTeu) : "待補") + "（2025 年，7 港合計）"],
            ["民航機場旅客", (aps.nationalTotal != null ? pax(aps.nationalTotal) : "待補") + "（2025 年，16 座營運機場合計）"],
            ["就業者（臺灣地區）", thousand(emp.nationalTotal) + "（農 " + pct(emp.nationalAgriPct) + "、工業 " + pct(emp.nationalIndPct) + "、服務 " + pct(emp.nationalSvcPct) + "；不含金門、連江）"]
,
            ["綜合糧食自給率（熱量，2025）", "30.4%（價格口徑 57.2%；稻米 107.3%）"],
            ["進口能源依存度（2025）", "94.62%（石油 99.03%，天然氣 99.82%）"],
            ["名目 GDP（2025，修正數）", twdMillion(gdpMeta.nominalTwdMillion) + "，官方折合 " + usdMillion(gdpMeta.nominalUsdMillion) + "（人均 " + fmtInt(gdpMeta.perCapitaTwd) + " 元／" + fmtInt(gdpMeta.perCapitaUsd) + " 美元；經濟成長率 " + gdpMeta.realGrowthPct + "%）"],
            ["商品及服務貿易（2025，國民所得）", "輸出 " + usdMillion(tradeMeta.gsExportUsdMillion) + "、輸入 " + usdMillion(tradeMeta.gsImportUsdMillion) + "（新臺幣 " + twdMillion(tradeMeta.gsExportTwdMillion) + "／" + twdMillion(tradeMeta.gsImportTwdMillion) + "）"],
            ["海關商品貿易（2025）", "出口 " + usdMillion(tradeMeta.customsExportUsdMillion) + "（FOB）、進口 " + usdMillion(tradeMeta.customsImportUsdMillion) + "（CIF）"],
            ["失業率（2025，臺灣地區）", unempPct(unempMeta.nationalRate) + "（年平均；不含金門、連江）"],
            ["總和生育率（2025）", tfrPeople(fertMeta.nationalTfr) + "（戶政司縣市表總計欄 695）"],
            ["農耕土地（2025.12.31）", ha(farmMeta.nationalTotal) + "（耕作地 " + ha(farmMeta.cropland) + "、長期休閒地 " + ha(farmMeta.longFallow) + "）"],
            ["大專校院（114 學年度）", schools(univMeta.nationalTotal) + "（大學 " + univMeta.universities + "、獨立學院 " + univMeta.colleges + "、專科學校 " + univMeta.juniorColleges + "）"]
          ]
        },
        { type: "note", text: "經濟層是就業者行業結構，不是縣市 GDP。主計總處未編製縣市別國內生產毛額，本圖不估算。全國 GDP 與貿易為 115 年 11 月 27 日發布的修正數；商品及服務（國民所得）與海關商品不是同一口徑，不把差額當作服務貿易。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
