/* 議題：以問題為主的讀圖視角。分類規則與數字年份、口徑寫在各題；
   查不到的項目標「待補」，不編造。 */
(function (P) {
  "use strict";
  var regions = (P.indicators && P.indicators.regions) || [];

  function densClass(d) {
    if (d == null) return "na";
    if (d >= 500) return "crowded";
    if (d >= 120) return "urban";
    if (d >= 60) return "mid";
    return "sparse";
  }
  function indClass(r) {
    if (r.mfg == null) return "na";
    if (r.mfg >= 18) return "factory";
    if (r.agri != null && r.agri >= 3 && r.mfg < 18) return "agri";
    if (r.mfg >= 12) return "mixed";
    return "service";
  }
  function portClass(r) {
    if (r.portsCargo == null) return "na";
    if (r.portsCargo >= 50000000) return "gateway";
    if (r.portsCargo >= 10000000) return "regional";
    if (r.portsCargo > 0) return "local";
    return "inland";
  }

  var densValues = {}, densNotes = {};
  var indValues = {}, indNotes = {};
  var portValues = {}, portNotes = {};
  regions.forEach(function (r) {
    densValues[r.id] = densClass(r.density);
    densNotes[r.id] = r.name + " 密度 " + (r.density != null ? r.density.toFixed(1) + " 人/km²" : "—");
    indValues[r.id] = indClass(r);
    indNotes[r.id] = r.name + " 工業 " + (r.mfg != null ? r.mfg.toFixed(1) + "%" : "—") +
      "、農業 " + (r.agri != null ? r.agri.toFixed(1) + "%" : "—") +
      "、主要市場服務 " + (r.svc != null ? r.svc.toFixed(1) + "%" : "—");
    portValues[r.id] = portClass(r);
    portNotes[r.id] = r.portsCargo > 0
      ? (r.name + " 海港貨運約 " + Math.round(r.portsCargo / 1e6) + " Mt（2024）")
      : (r.name + " 本圖無海港貨運（內陸或未列港），記為 0。");
  });

  P.issues = {
    label: "議題",
    items: [
      {
        id: "issue-people",
        label: "人住在哪裡",
        glyph: "人",
        color: "#6b3e14",
        question: "人口是不是幾乎都在法蘭西島？",
        lead: "法蘭西島人口約 1,246 萬，約占本土 13 區的兩成；密度遠高於其他大區。科西嘉人口最少、密度也低。",
        points: [
          "密度＝法定人口÷官方面積，是本圖計算，不是年報已刊欄。",
          "奧弗涅－隆河－阿爾卑斯人口第二，但面積大，密度屬中等。",
          "不要把面積大的新阿基坦、奧克西塔尼讀成「沒有人」——它們人口都超過 600 萬。"
        ],
        status: "已用法定人口與官方面積",
        metric: {
          id: "issue-people-class",
          label: "人口密度讀圖",
          categories: [
            { id: "crowded", label: "特密（≥ 500 人/km²）", color: "#6b3e14" },
            { id: "urban", label: "較密（120–499）", color: "#a66c2e" },
            { id: "mid", label: "中等（60–119）", color: "#c9965a" },
            { id: "sparse", label: "較疏（< 60）", color: "#e0c49a" }
          ],
          values: densValues,
          legend: "門檻是本圖讀圖用，不是官方城市化分區。"
        },
        regionNotes: densNotes,
        sources: ["pop-decret-2025-1362", "area-insee"],
        layers: []
      },
      {
        id: "issue-industry",
        label: "產業角色",
        glyph: "工",
        color: "#A86A3C",
        question: "工業在哪裡比較重？服務又集中在哪？",
        lead: "工業比重相對高的多在諾曼第、中央－羅亞爾河谷、大東部與奧弗涅－隆河－阿爾卑斯；法蘭西島與普羅旺斯以市場服務為主。",
        points: [
          "法蘭西島工業比重低，但 GDP 規模全國最大——服務業體量大。",
          "農業占附加價值仍低，但大東部、勃艮第、布列塔尼相對突出。",
          "這是附加價值比重，不是就業人數，也不是 Agreste 穀物公噸產量。"
        ],
        status: "已用 Insee 2024 附加價值比重",
        metric: {
          id: "issue-industry-class",
          label: "產業讀圖",
          categories: [
            { id: "factory", label: "工業較重（工業 ≥ 18%）", color: "#A86A3C" },
            { id: "mixed", label: "工業中等（12–17.9%）", color: "#C48A58" },
            { id: "agri", label: "農業相對突出（農業 ≥ 3% 且工業 < 18%）", color: "#5f9a5a" },
            { id: "service", label: "服務為主", color: "#4f7fa0" }
          ],
          values: indValues,
          legend: "依 2024 年暫定附加價值比重。門檻是本圖讀圖用。"
        },
        regionNotes: indNotes,
        sources: ["va-branche-2024"],
        layers: []
      },
      {
        id: "issue-ports",
        label: "海運門戶",
        glyph: "港",
        color: "#0072B2",
        question: "貨主要從哪個海岸進出？",
        lead: "門戶在諾曼第（Haropa）、地中海（馬賽）與上法蘭西（敦克爾克、加萊）。內陸大區海港貨運為 0。",
        points: [
          "Haropa 在統計上歸諾曼第（勒阿弗爾／魯昂）。",
          "全國法國（含海外）2024 年海運 325.5 Mt，本圖不把海外港攤進 13 區。",
          "內陸大區記 0，不是無資料。"
        ],
        status: "已用 SDES 2024",
        metric: {
          id: "issue-ports-class",
          label: "海運讀圖",
          categories: [
            { id: "gateway", label: "門戶區（≥ 50 Mt）", color: "#024e7a" },
            { id: "regional", label: "區域海運（10–49 Mt）", color: "#0072B2" },
            { id: "local", label: "有海港（< 10 Mt）", color: "#8ec6e6" },
            { id: "inland", label: "無海港貨運（0）", color: "#d8d0c4" }
          ],
          values: portValues,
          legend: "依區內海港 2024 年進出合計。門檻是本圖讀圖用。"
        },
        regionNotes: portNotes,
        sources: ["ports-sdes-2024"],
        layers: ["ports"]
      }
    ]
  };
})(window.MapKitPlace = window.MapKitPlace || {});
