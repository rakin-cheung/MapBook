/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "luxembourg",
  "catalog": {
    "group": "europe",
    "order": 57,
    "name": "盧森堡",
    "sub": "12 州（cantons；LAU-1）",
    "desc": "國家包：畫 12 州對齊 STATEC 人口。NUTS 全國單一區，無州級 GDP；內河港為梅爾特港 2024。",
    "tags": [
      "人口",
      "經濟待補",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      6.13,
      49.78
    ]
  },
  "parent": {
    "page": "world",
    "id": "LUX",
    "label": "世界地圖"
  },
  "title": "盧森堡人口、十二州與內河港",
  "name": {
    "zhHant": "盧森堡",
    "native": "Lëtzebuerg / Luxembourg / Luxemburg",
    "en": "Luxembourg"
  },
  "lang": "zh-Hant",
  "outPad": 3.8,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 49.8,
    "lonMin": 5.45,
    "lonMax": 6.85,
    "latMin": 49.2,
    "latMax": 50.45,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 720
  },
  "summaryLabel": "全國摘要（STATEC／Eurostat 口徑；州級 GDP 無表）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 5.45,
    "lonMax": 6.85,
    "latMin": 49.2,
    "latMax": 50.45,
    "opacity": 0.55,
    "source": "Natural Earth SR_HR（約 10m 陰影）",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/10m-raster-data/10m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。小國視窗解析度有限。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "盧森堡國旗",
    "source": "盧森堡國旗（紅／白／淺藍）為公有領域設計。本圖以 SVG 重繪，非掃描檔。",
    "license": "Public domain design; SVG redraw",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Luxembourg.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "CA": {
      "src": "assets/crests/CA.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CL": {
      "src": "assets/crests/CL.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "DI": {
      "src": "assets/crests/DI.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EC": {
      "src": "assets/crests/EC.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ES": {
      "src": "assets/crests/ES.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "GR": {
      "src": "assets/crests/GR.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "LU": {
      "src": "assets/crests/LU.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ME": {
      "src": "assets/crests/ME.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "RD": {
      "src": "assets/crests/RD.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "RM": {
      "src": "assets/crests/RM.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VD": {
      "src": "assets/crests/VD.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WI": {
      "src": "assets/crests/WI.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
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
      "label": "經濟（地區 GDP 無表）",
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
      "colorView": "cereals",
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
  "intro": "本圖畫現行 12 州（cantons），對齊 STATEC 2025-01-01 登記人口。盧森堡在 Eurostat NUTS 1／2／3 皆為全國單一區，無可再散布的州級 GDP／GVA，故經濟色階為無資料；全國名目 GDP 只寫摘要，不按人口分攤。內陸國物流色階用梅爾特港（格雷文馬赫）2024 年報公噸；其餘州無已列港記 0。",
  "yearNote": "人口：STATEC 2025-01-01。面積：全國 2,586 km²（STATEC／地籍）；州面積用常用刊載表。全國 GDP／GVA：Eurostat 2024。穀物全國：STATEC 2024。港埠：Mertert 年報 2024。",
  "credits": "邊界 geoBoundaries LUX ADM1（OSM／ODbL，已簡化，非地籍）。地形 Natural Earth SR_HR。鐵公路 Natural Earth 10m。",
  "limitations": [
    "行政區界為 geoBoundaries LUX ADM1（來源 OSM Boundaries，ODbL 1.0），已簡化。id 為 ISO 3166-2:LU 字母段。不是盧森堡官方地籍界。Natural Earth 10m Admin-1 僅舊 3 區，故未採用。",
    "本圖畫 12 州（cantons／LAU-1）。未畫 100 市鎮（communes）。Eurostat／STATEC 區域帳戶在 NUTS-3 仍為全國單一區（LU000），故無州級 GDP。",
    "鄰國（比利時、法國、德國）為 contextLand：不可選、不著色、不計入盧森堡統計。不是主權判斷。",
    "經濟模式名稱為「經濟（地區 GDP 無表）」：各州色階為無資料。全國名目 GDP 只寫摘要（Eurostat 2024 當期市價 87,319.8 百萬歐元）。世界圖 WDI 2025 約 1,012 億美元未用作本包色階。不按人口分攤。Extra-Regio 0。",
    "人均 GRDP／地區所得：12 州無可再散布官方表，本版不做人均收入模式。",
    "產業結構：尚無官方 12 州 GVA 產業比重可再散布表，色階為無資料；全國產業結構見摘要。",
    "農糧：STATEC 刊載全國穀物公噸，無完整 12 州產量表；各州農糧色階為無資料，全國數不攤州。",
    "人口 12 州加總等於全國欄，差額 0。面積州加總 2,586.36 km²，較全國刊載 2,586 km² 多 0.36，差額只寫摘要。密度＝本圖人口÷州面積。",
    "內陸國：色階用 Port de Mertert 2024 港埠綜合貨運 1,198,872 公噸（格雷文馬赫）；無已列港的州記 0。Eurostat 全國內河貨運 5,261 千公噸只寫摘要，口徑不同不可互改。",
    "機場旅客量待補；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。只畫高速／主幹。不畫地鐵／輕軌（全國電車不入本層）。可選圖層預設關閉。",
    "12 州未取得可清楚再利用授權的官方州徽，故用淺色字母板。國旗為盧森堡國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。小國視窗陰影解析度有限。"
  ],
  "ui": {
    "camera": "fly",
    "rail": true,
    "layerBar": true,
    "search": true,
    "exportImage": true,
    "fitClear": true
  },
  "readFirst": {
    "title": "這張圖能回答什麼",
    "text": "人口集中在盧森堡州與埃施-阿爾zette。經濟沒有州級 GDP 可著色。內河貨主要經格雷文馬赫的梅爾特港進出。"
  }
};
