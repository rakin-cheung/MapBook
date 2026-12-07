/* 議題：以問題為主的讀圖視角。 */
(function (P) {
  "use strict";
  var regions = (P.indicators && P.indicators.regions) || [];
  function densClass(d) {
    if (d == null) return "na";
    if (d >= 800) return "crowded";
    if (d >= 300) return "urban";
    if (d >= 100) return "mid";
    return "sparse";
  }
  function indClass(r) {
    if (r.mfg == null) return "na";
    if (r.mfg >= 25) return "factory";
    if (r.agri != null && r.agri >= 20 && r.mfg < 25) return "agri";
    if (r.mfg >= 15) return "mixed";
    return "service";
  }
  function portClass(r) {
    if (r.portsCargo == null) return "na";
    if (r.portsCargo >= 100000000) return "gateway";
    if (r.portsCargo >= 40000000) return "regional";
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
      "、市場服務 " + (r.svc != null ? r.svc.toFixed(1) + "%" : "—");
    portValues[r.id] = portClass(r);
    portNotes[r.id] = r.portsCargo > 0
      ? (r.name + " 主要港貨運約 " + Math.round(r.portsCargo / 1e6) + " Mt（2023-24）")
      : (r.name + " 本圖無主要港貨運，記為 0。");
  });
  P.issues = {
    label: "議題",
    items: [
      {
        id: "issue-people", label: "人住在哪裡", glyph: "人", color: "#6b3e14",
        question: "人口是不是幾乎都在北方邦與比哈爾？",
        lead: "北方邦推估人口約 2.39 億，遠高於其他邦；比哈爾、馬哈拉施特拉也超過 1.2 億。德里面積小、密度極高。",
        points: [
          "密度＝推估人口÷官方面積，是本圖計算。",
          "拉達克、錫金、安達曼人口少，但不要把面積大的拉賈斯坦讀成「沒有人」。",
          "這是 2024 推估，不是新普查。"
        ],
        status: "已用推估人口與官方面積",
        metric: {
          id: "issue-people-class", label: "人口密度讀圖",
          categories: [
            { id: "crowded", label: "特密（≥ 800 人/km²）", color: "#6b3e14" },
            { id: "urban", label: "較密（300–799）", color: "#a66c2e" },
            { id: "mid", label: "中等（100–299）", color: "#c9965a" },
            { id: "sparse", label: "較疏（< 100）", color: "#e0c49a" }
          ],
          values: densValues,
          legend: "門檻是本圖讀圖用，不是官方城市化分區。"
        },
        regionNotes: densNotes,
        sources: ["pop-mohfw-2024", "area-official"],
        layers: []
      },
      {
        id: "issue-industry", label: "產業角色", glyph: "工", color: "#A86A3C",
        question: "哪些邦工業比重特別高？",
        lead: "古吉拉特、喜馬偕爾、果阿等工業（採礦＋製造＋電氣）占 NSVA 比重相對高；德里、昌迪加爾等服務導向明顯。",
        points: [
          "比重是 NSVA，不是就業人數。",
          "古吉拉特缺 2023-24 GSDP，但仍有 NSVA 比重可讀。",
          "農業比重高的邦（如中央邦、安得拉）不代表沒有工業，只是農業仍占附加價值較大。"
        ],
        status: "已用 NSO NSVA 2023-24",
        metric: {
          id: "issue-industry-class", label: "產業讀圖",
          categories: [
            { id: "factory", label: "工業導向（工業 ≥ 25%）", color: "#6B3E1E" },
            { id: "mixed", label: "工業中等（15–24%）", color: "#C48A58" },
            { id: "agri", label: "農業相對突出（農業 ≥ 20% 且工業 < 25%）", color: "#3e8f4a" },
            { id: "service", label: "服務導向", color: "#4f7fa0" },
            { id: "na", label: "無資料", color: "#ccc4b8" }
          ],
          values: indValues,
          legend: "門檻是本圖讀圖用。"
        },
        regionNotes: indNotes,
        sources: ["nsva-nso"],
        layers: []
      },
      {
        id: "issue-ports", label: "貨從哪走", glyph: "港", color: "#0072B2",
        question: "海運是不是集中在東岸的帕拉迪普與西岸的坎德拉？",
        lead: "2023-24 主要港貨運最高是帕拉迪普與丁達亞爾（坎德拉），其次 JNPA、維沙卡帕特南與孟買。",
        points: [
          "只列 12 個主要港；非主要港未入圖。",
          "內陸邦貨運為 0，不是無資料。",
          "全國主要港合計約 8.18 億公噸，不攤進各邦以外的數字。"
        ],
        status: "已用 MoPSW 2023-24 進階估計",
        metric: {
          id: "issue-ports-class", label: "港口讀圖",
          categories: [
            { id: "gateway", label: "門戶（≥ 1 億公噸）", color: "#024e7a" },
            { id: "regional", label: "區域（4,000 萬–1 億）", color: "#0072B2" },
            { id: "local", label: "其他已列主要港", color: "#8ec6e6" },
            { id: "inland", label: "本圖無主要港（0）", color: "#d8d2c8" }
          ],
          values: portValues,
          legend: "門檻是本圖讀圖用。"
        },
        regionNotes: portNotes,
        sources: ["ports-mopsw-202324"],
        layers: ["ports"]
      }
    ]
  };
})(window.MapKitPlace = window.MapKitPlace || {});
