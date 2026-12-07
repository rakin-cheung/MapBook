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
    if (r.mfg >= 24) return "factory";
    if (r.mfg >= 15) return "mixed";
    return "service";
  }
  function portClass(r) {
    if (r.portsCargo == null) return "na";
    if (r.portsCargo >= 45000000) return "gateway";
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
      blurb: "人口高度集中在倫巴底、拉齊奧與坎帕尼亞；山谷與島嶼大區人口密度較低。",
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
      blurb: "工業占附加價值較高的是艾米利亞－羅馬涅、威尼托、馬爾凱與皮埃蒙特；拉齊奧、卡拉布里亞以服務為主。",
      classes: indMap,
      legend: [
        { id: "factory", label: "工業比重 ≥24%", color: "#6B3E1E" },
        { id: "mixed", label: "15–23.9%", color: "#A86A3C" },
        { id: "service", label: "<15%", color: "#E0C4A8" }
      ]
    },
    {
      id: "sea-gate",
      label: "海運門戶",
      colorView: "portsCargo",
      layers: ["ports"],
      blurb: "本圖已列八港：的里雅斯特、熱那亞、焦亞陶羅、卡利亞里－薩羅克、里窩那、拉文納、威尼斯、奧古斯塔。其餘海港噸數在全國 480.7 Mt 內，本版未逐港標。",
      classes: portMap,
      legend: [
        { id: "gateway", label: "已列門戶港大區", color: "#024e7a" },
        { id: "coastal", label: "已列其他海港大區", color: "#3d9ad1" },
        { id: "inland", label: "無已列海港", color: "#d0d7de" }
      ]
    }
  ]};
})(window.MapKitPlace = window.MapKitPlace || {});
