/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "bangladesh",
  "catalog": {
    "group": "south-asia",
    "order": 20,
    "name": "孟加拉",
    "sub": "8 個行政區（বিভাগ）",
    "desc": "國家包：現行 8 個行政／統計區。普查人口、HIES 家戶收入（無分區 GDP）、稻米產量與吉大港／蒙格拉貨運。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      90.3,
      23.7
    ]
  },
  "parent": {
    "page": "world",
    "id": "BGD",
    "label": "世界地圖"
  },
  "title": "孟加拉人口、分區收入與港口",
  "name": {
    "zhHant": "孟加拉",
    "native": "বাংলাদেশ / Bangladesh",
    "en": "Bangladesh"
  },
  "lang": "zh-Hant",
  "outPad": 1.8,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 23.7,
    "lonMin": 87.5,
    "lonMax": 93.15,
    "latMin": 20.35,
    "latMax": 26.85,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 620
  },
  "summaryLabel": "全國摘要（8 個行政區）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 87.5,
    "lonMax": 93.15,
    "latMin": 20.35,
    "latMax": 26.85,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "孟加拉國旗",
    "source": "公有領域國旗構圖（綠底紅圓；比例與配色依通行規格）。2026-12-07 製作。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Bangladesh.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "BD-A": {
      "src": "assets/crests/BD-A.svg",
      "kind": "plate",
      "alt": "巴里薩爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BD-B": {
      "src": "assets/crests/BD-B.svg",
      "kind": "plate",
      "alt": "吉大港標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BD-C": {
      "src": "assets/crests/BD-C.svg",
      "kind": "plate",
      "alt": "達卡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BD-D": {
      "src": "assets/crests/BD-D.svg",
      "kind": "plate",
      "alt": "庫爾納標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BD-E": {
      "src": "assets/crests/BD-E.svg",
      "kind": "plate",
      "alt": "拉傑沙希標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BD-F": {
      "src": "assets/crests/BD-F.svg",
      "kind": "plate",
      "alt": "朗布爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BD-G": {
      "src": "assets/crests/BD-G.svg",
      "kind": "plate",
      "alt": "錫爾赫特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BD-H": {
      "src": "assets/crests/BD-H.svg",
      "kind": "plate",
      "alt": "邁門辛標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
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
      "label": "地區收入（家戶月均）",
      "colorView": "hhIncome",
      "layers": []
    },
    {
      "id": "income",
      "label": "家戶月均消費",
      "colorView": "hhConsumption",
      "layers": []
    },
    {
      "id": "industry",
      "label": "產業",
      "colorView": "mfg",
      "layers": [],
      "lineOpacity": 0.42
    },
    {
      "id": "resources",
      "label": "農糧與資源",
      "colorView": "rice",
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
      "style": {
        "shape": "circle",
        "color": "#1f4f7a",
        "ring": "#f3e6c8",
        "edge": "#0b2740",
        "size": 5.5,
        "label": true,
        "labelMinZoom": 1.2,
        "fontSize": 11
      },
      "legend": "已列貨運海港（吉大港、蒙格拉）"
    },
    {
      "id": "airports",
      "label": "機場",
      "type": "points",
      "source": "airports",
      "defaultOn": false,
      "style": {
        "shape": "square",
        "color": "#6a4a2a",
        "ring": "#f3e6c8",
        "edge": "#3a2810",
        "size": 4.5,
        "label": true,
        "labelMinZoom": 1.4,
        "fontSize": 10
      },
      "legend": "主要民航機場"
    },
    {
      "id": "railways",
      "label": "鐵路",
      "defaultOn": false
    },
    {
      "id": "roads",
      "label": "公路",
      "defaultOn": false
    }
  ],
  "limitations": [
    "可選單元為現行 8 個行政區（বিভাগ／Division）：巴里薩爾、吉大港、達卡、庫爾納、拉傑沙希、朗布爾、錫爾赫特、邁門辛。id 為 ISO 3166-2:BD。BBS 尚未公布分區或縣級 GDP；縣級 GDP 專案規劃約至 2028，本圖不估算、不按人口分攤全國 GDP。",
    "行政區界為 geoBoundaries BGD ADM1（CC BY 4.0），已簡化；不是官方地籍界。Natural Earth 10m 只有併區前的 7 區、缺邁門辛，故改用 geoBoundaries。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除 8 區後的示意。印度、緬甸不可選、不著色、不計入孟加拉統計。不畫虛構走廊或陸橋；2015 年印孟飛地換地後不再保留舊飛地示意。",
    "近岸島嶼（含聖馬丁島等落入吉大港界者）按真實座標，無插圖或陸橋。",
    "經濟色階用 HIES 2022 家戶月均名目收入；消費色階用同表消費支出。兩者都是收入／消費水準，不是地區 GDP，不可加總成全國 GDP。全國名目 GDP（2024-25）只寫摘要。",
    "產業（農／工／服）比重本版無 8 區官方全表，地圖為無資料。",
    "稻米為農年鑑 2023-24 Aus＋Aman＋Boro 分區合計；分區加總與全國欄差額只寫摘要，不攤區。",
    "港口年鑑表只列吉大港與蒙格拉（2023-24）。佩拉港無本表公噸，不編造。無已列港之區貨運為 0。",
    "機場旅客量待補；座標 OurAirports，不是 AIP。鐵公路為 Natural Earth 示意，不是官方測線。不畫地鐵／輕軌。",
    "8 區未取得可清楚再利用授權的官方區徽，故用淺色字母板。本版未做山地範圍外框；高低看陰影底圖。失業率與生育率區域表本版待補。"
  ],
  "credits": [
    "行政區界：geoBoundaries BGD ADM1（CC BY 4.0）；id 為 ISO 3166-2:BD。不是官方地籍界",
    "人口：BBS 人口住房普查 2022 調整後人口（Pocketbook 2025 表 2.3）",
    "面積：BBS／普查系統分區陸域",
    "家戶收入與消費：BBS HIES 2022 Final Report 表 4.5",
    "全國 GDP：BBS 國民帳戶／Pocketbook 2025（僅摘要）",
    "稻米：BBS Yearbook of Agricultural Statistics 2024（Aus／Aman／Boro TOTAL）",
    "港口：BBS Statistical Yearbook 2024 表 7.43（吉大港、蒙格拉港務當局）",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：公有領域構圖"
  ],
  "yearNote": "人口：普查 2022 調整後。家戶收入／消費：HIES 2022。稻米與港口：2023-24。全國 GDP：2024-25（僅摘要）。行政單位：現行 8 區。"
};
