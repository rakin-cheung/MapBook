/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "iraq",
  "catalog": {
    "group": "middle-east",
    "order": 15,
    "name": "伊拉克",
    "sub": "18 省",
    "desc": "國家包：伊拉克 18 省（COSIT 2024 普查口徑）。人口、IHSES 家戶收入（無完整可再散布省 GDP）、小麥（庫區無資料）、巴士拉港貨運；鄰國為示意陸地。",
    "tags": [
      "人口",
      "地區收入",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      43.7,
      33.2
    ]
  },
  "parent": {
    "page": "world",
    "id": "IRQ",
    "label": "世界地圖"
  },
  "title": "伊拉克人口、分省收入與港口",
  "name": {
    "zhHant": "伊拉克",
    "native": "العراق",
    "en": "Iraq"
  },
  "lang": "zh-Hant",
  "outPad": 1.6,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 33.2,
    "lonMin": 38.2,
    "lonMax": 49.6,
    "latMin": 28.7,
    "latMax": 37.7,
    "pad": [
      30,
      24,
      30,
      44
    ],
    "innerWidth": 880
  },
  "summaryLabel": "全國摘要（本圖 18 省）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 38.2,
    "lonMax": 49.6,
    "latMin": 28.7,
    "latMax": 37.7,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "plate",
    "alt": "伊拉克標誌（字母板）",
    "source": "本圖在未確認國旗／國徽可再散布與敬語使用條件時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
    "license": "本圖製作",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "AN": {
      "src": "assets/crests/AN.svg",
      "kind": "plate",
      "alt": "安巴爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AR": {
      "src": "assets/crests/AR.svg",
      "kind": "plate",
      "alt": "埃爾比勒標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BA": {
      "src": "assets/crests/BA.svg",
      "kind": "plate",
      "alt": "巴士拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BB": {
      "src": "assets/crests/BB.svg",
      "kind": "plate",
      "alt": "巴比倫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BG": {
      "src": "assets/crests/BG.svg",
      "kind": "plate",
      "alt": "巴格達標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "DA": {
      "src": "assets/crests/DA.svg",
      "kind": "plate",
      "alt": "杜胡克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "DI": {
      "src": "assets/crests/DI.svg",
      "kind": "plate",
      "alt": "迪亞拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "DQ": {
      "src": "assets/crests/DQ.svg",
      "kind": "plate",
      "alt": "濟加爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "KA": {
      "src": "assets/crests/KA.svg",
      "kind": "plate",
      "alt": "卡爾巴拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MA": {
      "src": "assets/crests/MA.svg",
      "kind": "plate",
      "alt": "米桑標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MU": {
      "src": "assets/crests/MU.svg",
      "kind": "plate",
      "alt": "穆薩納標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NA": {
      "src": "assets/crests/NA.svg",
      "kind": "plate",
      "alt": "納傑夫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NI": {
      "src": "assets/crests/NI.svg",
      "kind": "plate",
      "alt": "尼尼微標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "QA": {
      "src": "assets/crests/QA.svg",
      "kind": "plate",
      "alt": "卡迪西亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SD": {
      "src": "assets/crests/SD.svg",
      "kind": "plate",
      "alt": "薩拉赫丁標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SU": {
      "src": "assets/crests/SU.svg",
      "kind": "plate",
      "alt": "蘇萊曼尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TS": {
      "src": "assets/crests/TS.svg",
      "kind": "plate",
      "alt": "基爾庫克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WA": {
      "src": "assets/crests/WA.svg",
      "kind": "plate",
      "alt": "瓦西特標誌（字母板）",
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
      "label": "地區收入（家戶月收入）",
      "colorView": "hhIncome",
      "layers": []
    },
    {
      "id": "income",
      "label": "人均收入（月）",
      "colorView": "hhIncomePc",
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
      "colorView": "wheat",
      "layers": []
    },
    {
      "id": "logistics",
      "label": "物流與港口",
      "colorView": "portsCargo",
      "layers": [
        "ports",
        "airports",
        "railways",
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
        "labelMinZoom": 2.2,
        "fontSize": 11
      },
      "legend": "公噸（2024 進＋出）"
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
        "labelMinZoom": 2.4,
        "fontSize": 10
      },
      "legend": "主要民航場（旅客量待補）"
    },
    {
      "id": "railways",
      "type": "lines",
      "label": "鐵路",
      "source": "railways",
      "defaultOn": false,
      "style": {
        "color": "#5c4a3a",
        "width": 1.4
      },
      "legend": "Natural Earth 示意"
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
    "step": 2
  },
  "ui": {
    "camera": "fly",
    "rail": true,
    "layerBar": true,
    "search": true,
    "exportImage": true,
    "fitClear": true
  },
  "credits": "界線 Natural Earth 10m（公有領域，非地籍）。人口 COSIT 2024 普查。收入 IHSES-III 2024。小麥 COSIT 2024（不含庫區）。港口 GCPI／COSIT 2024。",
  "yearNote": "人口 2024 普查；收入調查 2023–2024 年場；小麥與港口 2024。",
  "limitations": [
    "本圖 18 省對齊 COSIT 2024 普查口徑；哈拉布賈在該口徑併入蘇萊曼尼亞，未另畫第 19 省。",
    "界線取 Natural Earth，不是官方地籍，也不代表對內部爭議界線或鄰國主張的政治認定。",
    "未取得可再散布的完整 18 省地區 GDP／GRP；經濟模式為 IHSES-III 家戶月收入與人均月收入，不是 GDP，也不按人口分攤全國產值。",
    "產業占比無完整可核對省表，產業結構模式為無資料。",
    "小麥報告未涵蓋庫爾德斯坦三省（埃爾比勒、蘇萊曼尼亞、杜胡克），該三省農糧為無資料；全國小麥欄與 15 省加總若有差額只寫摘要。",
    "港口進出口公噸皆在巴士拉；無港的省記 0。原油專運等口徑以 COSIT 表註為準。",
    "面積為公開參考表（巴格達採常用刊載省面積；蘇萊曼尼亞含哈拉布賈），不是地籍；密度＝本圖人口÷面積。",
    "公路／鐵路為 Natural Earth 示意，不是官方測線；無地鐵／輕軌。機場旅客量待補。",
    "鄰國（伊朗、土耳其、敘利亞、約旦、沙烏地、科威特等）為示意陸地，不可選、不著色、不計入本圖統計。"
  ]
};
