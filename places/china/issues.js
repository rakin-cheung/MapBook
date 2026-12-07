/* 議題：以問題為主的讀圖視角。分類規則與數字年份、口徑寫在各題；
   查不到的項目標「待補」，不編造。 */
(function (P) {
  "use strict";
  var regions = (P.indicators && P.indicators.regions) || [];

  function densClass(d) {
    if (d == null) return "na";
    if (d >= 500) return "crowded";
    if (d >= 200) return "urban";
    if (d >= 80) return "mid";
    return "sparse";
  }
  function indClass(r) {
    if (r.mfg == null) return "na";
    if (r.mfg >= 30) return "factory";
    if (r.agri != null && r.agri >= 12 && r.mfg < 30) return "agri";
    if (r.mfg >= 20) return "mixed";
    return "service";
  }
  function portClass(r) {
    if (r.portsCargo == null) return "na";
    if (r.portsCargo >= 800000000) return "gateway";
    if (r.portsCargo >= 300000000) return "regional";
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
      "、第一產業 " + (r.agri != null ? r.agri.toFixed(1) + "%" : "—") +
      "、第三產業 " + (r.svc != null ? r.svc.toFixed(1) + "%" : "—");
    portValues[r.id] = portClass(r);
    portNotes[r.id] = r.portsCargo > 0
      ? (r.name + " 已列港貨運約 " + Math.round(r.portsCargo / 1e8) / 10 + " 億公噸（2024）")
      : (r.name + " 本圖無已列港貨運（內陸或未列），記為 0。");
  });

  P.issues = {
    label: "議題",
    items: [
      {
        id: "issue-people",
        label: "人住在哪裡",
        glyph: "人",
        color: "#6b3e14",
        question: "人口是不是幾乎都在東部沿海？",
        lead: "廣東年末人口約 1.28 億，居各省之首；山東、河南亦近億。西部如西藏、青海人口少、密度極低。",
        points: [
          "密度＝年末人口÷通行陸地面積，是本圖計算，不是年鑑已刊欄。",
          "全國人口欄含現役軍人；分省加總會少一截，不是把臺港澳併進來。",
          "不要把面積大的新疆、西藏、內蒙古讀成「沒有經濟」——先看人均與產業構成。"
        ],
        status: "已用表2-5 人口與通行面積",
        metric: {
          id: "issue-people-class",
          label: "人口密度讀圖",
          categories: [
            { id: "crowded", label: "特密（≥ 500 人/km²）", color: "#6b3e14" },
            { id: "urban", label: "較密（200–499）", color: "#a66c2e" },
            { id: "mid", label: "中等（80–199）", color: "#c9965a" },
            { id: "sparse", label: "較疏（< 80）", color: "#e0c49a" }
          ],
          values: densValues,
          legend: "門檻是本圖讀圖用，不是官方城市化分區。"
        },
        regionNotes: densNotes,
        sources: ["pop-csy2025-2-5", "area-public"],
        layers: []
      },
      {
        id: "issue-industry",
        label: "產業角色",
        glyph: "工",
        color: "#A86A3C",
        question: "哪些省工業比重特別高？",
        lead: "工業比重（工業增加值／地區 GDP）在山西、福建、江蘇、陝西等相對突出；北京、上海則第三產業占絕對多數。",
        points: [
          "工業比重不含建築業；建築業另有色階。",
          "第一產業比重高的省（如海南、黑龍江、廣西）農業色階會較深，但不代表穀物產量最大。",
          "門檻是本圖讀圖用，不是官方產業分區。"
        ],
        status: "已用表3-9 行業增加值與構成",
        metric: {
          id: "issue-industry-class",
          label: "產業角色讀圖",
          categories: [
            { id: "factory", label: "工業偏重（工業 ≥ 30%）", color: "#6B3E1E" },
            { id: "mixed", label: "工業中等（20–29%）", color: "#A86A3C" },
            { id: "agri", label: "農業比重偏高（第一產業 ≥ 12% 且工業 < 30%）", color: "#3e8f4a" },
            { id: "service", label: "服務業為主", color: "#4f7fa0" }
          ],
          values: indValues,
          legend: "依表3-9 工業比重與第一產業構成分類。"
        },
        regionNotes: indNotes,
        sources: ["grp-csy2025-3-9"],
        layers: []
      },
      {
        id: "issue-ports",
        label: "貨從哪裡走",
        glyph: "港",
        color: "#0072B2",
        question: "海運門戶集中在哪些省？",
        lead: "寧波舟山、唐山、上海、青島、廣州等港貨運量居前；浙江、河北、山東、廣東沿海省份合計突出。",
        points: [
          "數字是交通運輸部 2024 年港口貨物吞吐量；本圖只加總已列港。",
          "內陸省記 0，不是無資料。",
          "全國港口總吞吐量遠大於本圖已列港加總，差額在未列港與內河港。"
        ],
        status: "已用交通運輸部 2024 年吞吐量",
        metric: {
          id: "issue-ports-class",
          label: "港口角色讀圖",
          categories: [
            { id: "gateway", label: "門戶級（省內已列港 ≥ 8 億公噸）", color: "#024e7a" },
            { id: "regional", label: "區域級（≥ 3 億公噸）", color: "#0072B2" },
            { id: "local", label: "有已列港（> 0）", color: "#8ec6e6" },
            { id: "inland", label: "本圖無已列港（0）", color: "#d8d2c8" }
          ],
          values: portValues,
          legend: "依本圖已列港加總分類，不是港口行政等級。"
        },
        regionNotes: portNotes,
        sources: ["ports-mot-2024"],
        layers: ["ports"]
      }
    ]
  };
})(window.MapKitPlace = window.MapKitPlace || {});
