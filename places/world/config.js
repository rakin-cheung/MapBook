/* 世界地圖：整個專案的起點。它是一個一般的地方包，用 js/map-kit.js 畫，
   另外打開了引擎的「地圖集」選項（ui、maxZoom、regions[].place、points／graticule／labels 圖層）。
   規則見 docs/agents/playbook-world.md；做虛構世界的總地圖時照該文〈做一個虛構世界的總地圖〉。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "world",
  "catalog": {
    "group": "world",
    "order": 10,
    "name": "世界地圖",
    "sub": "總地圖",
    "desc": "全世界國界與各國人口、經濟、產業、農糧與資源、物流與港口，可以看 2010–2025 每一年和近 5 年的變化。有詳細地圖的國家可以直接飛進去，看完再飛回來。",
    "tags": [
      "人口",
      "GDP",
      "產業",
      "農糧與資源",
      "物流與港口",
      "歷年變化"
    ]
  },
  "title": "世界地圖",
  "name": { "zhHant": "全世界", "native": "World" },
  "lang": "zh-Hant",
  "projection": {
    "type": "equirectangular",
    "standardParallel": 35,
    "lonMin": -180, "lonMax": 180,
    "latMin": -58, "latMax": 84,
    "pad": [36, 28, 36, 48],
    "innerWidth": 1100
  },
  "parent": { "page": "index", "label": "地圖目錄" },
  "maxZoom": 40,
  "outPad": 1.3,
  "ui": { "camera": "fly", "rail": true, "layerBar": true, "search": true, "exportImage": true, "fitClear": true },
  "graticule": { "step": 30 },
  "theme": { "realm": "#2f4a55", "labelScale": 1.45, "iconScale": 1.2 },
  "summaryLabel": "世界摘要",
  "layers": [
    { "id": "detail", "label": "詳細地圖", "type": "points", "source": "detail", "on": true,
      "legend": "有詳細地圖的國家（點國家兩下飛過去）",
      "style": { "shape": "star", "color": "#f3c969", "edge": "#2a1a08", "size": 1.05, "label": false } },
    { "id": "capitals", "label": "首都", "type": "points", "source": "capitals",
      "legend": "首都（世界銀行國家資料）",
      "style": { "shape": "circle", "color": "#fff3d6", "ring": "#e6c17a", "edge": "#2a1a08", "size": 0.62, "labelMinZoom": 3, "fontSize": 8.5 } },
    { "id": "labels", "label": "國名", "type": "labels", "on": true, "color": "#f4eee3" },
    { "id": "grid", "label": "經緯網", "type": "graticule", "on": true, "color": "#8fb3ba" }
  ],
  "modes": [
    { "id": "people", "label": "人口", "colorView": "pop", "layers": ["detail", "labels", "grid"] },
    { "id": "economy", "label": "經濟規模", "colorView": "gdp", "layers": ["detail", "labels", "grid"] },
    { "id": "income", "label": "人均所得", "colorView": "gdppc", "layers": ["detail", "labels", "grid"] },
    { "id": "industry", "label": "產業", "colorView": "indShare", "layers": ["detail", "labels", "grid"] },
    { "id": "farm", "label": "農糧與資源", "colorView": "agrShare", "layers": ["detail", "labels", "grid"] },
    { "id": "logistics", "label": "物流與港口", "colorView": "teu", "layers": ["detail", "labels", "grid"] },
    { "id": "density", "label": "人口密度", "colorView": "density", "layers": ["detail", "labels", "grid"] },
    { "id": "regions", "label": "世界分區", "colorView": "wbRegion", "layers": ["detail", "labels", "grid"] },
    { "id": "groups", "label": "所得分組", "colorView": "income", "layers": ["detail", "labels", "grid"] }
  ],
  "timeline": { "span": 5 },
  "yearNote": "多數指標到 2025 年；歷年 2010–2025（世界銀行 WDI）",
  "takeaway": {
    "lead": "從這裡開始：",
    "text": "點一下國家看數字，再點一下飛過去。有金色星號的 6 個國家與地區有詳細地圖，卡片上可以直接飛進去，每張詳細地圖頂部都有「世界地圖」可以飛回來。"
  },
  "intro": [
    "操作：滾輪縮放、拖動移動；右側細工具列可以找國家、匯出圖片、複製這個畫面的連結。鍵盤：方向鍵或 WASD 飛行，Q／E 升降，0 回全圖，/ 找國家。",
    "時間：底部時間軸拖動看某一年，▶ 一年一年播放；「變化」讓地圖改看近 5 年的增減。卡片上的小折線是歷年走勢，圓點是現在看的年份。"
  ],
  "credits": ["國界 Natural Earth（公有領域）", "數字 World Bank WDI（CC BY 4.0）"],
  "limitations": [
    "世界銀行沒有臺灣；臺灣的數字直接取自臺灣地方包的官方資料（內政部、主計總處）。臺灣人口是戶籍登記人口，世界銀行是年中常住人口估計，口徑不同。",
    "西撒哈拉、福克蘭群島、法屬南部領地、北賽普勒斯、索馬利蘭在世界銀行沒有資料，畫成「無資料」。",
    "1:110m 國界很粗，小國與島國沒有面；香港、新加坡用小圓示意位置，不是邊界。南極洲不畫。",
    "國界依 Natural Earth 的實際控制線畫法，不代表任何政治立場。",
    "GDP 與人均 GDP 為現價美元（名目），未經購買力平價調整，也沒有扣除物價；歷年成長包含物價與匯率變動。各國最近一年有值的資料年份不同，卡片上逐項標示，比最新年份舊 3 年以上的數字變淡。",
    "產業、農糧與資源、物流與港口用世界銀行的跨國指標：工業、製造業、農林漁占 GDP，耕地占陸地，自然資源租金占 GDP，港口貨櫃吞吐量，物流績效指數。臺灣在世界銀行沒有這些數字，臺灣地方包也沒有同口徑的值（地方包是就業人口占比，不是附加價值占比），所以畫成無資料。",
    "貨櫃吞吐量只算港口；內陸國沒有港口，畫成無資料，不是零。物流績效指數是調查，約每 2–5 年一次，其他年份沒有數字。",
    "時間軸：拖動看某一年；「最新」是每國自己最新一年的數字。顏色分級各年共用，可以跨年比較。「變化」是近 5 年平均每年成長（占比與指數是增減）；中間有缺年時取 5 年內最早有值的一年。臺灣沒有歷年數列。",
    "等距圓柱投影（標準緯線 35°）：高緯度面積被放大，格陵蘭、俄羅斯看起來比實際大。"
  ]
};
