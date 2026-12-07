/* 議題：以問題為主的讀圖視角。查不到的項目標「待補」，不編造。 */
(function (P) {
  "use strict";
  var regions = (P.indicators && P.indicators.regions) || [];
  var pop = (P.indicators && P.indicators.population) || {};
  var nat = (P.indicators && P.indicators.national) || {};
  var gdp = (P.indicators && P.indicators.gdp) || {};
  var trade = (P.indicators && P.indicators.trade) || {};
  var food = (P.indicators && P.indicators.agriculture) || {};

  var typeNotes = {}, typeValues = {};
  regions.forEach(function (r) {
    typeValues[r.id] = r.industryGroup;
    var z = r.popDash ? "官方表為「-」（無或可忽略），本圖記 0 人。" :
      ("居住人口 " + (r.pop != null ? r.pop.toLocaleString("zh-Hant") : "—") + " 人（2026 年年中）。");
    if (r.id === "WI") z += "西部諸島含裕廊島等，是官方規劃區，本圖有畫；居住人口為 0。";
    if (r.id === "SI") z += "南部諸島含聖淘沙等。";
    if (r.id === "NE") z += "東北諸島含烏敏、德光等。";
    if (r.id === "CH") z += "樟宜機場在此規劃區。";
    if (r.id === "TS" || r.id === "PN") z += "西緣臨海，是工業與港口擴張帶的一部分；全港貨物仍是全國數字，不計入本區。";
    if (r.id === "DT" || r.id === "OR" || r.id === "SR") z += "位於官方中央區，居住人口不是經濟規模。";
    if (r.id === "TM" || r.id === "SE" || r.id === "WD" || r.id === "JW" || r.id === "BD") z += "屬於居住人口最多的規劃區之一。";
    typeNotes[r.id] = r.name + " " + z;
  });

  function densClass(r) {
    if (r.pop == null) return "na";
    if (r.pop >= 200000) return "high";
    if (r.pop >= 100000) return "mid";
    if (r.pop >= 10000) return "low";
    return "sparse";
  }
  var densValues = {}, densNotes = {};
  regions.forEach(function (r) {
    densValues[r.id] = densClass(r);
    densNotes[r.id] = typeNotes[r.id];
  });

  P.issues = {
    label: "議題",
    items: [
      {
        id: "imports", label: "靠進口嗎", glyph: "輸", color: "#1d4a68", layers: [],
        question: "新加坡的糧食與貿易有多依賴進口與轉口？",
        status: "全國商品貿易已依統計處 2025 年資料補上。糧食進口依賴與本地佔消費比率已依食品局 2025 年刊補上。地區沒有出口依存度，不按人口分攤。",
        lead: "就商品貿易而言，新加坡是高度開放的轉口與貿易樞紐：2025 年出口 7,394 億新元，其中轉口 4,548 億新元，明顯大於國內出口。糧食方面，食品局 2025 年刊寫明進口超過九成，本地約供應纖維消費 8%、蛋白質消費 25%；這是全國數字，不能用人口或面積去推各區自給程度。",
        points: [
          "2025 年商品貿易（統計處，當期價格）：總額 1,397,706.7 百萬新元（+8.7%），出口 739,441.7、進口 658,265.0，出超 81,176.7。轉口 454,772.9，國內出口 284,668.8。",
          "這些是全國數字。沒有規劃區出口依存度官方表，不把全國進出口畫成從某區進來的航線，也不按人口分攤。",
          "食品局 2025 年：進口超過九成糧食；本地約供應纖維（新鮮葉菜與果菜、豆芽、蘑菇）消費的 8%，以及蛋白質（蛋與海產）消費的 25%。能源自給率本版未另寫入官方表。"
        ],
        sections: [
          { type: "kv", title: "已核對的全國貿易（2025 年）", rows: [
            ["出口／進口／差引", "739,442／658,265／81,177（百萬新元，已四捨五入）"],
            ["轉口／國內出口", "454,773／284,669（百萬新元）"]
          ]},
          { type: "note", text: "同一官方貿易資料頁沒有美元總額，不自行代兌。糧食佔比見食品局 2025 年刊，是全國數字。" }
        ],
        metric: {
          id: "issue-imports",
          label: "地區類型（閱讀分類，不是進口依賴度）",
          categories: [
            { id: "central", label: "中央區（官方中央區旗標）", color: "#3d6cad" },
            { id: "newtown", label: "大型居住區", color: "#2d6a3e" },
            { id: "mid", label: "中等居住區", color: "#7aa86a" },
            { id: "special", label: "產業、機場、集水或低居住區", color: "#c4a878" }
          ],
          values: typeValues
        },
        regionNotes: typeNotes,
        sources: [
          "統計處商品貿易最新資料，2025 年全年，https://www.singstat.gov.sg/find-data/explore-data-themes/trade-investment/merchandise-trade/latest-news-data",
          "新加坡食品局 Singapore Food Statistics 2025，2026-05-08，https://www.sfa.gov.sg/news-publications/newsroom/singapore-food-statistics-2025"
        ]
      },
      {
        id: "food", label: "糧食從哪來", glyph: "米", color: "#2d6a3e", layers: [],
        question: "新加坡自己能生產多少糧食？",
        status: "全國進口依賴與本地佔消費比率已依食品局 2025 年刊補上。全國耕地面積公頃總數與規劃區產量仍無官方表，不估算，也不把全國產量分到規劃區。",
        lead: "食品局 2025 年刊寫明新加坡進口超過九成糧食；本地農糧部門約供應纖維消費的 8%、蛋白質消費的 25%。這是全國數字。全國耕地面積公頃總數該刊沒有公布，本圖不自行用陸地面積去推公頃數，也不按規劃區分攤。",
        points: [
          "2025 年（食品局 2026-05-08 新聞稿）：進口超過九成糧食；本地約佔纖維消費 8%、蛋白質消費 25%。2035 年目標為纖維 20%、蛋白質 30%。",
          "2024 年刊分項：蛋約 34%、蔬菜約 3%、海產約 6%（佔消費）；與 2025 年纖維／蛋白質口徑不同，不可直接當成同一指標的年度變化。",
          "全國耕地面積公頃總數在 2024 年刊與 2025 年新聞稿中未公布，待補，不採用二手推算。",
          "統計處規劃區人口表不能用來估計各區糧食自給率。",
          "西部與北部集水區、林厝港等地的土地利用是規劃問題，不能直接讀成農產量。"
        ],
        sections: [
          { type: "note", text: "地區農糧圖全部為無資料斜線。全國佔比只寫在摘要，不畫成各區自給率。" }
        ],
        metric: {
          id: "issue-food",
          label: "農業產量",
          values: (function () { var o = {}; regions.forEach(function (r) { o[r.id] = null; }); return o; })()
        },
        regionNotes: typeNotes,
        sources: [
          "新加坡食品局 Singapore Food Statistics 2025，2026-05-08，https://www.sfa.gov.sg/news-publications/newsroom/singapore-food-statistics-2025",
          "新加坡食品局 Singapore Food Statistics 2024，https://www.sfa.gov.sg/docs/default-source/publication/sg-food-statistics/singapore-food-statistics-2024.pdf"
        ]
      },
      {
        id: "hazard", label: "天災風險", glyph: "災", color: "#8a2a1a", layers: [],
        question: "天災風險在哪裡？有沒有地震帶？",
        status: "沒有把地震帶或洪水範圍畫上地圖。新加坡不在本圖所引用的破壞性地震官方震源目錄裡；也沒有用 DEM 推淹沒範圍。官方分區災損表本版待補。",
        lead: "這不是一張地震帶圖。新加坡位於相對穩定的巽他板塊內部，本版沒有可引用的官方向量把「地震帶」畫成皮帶，也不手繪。較常被官方機構討論的是暴雨引發的局部水患與區域霾害，但沒有取得可按 55 個規劃區著色的官方災損表之前，這裡不發明熱區，也不把地形模型插值成洪水範圍。",
        points: [
          "本圖不標地震震源，因為沒有核對到發生在本圖範圍、且附官方經緯度的破壞性地震目錄點。",
          "不畫颱風路徑或洪水淹沒範圍。新加坡不是西北太平洋典型颱風登陸帶；局部水患若只有文字描述、沒有官方範圍檔，就不手繪。",
          "待補：公共事業局或其他官方機構按規劃區或水域公布的水患／積水統計，以及國家環境局可入圖的霾害數列。"
        ],
        sections: [
          { type: "note", text: "選這題時地圖仍用居住人口閱讀分級，只是為了對照人在哪裡，不是風險區劃。" }
        ],
        metric: {
          id: "issue-hazard",
          label: "居住人口分級（用來對照人在哪裡，不是風險區劃）",
          categories: [
            { id: "high", label: "≥ 20 萬人", color: "#6a1010" },
            { id: "mid", label: "10–20 萬人", color: "#d08060" },
            { id: "low", label: "1–10 萬人", color: "#e0c4a8" },
            { id: "sparse", label: "低於 1 萬人或官方為「-」", color: "#f3ead8" }
          ],
          values: densValues
        },
        regionNotes: densNotes,
        overlay: { points: [], pointLegend: {} },
        sources: [
          "本版不引用未經核對的震源或洪水範圍。人口對照用統計處 2026 年年中規劃區居住人口。"
        ]
      },
      {
        id: "terrain", label: "人住在哪裡", glyph: "密", color: "#5a4030", layers: [],
        question: "人是集中在新鎮，還是也住在中心區與外島？",
        status: "2026 年年中 55 區居住人口已補。沒有官方分區面積，故不畫密度。地勢低，本版不畫山地範圍、不標未經核對出處的峰高。",
        lead: "超過一半的居住人口集中在少數大型規劃區。淡濱尼、盛港、勿洛、兀蘭、裕廊西等都是二十萬人以上的居住區；市中心、烏節等官方中央區居住人口反而很少。西部諸島、集水區與若干工業區的居住人口為 0 或接近 0，不代表那些地方不是新加坡的領土。",
        points: [
          "全國居住人口 4,231,500 人（2026 年年中）。地理表顯示淡濱尼 296,060 人，是各規劃區最高；其後為勿洛、盛港、兀蘭、裕廊西、義順、後港等。",
          "官方中央區（市中心、烏節、新加坡河等）居住人口低，因為那是商業與管理核心，不能用居住人口讀成「經濟小」。",
          "西部諸島（含裕廊島）、樟宜灣、濱海東／南、海峽景、新邦、中央集水區等，官方居住人口為「-」或極低，但都在 Master Plan 2025 規劃區界內，本圖有畫。",
          "新加坡最高點常見標高約 163–164 公尺（武吉知馬），本版尚未寫入可引用的官方出處，故不標峰，也不發明等高外框。"
        ],
        sections: [
          { type: "note", text: "全國人口密度 8,332 人/km² 是總人口除以官方年中陸地面積，不能直接套到各規劃區。" }
        ],
        metric: {
          id: "issue-terrain",
          label: "居住人口分級",
          categories: [
            { id: "high", label: "≥ 20 萬人", color: "#4a1810" },
            { id: "mid", label: "10–20 萬人", color: "#8a4030" },
            { id: "low", label: "1–10 萬人", color: "#c08060" },
            { id: "sparse", label: "低於 1 萬人或官方為「-」", color: "#f3ead8" }
          ],
          values: densValues
        },
        regionNotes: densNotes,
        sources: [
          "統計處《Population Trends, 2026》與 June 2026 規劃區居住人口表。"
        ]
      }
    ]
  };
})(window.MapKitPlace);
