/* 指標與檔案卡定義：把本地原始資料轉成引擎通用格式。換地方時改這份。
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
    return (Math.round(n * 100) / 100).toLocaleString("zh-Hant", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " km²";
  }
  function schools(n) { return fmtInt(n) + " 所"; }
  function kgPerson(n) { return (n < 0.1 ? n.toFixed(2) : n.toFixed(1)) + " kg/人"; }
  function yenTrillion(n) {
    // n 是百萬日圓；1 兆日圓 = 1,000,000 百萬日圓
    var t = n / 1000000;
    return (t >= 100 ? t.toFixed(1) : t.toFixed(2)) + " 兆日圓";
  }
  function yenThousand(n) { return fmtInt(n) + " 千日圓"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function tfrFmt(n) { return n.toFixed(2); }
  function ha(n) { return fmtInt(n) + " ha"; }
  function yenDamage(n) {
    // n 是千日圓
    if (n >= 100000000) return (n / 100000000).toFixed(2) + " 兆日圓";
    if (n >= 100000) return (n / 100000).toFixed(1) + " 億日圓";
    return fmtInt(n) + " 千日圓";
  }
  function yenOfficialTrillionFromBillion(n) {
    // n 是 10億日圓；1兆=100萬個百萬=1000個10億
    return (n / 1000).toLocaleString("zh-Hant", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " 兆日圓";
  }
  function usdBillion(n) {
    return n.toLocaleString("zh-Hant", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " 十億美元";
  }
  function yenMillion(n) {
    var t = n / 1000000;
    return (t >= 100 ? t.toFixed(1) : t.toFixed(2)) + " 兆日圓";
  }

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

  var cargoValues = byRegion(function (r) {
    return r.portsCargo != null ? r.portsCargo : null;
  });

  var items = [
    {
      id: "mfg", label: "礦業·製造", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2023,
      legend: "礦業·製造占經濟活動別小計（2023 年度，名目）。礦業加製造業。",
      values: field("mfg")
    },
    {
      id: "rice", label: "稻米", group: "農糧", btnIcon: "btn-view-rice",
      format: tonne,
      ramp: ["#cfe8d8", "#b4dcc8", "#6fbf9a", "#009E73", "#046649"],
      year: 2025,
      legend: "令和7年產主食用米、生產者篩上米（公噸）。全國用官方全國欄，不是縣加總。",
      values: field("rice"),
      total: nat.rice, qtyLabel: "產量", shareLabel: "占全國官方產量"
    },
    {
      id: "ricePerCapita", label: "每人稻米產量", group: "農糧",
      format: kgPerson,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2025,
      legend: "令和7年產主食用篩上米 ÷ 2026-01-01 住民基本台帳人口（kg/人）。這是讀圖用密度，不是官方糧食自給率。",
      values: field("riceKgPerCapita")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: pts.year,
      legend: "已列主要港口貨運量加總（2024，公噸，一般＋自航），不是官方都道府縣合計",
      values: cargoValues,
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3ead8", "#e0d0b0", "#c4a878", "#8f7048", "#4f381c"],
      year: 2026, classes: 5,
      legend: "住民基本台帳人口（2026-01-01，總計：日本人＋外國人）",
      values: field("pop"), total: nat.pop, shareLabel: "占全國", qtyLabel: "人口"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f3ead8", "#e0d0b0", "#c4a878", "#8f7048", "#4f381c"],
      year: 2026,
      legend: "人口密度（2026-01-01 住民基本台帳人口 ÷ 2026-07-01 國土地理院面積，人/km²）。北海道官方面積含未畫出的北方領土。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口", hidden: true,
      format: km2, values: field("areaKm2"), total: nat.areaKm2, year: 2026
    },
    {
      id: "grdp", label: "縣內總生產", group: "經濟",
      format: yenTrillion,
      ramp: ["#e6eee2", "#bcd6b0", "#7fb37a", "#d19a3e", "#b1562a"],
      year: 2023, classes: 5,
      legend: "名目縣內總生產（生產側，2023 年度，兆日圓）。來自內閣府縣民經濟計算，不是按人口分攤的全國 GDP。",
      values: field("grdp"), total: nat.grdp, shareLabel: "占全縣計", qtyLabel: "縣內總生產"
    },
    {
      id: "incomePerCapita", label: "每人縣民所得", group: "經濟",
      format: yenThousand,
      ramp: ["#eef2e8", "#d0dcb8", "#a3b86e", "#6e8a3c", "#3c5218"],
      year: 2023,
      legend: "1 人當縣民所得（2023 年度，千日圓）。這不是用人口去除縣內總生產得到的人均 GDP。",
      values: field("incomePerCapita")
    },
    { id: "agri", label: "農林水產", hidden: true, format: pct, values: field("agri") },
    { id: "power", label: "電力·燃氣·水道", hidden: true, format: pct, values: field("power") },
    { id: "cons", label: "建設", hidden: true, format: pct, values: field("cons") },
    { id: "svc", label: "服務", hidden: true, format: pct, values: field("svc") },
    {
      id: "univ", label: "大學", group: "教育",
      format: schools,
      ramp: ["#efe8f4", "#d4c4e0", "#a888c0", "#704898", "#3c1860"],
      year: 2026,
      legend: "大學校數（令和8年度學校基本調查速報；國立＋公立＋私立。不含短期大學）",
      values: field("univ"), total: nat.univ, shareLabel: "占全國", qtyLabel: "所"
    },
    { id: "prLdp", label: "自民黨比例區得票率", hidden: true, format: pct, values: field("prLdpPct"), year: 2026 },
    { id: "prCentrist", label: "中道改革連合比例區得票率", hidden: true, format: pct, values: field("prCentristPct"), year: 2026 },
    { id: "prIshin", label: "維新比例區得票率", hidden: true, format: pct, values: field("prIshinPct"), year: 2026 },
    {
      id: "tfr", label: "合計生育率", group: "人口",
      format: tfrFmt,
      ramp: ["#f8e8e4", "#e8b4b0", "#d07070", "#a83840", "#6c1820"],
      year: 2025,
      legend: "合計特殊出生率（2025 年確定，15–49 歲女子年齡別出生率合計）",
      values: field("tfr"),
      qtyLabel: "人"
    },
    {
      id: "farmland", label: "耕地面積", group: "農糧", hidden: true,
      format: ha,
      year: 2026,
      legend: "耕地面積（令和8年7月15日現在）。本圖只有全國官方數字，都道府縣別待補，不按人口分攤。",
      values: byRegion(function () { return null; }),
      total: (ind.farmland || {}).nationalHa,
      shareLabel: "占全國耕地",
      qtyLabel: "ha"
    },
    {
      id: "unemployment", label: "完全失業率", group: "人口", hidden: true,
      format: pct,
      year: 2025,
      legend: "勞動力調查2025年年平均完全失業率。官方基本集計只有全國與11地域，沒有47都道府縣年平均。",
      values: byRegion(function () { return null; })
    },
    {
      id: "hazardDeaths", label: "自然災害死亡人數", group: "災害",
      format: function (v) { return fmtInt(v) + " 人"; },
      ramp: ["#f3ead8", "#e0c4a8", "#d08060", "#b04030", "#6a1010"],
      year: 2024, classes: 5,
      legend: "2024 年自然災害等死亡人數（消防白書資料1-5-2，2025-04-01 現在）。含災害相關死亡。2024 年高度集中在石川，不是長年風險區劃。",
      values: field("hazardDeaths2024"),
      total: (ind.disaster || {}).nationalDeaths,
      shareLabel: "占全國",
      qtyLabel: "人"
    },
    {
      id: "hazardLoss", label: "自然災害被害總額", group: "災害",
      format: yenDamage,
      ramp: ["#f3ead8", "#e0c4a8", "#d08060", "#b04030", "#6a1010"],
      year: 2024,
      legend: "2024 年自然災害等被害總額（消防白書資料1-5-2，千日圓，2025-04-01 現在）。不是長年累計。",
      values: field("hazardLoss2024ThousandYen"),
      total: (ind.disaster || {}).nationalLossThousandYen,
      shareLabel: "占全國",
      qtyLabel: "被害總額"
    }
  ];

  P.metrics = {
    regionNoun: "都道府縣",
    tooltip: ["mfg", "grdp", "pop", "density", "univ", "rice", "incomePerCapita", "tfr", "hazardDeaths"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占經濟活動別小計）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "power", color: "#d4a017" },
            { metric: "cons", color: "#8a8478" },
            { metric: "svc", color: "#4f7fa0" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "mfg", label: "礦業·製造比重" },
            { metric: "grdp", label: "2023 年度縣內總生產（名目）" },
            { metric: "incomePerCapita", label: "1 人當縣民所得" },
            { metric: "agri" }, { metric: "power" }, { metric: "cons" }, { metric: "svc" }
          ]
        },
        {
          type: "stats", title: "人口與面積（人口 2026-01-01；面積 2026-07-01）", compact: true,
          rows: [
            { metric: "pop", label: "住民基本台帳人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（" + pts.year + "，已列港）", compact: true, onlyIf: "portsCargo",
          rows: [{ metric: "portsCargo", label: "已列港加總", share: true, hideMissing: true }]
        },
        {
          type: "features", source: "points", match: "region", compact: true,
          valueField: "rt", valueFormat: function (v) { return fmtInt(v) + " 公噸"; },
          empty: "本圖沒有已列在此都道府縣的主要港口。"
        },
        {
          type: "features", title: "主要交通連結", source: "airports", match: "geometry", compact: true,
          joinLabel: "機場", codeField: "iata",
          empty: "本都道府縣範圍內沒有本圖已列的民航機場"
        },
        { type: "note", text: "本圖沒有官方的都道府縣別鐵公路樞紐表，也沒有可信的定期航線幾何，故不畫航線。圖上可見的是全國簡化路網。" },
        {
          type: "stats", title: "大學（令和8年度學校基本調查速報）", compact: true,
          rows: [{ metric: "univ", label: "大學", share: true }]
        },
        { type: "note", text: "此表只計大學，不含短期大學。不做學校檔次分類。" },
        {
          type: "stats", title: "稻米（令和7年產主食用篩上米）", compact: true,
          rows: [
            { metric: "rice", label: "產量", share: true },
            { metric: "ricePerCapita", label: "每人產量" }
          ]
        },
        { type: "note", text: "每人產量是讀圖用密度，不是官方縣級糧食自給率。" },
        {
          type: "stats", title: "合計生育率（2025 年確定）", compact: true,
          rows: [{ metric: "tfr", label: "合計特殊出生率" }]
        },
        {
          type: "stats", title: "自然災害（2024 年，消防白書，2025-04-01 現在）", compact: true,
          rows: [
            { metric: "hazardDeaths", label: "死亡人數", share: true },
            { metric: "hazardLoss", label: "被害總額", share: true }
          ]
        },
        { type: "note", text: "2024 年全國死亡 627 人中，石川占 578 人，與能登半島地震同一年。這不是長年風險區劃，也不把全國傷亡按人口分攤。" }
      ],
      national: [
        { type: "ranking", title: "排行榜", metrics: ["pop", "grdp", "incomePerCapita", "mfg", "rice", "portsCargo"], top: 5, labels: { "incomePerCapita": "每人所得", "portsCargo": "港口" } },
        {
          type: "kv",
          rows: [
            ["2023 年度縣內總生產全縣計（名目）", nat.grdp != null ? yenTrillion(nat.grdp) : "—"],
            ["礦業·製造比重（占經濟活動別小計）", nat.mfg != null ? pct(nat.mfg) : "—"],
            ["服務", nat.svc != null ? pct(nat.svc) : "—"],
            ["1 人當縣民所得（2023 年度）", nat.incomePerCapita != null ? yenThousand(nat.incomePerCapita) : "—"],
            ["已列港貨運（2024）", pts.displayedTotal ? tonne(pts.displayedTotal) : "—"],
            ["甲種港全國合計（2024，含未列港）", pts.nationalTotal ? tonne(pts.nationalTotal) : "—"],
            ["住民基本台帳人口（2026-01-01）", nat.pop != null ? people(nat.pop) : "—"],
            ["首都圈四都縣人口占比", (ind.population || {}).capitalPopShare != null ? (ind.population || {}).capitalPopShare.toFixed(1) + "%" : "—"],
            ["全國面積（2026-07-01，含未畫出島嶼）", nat.areaKm2 != null ? km2(nat.areaKm2) : "—"],
            ["食料自給率（2024 年度概算，卡路里基準）", (ind.foodSupply || {}).calorieSsr != null ? (ind.foodSupply || {}).calorieSsr + "%" : "—"],
            ["食料自給率（生產額基準／攝取熱量基準）", (ind.foodSupply || {}).valueSsr != null ? (ind.foodSupply || {}).valueSsr + "%／" + (ind.foodSupply || {}).intakeSsr + "%" : "—"],
            ["令和7年產主食用篩上米（官方全國欄）", nat.rice != null ? tonne(nat.rice) : "—"],
            ["大學（令和8年度速報）", nat.univ != null ? schools(nat.univ) : "—"]
          ]
        },
        { type: "note", text: "縣民經濟計算全縣計與下方國民經濟計算之全國 GDP 不是同一套帳戶，不可自行加總或代兌成美元。" },
        {
          type: "kv", title: "全國 GDP（內閣府國民經濟計算，2020年基準）",
          rows: (function () {
            var na = ind.nationalAccounts || {};
            var c = na.gdpCalendar2024 || {};
            var f = na.gdpFiscal2024 || {};
            return [
              ["2024 曆年名目 GDP（支出側）", c.yenBillion != null ? yenOfficialTrillionFromBillion(c.yenBillion) : "—"],
              ["2024 曆年名目 GDP（官方美元）", c.usdBillionOfficial != null ? usdBillion(c.usdBillionOfficial) : "—"],
              ["2024 曆年1人當名目 GDP（官方美元）", c.usdPerCapitaOfficial != null ? fmtInt(c.usdPerCapitaOfficial) + " 美元" : "—"],
              ["2024 年度名目 GDP（支出側，第一次年次推計）", f.yenBillion != null ? yenOfficialTrillionFromBillion(f.yenBillion) : "—"]
            ];
          })()
        },
        { type: "note", text: "美元為同一次年次推計「國際比較」官方數列（曆年 4,186.9 十億美元）。官方註明對美元匯率為東京市場銀行間即期中心匯率各月平均的12個月簡單平均（2024 曆年 151.5 日圓／美元）。本圖不另做匯率換算。" },
        {
          type: "kv", title: "貿易（財務省貿易統計，2025 曆年確定）",
          rows: (function () {
            var tr = ind.trade || {};
            function ym(n) { return yenMillion(n); }
            return [
              ["出口（FOB）", tr.exportMillionYen != null ? ym(tr.exportMillionYen) : "—"],
              ["進口（CIF）", tr.importMillionYen != null ? ym(tr.importMillionYen) : "—"],
              ["差引", tr.balanceMillionYen != null ? ym(tr.balanceMillionYen) + "（逆差）" : "—"]
            ];
          })()
        },
        { type: "note", text: "2025 年分確定於 2026-11-12 公布，單位百萬日圓。該確定稿沒有同一稿的官方美元總額，本圖不自行代兌。" },
        {
          type: "kv", title: "失業、生育、耕地",
          rows: [
            ["2025 年平均完全失業率（勞動力調查）", (ind.labor || {}).unemploymentPct != null ? (ind.labor || {}).unemploymentPct.toFixed(1) + "%（完全失業者 " + fmtInt((ind.labor || {}).unemployed) + " 人）" : "—"],
            ["2025 年合計特殊出生率（確定）", (ind.fertility || {}).national != null ? tfrFmt((ind.fertility || {}).national) : "—"],
            ["2026 年耕地面積（7月15日現在）", (ind.farmland || {}).nationalHa != null ? ha((ind.farmland || {}).nationalHa) + "（田 " + ha((ind.farmland || {}).paddyHa) + "、畑 " + ha((ind.farmland || {}).fieldHa) + "）" : "—"]
          ]
        },
        { type: "note", text: "失業率為 15 歲以上年平均；官方基本集計沒有 47 都道府縣年平均，本圖不把全國或 11 地域數字分攤到各縣。耕地的都道府縣別本版待補，亦不按人口分攤。" },
        {
          type: "kv", title: "2024 年自然災害（消防白書，2025-04-01 現在）",
          rows: [
            ["死亡／其中災害相關死亡／行方不明", "627 人／342 人／6 人"],
            ["負傷（重傷／輕傷）", "2,074 人（575／1,499）"],
            ["被害總額", yenDamage(1973766239)]
          ]
        },
        { type: "note", text: "首都圈占比為東京、神奈川、埼玉、千葉四都縣占全國住民基本台帳人口。全國面積含北方領土、竹島與東京都遠隔諸島，本圖未畫出那些島嶼。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
