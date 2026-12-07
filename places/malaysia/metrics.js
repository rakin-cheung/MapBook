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
    return n.toLocaleString("zh-Hant", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " km²";
  }
  function rmMillion(n) { return fmtInt(n) + " 百萬令吉"; }
  function rmBillion(n) {
    var b = n / 1000;
    return (b >= 100 ? b.toFixed(1) : b.toFixed(2)) + " 十億令吉";
  }
  function rm(n) {
    if (n >= 1e12) return (n / 1e12).toFixed(2) + " 兆令吉";
    if (n >= 1e9) return (n / 1e9).toFixed(1) + " 十億令吉";
    return fmtInt(n) + " 令吉";
  }
  function tonne(n) { return fmtInt(n) + " 運費噸"; }
  function paddyT(n) { return fmtInt(n) + " 公噸"; }
  function kgPerson(n) { return (n < 0.1 && n !== 0 ? n.toFixed(2) : n.toFixed(1)) + " kg/人"; }
  function tfrFmt(n) { return n.toFixed(1); }
  function ha(n) { return fmtInt(n) + " ha"; }
  function pax(n) { return fmtInt(n) + " 人次"; }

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
      id: "mfg", label: "製造業比重", group: "產業", btnIcon: "btn-layer-industry",
      format: pct,
      ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2025,
      legend: "製造業占該州／直轄區 2015 年不變價、購買者價格 GDP（2025 年初步數）。增加價值少於 500 萬令吉的官方「a」不編造數字，畫成無資料。這是占該區 GDP 的比重，不是就業結構。",
      values: field("mfg")
    },
    {
      id: "agri", label: "農業比重", group: "產業",
      format: pct,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2025,
      legend: "農業占該區 2015 年不變價 GDP（2025 年初步數）。吉隆坡、布城官方為「a」（少於 500 萬令吉），為無資料。",
      values: field("agri")
    },
    {
      id: "mining", label: "礦業比重", group: "產業",
      format: pct,
      ramp: ["#efe6d8", "#d9c4a0", "#b08a4a", "#8a5a20", "#4a2e10"],
      year: 2025,
      legend: "礦業與採石占該區 2015 年不變價 GDP（2025 年初步數）。全國礦業有一大部分記在「Supra」，不是任何一州，本圖不把它畫成一區，也不分攤。",
      values: field("mining")
    },
    {
      id: "cons", label: "營造業比重", group: "產業",
      format: pct,
      ramp: ["#eee8e0", "#d4ccc0", "#b0a498", "#8a8478", "#5a544c"],
      year: 2025,
      legend: "營造業占該區 2015 年不變價 GDP（2025 年初步數）。",
      values: field("cons")
    },
    {
      id: "svc", label: "服務業比重", group: "產業",
      format: pct,
      ramp: ["#e4eef6", "#b9d0e4", "#7fa3c4", "#4f7fa0", "#2a4e68"],
      year: 2025,
      legend: "服務業占該區 2015 年不變價 GDP（2025 年初步數）。",
      values: field("svc")
    },
    {
      id: "paddy", label: "稻米", group: "農糧", btnIcon: "btn-view-rice",
      format: paddyT,
      ramp: ["#cfe8d8", "#b4dcc8", "#6fbf9a", "#009E73", "#046649"],
      year: 2024,
      legend: "2024 年稻米產量（公噸）。全國用官方 Malaysia 列，不是各州加總。布城不在官方表，為無資料；吉隆坡與納閩官方為 0。這不是州級糧食自給率。",
      values: field("paddy"),
      total: nat.paddy, qtyLabel: "產量", shareLabel: "占全國官方產量"
    },
    {
      id: "paddyPerCapita", label: "每人稻米產量", group: "農糧",
      format: kgPerson,
      ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024,
      legend: "2024 年稻米產量 ÷ 2026 年年中人口（kg/人）。這是讀圖用密度，不是官方糧食自給率。",
      values: field("paddyKgPerCapita")
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: tonne,
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: pts.year,
      legend: "已列港口貨運量加總（交通部《運輸統計 2025》表 3.2，2025 年，運費噸）。沙巴是官方合計一列，不拆港。沒有出現在該表的州不估算，為無資料，不是零。",
      values: field("portsCargo"),
      total: pts.displayedTotal,
      shareLabel: "占本圖已列港",
      qtyLabel: "貨運"
    },
    {
      id: "pop", label: "人口", group: "人口",
      format: people,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2026,
      classes: 5,
      legend: "2026 年年中人口估計（OpenDOSM 州別人口表）。全國用官方全國欄。",
      values: field("pop"),
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國官方人口"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens,
      ramp: ["#f6edd8", "#e8d2a8", "#d0a060", "#a86a2c", "#6a3a12"],
      year: 2026,
      legend: "2026 年年中人口 ÷ 2025 年官方土地面積（人/km²）。這是本圖用官方人口與面積算出的密度，不是年報已刊欄。",
      values: field("density")
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: km2,
      ramp: ["#eee6d6", "#d4c8b0", "#b0a080", "#8a7a5c", "#5a4e38"],
      year: 2025,
      legend: "2025 年土地面積（環境統計彙編表 1.13，JUPEM 與沙巴、砂拉越土地測量局）。",
      values: field("areaKm2"),
      total: nat.areaKm2, qtyLabel: "面積", shareLabel: "占本圖 16 區加總"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟",
      format: rmMillion,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      legend: "州別 GDP，2015 年不變價、購買者價格，2025 年初步數（DOSM《州別 GDP 2025》表 A7）。單位百萬令吉。全國總額含「Supra」（不是州），本圖不把 Supra 畫成一區，也不分攤到各州。不可用人口占比分攤全國 GDP。",
      values: field("grdp"),
      total: nat.grdp, qtyLabel: "不變價 GDP", shareLabel: "占含 Supra 的全國總額"
    },
    {
      id: "grdpCurrent", label: "地區 GDP（當期價）", group: "經濟",
      format: rmMillion,
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      legend: "州別 GDP，當期價格，2025 年初步數（表 A22）。與不變價、以及國民帳戶全國 GDP 都不是同一套，不可加總或代兌。",
      values: field("grdpCurrent"),
      total: nat.grdpCurrent, qtyLabel: "當期價 GDP", shareLabel: "占含 Supra 的全國總額"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: function (n) { return fmtInt(n) + " 令吉"; },
      ramp: ["#f3e6c8", "#e0c49a", "#c9965a", "#a66c2e", "#6b3e14"],
      year: 2025,
      classes: 5,
      legend: "人均 GDP，當期價格，2025 年初步數（表 A23，令吉）。這是官方人均數，不是本圖自行用 GDP÷人口。全國官方為 59,167 令吉。表中沒有 Supra 的人均。",
      values: field("gdpPerCapita")
    },
    {
      id: "unemployment", label: "失業率", group: "社會",
      format: pct,
      ramp: ["#e8f0e8", "#c8dcc0", "#9cbc88", "#6a9258", "#3a5a30"],
      year: 2025,
      legend: "勞動力調查 2025 年年平均失業率（兩性合計，州別官方表）。全國為 3.0%，不把全國或鄰州數字分攤到缺列地區。",
      values: field("unemployment")
    },
    {
      id: "tfr", label: "總和生育率", group: "社會",
      format: tfrFmt,
      ramp: ["#f6e8ee", "#e4c4d0", "#c888a0", "#a85a78", "#6e3048"],
      year: 2025,
      legend: "2025 年總和生育率（OpenDOSM 州別與全國表，一位小數）。",
      values: field("tfr")
    },
    {
      id: "oilPalmHa", label: "油棕種植面積", group: "農糧",
      format: ha,
      ramp: ["#efe6d2", "#d4c08a", "#b89648", "#8a6a20", "#4a3a10"],
      year: 2025,
      legend: "截至 2025 年 12 月的油棕種植面積（馬來西亞棕油局，公頃，含成熟與未成熟）。吉隆坡、納閩、布城不在官方州表，為無資料，不是零。",
      values: field("oilPalmHa"),
      total: (ind.oilPalm || {}).nationalOfficialHa,
      shareLabel: "占全國種植面積",
      qtyLabel: "ha"
    },
    {
      id: "univ", label: "公立大學與私立大專", group: "教育",
      format: function (n) { return fmtInt(n) + " 所"; },
      ramp: ["#e8eef4", "#b8c8d8", "#7a96b0", "#4a6e8a", "#2a4458"],
      year: 2024,
      legend: "2024 年公立大學（IPTA，20 所）加私立大專（381 所）。不含師訓學院、理工學院與社區學院（這三類沒有官方州別校數，全國見摘要）。不做學校檔次。",
      values: field("univ"),
      total: (ind.universities || {}).univMapped,
      shareLabel: "占已入圖校數",
      qtyLabel: "所"
    },
    {
      id: "univPublic", label: "公立大學", group: "教育", hidden: true,
      format: function (n) { return fmtInt(n) + " 所"; },
      year: 2024,
      legend: "公立大學（IPTA）校數，OpenDOSM 公共教育機構，年標 2024-01-01。納閩與布城官方為 0。",
      values: field("univPublic"),
      total: (ind.universities || {}).univPublic,
      qtyLabel: "所"
    },
    {
      id: "univPrivate", label: "私立大專", group: "教育", hidden: true,
      format: function (n) { return fmtInt(n) + " 所"; },
      year: 2024,
      legend: "私立大專（大學、外國大學分校、大學學院、學院），《My Local Stats Malaysia 2024》表 6.34。",
      values: field("univPrivate"),
      total: (ind.universities || {}).univPrivate,
      qtyLabel: "所"
    }
  ];

  P.metrics = {
    regionNoun: "州／聯邦直轄區",
    tooltip: ["pop", "density", "grdp", "gdpPerCapita", "mfg", "paddy", "oilPalmHa", "univ", "portsCargo"],
    items: items,
    panel: {
      region: [
        {
          type: "bar", title: "產業結構（占 2015 年不變價 GDP，2025 初步）",
          parts: [
            { metric: "mfg", color: "#A86A3C" },
            { metric: "agri", color: "#5f9a5a" },
            { metric: "mining", color: "#8a5a20" },
            { metric: "cons", color: "#8a8478" },
            { metric: "svc", color: "#4f7fa0" }
          ]
        },
        {
          type: "stats",
          rows: [
            { metric: "mfg", label: "製造業比重" },
            { metric: "grdp", label: "2025 年地區 GDP（2015 年不變價，初步）" },
            { metric: "grdpCurrent", label: "2025 年地區 GDP（當期價，初步）" },
            { metric: "gdpPerCapita", label: "2025 年人均 GDP（當期價，官方）" },
            { metric: "agri" }, { metric: "mining" }, { metric: "svc" }
          ]
        },
        {
          type: "stats", title: "人口與面積（人口 2026 年中；面積 2025）", compact: true,
          rows: [
            { metric: "pop", label: "年中人口估計", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（2025，已列港）", compact: true, onlyIf: "portsCargo",
          rows: [{ metric: "portsCargo", label: "已列港加總", share: true, hideMissing: true }]
        },
        {
          type: "features", source: "points", match: "region", compact: true,
          valueField: "rt", valueFormat: function (v) { return fmtInt(v) + " 運費噸"; },
          empty: "本圖沒有已列在此州／直轄區的交通部港口。"
        },
        {
          type: "features", title: "主要交通連結", source: "airports", match: "geometry", compact: true,
          joinLabel: "機場", codeField: "iata",
          empty: "本州／直轄區範圍內沒有本圖已列的民航機場"
        },
        { type: "note", text: "本圖沒有官方的州別鐵公路樞紐表，也沒有可信的定期航線幾何，故不畫航線。公路只畫高速公路與主幹。" },
        {
          type: "stats", title: "稻米（2024）", compact: true,
          rows: [
            { metric: "paddy", label: "產量", share: true },
            { metric: "paddyPerCapita", label: "每人產量" }
          ]
        },
        {
          type: "stats", title: "油棕種植面積（截至 2025 年 12 月）", compact: true, onlyIf: "oilPalmHa",
          rows: [{ metric: "oilPalmHa", label: "種植面積", share: true, hideMissing: true }]
        },
        { type: "note", text: "每人稻米產量是讀圖用密度，不是官方州級糧食自給率。油棕是種植面積，不是產量。吉隆坡、納閩、布城不在棕油局州表，為無資料。" },
        {
          type: "stats", title: "大專校院（2024）", compact: true,
          rows: [
            { metric: "univ", label: "公立大學＋私立大專", share: true },
            { metric: "univPublic", label: "公立大學" },
            { metric: "univPrivate", label: "私立大專" }
          ]
        },
        { type: "note", text: "不含師訓學院、理工學院與社區學院（無官方州別校數，不估算）。不做學校檔次。" },
        {
          type: "stats", title: "失業率（2025 年平均）與總和生育率（2025）", compact: true,
          rows: [
            { metric: "unemployment", label: "失業率" },
            { metric: "tfr", label: "總和生育率" }
          ]
        }
      ],
      national: [
        { type: "ranking", title: "排行榜", metrics: ["pop", "grdp", "gdpPerCapita", "mfg", "paddy", "portsCargo"], top: 5, labels: { "mfg": "製造業", "portsCargo": "港口" } },
        {
          type: "kv", title: "人口與土地",
          rows: [
            ["2026 年年中人口（官方全國欄）", people(nat.pop)],
            ["2025 年土地面積（16 區官方數加總）", km2(nat.areaKm2)],
            ["全國密度（本圖用上列兩欄相除）", dens(nat.pop / nat.areaKm2)]
          ]
        },
        { type: "note", text: "人口全國欄 34,389.4 千人，16 區加總 34,389.3 千人，差 0.1 千人是進位。面積刊上未另給全國總列，故用 16 個官方數字相加。全國面積是否含南沙等未畫入的海上地物，見限制說明：官方行政區界檔沒有的，本圖不畫。" },
        {
          type: "kv", title: "州別 GDP 帳戶（2025 年初步）",
          rows: [
            ["不變價 GDP（2015 年價，含 Supra）", rmMillion(nat.grdp) + "（其中 Supra 43,257 百萬令吉，未入圖）"],
            ["當期價 GDP（含 Supra）", rmMillion(nat.grdpCurrent) + "（其中 Supra 59,469 百萬令吉，未入圖）"],
            ["人均 GDP（當期價，官方全國）", fmtInt(nat.gdpPerCapita) + " 令吉"]
          ]
        },
        { type: "note", text: "Supra 不是州，主要是無法歸到單一州的礦業等產值。本圖不把它畫成一區，也不按人口或礦業占比分攤。" },
        {
          type: "kv", title: "國民帳戶 SNA（2025）",
          rows: (function () {
            var sna = ind.sna || {};
            return [
              ["名目 GDP", sna.nominalGdpMillionRm != null ? rmMillion(Math.round(sna.nominalGdpMillionRm)) : "—"],
              ["名目 GNI", sna.nominalGniMillionRm != null ? rmMillion(Math.round(sna.nominalGniMillionRm)) : "—"],
              ["名目人均 GDP／GNI", sna.nominalGdpPerCapitaRm != null ? fmtInt(sna.nominalGdpPerCapitaRm) + "／" + fmtInt(sna.nominalGniPerCapitaRm) + " 令吉" : "—"],
              ["不變價 GDP", sna.realGdpMillionRm != null ? rmMillion(Math.round(sna.realGdpMillionRm)) : "—"]
            ];
          })()
        },
        { type: "note", text: "國民帳戶與州別 GDP 全國總額接近但不是同一套，例如 2025 年名目 SNA 約 2,023,076 百萬令吉，州別帳戶當期價總額為 2,025,379 百萬令吉。本圖不代兌、不加總成第三個數字。SNA 沒有並列的官方美元總額，也不自行換匯。" },
        {
          type: "kv", title: "商品貿易（2025 曆年，月報加總）",
          rows: (function () {
            var tr = ind.trade || {};
            return [
              ["出口", tr.exportRm != null ? rm(tr.exportRm) : "—"],
              ["進口", tr.importRm != null ? rm(tr.importRm) : "—"],
              ["總貿易／順差", tr.totalRm != null ? rm(tr.totalRm) + "／" + rm(tr.balanceRm) : "—"]
            ];
          })()
        },
        { type: "note", text: "只含商品，不含服務貿易。數字是 OpenDOSM 月報 2025 年 12 個月絕對值加總。" },
        {
          type: "kv", title: "失業、生育、稻米",
          rows: [
            ["2025 年平均失業率（勞動力調查）", (ind.labor || {}).unemploymentPct != null ? (ind.labor || {}).unemploymentPct.toFixed(1) + "%（失業者 " + fmtInt((ind.labor || {}).unemployed) + " 人）" : "—"],
            ["2025 年總和生育率", (ind.fertility || {}).national != null ? tfrFmt((ind.fertility || {}).national) : "—"],
            ["2024 年稻米產量（官方全國列）", nat.paddy != null ? paddyT(nat.paddy) : "—"],
            ["2024 年稻米種植面積（官方全國列）", nat.paddyHa != null ? ha(nat.paddyHa) : "—"],
            ["2024 年全國稻米自給率（數量口徑）", (ind.riceSsr || {}).valuePct != null ? (ind.riceSsr || {}).valuePct.toFixed(1) + "%" : "—"]
          ]
        },
        { type: "note", text: "稻米自給率是農業及糧食安全部《Agrofood Statistics 2024》表 5.2 的全國數字：產量÷［（產量＋進口）－出口］。這是數量（重量）口徑，不是熱量綜合糧食自給率。刊上未另寫是否含飼料用米。不用產量回推州級自給率。" },
        {
          type: "kv", title: "油棕、農業用地與大專",
          rows: [
            ["油棕種植面積（2025 年 12 月，棕油局）", nat.oilPalmHa != null ? ha(nat.oilPalmHa) : "—"],
            ["半島農業用地（2024，農業局）", (ind.farmland || {}).peninsularAgricultureLandUseHa != null ? ha((ind.farmland || {}).peninsularAgricultureLandUseHa) : "—"],
            ["公立大學＋私立大專（2024）", nat.univ != null ? fmtInt(nat.univ) + " 所（公立大學 " + fmtInt(nat.univPublic) + "、私立 " + fmtInt(nat.univPrivate) + "）" : "—"],
            ["全國大專校院合計（2024）", (ind.universities || {}).heiNationalTotal != null ? fmtInt((ind.universities || {}).heiNationalTotal) + " 所（另含師訓 27、理工 36、社區學院 92）" : "—"]
          ]
        },
        { type: "note", text: "半島農業用地不是全國耕地存量，也不含沙巴、砂拉越。全國（含東馬）與州別官方耕地存量仍待補，不以作物表或人口回推。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
