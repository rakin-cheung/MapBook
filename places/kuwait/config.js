/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "kuwait",
  "catalog": {
    "group": "middle-east",
    "order": 16,
    "name": "科威特",
    "sub": "6 省",
    "desc": "國家包：科威特六省。普查人口（2021）、全國 GDP（2025 WDI）、港口一般貨（2024 KPA）；地區 GDP／農糧省表待補。鄰國為示意陸地。",
    "tags": [
      "人口",
      "物流與港口",
      "全國 GDP"
    ],
    "at": [
      47.5,
      29.3
    ]
  },
  "parent": {
    "page": "world",
    "id": "KWT",
    "label": "世界地圖"
  },
  "title": "科威特人口與港口",
  "name": {
    "zhHant": "科威特",
    "native": "الكويت",
    "en": "Kuwait"
  },
  "lang": "zh-Hant",
  "outPad": 1.8,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 29.3,
    "lonMin": 46.35,
    "lonMax": 48.9,
    "latMin": 28.45,
    "latMax": 30.2,
    "pad": [
      28,
      24,
      28,
      40
    ],
    "innerWidth": 920
  },
  "summaryLabel": "全國摘要（本圖 6 省）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 46.35,
    "lonMax": 48.9,
    "latMin": 28.45,
    "latMax": 30.2,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "plate",
    "alt": "科威特標誌（字母板）",
    "source": "本圖在未確認國旗／國徽可再散布與使用條件時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
    "license": "本圖製作",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "KU": {
      "src": "assets/crests/KU.svg",
      "kind": "plate",
      "alt": "首都省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "HA": {
      "src": "assets/crests/HA.svg",
      "kind": "plate",
      "alt": "哈瓦利標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AH": {
      "src": "assets/crests/AH.svg",
      "kind": "plate",
      "alt": "艾哈邁迪標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "JA": {
      "src": "assets/crests/JA.svg",
      "kind": "plate",
      "alt": "傑赫拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "FA": {
      "src": "assets/crests/FA.svg",
      "kind": "plate",
      "alt": "法爾瓦尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MU": {
      "src": "assets/crests/MU.svg",
      "kind": "plate",
      "alt": "大穆巴拉克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    }
  },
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
      "colorView": "agri",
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
        "labelMinZoom": 1.4,
        "fontSize": 11
      },
      "legend": "一般貨公噸（2024 KPA）"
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
        "labelMinZoom": 1.6,
        "fontSize": 10
      },
      "legend": "科威特國際機場（旅客量待補）"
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
  "credits": "界線 OCHA COD-AB／HDX（非地籍）。人口 CSB 普查 2021。全國 GDP WDI 2025。港口 KPA 2024 一般貨。",
  "yearNote": "普查人口 2021；全國 GDP／產業占比 2025（WDI）；港口 2024。",
  "limitations": [
    "本圖 6 省對齊 CSB 2021 普查與 ISO 3166-2:KW。界線取 OCHA COD-AB／HDX（validOn 2022-02-01），不是官方地籍。",
    "海岸與島嶼（含費拉卡、布比延等）按真實座標入圖，沒有插圖或陸橋。",
    "相連陸地（伊拉克、沙烏地等）為示意，不可選、不著色、不計入科威特統計。",
    "未找到可再散布的完整 6 省地區 GDP／GRP；HIES 省級所得本版亦未入開放資料。經濟與產業色階為無資料；全國產值與產業占比只寫摘要，不按人口分攤。",
    "農糧色階：無完整可核對的省級農產／漁獲表，6 省均為無資料。全國捕撈漁獲只寫摘要。",
    "港口色階：KPA 2024 一般貨入首都省（舒韋赫）、傑赫拉（杜哈港）、艾哈邁迪（舒艾巴）；無已列港的省記 0。舒艾巴熟料與油輪碼頭只寫摘要。",
    "港口與機場座標為公開約位／OurAirports，不是官方碼頭或 AIP。",
    "鐵公路為 Natural Earth 示意，不是官方測線。無地鐵／輕軌圖層。",
    "6 省與全國未取得可清楚再利用授權的紋章圖檔，故用淺色字母板。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。",
    "普查「非標明」4,578 人只寫殘差；2025 年全國推估不回推到省。"
  ]
};
