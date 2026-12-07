/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "germany",
  "catalog": {
    "group": "europe",
    "order": 30,
    "name": "德國",
    "sub": "16 個聯邦州",
    "desc": "國家包：16 個聯邦州（Länder）。人口、VGRdL 邦級 GDP、產業附加價值比重、農業比重與主要海港。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      10.0,
      51.2
    ]
  },
  "parent": {
    "page": "world",
    "id": "DEU",
    "label": "世界地圖"
  },
  "title": "德國人口、邦級經濟與港口",
  "name": {
    "zhHant": "德國",
    "native": "Deutschland",
    "en": "Germany"
  },
  "lang": "zh-Hant",
  "outPad": 1.6,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 51.2,
    "lonMin": 5.5,
    "lonMax": 15.5,
    "latMin": 47.0,
    "latMax": 55.5,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（16 邦）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 5.5,
    "lonMax": 15.5,
    "latMin": 47.0,
    "latMax": 55.5,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "德國國旗",
    "source": "Wikimedia Commons File:Flag of Germany.svg。2026-12-06 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Germany.svg",
    "downloaded": "2026-12-06"
  },
  "regionEmblems": {
    "BW": {
      "src": "assets/crests/BW.svg",
      "kind": "plate",
      "alt": "巴登－符騰堡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "BY": {
      "src": "assets/crests/BY.svg",
      "kind": "plate",
      "alt": "巴伐利亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "BE": {
      "src": "assets/crests/BE.svg",
      "kind": "plate",
      "alt": "柏林標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "BB": {
      "src": "assets/crests/BB.svg",
      "kind": "plate",
      "alt": "勃蘭登堡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "HB": {
      "src": "assets/crests/HB.svg",
      "kind": "plate",
      "alt": "不來梅標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "HH": {
      "src": "assets/crests/HH.svg",
      "kind": "plate",
      "alt": "漢堡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "HE": {
      "src": "assets/crests/HE.svg",
      "kind": "plate",
      "alt": "黑森標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MV": {
      "src": "assets/crests/MV.svg",
      "kind": "plate",
      "alt": "梅克倫堡－前波莫瑞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NI": {
      "src": "assets/crests/NI.svg",
      "kind": "plate",
      "alt": "下薩克森標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NW": {
      "src": "assets/crests/NW.svg",
      "kind": "plate",
      "alt": "北萊茵－西伐利亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "RP": {
      "src": "assets/crests/RP.svg",
      "kind": "plate",
      "alt": "萊茵蘭－普法爾茨標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SL": {
      "src": "assets/crests/SL.svg",
      "kind": "plate",
      "alt": "薩爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SN": {
      "src": "assets/crests/SN.svg",
      "kind": "plate",
      "alt": "薩克森標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ST": {
      "src": "assets/crests/ST.svg",
      "kind": "plate",
      "alt": "薩克森－安哈特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SH": {
      "src": "assets/crests/SH.svg",
      "kind": "plate",
      "alt": "石勒蘇益格－霍爾斯坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TH": {
      "src": "assets/crests/TH.svg",
      "kind": "plate",
      "alt": "圖林根標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "人口與面積：Destatis 31.12.2024（Zensus 2022 基礎，2025-09 刊）。邦級 GDP、人均 GDP 與附加價值比重：VGRdL 2024 年暫定（Berechnungsstand August 2025/Februar 2026）。港口貨運：Destatis 2024。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，expressway 或 Major Highway）",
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
    "本圖畫德意志聯邦共和國 16 個聯邦州（Länder）。幅員集中，沒有海外領土要另框處理。",
    "經濟規模最大的是北萊茵－西伐利亞、巴伐利亞與巴登－符騰堡；人均 GDP 最高的是漢堡。海運門戶在漢堡、不來梅哈芬、威廉港與波羅的海的羅斯托克。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "邦級 GDP 與附加價值來自 VGRdL 官方列，不是用人口占比去分攤全國 GDP。港口色階目前只加總本圖已列的四大港；全國海港合計 274.0 Mt 另見摘要，不可把未入圖港口噸數攤進各邦。"
  },
  "notes": [
    "經濟色階是 2024 年當期價邦級 GDP（百萬歐元，暫定）。人均 GDP 用刊上官方欄，不是本圖用年底人口重算。",
    "產業比重是各部門占該邦附加價值。工業用 B–E（生產業不含營造）；服務業分市場服務（G–T 減 O–T）與公共等（O–T）。",
    "農糧色階目前用農林漁占附加價值比重。分邦穀物公噸產量本版待補，不以附加價值回推產量。",
    "港口貨運是 Destatis 2024 年海港 Umschlag。本圖已列四大港；內陸邦為 0。全國海港 274.0 Mt 只在摘要說明。",
    "公路只畫 Natural Earth 的高速公路／主要幹道；鐵路為 NE 示意線。不畫地鐵與輕軌。"
  ],
  "limitations": [
    "行政區界為 Natural Earth 10m Admin 1 德國邦界（公有領域），已簡化。id 為 ISO 3166-2 邦代碼（BW、BY…）。畫 16 邦。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。丹麥、荷蘭、比利時、盧森堡、法國、瑞士、奧地利、捷克、波蘭等不可選、不著色、不計入德國統計。漸隱沿投影框（bandDeg 0.4°）。",
    "Destatis 年底人口與 VGRdL 人均 GDP 所用年平均人口不是同一套；人均 GDP 以 VGRdL 刊上官方欄為準。",
    "邦級 GDP 2024 為暫定；Deutschland 欄 4,328,970 百萬歐元。各邦四捨五入加總可能與全國欄差 1。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是 BKG／DB 測線。",
    "16 邦未取得可清楚再利用授權的官方邦徽，故用淺色字母板。國旗為德國國旗（公有領域）。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分邦穀物產量、區域失業率與生育率、其餘海港逐港噸數本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 States（公有領域）；id 為 ISO 3166-2 邦代碼",
    "邦級 GDP／人均 GDP／附加價值：VGRdL Reihe 1 Band 1（Berechnungsstand August 2025/Februar 2026）",
    "人口與面積：Destatis 邦級面積與人口表 31.12.2024（2025-09 刊）",
    "港口：Destatis 海運貨運 2024（PD25_100_463）；座標為公開約位",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Germany（Wikimedia Commons，公有領域）"
  ]
};
