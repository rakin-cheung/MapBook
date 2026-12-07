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
    if (r.mfg >= 25) return "factory";
    if (r.mfg >= 18) return "mixed";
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
      blurb: "人口高度集中在北萊茵－西伐利亞、巴伐利亞與巴登－符騰堡；柏林、漢堡、不來梅是邦級城市州。",
      classes: densMap,
      legend: [
        { id: "crowded", label: "極密（≥1000 人/km²）", color: "#6b3e14" },
        { id: "urban", label: "偏密（400–999）", color: "#a66c2e" },
        { id: "mid", label: "中等（150–399）", color: "#c9965a" },
        { id: "sparse", label: "較疏（<150）", color: "#e0c49a" }
      ]
    },
    {
      id: "industry-belt",
      label: "工業帶在哪",
      colorView: "mfg",
      blurb: "工業（B–E）占附加價值較高的是巴登－符騰堡、巴伐利亞、圖林根與下薩克森；柏林與漢堡以服務為主。",
      classes: indMap,
      legend: [
        { id: "factory", label: "工業比重 ≥25%", color: "#6B3E1E" },
        { id: "mixed", label: "18–24.9%", color: "#A86A3C" },
        { id: "service", label: "<18%", color: "#E0C4A8" }
      ]
    },
    {
      id: "sea-gate",
      label: "海運門戶",
      colorView: "portsCargo",
      layers: ["ports"],
      blurb: "本圖已列四大港：漢堡、不來梅哈芬、威廉港、羅斯托克。其餘海港噸數在全國 274 Mt 內，本版未逐港標。",
      classes: portMap,
      legend: [
        { id: "gateway", label: "已列門戶港邦", color: "#024e7a" },
        { id: "coastal", label: "已列其他海港邦", color: "#3d9ad1" },
        { id: "inland", label: "無已列海港", color: "#d0d7de" }
      ]
    }
  ]};
})(window.MapKitPlace = window.MapKitPlace || {});