/* 議題：以問題為主的讀圖視角。 */
(function (P) {
  "use strict";
  var regions = (P.indicators && P.indicators.regions) || [];

  function densClass(d) {
    if (d == null) return "na";
    if (d >= 300) return "crowded";
    if (d >= 150) return "urban";
    if (d >= 80) return "mid";
    return "sparse";
  }
  function indClass(r) {
    if (r.mfg == null) return "na";
    if (r.mfg >= 22) return "factory";
    if (r.mfg >= 12) return "mixed";
    return "service";
  }
  function portClass(r) {
    if (r.portsCargo == null) return "na";
    if (r.portsCargo >= 50000000) return "gateway";
    if (r.portsCargo > 0) return "coastal";
    return "inland";
  }

  var densMap = {}, indMap = {}, portMap = {};
  regions.forEach(function (r) {
    densMap[r.id] = densClass(r.density);
    indMap[r.id] = indClass(r);
    portMap[r.id] = portClass(r);
  });

  P.issues = { items: [
    {
      id: "where-people",
      label: "人住在哪",
      colorView: "pop",
      blurb: "人口高度集中在安達魯西亞、加泰隆尼亞、馬德里與巴倫西亞；內陸高原與拉里奧哈人口密度較低。",
      classes: densMap,
      legend: [
        { id: "crowded", label: "偏密（≥300 人/km²）", color: "#6b3e14" },
        { id: "urban", label: "中上（150–299）", color: "#a66c2e" },
        { id: "mid", label: "中等（80–149）", color: "#c9965a" },
        { id: "sparse", label: "較疏（<80）", color: "#e0c49a" }
      ]
    },
    {
      id: "industry-belt",
      label: "工業帶在哪",
      colorView: "mfg",
      blurb: "工業占附加價值較高的是納瓦拉、拉里奧哈、巴斯克與亞拉岡；馬德里、巴里阿里與加那利以服務為主。",
      classes: indMap,
      legend: [
        { id: "factory", label: "工業比重 ≥22%", color: "#6B3E1E" },
        { id: "mixed", label: "12–21.9%", color: "#A86A3C" },
        { id: "service", label: "<12%", color: "#E0C4A8" }
      ]
    },
    {
      id: "sea-gate",
      label: "海運門戶",
      colorView: "portsCargo",
      layers: ["ports"],
      blurb: "本圖已列十五港：阿爾赫西拉斯灣、巴倫西亞、巴塞隆納、卡塔赫納、畢爾包、塔拉戈納、拉斯帕爾馬斯、韋爾瓦等。其餘國家級港噸數在全國 557.8 Mt 內，本版未逐港標。",
      classes: portMap,
      legend: [
        { id: "gateway", label: "已列門戶港自治區", color: "#024e7a" },
        { id: "coastal", label: "已列其他海港單位", color: "#3d9ad1" },
        { id: "inland", label: "無已列海港", color: "#d0d7de" }
      ]
    }
  ]};
})(window.MapKitPlace = window.MapKitPlace || {});
