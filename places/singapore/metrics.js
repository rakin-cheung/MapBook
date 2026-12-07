/* 指標與檔案卡。全國數字寫在摘要；沒有官方分區數列的項目保持無資料，不按人口分攤。 */
(function (P) {
  "use strict";
  var ind = P.indicators || {};
  var regions = ind.regions || [];

  function byRegion(fn) {
    var o = {};
    regions.forEach(function (r) { o[r.id] = fn(r); });
    return o;
  }
  function field(k) { return byRegion(function (r) { return r[k]; }); }
  function fmtInt(n) {
    if (n == null || !isFinite(n)) return "—";
    return Math.round(n).toLocaleString("zh-Hant");
  }
  function fmt1(n) {
    if (n == null || !isFinite(n)) return "—";
    return n.toLocaleString("zh-Hant", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }
  function sgdMillion(n) {
    if (n == null) return "—";
    var t = n / 1000;
    return t.toLocaleString("zh-Hant", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " 十億新元";
  }
  function pct(n) { return n == null ? "—" : n.toFixed(1) + "%"; }
  function tfrFmt(n) { return n == null ? "—" : n.toFixed(2); }
  function people(n) { return fmtInt(n) + " 人"; }

  var items = [
    {
      id: "pop", label: "居住人口", group: "人口",
      format: people,
      ramp: ["#f3ead8", "#e0c4a8", "#c08060", "#8a4030", "#4a1810"],
      year: 2026,
      legend: "2026 年年中居住人口（公民＋永久居民，統計處，四捨五入至十位）。不是總人口（總人口含非居民，沒有規劃區分列）。",
      values: field("pop"),
      total: (ind.national || {}).popResident,
      shareLabel: "占全國居住人口",
      qtyLabel: "人"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟",
      format: sgdMillion,
      year: 2025,
      legend: "統計處不編製規劃區 GDP。全國名目 GDP 見檔案卡，不按人口分攤。",
      values: byRegion(function () { return null; })
    },
    {
      id: "incomeMedian", label: "住戶入息中位數", group: "經濟", hidden: true,
      format: function (v) { return fmtInt(v) + " 新元"; },
      year: null,
      legend: "本版尚未取得規劃區家庭所得官方表。",
      values: byRegion(function () { return null; })
    },
    {
      id: "industryGroup", label: "地區類型（閱讀分類）", group: "產業",
      format: function () { return ""; },
      year: 2026,
      legend: "閱讀分類：官方中央區旗標加上居住人口規模。不是官方產業區劃，也不是分區增加價值。",
      categories: [
        { id: "central", label: "中央區（官方中央區旗標）", color: "#3d6cad" },
        { id: "newtown", label: "大型居住區（居住人口 ≥ 15 萬）", color: "#2d6a3e" },
        { id: "mid", label: "中等居住區（1 萬–15 萬）", color: "#7aa86a" },
        { id: "special", label: "產業、機場、集水或低居住區（< 1 萬）", color: "#c4a878" }
      ],
      values: field("industryGroup")
    },
    {
      id: "agriProd", label: "農業產量", group: "農糧",
      format: function () { return "待補"; },
      year: null,
      legend: "本版沒有規劃區或可入圖的全國官方農業產量表，不估算。",
      values: byRegion(function () { return null; })
    },
    {
      id: "portsCargo", label: "港口貨物", group: "物流",
      format: function (v) { return fmtInt(v) + " 千公噸"; },
      year: 2025,
      legend: "貨物以整個新加坡港計，沒有官方規劃區分列，地區圖為無資料。",
      values: byRegion(function () { return null; }),
      total: (ind.port || {}).cargoThousandTonnes,
      qtyLabel: "千公噸"
    }
  ];

  P.metrics = {
    regionNoun: "規劃區",
    tooltip: ["pop", "industryGroup"],
    items: items,
    region: {
      title: function (r) { return r.name; },
      sections: [
        {
          type: "stats", title: "人口（2026 年年中，居住人口）",
          rows: [{ metric: "pop", label: "居住人口", share: true }]
        },
        { type: "note", text: "這是公民與永久居民。全國還有非居民，沒有按規劃區公布，本圖不把非居民分進本區。" },
        {
          type: "kv", title: "閱讀分類",
          rows: (function () {
            var map = {
              central: "官方中央區",
              newtown: "大型居住區（≥ 15 萬居住人口）",
              mid: "中等居住區",
              special: "產業、機場、集水或低居住區"
            };
            return function (r) {
              return [["地區類型（不是官方產業區劃）", map[r.industryGroup] || "—"]];
            };
          })()
        }
      ]
    },
    national: {
      title: "全國摘要",
      sections: [
        {
          type: "kv", title: "人口（2026 年年中）",
          rows: (function () {
            var n = ind.national || {};
            return [
              ["總人口", people(n.popTotal)],
              ["居住人口（公民＋永久居民）", people(n.popResident)],
              ["公民／永久居民／非居民", people(n.popCitizen) + "／" + people(n.popPR) + "／" + people(n.popNonResident)],
              ["人口密度", n.densityPerSqKm != null ? fmtInt(n.densityPerSqKm) + " 人/km²" : "—"]
            ];
          })()
        },
        { type: "note", text: "密度依官方年中全國陸地面積。規劃區沒有同一口徑的官方面積表，本圖不畫分區密度，也不用規劃界面積冒充統計面積。" },
        {
          type: "kv", title: "全國 GDP（統計處國民經濟會計，2025 年）",
          rows: (function () {
            var g = ind.gdp || {};
            return [
              ["名目 GDP（當期市場價格）", sgdMillion(g.nominalSgdMillion) + "（" + (g.nominalGrowthPct != null ? g.nominalGrowthPct.toFixed(1) + "%" : "—") + "）"],
              ["實質 GDP（2015 年連鎖）", sgdMillion(g.real2015SgdMillion) + "（" + (g.realGrowthPct != null ? g.realGrowthPct.toFixed(1) + "%" : "—") + "）"],
              ["人均名目 GDP／人均 GNI", (g.perCapitaSgd != null ? fmtInt(g.perCapitaSgd) + " 新元" : "—") + "／" + (g.perCapitaGniSgd != null ? fmtInt(g.perCapitaGniSgd) + " 新元" : "—")]
            ];
          })()
        },
        { type: "note", text: "同一官方資料頁沒有美元 GDP。統計處不編製規劃區 GDP，不按人口分攤，也不自行代兌成美元。" },
        {
          type: "kv", title: "商品貿易（2025 年，當期價格）",
          rows: (function () {
            var tr = ind.trade || {};
            return [
              ["出口", sgdMillion(tr.exportSgdMillion)],
              ["進口", sgdMillion(tr.importSgdMillion)],
              ["差引（出超）", sgdMillion(tr.balanceSgdMillion)],
              ["其中轉口／國內出口", sgdMillion(tr.reexportSgdMillion) + "／" + sgdMillion(tr.domesticExportSgdMillion)]
            ];
          })()
        },
        { type: "note", text: "2025 年全年，單位百萬新元。該官方頁沒有同一稿的美元總額。" },
        {
          type: "kv", title: "失業、生育",
          rows: (function () {
            var lb = ind.labor || {};
            var fe = ind.fertility || {};
            return [
              ["2025 年年平均失業率（整體／居民／公民）", (lb.overallPct != null ? lb.overallPct.toFixed(1) : "—") + "%／" + (lb.residentPct != null ? lb.residentPct.toFixed(1) : "—") + "%／" + (lb.citizenPct != null ? lb.citizenPct.toFixed(1) : "—") + "%"],
              ["2025 年合計生育率", tfrFmt(fe.national)]
            ];
          })()
        },
        { type: "note", text: "失業率來自人力部勞動力調查，沒有 55 區分列。生育率為全國指標，2026 年該刊尚未公布。" },
        {
          type: "kv", title: "港口（2025 年，整個新加坡港）",
          rows: (function () {
            var p = ind.port || {};
            return [
              ["貨運吞吐量", p.cargoThousandTonnes != null ? fmt1(p.cargoThousandTonnes / 1000) + " 百萬公噸" : "—"],
              ["貨櫃吞吐量", p.containerMillionTeu != null ? fmt1(p.containerMillionTeu) + " 百萬 TEU" : "—"],
              ["船舶抵港", p.vesselArrivalBillionGt != null ? fmt1(p.vesselArrivalBillionGt) + " 十億總噸" : "—"]
            ];
          })()
        },
        { type: "kv", title: "糧食（全國，食品局 2025 年）", rows: [
            ["進口依賴", "超過九成糧食靠進口"],
            ["本地纖維佔消費", "約 8%（葉菜、果菜、豆芽、蘑菇）"],
            ["本地蛋白質佔消費", "25%（蛋與海產）"]
          ]},
        { type: "kv", title: "樟宜機場（2025 年曆年，機場集團）", rows: [
            ["旅客", "69.98 百萬人次"],
            ["飛機起降", "374,000 架次"],
            ["航空貨運", "2.08 百萬公噸"]
          ]},
        { type: "note", text: "貨物不以規劃區或分碼頭分列。圖上港點是公開可核對的具名碼頭位置，不是另取的官方碼頭測量座標。全國耕地面積公頃總數與實里達旅客人次官方曆年數字仍未取得。" }
      ]
    }
  };
})(window.MapKitPlace);
