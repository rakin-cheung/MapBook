/* 議題：以問題為主的讀圖視角。 */
(function (P) {
  "use strict";
  var regions = (P.indicators && P.indicators.regions) || [];

  function densClass(d) {
    if (d == null) return "na";
    if (d >= 300) return "crowded";
    if (d >= 100) return "urban";
    if (d >= 50) return "mid";
    return "sparse";
  }
  function portClass(r) {
    if (r.portsCargo == null) return "na";
    if (r.portsCargo >= 40000000) return "gateway";
    if (r.portsCargo > 0) return "coastal";
    return "inland";
  }
  function gdpClass(r) {
    if (r.grdp == null) return "na";
    if (r.grdp >= 1000000) return "mega";
    if (r.grdp >= 300000) return "large";
    if (r.grdp >= 100000) return "mid";
    return "small";
  }

  var densMap = {}, portMap = {}, gdpMap = {};
  regions.forEach(function (r) {
    densMap[r.id] = densClass(r.density);
    portMap[r.id] = portClass(r);
    gdpMap[r.id] = gdpClass(r);
  });

  P.issues = { items: [
    {
      id: "where-people",
      label: "人在哪",
      blurb: "人口與密度：伊斯坦堡、安卡拉、伊茲密爾、布爾薩最集中；東部多省較疏。",
      colorView: "pop",
      classes: {
        crowded: { label: "高密度（≥300）", color: "#a66c2e" },
        urban: { label: "偏密（100–300）", color: "#c9965a" },
        mid: { label: "中等（50–100）", color: "#e0c49a" },
        sparse: { label: "較疏（<50）", color: "#f3e6c8" },
        na: { label: "無資料", color: "#ddd" }
      },
      regionClass: densMap,
      layers: []
    },
    {
      id: "where-money",
      label: "產值在哪",
      blurb: "省 GDP：伊斯坦堡一省約占全國三成；安卡拉、伊茲密爾、科賈埃利、布爾薩居前。",
      colorView: "grdp",
      classes: {
        mega: { label: "≥1 兆里拉", color: "#1a4060" },
        large: { label: "3–10 千億", color: "#3a6f9a" },
        mid: { label: "1–3 千億", color: "#6f9fc4" },
        small: { label: "<1 千億", color: "#b7cfe3" },
        na: { label: "無資料", color: "#ddd" }
      },
      regionClass: gdpMap,
      layers: []
    },
    {
      id: "where-ports",
      label: "貨從哪走",
      blurb: "已列港務局：阿利亞加、科賈埃利、伊斯肯德倫、泰基爾達、傑伊漢、梅爾辛等。全國 531.7 Mt 差額未攤。",
      colorView: "portsCargo",
      classes: {
        gateway: { label: "大型港務局（≥40 Mt）", color: "#024e7a" },
        coastal: { label: "已列港務局", color: "#3d9ad1" },
        inland: { label: "無已列港", color: "#dce6ee" },
        na: { label: "無資料", color: "#ddd" }
      },
      regionClass: portMap,
      layers: ["ports", "roads", "railways"]
    }
  ]};
})(window.MapKitPlace = window.MapKitPlace || {});
