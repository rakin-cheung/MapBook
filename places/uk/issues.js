/* 議題：以問題為主的讀圖視角。 */
(function (P) {
  "use strict";
  var regions = (P.indicators && P.indicators.regions) || [];

  function densClass(d) {
    if (d == null) return "na";
    if (d >= 1000) return "crowded";
    if (d >= 400) return "urban";
    if (d >= 150) return "mid";
    return "sparse";
  }
  function indClass(r) {
    if (r.mfg == null) return "na";
    if (r.mfg >= 12) return "factory";
    if (r.agri != null && r.agri >= 1.5 && r.mfg < 12) return "agri";
    if (r.mfg >= 8) return "mixed";
    return "service";
  }
  function portClass(r) {
    if (r.portsCargo == null) return "na";
    if (r.portsCargo >= 40000000) return "gateway";
    if (r.portsCargo >= 15000000) return "regional";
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
      "、市場服務 " + (r.svc != null ? r.svc.toFixed(1) + "%" : "—");
    portValues[r.id] = portClass(r);
    portNotes[r.id] = r.portsCargo > 0
      ? (r.name + " 已列港貨運約 " + Math.round(r.portsCargo / 1e6) + " Mt（2024）")
      : (r.name + " 本圖無已列海港貨運（內陸或未列港），記為 0。");
  });

  P.issues = {
    label: "議題",
    items: [
      {
        id: "issue-people",
        label: "人住在哪裡",
        glyph: "人",
        color: "#6b3e14",
        question: "人口是不是幾乎都在倫敦與東南？",
        lead: "倫敦約 909 萬、東南約 964 萬，兩區合占本圖約 27%；密度上倫敦遠高於其他區。蘇格蘭、威爾斯面積大，密度明顯較低。",
        points: [
          "密度＝居民人口÷ITL1 界線面積，是本圖計算。",
          "東南人口最多，但面積也大，密度不及倫敦。",
          "北愛爾蘭人口最少；蘇格蘭人口中等但陸域最廣。"
        ],
        status: "已用 ONS 2024 居民人口與 ITL1 面積",
        metric: {
          id: "issue-people-class",
          label: "人口密度讀圖",
          categories: [
            { id: "crowded", label: "特密（≥ 1,000 人/km²）", color: "#6b3e14" },
            { id: "urban", label: "較密（400–999）", color: "#a66c2e" },
            { id: "mid", label: "中等（150–399）", color: "#c9965a" },
            { id: "sparse", label: "較疏（< 150）", color: "#e0c49a" }
          ],
          values: densValues,
          legend: "門檻是本圖讀圖用，不是官方城市化分區。"
        },
        regionNotes: densNotes,
        sources: ["pop-ons-gdp-table6", "geom-ons-itl1"],
        layers: []
      },
      {
        id: "issue-industry",
        label: "產業角色",
        glyph: "工",
        color: "#A86A3C",
        question: "製造業在哪裡比較重？服務又集中在哪？",
        lead: "製造業比重相對高的多在威爾斯、東米德蘭茲與英格蘭北部；倫敦製造業很低，市場服務占比最高。",
        points: [
          "倫敦製造業約 2%，但 GDP 規模全國最大——金融與專業服務體量大。",
          "農業占 GVA 仍低，北愛爾蘭、蘇格蘭、西南相對突出。",
          "這是 GVA 比重，不是就業人數，也不是分區穀物公噸產量。"
        ],
        status: "已用 ONS 2024 GVA by industry",
        metric: {
          id: "issue-industry-class",
          label: "產業讀圖",
          categories: [
            { id: "factory", label: "製造較重（製造 ≥ 12%）", color: "#A86A3C" },
            { id: "mixed", label: "製造中等（8–11.9%）", color: "#C48A58" },
            { id: "agri", label: "農業相對突出（農業 ≥ 1.5% 且製造 < 12%）", color: "#5f9a5a" },
            { id: "service", label: "服務為主", color: "#4f7fa0" }
          ],
          values: indValues,
          legend: "依 2024 年 GVA 比重。門檻是本圖讀圖用。"
        },
        regionNotes: indNotes,
        sources: ["gva-industry-2024"],
        layers: []
      },
      {
        id: "issue-ports",
        label: "海運門戶",
        glyph: "港",
        color: "#0072B2",
        question: "貨主要從哪個海岸進出？",
        lead: "門戶在倫敦（泰晤士）、亨伯（格里姆斯比與伊明赫姆）、南安普敦、米爾福德與利物浦。東米德蘭茲、西米德蘭茲本圖無已列海港。",
        points: [
          "全國主要港口 2024 年 421.0 Mt（DfT）；本圖已列港加總低於全國，因為只列 ≥ 500 萬公噸者。",
          "內陸區記 0，不是無資料。",
          "皇屬地與海外領土港口不入本圖。"
        ],
        status: "已用 DfT PORT0101 2024",
        metric: {
          id: "issue-ports-class",
          label: "海運讀圖",
          categories: [
            { id: "gateway", label: "門戶區（≥ 40 Mt）", color: "#024e7a" },
            { id: "regional", label: "區域海運（15–39 Mt）", color: "#0072B2" },
            { id: "local", label: "有已列港（< 15 Mt）", color: "#8ec6e6" },
            { id: "inland", label: "無已列海港（0）", color: "#d8d0c4" }
          ],
          values: portValues,
          legend: "依區內已列港 2024 年雙向合計。門檻是本圖讀圖用。"
        },
        regionNotes: portNotes,
        sources: ["ports-dft-2024"],
        layers: ["ports"]
      }
    ]
  };
})(window.MapKitPlace = window.MapKitPlace || {});
