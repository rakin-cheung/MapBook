/* 虛構世界範本：最小可運行的地方包（《進擊的巨人》帕拉迪島三重城牆）。複製整個資料夾開始新的虛構地圖。
   經緯度是虛構的「座標系」，只要在 projection 範圍內、彼此一致即可。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "demo-fantasy",
  "fictional": true,
  "catalog": {
    "group": "template",
    "order": 80,
    "name": "帕拉迪島・三重城牆",
    "sub": "最小範本",
    "desc": "《進擊的巨人》三重同心圓城牆世界（845 年瑪利亞之牆陷落後），依原著與公式書設定整理勢力、牆體半徑、環帶面積與陷落議題。",
    "tags": [
      "勢力",
      "城牆半徑",
      "環帶面積"
    ]
  },
  "title": "帕拉迪島・三重城牆（虛構範本）",
  "name": { "zhHant": "帕拉迪島", "native": "Paradis Island" },
  "lang": "zh-Hant",
  "projection": {
    "type": "equirectangular",
    "standardParallel": 45,
    "lonMin": 0, "lonMax": 13,
    "latMin": 40, "latMax": 50,
    "pad": [36, 28, 36, 48],
    "innerWidth": 700
  },
  "graticule": false,
  "theme": { "realm": "#6b3a2e" },
  "summaryLabel": "城牆王國摘要",
  "layers": [
    { "id": "ports", "label": "代表城鎮／要衝", "on": true, "btnIcon": "btn-layer-ports" },
    {
      "id": "walls", "label": "三重城牆", "type": "lines", "source": "contours", "clipToLand": false, "on": true,
      "legend": "三重城牆（瑪利亞 480 km、羅塞 380 km、席娜 250 km；牆高約 50 m，原著設定）",
      "style": { "color": "#5a4632", "halo": "#f3e6c8", "width": 1.8, "opacity": 0.9, "labelField": "name", "labelMinZoom": 1.0, "labelColor": "#3e2e1e" }
    }
  ],
  "modes": [
    { "id": "power", "label": "控制勢力", "colorView": "faction", "layers": ["ports", "walls"] },
    { "id": "radius", "label": "城牆半徑", "colorView": "radius_km", "layers": ["walls"] },
    { "id": "area", "label": "環帶面積", "colorView": "area_km2", "layers": ["walls"] },
    { "id": "role", "label": "區域機能", "colorView": "role", "layers": ["ports", "walls"] }
  ],
  "yearNote": "845 年瑪利亞之牆陷落後（原著設定）",
  "intro": [
    "本圖為《進擊的巨人》帕拉迪島「三重同心圓」城牆世界，時間點設於 845 年瑪利亞之牆陷落後。",
    "城牆半徑（席娜 250 km、羅塞 380 km、瑪利亞 480 km）、牆高（約 50 m）與 845 年勢力變化依原著及官方「現在可以公開的情報」；環帶面積由官方半徑幾何推算；地圖畫布座標與島嶼外輪廓為繪製用示意。"
  ],
  "credits": ["設定依據：《進擊的巨人》原著及官方設定集；環帶面積：依官方半徑幾何推算；畫布座標：繪製示意"]
};
