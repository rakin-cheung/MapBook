/* 議題：以問題為主的讀圖視角。 */
(function (P) {
  "use strict";
  var regions = (P.indicators && P.indicators.regions) || [];

  function densClass(d) {
    if (d == null) return "na";
    if (d >= 400) return "crowded";
    if (d >= 100) return "urban";
    if (d >= 20) return "mid";
    return "sparse";
  }
  function indClass(r) {
    if (r.mfg == null) return "na";
    if (r.mfg >= 14) return "factory";
    if (r.agri != null && r.agri >= 2.5 && r.mfg < 14) return "agri";
    if (r.mfg >= 9) return "mixed";
    return "service";
  }
  function portClass(r) {
    if (r.portsCargo == null) return "na";
    if (r.portsCargo >= 150000000) return "gateway";
    if (r.portsCargo >= 50000000) return "regional";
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
    indNotes[r.id] = r.name + " 製造 " + (r.mfg != null ? r.mfg.toFixed(1) + "%" : "—") +
      "、農業 " + (r.agri != null ? r.agri.toFixed(1) + "%" : "—") +
      "、民間服務 " + (r.svc != null ? r.svc.toFixed(1) + "%" : "—");
    portValues[r.id] = portClass(r);
    portNotes[r.id] = r.portsCargo > 0
      ? (r.name + " 已列港貨運約 " + Math.round(r.portsCargo / 1e6) + " 百萬短噸（2023）")
      : (r.name + " 本圖無已列 Top25 港貨運（內陸或未列港），記為 0。");
  });

  P.issues = {
    label: "議題",
    items: [
      {
        id: "issue-people",
        label: "人住在哪裡",
        glyph: "人",
        color: "#6b3e14",
        question: "人口是不是幾乎都在東西兩岸與南部？",
        lead: "加利福尼亞、德克薩斯、佛羅里達、紐約人口最多；山區與大平原諸州面積大、密度低。華盛頓特區面積小，密度最高。",
        points: [
          "密度＝居民人口÷州界面積，是本圖計算。",
          "阿拉斯加、懷俄明、蒙大拿等地廣人稀。",
          "本圖不含波多黎各與海外領土人口。"
        ],
        status: "已用 Census 2024 居民人口與 CB 面積",
        metric: {
          id: "issue-people-class",
          label: "人口密度讀圖",
          categories: [
            { id: "crowded", label: "特密（≥ 400 人/km²）", color: "#6b3e14" },
            { id: "urban", label: "較密（100–399）", color: "#a66c2e" },
            { id: "mid", label: "中等（20–99）", color: "#c9965a" },
            { id: "sparse", label: "較疏（< 20）", color: "#e0c49a" }
          ],
          values: densValues,
          legend: "門檻是本圖讀圖用，不是官方城市化分區。"
        },
        regionNotes: densNotes,
        sources: ["pop-census-2024", "geom-census-cb2024"],
        layers: []
      },
      {
        id: "issue-industry",
        label: "產業角色",
        glyph: "工",
        color: "#A86A3C",
        question: "製造業在哪裡比較重？服務又集中在哪？",
        lead: "製造業比重相對高的多在中西部與南部部分州；紐約、加州製造業比重不高但 GDP 規模大——金融、科技與專業服務體量大。",
        points: [
          "華盛頓特區製造業極低，政府比重高。",
          "農業占 GDP 仍低，大平原部分州相對突出。",
          "這是 GDP 比重，不是就業人數，也不是分州穀物公噸產量。"
        ],
        status: "已用 BEA SAGDP2 2024",
        metric: {
          id: "issue-industry-class",
          label: "產業讀圖",
          categories: [
            { id: "factory", label: "製造較重（製造 ≥ 14%）", color: "#A86A3C" },
            { id: "mixed", label: "製造中等（9–13.9%）", color: "#C48A58" },
            { id: "agri", label: "農業相對突出（農業 ≥ 2.5% 且製造 < 14%）", color: "#5f9a5a" },
            { id: "service", label: "服務為主", color: "#4f7fa0" }
          ],
          values: indValues,
          legend: "依 2024 年 GDP 比重。門檻是本圖讀圖用。"
        },
        regionNotes: indNotes,
        sources: ["gdp-bea-sagdp2-2024"],
        layers: []
      },
      {
        id: "issue-ports",
        label: "海運門戶",
        glyph: "港",
        color: "#0072B2",
        question: "貨主要從哪個海岸進出？",
        lead: "門戶在墨西哥灣（休士頓、南路易安那、科珀斯克里斯蒂）與紐約／紐澤西；西岸有長灘與洛杉磯。許多內陸州本圖無已列 Top25 港。",
        points: [
          "Top25 合計約 18.7 億短噸（2023，BTS／USACE）。",
          "內陸州記 0，不是無資料。",
          "海外領土港口不入本圖。"
        ],
        status: "已用 BTS／USACE 2023 Top25",
        metric: {
          id: "issue-ports-class",
          label: "海運讀圖",
          categories: [
            { id: "gateway", label: "門戶州（≥ 1.5 億短噸）", color: "#024e7a" },
            { id: "regional", label: "區域海運（5,000 萬–1.5 億）", color: "#0072B2" },
            { id: "local", label: "有已列港（< 5,000 萬）", color: "#8ec6e6" },
            { id: "inland", label: "無已列 Top25 港（0）", color: "#d8d0c4" }
          ],
          values: portValues,
          legend: "依州內已列 Top25 港 2023 年合計。門檻是本圖讀圖用。"
        },
        regionNotes: portNotes,
        sources: ["ports-bts-usace-2023"],
        layers: ["ports"]
      }
    ]
  };
})(window.MapKitPlace = window.MapKitPlace || {});
