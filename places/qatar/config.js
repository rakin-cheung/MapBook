/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "qatar",
  "catalog": {
    "group": "middle-east",
    "order": 18,
    "name": "卡達",
    "sub": "8 市",
    "desc": "國家包：卡達八市。人口（2025）、全國 GDP（2024）、漁獲上岸（2024）、港口（部分）；鄰國為示意陸地。",
    "tags": [
      "人口",
      "漁獲",
      "物流與港口"
    ],
    "at": [
      51.25,
      25.35
    ]
  },
  "parent": {
    "page": "world",
    "id": "QAT",
    "label": "世界地圖"
  },
  "title": "卡達人口、漁獲與港口",
  "name": {
    "zhHant": "卡達",
    "native": "قطر",
    "en": "Qatar"
  },
  "lang": "zh-Hant",
  "outPad": 2.1,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 25.3,
    "lonMin": 50.55,
    "lonMax": 52.15,
    "latMin": 24.35,
    "latMax": 26.45,
    "pad": [
      28,
      24,
      28,
      40
    ],
    "innerWidth": 920
  },
  "summaryLabel": "全國摘要（本圖 8 市）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 50.55,
    "lonMax": 52.15,
    "latMin": 24.35,
    "latMax": 26.45,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "plate",
    "alt": "卡達標誌（字母板）",
    "source": "本圖在未確認國旗／國徽可再散布與敬語使用條件時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
    "license": "本圖製作",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "DA": {
      "src": "assets/crests/DA.svg",
      "kind": "plate",
      "alt": "杜哈標誌（字母板）",
      "source": "本圖在未取得可再散布的官方市徽時，以淺色方板加中文市名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "RA": {
      "src": "assets/crests/RA.svg",
      "kind": "plate",
      "alt": "阿爾拉揚標誌（字母板）",
      "source": "本圖在未取得可再散布的官方市徽時，以淺色方板加中文市名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WA": {
      "src": "assets/crests/WA.svg",
      "kind": "plate",
      "alt": "沃克拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方市徽時，以淺色方板加中文市名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "US": {
      "src": "assets/crests/US.svg",
      "kind": "plate",
      "alt": "烏姆薩拉勒標誌（字母板）",
      "source": "本圖在未取得可再散布的官方市徽時，以淺色方板加中文市名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "KH": {
      "src": "assets/crests/KH.svg",
      "kind": "plate",
      "alt": "豪爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方市徽時，以淺色方板加中文市名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MS": {
      "src": "assets/crests/MS.svg",
      "kind": "plate",
      "alt": "沙馬爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方市徽時，以淺色方板加中文市名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ZA": {
      "src": "assets/crests/ZA.svg",
      "kind": "plate",
      "alt": "達揚標誌（字母板）",
      "source": "本圖在未取得可再散布的官方市徽時，以淺色方板加中文市名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SH": {
      "src": "assets/crests/SH.svg",
      "kind": "plate",
      "alt": "沙哈尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方市徽時，以淺色方板加中文市名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    }
  },
  "intro": "八個市的人口、漁獲上岸與港口貨運（部分）。經濟不是市級 GDP：PSA 有全國產值，但沒有可再散布的完整市級地區產值或已公布市級家計所得表，因此不編造、不按人口分攤。",
  "modes": [
    {
      "id": "people",
      "label": "人口",
      "colorView": "pop",
      "layers": []
    },
    {
      "id": "economy",
      "label": "經濟規模（地區 GDP 待補）",
      "colorView": "grdp",
      "layers": []
    },
    {
      "id": "industry",
      "label": "產業結構",
      "colorView": "mfg",
      "layers": []
    },
    {
      "id": "agri",
      "label": "農糧／資源",
      "colorView": "fish",
      "layers": []
    },
    {
      "id": "logistics",
      "label": "物流與港口",
      "colorView": "portsCargo",
      "layers": [
        "ports",
        "airports",
        "roads"
      ]
    }
  ],
  "layers": [
    {
      "id": "labels",
      "type": "labels",
      "label": "名稱",
      "defaultOn": true,
      "color": "#3a3128"
    },
    {
      "id": "ports",
      "type": "points",
      "label": "港口",
      "source": "points",
      "defaultOn": false,
      "style": {
        "shape": "circle",
        "color": "#1f6f8b",
        "ring": "#fff",
        "edge": "#0e3d4d",
        "size": 7,
        "label": true,
        "labelMinZoom": 1.6,
        "fontSize": 11
      },
      "legend": "運費噸（2024 一般＋散雜；部分待補）"
    },
    {
      "id": "airports",
      "type": "points",
      "label": "機場",
      "source": "airports",
      "defaultOn": false,
      "style": {
        "shape": "square",
        "color": "#8a5a2b",
        "ring": "#fff",
        "edge": "#4a2e12",
        "size": 6,
        "label": true,
        "labelMinZoom": 1.8,
        "fontSize": 10
      },
      "legend": "哈馬德國際機場（旅客量待補）"
    },
    {
      "id": "roads",
      "type": "lines",
      "label": "幹道",
      "source": "roads",
      "defaultOn": false,
      "style": {
        "color": "#9a6b3f",
        "width": 1.6
      },
      "legend": "高速公路／主要幹道"
    },
    {
      "id": "graticule",
      "type": "graticule",
      "label": "經緯網",
      "defaultOn": false,
      "color": "rgba(80,70,60,0.25)"
    }
  ],
  "graticule": {
    "step": 0.5
  },
  "ui": {
    "camera": "fly",
    "rail": true,
    "layerBar": true,
    "search": true,
    "exportImage": true,
    "fitClear": true
  },
  "credits": "界線 OCHA COD-AB／HDX（非地籍）。人口 PSA 2025。全國 GDP PSA 2024。漁獲 PSA 2024。港口 Mwani 2024（轉引）。",
  "yearNote": "人口 2025；GDP 與港口 2024；漁獲上岸 2024。",
  "limitations": [
    "本圖 8 市對齊 PSA 人口／勞動力市表與 ISO 3166-2:QA（含沙哈尼亞）。界線取 OCHA COD-AB／HDX，不是官方地籍。",
    "半島與窗內島嶼按真實座標入圖，沒有插圖或陸橋。",
    "相連陸地（沙烏地、巴林、阿聯酋等）為示意，不可選、不著色、不計入卡達統計。",
    "PSA 有全國名目 GDP（2024），但未找到可再散布的完整 8 市地區 GDP／GRP；HIES 2023–24 市級結果本版亦未入開放資料。經濟與產業色階為無資料；全國產值與產業占比只寫摘要，不按人口分攤。",
    "農糧色階是 2024 年漁獲上岸公噸，不是穀物或蔬菜市級產量（後者全國有、市級無）。無上岸港的市記 0。",
    "港口色階：哈馬德港一般＋散雜貨運費噸入沃克拉；杜哈港與魯韋斯港有點但無已核對分港絕對公噸→無資料；無已列港的市記 0。三港未分配差額與貨櫃 TEU 只寫摘要。拉斯拉凡、梅薩伊德等工業港不在本圖 Mwani 一般／散雜口徑。",
    "港口與機場座標為公開約位／OurAirports，不是官方碼頭或 AIP。",
    "鐵公路為 Natural Earth 示意，不是官方測線。無地鐵／輕軌圖層。",
    "8 市與全國未取得可清楚再利用授權、且國旗涉及宗教敬語使用限制，故用淺色字母板。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。"
  ]
};
