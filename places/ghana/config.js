/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "ghana",
  "catalog": {
    "group": "africa",
    "order": 41,
    "name": "迦納",
    "sub": "16 區（2018/19 改制；GSS 2021 PHC）",
    "desc": "國家包：對齊現行 16 行政區與 GSS 2021 普查人口／面積。GSS 尚無 16 區 GDP（預計重基後）；港口為 GPHA 2024 Tema／Takoradi。",
    "tags": [
      "人口",
      "經濟待補",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      -1.0,
      7.9
    ]
  },
  "parent": {
    "page": "world",
    "id": "GHA",
    "label": "世界地圖"
  },
  "title": "迦納人口、十六區與港口",
  "name": {
    "zhHant": "迦納",
    "native": "Ghana",
    "en": "Ghana"
  },
  "lang": "zh-Hant",
  "outPad": 2.0,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 7.95,
    "lonMin": -3.55,
    "lonMax": 1.45,
    "latMin": 4.45,
    "latMax": 11.45,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 720
  },
  "summaryLabel": "全國摘要（GSS／GPHA／MoFA 口徑；地區 GDP 待公布）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -3.55,
    "lonMax": 1.45,
    "latMin": 4.45,
    "latMax": 11.45,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "迦納國旗",
    "source": "迦納國旗（紅／金／綠三色＋黑星）為公有領域設計。本圖以 SVG 重繪，非掃描檔。",
    "license": "Public domain design; SVG redraw",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Ghana.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "AA": {
      "src": "assets/crests/AA.svg",
      "kind": "plate",
      "alt": "大阿克拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AH": {
      "src": "assets/crests/AH.svg",
      "kind": "plate",
      "alt": "阿散蒂標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AF": {
      "src": "assets/crests/AF.svg",
      "kind": "plate",
      "alt": "阿哈福標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BE": {
      "src": "assets/crests/BE.svg",
      "kind": "plate",
      "alt": "博諾東標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BO": {
      "src": "assets/crests/BO.svg",
      "kind": "plate",
      "alt": "博諾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CP": {
      "src": "assets/crests/CP.svg",
      "kind": "plate",
      "alt": "中部標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EP": {
      "src": "assets/crests/EP.svg",
      "kind": "plate",
      "alt": "東部標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NE": {
      "src": "assets/crests/NE.svg",
      "kind": "plate",
      "alt": "東北標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NP": {
      "src": "assets/crests/NP.svg",
      "kind": "plate",
      "alt": "北部標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "OT": {
      "src": "assets/crests/OT.svg",
      "kind": "plate",
      "alt": "奧蒂標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SV": {
      "src": "assets/crests/SV.svg",
      "kind": "plate",
      "alt": "薩凡納標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TV": {
      "src": "assets/crests/TV.svg",
      "kind": "plate",
      "alt": "伏爾塔標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "UE": {
      "src": "assets/crests/UE.svg",
      "kind": "plate",
      "alt": "上東標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "UW": {
      "src": "assets/crests/UW.svg",
      "kind": "plate",
      "alt": "上西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WP": {
      "src": "assets/crests/WP.svg",
      "kind": "plate",
      "alt": "西部標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WN": {
      "src": "assets/crests/WN.svg",
      "kind": "plate",
      "alt": "西北標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    }
  },
  "intro": "本圖畫現行 16 行政區（2018/19 公投改制後），對齊 GSS 2021 人口與住房普查。GSS 表示區域／縣市 GDP 要等 2026 年重基後才會編製，故經濟色階為無資料，不把舊 10 區表拆到新區，也不按人口分攤全國 GDP。港口用 GPHA 2024 年 Tema 與 Takoradi 公噸。",
  "yearNote": "人口／面積：GSS 2021 PHC（普查年）。全國名目 GDP：GSS 2024 修訂／2025 暫定（摘要）。港口：GPHA 2014–2024 統計冊 2024 年。玉米全國：MoFA Facts & Figures 2024（2024*）。",
  "credits": "邊界 geoBoundaries GHA ADM1（OSM／CC BY-SA 2.0，已簡化，非地籍）。地形 Natural Earth SR_50M。鐵公路 Natural Earth 10m。",
  "limitations": [
    "行政區界為 geoBoundaries GHA ADM1（來源 OSM Boundaries，CC BY-SA 2.0），已簡化。id 為 ISO 3166-2:GH 字母段。不是迦納官方地籍界。Natural Earth 10m 可能仍為舊 10 區，故未採用其 Admin-1。",
    "本圖畫現行 16 區（2018/19 改制）。未把舊 10 區 GDP／GLSS7 所得拆到新區。GSS 尚無已公布、可再散布的 16 區 GDP／GVA。",
    "鄰國（科特迪瓦、布吉納法索、多哥等）為 contextLand：不可選、不著色、不計入迦納統計。",
    "海岸與在界內島嶼按真實座標；未做插圖或陸橋。",
    "經濟模式名稱為「經濟（地區 GDP 待公布）」：各區色階為無資料。全國名目 GDP 只寫摘要（GSS 2024 修訂 GH¢1,182.8bn；2025 暫定 GH¢1,434.1bn／約 US$114.2bn）。世界圖 WDI 2025 名目 GDP 未用作本包色階。不按人口分攤。",
    "人均 GRDP／地區所得：16 區無可再散布官方表（GLSS7 為舊 10 區且年份較舊），本版不做人均收入模式。",
    "產業結構：尚無官方 16 區 GVA 產業比重可再散布表，色階為無資料。",
    "農糧：MoFA 2024 只刊載玉米等作物「前五區」而非完整 16 區表；COCOBOD 分區仍用舊生產區名。各區農糧色階為無資料；全國玉米公噸只寫摘要，不攤區。",
    "人口 16 區加總等於普查全國欄，差額 0。面積 16 區加總等於 Table 5.18 全國欄 238,533 km²，差額 0。密度＝本圖人口÷普查面積。",
    "港口：Tema（大阿克拉）、Takoradi（西部）2024 年公噸入色階；無已列港的區記 0。點位為公開約位。兩港加總等於刊載合計，差額 0。",
    "機場旅客量待補；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。只畫高速／主幹。不畫地鐵／輕軌。可選圖層預設關閉。",
    "16 區未取得可清楚再利用授權的官方區徽，故用淺色字母板。國旗為迦納國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。"
  ],
  "modes": [
    {
      "id": "people",
      "label": "人口",
      "colorView": "pop",
      "layers": []
    },
    {
      "id": "economy",
      "label": "經濟（地區 GDP 待公布）",
      "colorView": "grdp",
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
      "colorView": "maize",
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
      "on": false
    },
    {
      "id": "airports",
      "label": "機場",
      "on": false
    },
    {
      "id": "railways",
      "label": "鐵路",
      "on": false
    },
    {
      "id": "roads",
      "label": "公路",
      "on": false
    }
  ],
  "graticule": true,
  "ui": {
    "camera": "fly",
    "rail": true,
    "layerBar": true,
    "search": true,
    "exportImage": true,
    "fitClear": true
  }
};
