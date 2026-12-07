/* 指標與檔案卡定義：把本地原始資料轉成引擎通用格式。換地方時改這份（或直接寫死 values）。
   需在 indicators.js、points.js、airports.js、specialization.js 之後載入。

   values[regionId] 可以是：
     數字                                 → 有數值（0 會顯示為「為零」）
     null / 未列                           → 無資料（斜線紋）
     { status: "missing"|"zero"|"suppressed", why, extra } → 標明原因
     { v: 數字, extra: "附註" }            → 有數值並附註 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var spec = P.specialization || {};
  var pts = P.points || {};
  var regions = ind.regions || [];
  var nat = ind.national || {};
  var minerals = ind.minerals || {};
  var fishMeta = ind.fish || {};

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }
  function won(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(2) + " 兆韓元";
    if (n >= 100) return (n / 100).toFixed(1) + " 億韓元";
    return fmtInt(n) + " 百萬韓元";
  }
  function grdp(n) {
    var t = n / 1000;
    return (t >= 100 ? t.toFixed(0) : t.toFixed(1)) + " 兆韓元";
  }
  function grdpOfficial(n) {
    return (n / 1000).toLocaleString("zh-Hant", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " 兆韓元";
  }
  function ton(n) {
    if (n >= 10000) return (n / 10000).toFixed(n >= 100000 ? 1 : 2) + " 萬噸";
    return fmtInt(n) + " 噸";
  }
  function pct(n) { return n.toFixed(1) + "%"; }
  function tonne(n) { return fmtInt(n) + " 公噸"; }
  function people(n) { return fmtInt(n) + " 人"; }
  function dens(n) { return n.toFixed(1) + " 人/km²"; }
  function km2(n) { return (Math.round(n * 100) / 100).toLocaleString("zh-Hant", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " km²"; }
  function kgPerson(n) { return (n < 0.1 ? n.toFixed(2) : n.toFixed(1)) + " kg/人"; }
  function schools(n) { return fmtInt(n) + " 所"; }
  function ha(n) { return fmtInt(n) + " ha"; }
  function tfr(n) { return n.toFixed(2) + " 人"; }
  function usdEok(n) { return fmtInt(n) + " 億美元"; }
  function mnUsd(n) {
    var eok = n / 100;
    return eok.toLocaleString("zh-Hant", { minimumFractionDigits: 1, maximumFractionDigits: 2 }) + " 億美元";
  }
  function eokFromThousand(n) {
    var eok = n / 100000;
    return (eok >= 100 ? eok.toFixed(0) : eok.toFixed(1)) + " 億韓元";
  }
  function pct2(n) { return n.toFixed(2) + "%"; }

  function byRegion(fn) {
    var o = {};
    regions.forEach(function (r) { o[r.id] = fn(r); });
    return o;
  }
  function field(name) {
    return byRegion(function (r) { return r[name] == null ? null : r[name]; });
  }

  var unlisted = minerals.unlistedIds || [];
  function mineral(kind) {
    return byRegion(function (r) {
      if ((r[kind] || 0) > 0) return r[kind];
      if (unlisted.indexOf(r.id) >= 0) return { status: "missing", why: "本表未單列" };
      if (kind === "limestone") {
        var zero = (minerals.limestoneZeroIds || []).concat(minerals.limestoneZeroOther || []);
        if (zero.indexOf(r.id) >= 0) return { status: "zero", why: "表中產量為 0" };
        return { status: "missing", why: "本表未單列" };
      }
      return { status: "zero", why: "已列市道中僅江原有產量，其餘已列欄為 0" };
    });
  }

  function fishTon(r) {
    if (r.fishTon != null) return r.fishTon;
    if (r.fish != null) return r.fish * 1000;
    return null;
  }
  var fishValues = byRegion(function (r) {
    if (r.fishUnlisted) return { status: "missing", why: r.fishNote || "本表未單列" };
    return fishTon(r);
  });
  function fishPart(name) {
    return byRegion(function (r) {
      if (r.fishUnlisted || fishTon(r) == null) return { status: "missing", why: "—" };
      return r[name] == null ? { status: "missing", why: "本表無此分項（—）" } : r[name];
    });
  }

  var cargo = {};
  (pts.items || []).forEach(function (pt) {
    if (pt.region) cargo[pt.region] = (cargo[pt.region] || 0) + (pt.rt || 0);
  });
  var cargoValues = byRegion(function (r) {
    return cargo[r.id] != null ? cargo[r.id] : { status: "missing", why: "本圖沒有已列在此市道的港口（或僅有未分拆的合併港）" };
  });

  function specValues(sid) {
    return byRegion(function (r) {
      var row = spec.regions && spec.regions[r.id];
      var c = row && row[sid];
      if (!c) return { status: "missing", why: "本表無該市道列" };
      if (c.missing) return { status: "missing", why: c.note || "本表無該市道列" };
      if (c.suppressed) return { status: "suppressed", why: "事業體過少，出貨額未公開" + (c.est != null ? "（事業體 " + fmtInt(c.est) + " 家）" : "") };
      if (c.ship == null) return null;
      return { v: c.ship, extra: c.est != null ? fmtInt(c.est) + " 家" : null };
    });
  }

  var SPEC_STYLE = {
    electronics: { short: "電子", color: "#cc5a8a", ramp: ["#fde8f0", "#f2b0c8", "#cc5a8a", "#9a2d62", "#5c1438"] },
    transport: { short: "運輸", color: "#5c6fad", ramp: ["#e4e8f4", "#a8b4d8", "#5c6fad", "#2f447c", "#152448"] },
    auto: { short: "汽車", color: "#e07a4c", ramp: ["#fde6d8", "#f5b89a", "#e07a4c", "#b54a22", "#6e2410"] },
    metals: { short: "金屬", color: "#a89058", ramp: ["#eee6d4", "#d2c09a", "#a89058", "#6e5a2c", "#3c3018"] },
    chem: { short: "化學", color: "#c05098", ramp: ["#fce8f4", "#e8a8d0", "#c05098", "#8a2c6a", "#4a1438"] },
    refine: { short: "石油", color: "#d4a017", ramp: ["#f8edd0", "#e8c878", "#d4a017", "#9a7008", "#5a4000"] }
  };
  var specItems = (spec.series || []).map(function (s) {
    var st = SPEC_STYLE[s.id] || {};
    return {
      id: s.id,
      label: s.label,
      code: s.code,
      group: "產業專長",
      format: won,
      ramp: st.ramp,
      year: spec.year,
      legend: s.fullLabel + " 出貨額（" + spec.year + "，10 名以上事業體，中分類 " + s.code + "）",
      total: s.national && s.national.ship,
      shareLabel: "占全國本業",
      values: specValues(s.id),
      rank: "industry",
      short: st.short,
      color: st.color
    };
  });

  var mfgRamp = ["#F0E2D0", "#D2A57A", "#A86A3C", "#6E3D1C", "#3A1E0C"];
  var minYear = minerals.year || ind.year;

  var items = [
    {
      id: "mfg", label: "礦業·製造", group: "產業", btnIcon: "btn-layer-industry",
      format: pct, ramp: mfgRamp, year: ind.year,
      legend: "礦業·製造占總附加價值（" + ind.year + "，基本價格、名目）",
      values: field("mfg")
    },
    {
      id: "overview", label: "產區總覽", group: "原材料", btnIcon: "btn-view-overview", overview: true,
      legend: "總覽不以單一色階著色，改看標記。各原料的分級請切到對應色階。"
    },
    {
      id: "rice", label: "稻米", group: "原材料", btnIcon: "btn-view-rice",
      format: function (v) { return fmtInt(v) + " 噸"; },
      ramp: ["#cfe8d8", "#b4dcc8", "#6fbf9a", "#009E73", "#046649"],
      year: (ind.rice || {}).year, legend: "稻米產量（精白米，" + ((ind.rice || {}).year || ind.year) + "）",
      values: byRegion(function (r) {
        if (r.rice == null) return null;
        return { v: r.rice, extra: r.riceNote || null };
      }),
      total: nat.rice, qtyLabel: "產量",
      marker: { icon: "rice", min: 400000 }
    },
    {
      id: "fish", label: "漁業", group: "原材料", btnIcon: "btn-view-fish",
      format: ton, suffix: "（不含遠洋）",
      ramp: ["#c9e6f5", "#b7ddf2", "#6dc0e8", "#1a8fc4", "#025E8A"],
      year: fishMeta.year, legend: "國內漁業產量（不含遠洋，" + fishMeta.year + " 暫定）",
      values: fishValues, total: fishMeta.nationalTon, shareLabel: "占全國國內產量", qtyLabel: "產量",
      marker: { icon: "fish", min: 500000 }
    },
    {
      id: "limestone", label: "石灰石", group: "原材料", format: tonne,
      ramp: ["#f8eec8", "#f0d36a", "#E69F00", "#c98900", "#8a5a00"],
      year: minYear, legend: "石灰石產量（" + minYear + "，公噸）",
      values: mineral("limestone"), total: minerals.limestoneNational, shareLabel: "占全國國內產量", qtyLabel: "產量",
      marker: { icon: "limestone" }
    },
    {
      id: "coal", label: "無煙煤", group: "原材料", format: tonne,
      ramp: ["#cfcbc6", "#b0ada8", "#6e6a64", "#3a3836", "#1a1918"],
      year: minYear, legend: "無煙煤產量（" + minYear + "，公噸）",
      values: mineral("coal"), total: minerals.anthraciteDomestic, shareLabel: "占全國國內產量", qtyLabel: "產量",
      marker: { icon: "coal" }
    },
    {
      id: "iron", label: "鐵礦", group: "原材料", format: tonne,
      ramp: ["#f8dcc8", "#f0a878", "#D55E00", "#a84800", "#6e2e00"],
      year: minYear, legend: "鐵礦產量（" + minYear + "，公噸）",
      values: mineral("iron"), total: minerals.ironDomestic, shareLabel: "占全國國內產量", qtyLabel: "產量",
      marker: { icon: "iron" }
    },
    {
      id: "portsCargo", label: "港口貨運", group: "港口",
      format: function (v) { return fmtInt(v) + " 千R/T"; },
      ramp: ["#b9d6ee", "#8ec6e6", "#3d9ad1", "#0072B2", "#024e7a"],
      year: pts.year, legend: "已列主要貿易港貨運量加總（" + pts.year + "，千R/T），不是官方市道合計",
      values: cargoValues, total: pts.nationalTotal, shareLabel: "占全國貿易港"
    }
  ].concat(specItems).concat([
    {
      id: "pop", label: "人口", group: "人口",
      format: people, ramp: ["#f3ead8", "#e0d0b0", "#c4a878", "#8f7048", "#4f381c"],
      year: (ind.population || {}).year, classes: 5,
      legend: "住民登錄人口（" + ((ind.population || {}).date || "2024-12-31") + "）",
      values: field("pop"), total: (ind.population || {}).nationalPop || nat.pop, shareLabel: "占全國", qtyLabel: "人口"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: dens, ramp: ["#f3ead8", "#e0d0b0", "#c4a878", "#8f7048", "#4f381c"],
      year: (ind.population || {}).year,
      legend: "人口密度（住民登錄人口÷行政區域面積，" + ((ind.population || {}).date || "2024-12-31") + "，人/km²）",
      values: byRegion(function (r) {
        if (r.pop == null || r.areaKm2 == null || !r.areaKm2) return null;
        return r.pop / r.areaKm2;
      })
    },
    {
      id: "ricePerCapita", label: "每人稻米產量", group: "原材料",
      format: kgPerson, ramp: ["#cfe8d8", "#b4dcc8", "#6fbf9a", "#009E73", "#046649"],
      year: (ind.rice || {}).year,
      legend: "每人稻米產量（2024 年產精白米噸×1,000÷2024.12.31 住民登錄人口，kg/人）。不是糧食自給率。",
      values: byRegion(function (r) {
        if (r.rice == null || r.pop == null || !r.pop) return null;
        return r.rice * 1000 / r.pop;
      })
    },
    {
      id: "hazardLoss10y", label: "近10年災害損失", group: "災害", hidden: true,
      format: eokFromThousand,
      year: 2024,
      legend: "2015–2024 年自然災害財產被害合計（2024 年換算價格）",
      values: field("hazardLoss10y"),
      total: (ind.hazards || {}).nationalLoss10y,
      shareLabel: "占全國",
      qtyLabel: "損失"
    },
    {
      id: "hazardDeaths2024", label: "2024年死亡·失蹤", group: "災害", hidden: true,
      format: function (v) { return fmtInt(v) + " 人"; },
      year: 2024,
      values: field("hazardDeaths2024"),
      total: ((ind.hazards || {}).year2024 || {}).deathMissing
    },
    {
      id: "presLee2025", label: "2025 李在明得票率", group: "選舉", hidden: true,
      format: pct2, values: field("presLee2025"), year: 2025
    },
    {
      id: "presKim2025", label: "2025 金文洙得票率", group: "選舉", hidden: true,
      format: pct2, values: field("presKim2025"), year: 2025
    },
    { id: "areaKm2", label: "面積", hidden: true, format: km2, values: field("areaKm2"), total: (ind.population || {}).nationalAreaKm2 },
    {
      id: "grdp", label: "地區生產總額（GRDP）", group: "經濟",
      format: grdp, ramp: ["#e6eee2", "#bcd6b0", "#7fb37a", "#d19a3e", "#b1562a"],
      year: ind.year, classes: 5,
      legend: "名目地區內總生產（市場價格，" + ind.year + " 年暫定，兆韓元）。相當於各市道的經濟規模／GDP。",
      values: field("grdp"), total: nat.grdp, shareLabel: "占全國", qtyLabel: "GRDP"
    },
    { id: "agri", label: "農林漁", hidden: true, format: pct, values: field("agri") },
    { id: "power", label: "電氣燃氣", hidden: true, format: pct, values: field("power") },
    { id: "cons", label: "建設", hidden: true, format: pct, values: field("cons") },
    { id: "svc", label: "服務", hidden: true, format: pct, values: field("svc") },
    {
      id: "mfgShip", label: "製造業出貨額", hidden: true, format: won,
      values: byRegion(function (r) {
        var m = spec.regions && spec.regions[r.id] && spec.regions[r.id].manufacturing;
        return m && m.ship != null ? m.ship : null;
      })
    },
    { id: "fishCoastal", label: "近海漁業", hidden: true, format: ton, values: fishPart("fishCoastalTon") },
    { id: "fishAqua", label: "海面養殖", hidden: true, format: ton, values: fishPart("fishAquaTon") },
    { id: "fishInland", label: "內水面", hidden: true, format: ton, values: fishPart("fishInlandTon") },
    { id: "fishValue", label: "生產金額", hidden: true, format: won, values: field("fishValueMillionWon") },
    {
      id: "univ", label: "一般大學", group: "教育與土地",
      format: schools,
      ramp: ["#e8eef8", "#b4c4e0", "#6e86b8", "#3d5a8c", "#1c3358"],
      year: (ind.higherEd || {}).year, legend: "一般大學學校數（" + ((ind.higherEd || {}).year || "") + "，教育統計上半期 4 月 1 日；不含專科大學，自 2018 年起含 5 所分校）",
      values: field("univ"),
      total: (ind.higherEd || {}).univNational,
      shareLabel: "占全國一般大學",
      qtyLabel: "所"
    },
    {
      id: "juniorCollege", label: "專科大學", group: "教育與土地",
      format: schools,
      ramp: ["#f3eee4", "#d8c8a8", "#b09068", "#7a5a34", "#3e2c16"],
      year: (ind.higherEd || {}).year, legend: "專科大學學校數（" + ((ind.higherEd || {}).year || "") + "，教育統計上半期 4 月 1 日；廢校、分校與校園不計）",
      values: field("juniorCollege"),
      total: (ind.higherEd || {}).collegeNational,
      shareLabel: "占全國專科大學",
      qtyLabel: "所"
    },
    {
      id: "farmland", label: "耕地面積", group: "教育與土地",
      format: ha,
      ramp: ["#e8f0dc", "#c4d8a0", "#8aaf58", "#5a7a30", "#2e4214"],
      year: (ind.farmland || {}).year, legend: "耕地面積（논+밭，" + ((ind.farmland || {}).year || "") + "，農業面積調查；不是平原佔比）",
      values: field("farmlandHa"),
      total: (ind.farmland || {}).nationalHa,
      shareLabel: "占全國耕地",
      qtyLabel: "ha"
    },
    {
      id: "tfr", label: "合計生育率", group: "教育與土地",
      format: tfr,
      ramp: ["#f8e8e4", "#e8b4b0", "#d07070", "#a83840", "#6c1820"],
      year: (ind.fertility || {}).year, legend: "合計生育率（" + ((ind.fertility || {}).year || "") + " 確定，15–49 歲女子預期生育的平均出生嬰兒數）",
      values: field("tfr"),
      qtyLabel: "人"
    },
    { id: "farmlandPaddy", label: "水稻田", hidden: true, format: ha, values: field("farmlandPaddyHa"), year: (ind.farmland || {}).year },
    { id: "farmlandField", label: "旱田", hidden: true, format: ha, values: field("farmlandFieldHa"), year: (ind.farmland || {}).year }
  ]);

  function species(arr) {
    return (arr || []).map(function (it) { return it.name + " " + fmtInt(it.ton) + " 噸"; }).join("、");
  }
  var ex = fishMeta.export || {};
  var fishSections = [
    {
      type: "stats", title: "漁業（" + fishMeta.year + " 年暫定）", compact: true, onlyIf: "fish",
      rows: [
        { metric: "fish", label: "國內產量", share: true },
        { metric: "fishCoastal", shareOf: "fish", shareOfLabel: "占本市道" },
        { metric: "fishAqua", shareOf: "fish", shareOfLabel: "占本市道" },
        { metric: "fishInland", shareOf: "fish", shareOfLabel: "占本市道" },
        { metric: "fishValue", hideMissing: true }
      ]
    },
    { type: "note", text: fishMeta.speciesNote },
    {
      type: "kv", compact: true,
      rows: [
        ["全國近海主要品類", species((fishMeta.nationalSpecies || {}).coastalTop)],
        ["全國海面養殖主要品類", species((fishMeta.nationalSpecies || {}).aquaTop)]
      ]
    }
  ];
  if (ex.totalMillionUsd) {
    fishSections.push({
      type: "kv", title: "全國水產食品出口（" + ex.year + "）", compact: true,
      rows: [["全國出口額", ex.totalMillionUsd + " 百萬美元"]].concat((ex.items || []).map(function (it) {
        return [it.name, (it.thousandUsd / 1000).toFixed(1) + " 百萬美元" + (it.ton ? "、" + fmtInt(it.ton) + " 噸" : "")];
      }))
    });
    fishSections.push({ type: "note", text: (ex.basis || "") + " " + (fishMeta.exportNote || "") });
  }
  var riceSections = [
    {
      type: "stats", title: "稻米（" + ((ind.rice || {}).year || ind.year) + "）", compact: true,
      rows: [
        { metric: "rice", label: "產量", share: true },
        { metric: "ricePerCapita", label: "每人產量" }
      ]
    },
    { type: "kv", compact: true, rows: [["口徑", (ind.rice || {}).basis], ["每人產量算法", ((ind.foodSupply || {}).ricePerCapitaNote || "2024 年產÷2024.12.31 人口")]] }
  ];
  function mineralSections(id, label, withNote) {
    var s = [{
      type: "stats", title: label + "（" + minYear + "）", compact: true,
      rows: [{ metric: id, label: "本市道產量", share: true }]
    }];
    if (id === "iron" && minerals.ironImport != null) {
      s.push({ type: "kv", compact: true, rows: [["全國進口（對照）", tonne(minerals.ironImport)]] });
    }
    if (withNote && minerals.coverageNote) s.push({ type: "note", text: minerals.coverageNote });
    return s;
  }
  var nf = spec.nationalFine || {};
  var specNote = (spec.basis || "") + " " + (spec.limitation || "");
  if (nf.C261 && nf.C311) {
    specNote += " 全國細分類：半導體製造（C261）出貨額 " + won(nf.C261.ship) + "；船舶及遊艇建造（C311）出貨額 " + won(nf.C311.ship) + "。這兩項都沒有市道列，故不估算市道半導體或造船佔比。";
  }

  var detail = {
    rice: riceSections,
    fish: fishSections,
    limestone: mineralSections("limestone", "石灰石", true),
    coal: mineralSections("coal", "無煙煤", true),
    iron: mineralSections("iron", "鐵礦", true)
  };
  items.forEach(function (m) { if (detail[m.id]) m.detail = detail[m.id]; });

  P.metrics = {
    regionNoun: "市道",
    tooltip: ["mfg", "grdp", "pop", "density", "univ", "farmland", "tfr"],
    badgeRank: "industry",
    badgeLegend: "主導產業標記：各市道中分類出貨額最高的一項（有公開數字才顯示）。",
    markerKicker: "原材料資料 · " + ind.year + " 年",
    items: items,
    panel: {
      region: [
        {
          type: "rank", title: "主導產業", rank: "industry", top: 3,
          shareOf: "mfgShip", shareOfLabel: "占本市道製造",
          empty: "本表沒有可比較的中分類出貨額（保密或無列）"
        },
        {
          type: "bar", title: "產業結構",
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
            { metric: "grdp", label: ind.year + " 年 GRDP（暫定）" },
            { metric: "agri" }, { metric: "power" }, { metric: "cons" }, { metric: "svc" }
          ]
        },
        {
          type: "stats", title: "人口與面積（2024.12.31）", compact: true,
          rows: [
            { metric: "pop", label: "住民登錄人口", share: true },
            { metric: "density", label: "人口密度" },
            { metric: "areaKm2", label: "面積" }
          ]
        },
        {
          type: "stats", title: "港口貨運（" + pts.year + "）", compact: true, onlyIf: "portsCargo",
          rows: [{ metric: "portsCargo", label: "已列港加總", share: true, hideMissing: true }]
        },
        {
          type: "features", source: "points", match: "region", compact: true,
          valueField: "rt", valueFormat: function (v) { return fmtInt(v) + " 千R/T"; },
          note: pts.regionCargoNote,
          empty: "本圖沒有已列在此市道的主要貿易港（或僅有未分拆的合併港）。"
        },
        {
          type: "features", title: "主要交通連結", source: "airports", match: "geometry", compact: true,
          joinLabel: "機場", codeField: "iata",
          empty: "本市道範圍內沒有本圖已列的民航機場"
        },
        { type: "note", text: "本圖沒有官方的市道別鐵公路樞紐表，也沒有可信的定期航線幾何，故不畫航線。圖上可見的是全國簡化路網。" },
        {
          type: "stats", title: "大學（" + ((ind.higherEd || {}).year || "") + "，教育統計 4 月 1 日）", compact: true,
          rows: [
            { metric: "univ", label: "一般大學", share: true },
            { metric: "juniorCollege", label: "專科大學", share: true }
          ]
        },
        { type: "note", text: "一般大學不含專科大學及其他學制。一般大學自 2018 年起含 5 所分校；專科大學不含分校與校園。只計官方學校數，不做檔次分類。" },
        {
          type: "stats", title: "耕地與生育（耕地 " + ((ind.farmland || {}).year || "") + "；合計生育率 " + ((ind.fertility || {}).year || "") + " 確定）", compact: true,
          rows: [
            { metric: "farmland", label: "耕地面積", share: true },
            { metric: "farmlandPaddy", label: "水稻田" },
            { metric: "farmlandField", label: "旱田" },
            { metric: "tfr", label: "合計生育率" }
          ]
        },
        {
          type: "stats", title: "產業專長（" + spec.year + " 年出貨額）", compact: true,
          rows: specItems.map(function (s) {
            return { metric: s.id, label: s.label + " " + s.code, share: true, shareOf: "mfgShip", shareOfLabel: "占本市道製造" };
          })
        },
        { type: "note", text: specNote }
      ].concat(riceSections, fishSections,
        mineralSections("limestone", "石灰石", false),
        mineralSections("coal", "無煙煤", false),
        mineralSections("iron", "鐵礦", true)),
      national: [
        { type: "ranking", title: "排行榜", metrics: ["pop", "grdp", "mfg", "rice", "portsCargo", "density"], top: 5, labels: { "grdp": "GRDP", "portsCargo": "港口" } },
        {
          type: "kv",
          rows: [
            [ind.year + " 年 GRDP（暫定）", nat.grdp != null ? grdp(nat.grdp) : "—"],
            ["礦業·製造比重", nat.mfg != null ? pct(nat.mfg) : "—"],
            ["服務", nat.svc != null ? pct(nat.svc) : "—"],
            ["已列貿易港貨運", pts.nationalTotal ? fmtInt(pts.nationalTotal) + " 千R/T" : "缺資料"],
            ["住民登錄人口（2024.12.31）", nat.pop != null ? people(nat.pop) : "—"],
            ["首都圈人口占比", (ind.population || {}).capitalPopShare != null ? (ind.population || {}).capitalPopShare.toFixed(1) + "%" : "—"],
            ["糧食自給率（2024 糧穀年度暫定，不含飼料）", (ind.foodSupply || {}).foodSsr != null ? (ind.foodSupply || {}).foodSsr.toFixed(1) + "%" : "—"],
            ["穀物自給率（含飼料）", (ind.foodSupply || {}).grainSsr != null ? (ind.foodSupply || {}).grainSsr.toFixed(1) + "%" : "—"]
          ]
        },
        {
          type: "kv", title: "全國 GDP（韓國銀行國民帳戶）",
          rows: (function () {
            var na = ind.nationalAccounts || {};
            var g4 = na.gdp2024 || {};
            var g5 = na.gdp2025 || {};
            var n5 = na.gniPerCapita2025 || {};
            return [
              ["2025 名目 GDP（暫定）", g5.krwBillion != null ? grdpOfficial(g5.krwBillion) + "、" + usdEok(g5.usdEok) : "—"],
              ["2024 名目 GDP（確定）", g4.krwBillion != null ? grdpOfficial(g4.krwBillion) + "、" + usdEok(g4.usdEok) : "—"],
              ["2025 年 1 人當 GNI（暫定）", n5.krwThousand != null ? (n5.krwThousand / 10).toLocaleString("zh-Hant", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " 萬韓元、" + fmtInt(n5.usd) + " 美元" : "—"]
            ];
          })()
        },
        { type: "note", text: "與上方 2024 年地區所得 GRDP（暫定）不是同一套帳戶，不可加總或自行代兌成美元。美元為韓國銀行官方數列。1 人當 GNI 不是用人口去除 GDP 得到的人均 GDP。" },
        {
          type: "kv", title: "貿易（官方美元，非本圖代兌）",
          rows: (function () {
            var c = ((ind.trade || {}).customs || {}).y2025 || {};
            var b = ((ind.trade || {}).bop || {}).y2025 || {};
            return [
              ["2025 通關出口／進口／收支（關稅廳確定）", (c.export != null && c.import != null && c.balance != null) ? mnUsd(c.export) + "／" + mnUsd(c.import) + "／" + mnUsd(c.balance) + " 黑字" : "—"],
              ["2025 國際收支商品出口／進口（暫定）", (b.goodsExport != null && b.goodsImport != null) ? mnUsd(b.goodsExport) + "／" + mnUsd(b.goodsImport) : "—"],
              ["2025 服務收支／經常收支（暫定）", (b.servicesBalance != null && b.currentAccount != null) ? mnUsd(b.servicesBalance) + "／" + mnUsd(b.currentAccount) + " 黑字" : "—"]
            ];
          })()
        },
        { type: "note", text: "通關是商品；國際收支是另一口徑。服務輸出入總額官方本表未分列，待補。水產食品出口不是全國貿易總額。" },
        {
          type: "kv", title: "失業、生育、耕地、大學",
          rows: [
            ["2025 年年間失業率（經濟活動人口調查）", (ind.labor || {}).unemploymentPct != null ? (ind.labor || {}).unemploymentPct.toFixed(1) + "%" : "—"],
            ["2025 年合計生育率（確定）", (ind.fertility || {}).national != null ? tfr((ind.fertility || {}).national) : "—"],
            ["2025 年耕地面積", (ind.farmland || {}).nationalHa != null ? ha((ind.farmland || {}).nationalHa) : "—"],
            ["2026 年一般大學／專科大學", ((ind.higherEd || {}).univNational != null && (ind.higherEd || {}).collegeNational != null) ? schools((ind.higherEd || {}).univNational) + "／" + schools((ind.higherEd || {}).collegeNational) : "—"]
          ]
        },
        { type: "note", text: "失業率為 15 歲以上年平均，市道年間失業率待補（本報市道表只有 2025 年 12 月單月）。耕地市道加總與全國因四捨五入差 3 ha。大學不做檔次分類。" }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
