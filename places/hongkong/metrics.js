/* 指標與檔案卡：需在 indicators.js、points.js、airports.js 之後載入。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var pts = P.points || {};
  var aps = P.airports || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};
  var popMeta = ind.population || {};
  var incMeta = ind.householdIncome || {};
  var sev = ind.employmentSEV || {};
  var lfMeta = ind.labourForce || {};
  var agri = ind.agriculture || {};
  var gdpMeta = ind.gdp || {};
  var tradeMeta = ind.trade || {};
  var portMeta = ind.port || {};
  var airMeta = ind.airport || {};
  var energy = ind.energy || {};

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return fmtInt(n) + " 人/km²"; }
  function km2(n) {
    return n.toLocaleString("zh-Hant", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " km²";
  }
  function pct(n) {
    var d = (Math.round(n * 10) === n * 10) ? 1 : 2;
    return n.toFixed(d) + "%";
  }
  function thousand(n) {
    return n.toLocaleString("zh-Hant", { minimumFractionDigits: n % 1 ? 1 : 0, maximumFractionDigits: 1 }) + " 千人";
  }
  function hkd(n) { return fmtInt(n) + " 港元"; }
  function hkdMillion(n) { return fmtInt(n) + " 百萬港元"; }
  function tonne(n) {
    if (n >= 10000000) return (n / 10000).toFixed(0) + " 萬公噸";
    if (n >= 10000) return (n / 10000).toFixed(n >= 100000 ? 1 : 2) + " 萬公噸";
    return fmtInt(n) + " 公噸";
  }
  function teu(n) { return fmtInt(n) + " TEU"; }
  function pax(n) { return fmtInt(n) + " 人次"; }
  function ha(n) { return n.toLocaleString("zh-Hant") + " 公頃"; }
  function persons(n) { return fmtInt(n) + " 人"; }
  function tj(n) {
    return n.toLocaleString("zh-Hant", { maximumFractionDigits: 2 }) + " 太焦耳";
  }

  function byRegion(fn) {
    var o = {};
    regions.forEach(function (r) { o[r.id] = fn(r); });
    return o;
  }
  function field(name) {
    return byRegion(function (r) { return r[name] == null ? null : r[name]; });
  }

  var sevMissing = { status: "missing", why: "表 215-16002 在 2025 年 12 月該區該行業沒有數字，不是零" };
  function sevField(name) {
    return byRegion(function (r) { return r[name] == null ? sevMissing : r[name]; });
  }

  var incomeValues = byRegion(function (r) {
    if (r.incomeMedian == null) return { status: "missing", why: "表 130-06806 沒有該區數字" };
    return {
      v: r.incomeMedian,
      extra: r.incomeActive != null ? "從事經濟活動住戶中位數 " + hkd(r.incomeActive) : null
    };
  });

  var agriMissing = {
    status: "missing",
    why: "漁農自然護理署公布的是全港耕地、產值與供應比率，沒有同一口徑的 18 區產量或完整分區耕地面積數列；本圖不分攤、不估算"
  };
  var agriValues = byRegion(function () { return agriMissing; });

  var portMissing = {
    status: "missing",
    why: "官方港口貨物吞吐量以整個香港港口計，不按區議會分區編製；本圖不把全港貨物計入任何一區"
  };
  var cargoValues = byRegion(function () { return portMissing; });

  var GROUP_LABEL = {
    finance: "金融及保險",
    trade: "進出口貿易、批發及零售",
    transport: "運輸、倉庫、郵政及速遞服務",
    social: "社會及個人服務",
    site: "建築地盤（只包括地盤工人）",
    mfg: "製造",
    util: "採礦及採石、電力燃氣與廢棄物管理",
    estate: "地產",
    profession: "專業及商用服務",
    hospitality: "住宿及膳食服務",
    ict: "資訊及通訊"
  };

  P.metrics = {
    regionNoun: "區",
    tooltip: ["pop", "density", "income"],
    items: [
      {
        id: "pop", label: "陸上人口", group: "人口",
        format: people, ramp: ["#f3ead8", "#e0d0b0", "#c4a878", "#8f7048", "#4f381c"],
        year: popMeta.year, classes: 5,
        legend: "年中陸上人口（2025 年 6 月 30 日，政府統計處表 110-02001）。官方以千人公布，本圖改寫為人（千人×1,000）。不是戶籍人口，也不含水上人口。",
        values: field("pop"), total: nat.pop, shareLabel: "占全港陸上人口", qtyLabel: "人口"
      },
      {
        id: "density", label: "人口密度", group: "人口",
        format: dens, ramp: ["#f7f0de", "#edd3a4", "#d49a5b", "#b15a2a", "#6b2a12"],
        year: popMeta.year, classes: 5,
        legend: "人口密度（表 110-02001 已公布整數：年中陸上人口÷計算密度所用陸地面積，2025 年，人/km²；分母不包括水塘）。",
        values: field("density")
      },
      {
        id: "area", label: "陸地面積", group: "人口", hidden: true,
        format: km2, year: popMeta.year,
        legend: "計算密度所用的陸地面積（表 110-02001，2025 年，平方公里；不包括水塘，也不包括尚未劃入任何區的落馬洲河套區 0.97 km²）。",
        values: field("areaKm2"),
        total: nat.areaKm2, shareLabel: "占全港列計陸地面積", qtyLabel: "面積"
      },
      {
        id: "income", label: "住戶每月入息中位數", group: "收入",
        format: hkd, ramp: ["#eaf0e2", "#c3d6a6", "#8fb86a", "#d99a3c", "#b1572a"],
        year: incMeta.year, classes: 5,
        legend: "家庭住戶每月入息中位數（2025 年，綜合住戶統計調查，表 130-06806，港元；滑過另附從事經濟活動住戶中位數）。這不是分區 GDP；政府統計處並不編製區議會分區本地生產總值。涵蓋陸上非住院人口，進位至最接近的百位數。",
        values: incomeValues, qtyLabel: "入息中位數"
      },
      {
        id: "incomeActive", label: "從事經濟活動住戶入息中位數", group: "收入", hidden: true,
        format: hkd, year: incMeta.year,
        legend: "從事經濟活動的家庭住戶每月入息中位數（2025 年，表 130-06806，港元）。",
        values: field("incomeActive")
      },
      {
        id: "hhSize", label: "住戶平均人數", group: "收入", hidden: true,
        format: function (n) { return n.toFixed(1) + " 人"; },
        year: incMeta.year,
        legend: "家庭住戶平均人數（2025 年，表 130-06806）。",
        values: field("hhSize")
      },
      {
        id: "industryGroup", label: "主導行業（機構所在地）", group: "行業結構",
        legend: "主導行業＝該區機構從業人數（公務員除外，2025 年 12 月，表 215-16002）最多的官方行業主類。組與組互斥、加總等於該區從業人數合計。這是工作地的就業結構，不是分區增加價值，也不是居住地行業。",
        year: 2025,
        categories: [
          { id: "finance", label: "金融及保險", color: "#1a3d6e" },
          { id: "trade", label: "進出口貿易、批發及零售", color: "#c26a3a" },
          { id: "transport", label: "運輸、倉庫、郵政及速遞服務", color: "#2c5670" },
          { id: "social", label: "社會及個人服務", color: "#7a3a5c" },
          { id: "site", label: "建築地盤（只包括地盤工人）", color: "#A86A3C" },
          { id: "mfg", label: "製造", color: "#8a5a2a" },
          { id: "util", label: "採礦及採石、電力燃氣與廢棄物管理", color: "#5a6a4a" },
          { id: "estate", label: "地產", color: "#8a6a3a" },
          { id: "profession", label: "專業及商用服務", color: "#4a6a8a" },
          { id: "hospitality", label: "住宿及膳食服務", color: "#b1572a" },
          { id: "ict", label: "資訊及通訊", color: "#3d5a86" }
        ],
        values: field("industryGroup")
      },
      {
        id: "peTot", label: "機構從業人數（合計）", group: "行業結構",
        format: persons, ramp: ["#f0e6d6", "#d7b896", "#A86A3C", "#7a4a22", "#4a2c14"],
        year: 2025, classes: 5,
        legend: "機構從業人數合計（公務員除外，2025 年 12 月，表 215-16002；按機構所在地，不包括漁農業等該調查不涵蓋的行業）。",
        values: field("peTot"), total: sev.nationalTotal, shareLabel: "占全港該調查從業人數", qtyLabel: "從業人數"
      },
      {
        id: "peK", label: "金融及保險從業人數", group: "行業結構", hidden: true,
        format: persons, year: 2025, legend: "K：金融及保險（2025 年 12 月，公務員除外）",
        values: sevField("peK"), total: sev.nationalK, shareLabel: "占全港該行業從業人數", qtyLabel: "從業人數"
      },
      {
        id: "peG", label: "貿易、批發及零售從業人數", group: "行業結構", hidden: true,
        format: persons, year: 2025, legend: "G：進出口貿易、批發及零售（2025 年 12 月，公務員除外）",
        values: sevField("peG"), total: sev.nationalG, shareLabel: "占全港該行業從業人數", qtyLabel: "從業人數"
      },
      {
        id: "peH", label: "運輸及倉庫從業人數", group: "行業結構", hidden: true,
        format: persons, year: 2025, legend: "H：運輸、倉庫、郵政及速遞服務（2025 年 12 月，公務員除外）",
        values: sevField("peH"), total: sev.nationalH, shareLabel: "占全港該行業從業人數", qtyLabel: "從業人數"
      },
      {
        id: "pePS", label: "社會及個人服務從業人數", group: "行業結構", hidden: true,
        format: persons, year: 2025, legend: "P–S：社會及個人服務（2025 年 12 月，公務員除外）",
        values: sevField("pePS"), total: sev.nationalPS, shareLabel: "占全港該行業從業人數", qtyLabel: "從業人數"
      },
      {
        id: "peC", label: "製造從業人數", group: "行業結構", hidden: true,
        format: persons, year: 2025, legend: "C：製造（2025 年 12 月，公務員除外）",
        values: sevField("peC"), total: sev.nationalC, shareLabel: "占全港該行業從業人數", qtyLabel: "從業人數"
      },
      {
        id: "peSite", label: "建築地盤工人", group: "行業結構", hidden: true,
        format: persons, year: 2025, legend: "F：建築地盤（只包括地盤工人，2025 年 12 月）",
        values: sevField("peSite"), total: sev.nationalSite, shareLabel: "占全港地盤工人", qtyLabel: "地盤工人"
      },
      {
        id: "lf", label: "勞動人口", group: "勞動",
        format: thousand, ramp: ["#e8eef6", "#b7c6de", "#6e86b3", "#3d5a86", "#1e3458"],
        year: lfMeta.year, classes: 5,
        legend: "勞動人口（2025 年，綜合住戶統計調查，表 210-06821，千人；陸上非住院人口，男女合計、所有年齡合計）。這是居住地，與機構從業人數的工作地不是同一口徑。",
        values: field("lfThousand"), total: lfMeta.nationalLfThousand, shareLabel: "占全港勞動人口", qtyLabel: "勞動人口"
      },
      {
        id: "lfpr", label: "勞動人口參與率", group: "勞動",
        format: pct, ramp: ["#eaf0e2", "#c3d6a6", "#8fb86a", "#4f7a2a", "#1f4a24"],
        year: lfMeta.year, classes: 5,
        legend: "勞動人口參與率（2025 年，表 210-06821；勞動人口佔 15 歲及以上陸上非住院人口的比例）。本圖沒有同一出處的 18 區失業率。",
        values: field("lfpr")
      },
      {
        id: "agriProd", label: "分區農業產量", group: "農糧",
        format: tonne, year: agri.year,
        legend: "漁農自然護理署「香港的農業」公布的是全港數字（2025 年），沒有同一口徑的 18 區產量；各地區為無資料，不是產量為零。",
        values: agriValues
      },
      {
        id: "portsCargo", label: "分區港口貨運", group: "港口",
        format: tonne, year: portMeta.year,
        legend: "官方港口貨物吞吐量以整個香港港口計（2025 年 169,637 千公噸），不按 18 區編製。各地區為無資料，不是吞吐量為零；全港數字見全港摘要與港口點說明。",
        values: cargoValues
      }
    ],
    panel: {
      region: [
        {
          type: "stats", title: "陸上人口與面積（2025 年年中）",
          rows: [
            { metric: "pop", label: "陸上人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "area", label: "陸地面積（不含水塘）", share: true }
          ]
        },
        {
          type: "stats", title: "家庭住戶每月入息（2025 年）", compact: true,
          rows: [
            { metric: "income", label: "所有住戶中位數" },
            { metric: "incomeActive", label: "從事經濟活動住戶中位數" },
            { metric: "hhSize", label: "住戶平均人數" }
          ]
        },
        { type: "note", text: "入息中位數代替分區 GDP（政府統計處不編製區議會分區本地生產總值）。這是每戶現金入息水準，不是地區經濟規模或人均 GDP。" },
        {
          type: "stats", title: "機構從業人數（2025 年 12 月，公務員除外）",
          rows: [
            { metric: "peTot", label: "合計（工作地）", share: true },
            { metric: "peK", label: "金融及保險" },
            { metric: "peG", label: "貿易、批發及零售" },
            { metric: "peH", label: "運輸、倉庫、郵政及速遞" },
            { metric: "pePS", label: "社會及個人服務" },
            { metric: "peC", label: "製造" },
            { metric: "peSite", label: "建築地盤工人" }
          ]
        },
        { type: "note", text: "產業著色是該區從業人數最多的官方行業主類。調查按機構所在地，不包括公務員與漁農業等未涵蓋行業，不能當成全區所有工作人口。" },
        {
          type: "stats", title: "勞動人口（2025 年，居住地）", compact: true,
          rows: [
            { metric: "lf", label: "勞動人口", share: true },
            { metric: "lfpr", label: "勞動人口參與率" }
          ]
        },
        { type: "note", text: "2025 年按區報告書提供勞動人口與參與率，但未在同一出處給出 18 區失業率，本圖不估算。" },
        {
          type: "features", title: "已列港口（全港口徑，不計入本區）",
          source: "points", match: "region", valueField: "rt",
          valueFormat: function (v) { return tonne(v); },
          empty: "官方沒有按本區編製的港口貨物吞吐量。全港數字見全港摘要；圖上港口點只標位置，不把全港貨物計入任何一區。"
        },
        { type: "note", text: "農糧沒有同一口徑的 18 區產量。全港 2025 年本地蔬菜佔供應 1.7%、活豬 6.5%、活家禽 100%，見全港摘要與「糧食與進口」議題。" }
      ],
      national: [
        { type: "ranking", title: "排行榜", metrics: ["pop", "income", "density", "agriProd", "portsCargo"], top: 5, labels: { "pop": "人口", "income": "入息", "agriProd": "農業", "portsCargo": "港口" } },
        {
          type: "kv",
          rows: [
            ["範圍", "香港特別行政區實際管轄範圍內的 18 個區議會分區（陸地，含離島區各島）"],
            ["陸上人口", people(nat.pop) + "（2025 年年中；官方 7,497.8 千人）"],
            ["陸地面積", km2(nat.areaKm2) + "（計算密度所用，不含水塘；另有落馬洲河套區 " + km2(nat.lokMaChauLoopKm2) + " 尚未劃入任何區）"],
            ["人口密度", dens(nat.density)],
            ["住戶每月入息中位數", hkd(incMeta.nationalMedian) + "（從事經濟活動住戶 " + hkd(incMeta.nationalActiveMedian) + "；住戶平均 " + incMeta.nationalHhSize.toFixed(1) + " 人）"],
            ["家庭住戶數目", fmtInt(incMeta.nationalHouseholds) + " 戶（2025 年，《人口及住戶統計數字》）"],
            ["名目 GDP（2025，修訂）", hkdMillion(gdpMeta.nominalHkdMillion) + "（按年 + " + gdpMeta.nominalGrowthPct + "%）；實質（2024 年價格）" + hkdMillion(gdpMeta.real2024HkdMillion) + "（+" + gdpMeta.realGrowthPct + "%）；人均名目 " + fmtInt(gdpMeta.perCapitaHkd) + " 港元"],
            ["按經濟活動劃分（2025，當時基本價格）", "合計 " + hkdMillion(gdpMeta.activityBasicPriceHkdMillion) + "（與開支面名目 GDP 不是同一口徑，不可代兌）；金融及保險佔 " + gdpMeta.financeSharePct + "%，服務業佔 " + gdpMeta.servicesSharePct + "%，進出口貿易、批發及零售佔 " + gdpMeta.tradeSharePct + "%，製造佔 " + gdpMeta.manufacturingSharePct + "%；農業、漁業、採礦及採石官方占比為 0%（表內有特殊註記）"],
            ["對外商品貿易（2025，關稅報關）", "進口 " + hkdMillion(tradeMeta.importHkdMillion) + "、整體出口 " + hkdMillion(tradeMeta.exportHkdMillion) + "、貿易總值 " + hkdMillion(tradeMeta.totalHkdMillion) + "、差額 " + hkdMillion(tradeMeta.balanceHkdMillion) + "（香港與內地貿易亦計入）"],
            ["機構從業人數（2025-12）", persons(sev.nationalTotal) + "（公務員除外；金融及保險 " + persons(sev.nationalK) + "）"],
            ["勞動人口（2025）", thousand(lfMeta.nationalLfThousand) + "，參與率 " + pct(lfMeta.nationalLfpr)],
            ["香港港口貨物（2025）", "169,637 千公噸（抵港 100,087、離港 69,550）；貨櫃 12,995 千 TEU（葵青貨櫃碼頭 9,659，碼頭以外 3,336）。以整個港口計，不按 18 區編製。"],
            ["香港國際機場（2025）", "旅客 " + (airMeta.passengersMillion + " 百萬人次") + "、貨運 " + airMeta.cargoMillionTonnes + " 百萬公噸、飛機升降 " + fmtInt(airMeta.movements) + " 架次（機場管理局新聞稿）"],
            ["本地農業（2025）", "耕地面積：蔬菜 " + ha(agri.cropHaVegetable) + "、花卉 " + ha(agri.cropHaFlower) + "、雜糧 " + ha(agri.cropHaField) + "、果樹 " + ha(agri.cropHaFruit) + "；農業生產總值 " + agri.productionValueMillionHkd + " 百萬港元（作物 354、牲畜 198、家禽 309）；本地供應佔所需：蔬菜 1.7%、活豬 6.5%、活家禽 100%"],
            ["整體能源平衡（2025）", "進口 " + tj(energy.importTJ) + "、本地生產 " + tj(energy.indigenousTJ) + "、出口 " + tj(energy.exportTJ) + "、艙庫 " + tj(energy.bunkerTJ) + "、由貯存量供應 " + tj(energy.stockFromInventoryTJ) + "；整體能源需要 " + tj(energy.totalPrimaryTJ) + "。官方沒有另立單一「進口依存度」，本圖不自行推算。"]
          ]
        },
        { type: "note", text: "經濟層用的是住戶每月入息中位數，不是分區 GDP。港口與農糧的地區圖為無資料，因為官方沒有按 18 區編製貨物吞吐量或產量。18 區人口、面積加總若與全港欄有四捨五入差額，全港用全港欄。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
