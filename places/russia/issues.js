/* 議題：以問題為主的讀圖視角。 */
(function (P) {
  "use strict";
  var regions = (P.indicators && P.indicators.regions) || [];

  function densClass(d) {
    if (d == null) return "na";
    if (d >= 1000) return "crowded";
    if (d >= 100) return "urban";
    if (d >= 20) return "mid";
    return "sparse";
  }
  function indClass(r) {
    if (r.mfg == null) return "na";
    if (r.mfg >= 35) return "factory";
    if (r.mfg >= 20) return "mixed";
    return "service";
  }
  function statusClass(r) {
    if (r.disputed) return "disputed";
    if (r.id === "KGD") return "exclave";
    return "core";
  }

  var densMap = {}, indMap = {}, stMap = {};
  regions.forEach(function (r) {
    densMap[r.id] = densClass(r.density);
    indMap[r.id] = indClass(r);
    stMap[r.id] = statusClass(r);
  });

  P.issues = { items: [
    {
      id: "density",
      label: "哪裡人多？",
      colorView: "pop",
      categories: densMap,
      legend: [
        { id: "crowded", label: "≥1000 人/km²", color: "#6b3e14" },
        { id: "urban", label: "100–999", color: "#a66c2e" },
        { id: "mid", label: "20–99", color: "#c9965a" },
        { id: "sparse", label: "<20", color: "#e0c49a" }
      ],
      blurb: "人口密度由官方人口÷面積算出。遠東與北極主體極疏；莫斯科市極密。"
    },
    {
      id: "industry",
      label: "工業還是服務？",
      colorView: "mfg",
      categories: indMap,
      legend: [
        { id: "factory", label: "工業比重 ≥35%", color: "#6B3E1E" },
        { id: "mixed", label: "20–34%", color: "#C48A58" },
        { id: "service", label: "<20%", color: "#E0C4A8" }
      ],
      blurb: "工業比重是 B–E 占 GRP。資源型主體工業／採礦高；首都圈服務業高。"
    },
    {
      id: "status",
      label: "飛地與爭議區",
      colorView: "pop",
      categories: stMap,
      legend: [
        { id: "exclave", label: "加里寧格勒飛地", color: "#3d7ea6" },
        { id: "disputed", label: "爭議區（克里米亞／塞瓦斯托波爾）", color: "#a63d3d" },
        { id: "core", label: "其他本圖主體", color: "#d4c4a8" }
      ],
      blurb: "加里寧格勒維持真實經緯，無陸橋。克里米亞與塞瓦斯托波爾有 Rosstat 帳戶但國際地位爭議。頓涅茨克等四區不入圖。"
    }
  ]};
})(window.MapKitPlace = window.MapKitPlace || {});
