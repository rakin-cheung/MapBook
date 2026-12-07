/* 議題：以問題為主的讀圖視角。分類規則與數字年份、口徑寫在各題；
   查不到的項目標「待補」，不編造。 */
(function (P) {
  "use strict";
  var regions = (P.indicators && P.indicators.regions) || [];
  var foodMeta = (P.indicators && P.indicators.paddy) || {};
  var popMeta = (P.indicators && P.indicators.population) || {};

  function riceClass(kg) {
    if (kg == null) return "na";
    if (kg >= 200) return "granary";
    if (kg >= 50) return "above";
    if (kg >= 15) return "mid";
    return "urban";
  }
  function densClass(d) {
    if (d == null) return "na";
    if (d >= 1000) return "crowded";
    if (d >= 200) return "urban";
    if (d >= 50) return "mid";
    return "sparse";
  }
  function indClass(r) {
    if (r.mfg == null && r.mining == null) return "na";
    if (r.mining != null && r.mining >= 15) return "resource";
    if (r.mfg == null) return "na";
    if (r.mfg >= 30) return "factory";
    if (r.mfg >= 15) return "mixed";
    return "service";
  }

  var riceValues = {}, densValues = {}, indValues = {};
  var riceNotes = {}, densNotes = {}, indNotes = {};
  regions.forEach(function (r) {
    riceValues[r.id] = riceClass(r.paddyKgPerCapita);
    densValues[r.id] = densClass(r.density);
    indValues[r.id] = indClass(r);
    riceNotes[r.id] = (r.paddy == null)
      ? "官方作物表沒有布城（註明沒有商業農業），不是零。"
      : (r.name + " 2024 年稻米 " + (r.paddy ? r.paddy.toLocaleString("zh-Hant") + " 公噸" : "0 公噸") +
         "，每人約 " + (r.paddyKgPerCapita != null ? r.paddyKgPerCapita.toFixed(1) : "—") + " kg。");
    densNotes[r.id] = r.name + " 年中人口 " + r.pop.toLocaleString("zh-Hant") + " 人，密度 " + r.density.toFixed(1) + " 人/km²。";
    if (r.mfg == null) {
      indNotes[r.id] = r.name + " 的製造業官方為「a」（增加價值少於 500 萬令吉），不編造比重。";
    } else {
      indNotes[r.id] = r.name + " 製造業占不變價 GDP " + r.mfg.toFixed(1) + "%" +
        (r.mining != null ? "，礦業 " + r.mining.toFixed(1) + "%" : "") + "。";
    }
  });

  P.issues = {
    items: [
      {
        id: "issue-food",
        label: "稻米在哪裡",
        glyph: "米",
        color: "#046649",
        question: "稻米主要在哪裡種？那是不是各州的糧食自給率？",
        lead: "2024 年官方全國稻米產量是 205.9 萬公噸。吉打、玻璃市每人產量明顯較高，是本圖的主產區讀法；這不是官方的州級糧食自給率。",
        points: [
          "吉打一州就占了全國官方產量的一大部分，玻璃市雖然人少，每人產量也高。",
          "吉隆坡與納閩官方產量是 0；布城不在作物表裡，是無資料，不要看成零。",
          "全國稻米自給率 2024 年為 52.9%（農業及糧食安全部《Agrofood Statistics 2024》表 5.2，數量口徑：產量÷［（產量＋進口）－出口］）。這不是熱量綜合糧食自給率，也不是州別自給率。本圖不用產量去回推各州自給率。"
        ],
        status: "產量與全國自給率已入圖",
        metric: {
          id: "issue-food-class",
          label: "稻米產區讀圖",
          categories: [
            { id: "granary", label: "主產（每人 ≥ 200 kg）", color: "#046649" },
            { id: "above", label: "較高（50–200 kg）", color: "#6fbf9a" },
            { id: "mid", label: "中等（15–50 kg）", color: "#c5e0c8" },
            { id: "urban", label: "很少或為零（< 15 kg）", color: "#f0e6d0" },
            { id: "na", label: "無資料", color: "#d0d0d0" }
          ],
          values: riceValues,
          legend: "分類用 2024 年稻米產量 ÷ 2026 年年中人口。門檻是本圖讀圖用，不是官方產區劃分。"
        },
        regionNotes: riceNotes,
        sources: ["crops-2024", "pop-state-2026", "agrofood-2024"],
        layers: []
      },
      {
        id: "issue-industry",
        label: "製造與礦業",
        glyph: "工",
        color: "#A86A3C",
        question: "製造業在西岸，礦業在東馬——全國礦業都能算到某一州嗎？",
        lead: "製造業比重高的州多在半島西岸與部分東海岸；沙巴、砂拉越的礦業比重明顯較高。可是全國礦業還有一大塊記在「Supra」，不是任何一州。",
        points: [
          "檳城、森美蘭、馬六甲、登嘉樓、吉打的製造業占該區不變價 GDP 達三成以上。",
          "沙巴、砂拉越礦業占比超過 15%。不要把這兩州的礦業數字，加上 Supra，當成「又可以再分給它們」。",
          "2025 年不變價中，Supra 為 43,257 百萬令吉，幾乎全是礦業。本圖不把它畫成一區，也不分攤。"
        ],
        status: "已用官方州別生產法 GDP",
        metric: {
          id: "issue-industry-class",
          label: "產業讀圖",
          categories: [
            { id: "factory", label: "製造為主（製造業 ≥ 30%）", color: "#A86A3C" },
            { id: "mixed", label: "混合（製造業 15–30%）", color: "#d4b07a" },
            { id: "resource", label: "礦業較重（礦業 ≥ 15%）", color: "#8a5a20" },
            { id: "service", label: "服務或其他（製造 < 15% 且礦業 < 15%）", color: "#7fa3c4" },
            { id: "na", label: "無資料", color: "#d0d0d0" }
          ],
          values: indValues,
          legend: "依 2025 年初步、2015 年不變價部門占該區 GDP。門檻是本圖讀圖用。若礦業與製造業同時過門檻，本圖優先標礦業較重（實際是沙巴、砂拉越）。"
        },
        regionNotes: indNotes,
        sources: ["gdp-state-2025"],
        layers: []
      },
      {
        id: "issue-people",
        label: "人住在哪裡",
        glyph: "人",
        color: "#6b3e14",
        question: "人主要住在哪裡？東馬是不是「空」的？",
        lead: "雪蘭莪是人口最多的州，吉隆坡、布城、檳城密度最高。沙巴、砂拉越、彭亨面積大、密度低，但沙巴人口仍超過 370 萬，不是沒有人。",
        points: [
          "密度用 2026 年年中人口除以 2025 年官方面積，是本圖計算，不是年報已刊欄。",
          "半島西岸走廊（從檳城、霹靂、雪蘭莪到柔佛）聚集了大部分人口與製造業。",
          "不要因為東馬在圖上看起來大，就把它讀成「沒有經濟」——砂拉越的地區 GDP 在全國前列，只是人比較散。"
        ],
        status: "已用官方人口與面積",
        metric: {
          id: "issue-people-class",
          label: "人口密度讀圖",
          categories: [
            { id: "crowded", label: "密集（≥ 1,000 人/km²）", color: "#6b3e14" },
            { id: "urban", label: "較密（200–1,000）", color: "#c9965a" },
            { id: "mid", label: "中等（50–200）", color: "#e0c49a" },
            { id: "sparse", label: "較疏（< 50）", color: "#f3e6c8" }
          ],
          values: densValues,
          legend: "門檻是本圖讀圖用。面積是 2025 年官方土地面積。"
        },
        regionNotes: densNotes,
        sources: ["pop-state-2026", "area-2025"],
        layers: []
      }
    ]
  };
})(window.MapKitPlace = window.MapKitPlace || {});
