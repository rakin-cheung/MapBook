/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "new-zealand",
  "catalog": {
    "group": "oceania",
    "order": 20,
    "name": "紐西蘭",
    "sub": "15 個區域帳戶單位",
    "desc": "國家包：對齊 Stats NZ 區域 GDP（Tasman/Nelson 合併；坎特伯里帳戶含查塔姆）。人口、地區 GDP、產業比重、乳牛與主要海港。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      172.8,
      -41.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "NZL",
    "label": "世界地圖"
  },
  "title": "紐西蘭人口、區域經濟與港口",
  "name": {
    "zhHant": "紐西蘭",
    "native": "New Zealand / Aotearoa",
    "en": "New Zealand"
  },
  "lang": "zh-Hant",
  "outPad": 1.8,
  "projection": {
    "type": "equirectangular",
    "standardParallel": -41.0,
    "lonMin": 165.8,
    "lonMax": 179.2,
    "latMin": -47.55,
    "latMax": -34.0,
    "pad": [
      32,
      28,
      32,
      48
    ],
    "innerWidth": 720
  },
  "summaryLabel": "全國摘要（本圖 15 單位）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 165.8,
    "latMax": -34.0,
    "lonMax": 179.2,
    "latMin": -47.5666667,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰近島嶼地貌是底圖，不是把查塔姆／庫克／紐埃／托克勞／羅斯畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "紐西蘭國旗",
    "source": "Wikimedia Commons File:Flag of New Zealand.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_New_Zealand.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "NTL": {
      "src": "assets/crests/NTL.svg",
      "kind": "plate",
      "alt": "北地標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AUK": {
      "src": "assets/crests/AUK.svg",
      "kind": "plate",
      "alt": "奧克蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WKO": {
      "src": "assets/crests/WKO.svg",
      "kind": "plate",
      "alt": "懷卡托標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BOP": {
      "src": "assets/crests/BOP.svg",
      "kind": "plate",
      "alt": "豐盛灣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "GIS": {
      "src": "assets/crests/GIS.svg",
      "kind": "plate",
      "alt": "吉斯伯恩標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "HKB": {
      "src": "assets/crests/HKB.svg",
      "kind": "plate",
      "alt": "霍克灣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TKI": {
      "src": "assets/crests/TKI.svg",
      "kind": "plate",
      "alt": "塔拉納基標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MWT": {
      "src": "assets/crests/MWT.svg",
      "kind": "plate",
      "alt": "馬納瓦圖－旺格努伊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WGN": {
      "src": "assets/crests/WGN.svg",
      "kind": "plate",
      "alt": "威靈頓標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TASNEL": {
      "src": "assets/crests/TASNEL.svg",
      "kind": "plate",
      "alt": "塔斯曼／納爾遜標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MBH": {
      "src": "assets/crests/MBH.svg",
      "kind": "plate",
      "alt": "馬爾堡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WTC": {
      "src": "assets/crests/WTC.svg",
      "kind": "plate",
      "alt": "西岸標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CAN": {
      "src": "assets/crests/CAN.svg",
      "kind": "plate",
      "alt": "坎特伯里標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "OTA": {
      "src": "assets/crests/OTA.svg",
      "kind": "plate",
      "alt": "奧塔哥標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "STL": {
      "src": "assets/crests/STL.svg",
      "kind": "plate",
      "alt": "南地標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區域紋章時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    }
  },
  "graticule": {
    "step": [
      2,
      2
    ]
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
      "label": "經濟",
      "colorView": "grdp",
      "layers": []
    },
    {
      "id": "income",
      "label": "人均收入",
      "colorView": "gdpPerCapita",
      "layers": []
    },
    {
      "id": "industry",
      "label": "產業",
      "colorView": "goods",
      "layers": [],
      "lineOpacity": 0.42
    },
    {
      "id": "resources",
      "label": "農糧與資源",
      "colorView": "dairy",
      "layers": [],
      "lineOpacity": 0.28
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
      "id": "ports",
      "label": "港口",
      "type": "points",
      "source": "points",
      "defaultOn": false,
      "on": false,
      "btnIcon": "btn-layer-ports",
      "style": {
        "shape": "circle",
        "color": "#0072B2",
        "ring": "#ffffff",
        "edge": "#024e7a",
        "size": 7,
        "label": true,
        "labelMinZoom": 2.2,
        "fontSize": 11
      },
      "minZoom": 0,
      "legend": "Stats NZ 2025 海港進出口毛重（公噸）"
    },
    {
      "id": "airports",
      "label": "機場",
      "type": "points",
      "source": "airports",
      "defaultOn": false,
      "on": false,
      "style": {
        "shape": "diamond",
        "color": "#5B4B8A",
        "ring": "#ffffff",
        "edge": "#3a2f5c",
        "size": 6,
        "label": true,
        "labelMinZoom": 2.8,
        "fontSize": 10
      },
      "minZoom": 0,
      "legend": "OurAirports 主要民航場（旅客量待補）"
    },
    {
      "id": "railways",
      "label": "鐵路",
      "type": "lines",
      "source": "railways",
      "defaultOn": false,
      "on": false,
      "style": {
        "color": "#6B4F3A",
        "width": 1.2
      },
      "legend": "Natural Earth 鐵路（示意）"
    },
    {
      "id": "roads",
      "label": "公路",
      "type": "lines",
      "source": "roads",
      "defaultOn": false,
      "on": false,
      "style": {
        "color": "#8A6A3C",
        "width": 1.1
      },
      "legend": "Natural Earth 主要公路（示意）"
    },
    {
      "id": "graticule",
      "type": "graticule",
      "color": "rgba(80,70,50,0.18)"
    },
    {
      "id": "labels",
      "type": "labels",
      "color": "#2a2418"
    }
  ],
  "intro": [
    "本圖畫紐西蘭對齊 Stats NZ 區域 GDP 的 15 個單位：塔斯曼與納爾遜合併；坎特伯里帳戶含查塔姆群島；島形因跨日界線不畫入框（不做插圖或陸橋）。",
    "經濟規模最大的是奧克蘭；海運門戶是陶朗加、奧克蘭與利特爾頓。庫克群島、紐埃、托克勞、羅斯屬地不入圖。"
  ],
  "yearNote": "人口：Stats NZ 2025-06-30（暫定）。地區 GDP／人均：年迄 2025-03（暫定）。產業比重：年迄 2024。乳牛／小麥：年迄 2024-06。港口：海外貨物統計年迄 2025-06。",
  "limitations": [
    "行政區界為 Natural Earth 10m admin-1，已簡化並合併為區域 GDP 15 單位。不是 LINZ／Stats NZ 官方地籍界。",
    "塔斯曼與納爾遜在區域 GDP 合併為一單位，本圖不拆。坎特伯里帳戶含查塔姆；查塔姆島形跨 ±180°，引擎不處理換日線，故不畫島、不做插圖或陸橋，數字仍留在坎特伯里，不攤其他區。",
    "庫克群島、紐埃、托克勞、羅斯屬地不入圖、不攤進 15 區。全國人口欄含「未劃入區域」人口，差額只寫摘要。",
    "Statistical discrepancy（區域 GDP 與 National GDP(I) 未分配項，2025 年 −505 百萬紐元）只寫摘要，不按人口或其他占比攤區。",
    "產業主色階是次級（林漁礦水電廢＋製造＋營造）占該區 GDP 比重（2024），不是純製造業。2025 年尚無同表產業細分。",
    "農糧主色階是乳牛總數（2024）；表上 S 為抑制＝無資料，—＝0。小麥另列檔案卡，多數北島區為抑制。",
    "港口為海外貨物進出口毛重合計（海港）；無已列港之區為 0。全國海港合計含未列港差額，差額不攤區。座標為公開約位。",
    "機場座標：OurAirports；分場旅客量本版待補。鐵公路來自 Natural Earth，已簡化，不是官方測線。",
    "15 區未取得可清楚再利用授權的官方區徽，故用淺色字母板。國旗為紐西蘭國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。區域失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m admin-1（公有領域）；單位對齊 Stats NZ 區域 GDP 15 區",
    "地區 GDP／人均／產業：Stats NZ Regional GDP YE Mar 2025（產業細分至 2024）",
    "人口：Stats NZ Subnational population estimates 30 Jun 2025（暫定）",
    "陸域面積：本圖以展開後幾何用 WGS84 橢球計算（非官方地籍面積）",
    "乳牛／小麥：Stats NZ Agricultural production statistics YE Jun 2024 (final)",
    "港口：Stats NZ Overseas Cargo Statistics YE Jun 2025；座標為公開約位",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of New Zealand（Wikimedia Commons）"
  ]
};
