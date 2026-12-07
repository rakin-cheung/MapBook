/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "canada",
  "catalog": {
    "group": "north-america",
    "order": 20,
    "name": "加拿大",
    "sub": "10 省＋3 地區",
    "desc": "國家包：加拿大 10 省與 3 個地區。人口、StatCan 省／地區 GDP、產業比重、農林漁比重與主要港口；北極地區按真實位置入圖。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      -96.0,
      60.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "CAN",
    "label": "世界地圖"
  },
  "title": "加拿大人口、省級經濟與港口",
  "name": {
    "zhHant": "加拿大",
    "native": "Canada",
    "en": "Canada"
  },
  "lang": "zh-Hant",
  "outPad": 2.0,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 60.0,
    "lonMin": -141.5,
    "lonMax": -52.0,
    "latMin": 41.5,
    "latMax": 83.5,
    "pad": [
      28,
      24,
      28,
      40
    ],
    "innerWidth": 980
  },
  "summaryLabel": "全國摘要（本圖 10 省＋3 地區）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -141.5,
    "lonMax": -52.0,
    "latMin": 41.5,
    "latMax": 83.5,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "加拿大國旗",
    "source": "Wikimedia Commons File:Flag of Canada (Pantone).svg。2026-12-06 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Canada_(Pantone).svg",
    "downloaded": "2026-12-06"
  },
  "regionEmblems": {
    "NL": {
      "src": "assets/crests/NL.svg",
      "kind": "plate",
      "alt": "紐芬蘭與拉布拉多標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "PE": {
      "src": "assets/crests/PE.svg",
      "kind": "plate",
      "alt": "愛德華王子島標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NS": {
      "src": "assets/crests/NS.svg",
      "kind": "plate",
      "alt": "新斯科舍標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NB": {
      "src": "assets/crests/NB.svg",
      "kind": "plate",
      "alt": "紐奔馳域標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "QC": {
      "src": "assets/crests/QC.svg",
      "kind": "plate",
      "alt": "魁北克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ON": {
      "src": "assets/crests/ON.svg",
      "kind": "plate",
      "alt": "安大略標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MB": {
      "src": "assets/crests/MB.svg",
      "kind": "plate",
      "alt": "曼尼托巴標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SK": {
      "src": "assets/crests/SK.svg",
      "kind": "plate",
      "alt": "薩斯喀徹溫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "AB": {
      "src": "assets/crests/AB.svg",
      "kind": "plate",
      "alt": "亞伯達標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "BC": {
      "src": "assets/crests/BC.svg",
      "kind": "plate",
      "alt": "卑詩標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "YT": {
      "src": "assets/crests/YT.svg",
      "kind": "plate",
      "alt": "育空標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NT": {
      "src": "assets/crests/NT.svg",
      "kind": "plate",
      "alt": "西北地區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NU": {
      "src": "assets/crests/NU.svg",
      "kind": "plate",
      "alt": "努納武特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／地區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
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
      "colorView": "mfg",
      "layers": [],
      "lineOpacity": 0.42
    },
    {
      "id": "resources",
      "label": "農糧與資源",
      "colorView": "agri",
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
      "on": false,
      "btnIcon": "btn-layer-ports"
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
  "yearNote": "人口：StatCan 2025-07-01（表 17-10-0005-01）。陸地面積：2021 普查（表 98-10-0001）。省／地區 GDP：表 36-10-0222-01，2024 年當期價。產業比重：表 36-10-0402-01，2024 年鏈式（2017）基本價格。港口：Transport Canada Table M17，2024 初步。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，Major Highway／Beltway）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 50000000,
      "label": "門戶港（年合計 ≥ 5,000 萬公噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 20000000,
      "label": "區域港（≥ 2,000 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫加拿大（Canada）10 個省與 3 個地區（育空、西北地區、努納武特）。不畫海外飛地，也不把 Outside Canada 產出攤進各省。",
    "北極三區按真實經緯入圖，沒有造陸橋、沒有嵌套小圖。引擎開頭是整幅投影窗適配；本圖設 outPad 2.0，讓南部省分在開頭較可讀，縮出後仍見北極。",
    "經濟規模集中在安大略、魁北克、亞伯達與卑詩；海運門戶在太平洋的溫哥華－弗雷澤與魯伯特王子港，以及聖勞倫斯／大西洋岸的蒙特婁、七島、聖約翰與哈利法克斯。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "省／地區 GDP 來自 Statistics Canada 官方省級帳戶，不是用人口占比去分攤全國 GDP。Canada 欄含 Outside Canada（約 783 百萬加元），未攤進圖上 13 區。港口色階只加總本圖已列 CPA 港；全國 CPA 361.0 Mt 另見摘要。"
  },
  "notes": [
    "經濟色階是 2024 年當期價省／地區 GDP（百萬加元）。人均 GDP 用本圖以 2025-07-01 人口計算。",
    "產業比重來自鏈式（2017）基本價格 GDP；省級當期美元產業列為「..」抑制。鏈式量不可嚴格加總。",
    "農糧色階目前用農林漁占 GDP 比重。分省穀物公噸產量本版待補。",
    "人口用 2025-07-01；陸地面積用 2021 普查（不含淡水）。"
  ],
  "limitations": [
    "邊界為 Natural Earth 10m admin-1，不是 Statistics Canada／NRCan 官方行政界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。美國、格陵蘭、聖皮埃爾等不可選、不著色、不計入加拿大統計；漸隱沿投影框（bandDeg 0.8°）。",
    "北極三區按真實位置入圖；等距圓柱在高緯嚴重變形。開頭＝投影窗適配＋outPad 2.0，不是嵌套小圖。",
    "StatCan 2024 年 GDP：Canada 欄 3,109,092 百萬加元；13 區加總 3,108,308；Outside Canada 783 百萬加元未攤入。",
    "產業結構用鏈式基本價格；當期美元產業列在省級為抑制。全國產業比重由 13 區鏈式量加總推得，僅供閱讀。",
    "港口為 Transport Canada Table M17 2024 初步；本圖列 9 港，全國 CPA 361.0 Mt，差額未攤。座標為公開約位。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。",
    "13 區未取得可清楚再利用授權的官方紋章，故用淺色字母板。國旗為加拿大國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分省穀物產量、失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 – States, Provinces（公有領域；非官方行政界）",
    "人口：Statistics Canada 表 17-10-0005-01（2025-07-01）",
    "陸地面積：Statistics Canada 表 98-10-0001（2021 普查）",
    "省／地區 GDP：Statistics Canada 表 36-10-0222-01（2024，當期價）",
    "產業比重：Statistics Canada 表 36-10-0402-01（2024，鏈式 2017 基本價格）",
    "港口：Transport Canada Table M17（2024 初步）",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Canada（Wikimedia Commons／公有領域）"
  ]
};
