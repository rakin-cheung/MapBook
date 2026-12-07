/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "netherlands",
  "catalog": {
    "group": "europe",
    "order": 35,
    "name": "荷蘭",
    "sub": "歐洲荷蘭 12 省",
    "desc": "國家包：歐洲荷蘭 12 省。人口、CBS 區域 GDP、產業附加價值比重、農業比重與主要海港區。不含加勒比王國屬地。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      5.3,
      52.1
    ]
  },
  "parent": {
    "page": "world",
    "id": "NLD",
    "label": "世界地圖"
  },
  "title": "荷蘭人口、省級經濟與港口",
  "name": {
    "zhHant": "荷蘭",
    "native": "Nederland",
    "en": "Netherlands"
  },
  "lang": "zh-Hant",
  "outPad": 1.4,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 52.1,
    "lonMin": 2.95,
    "lonMax": 7.55,
    "latMin": 50.55,
    "latMax": 53.75,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（歐洲荷蘭 12 省）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 2.95,
    "lonMax": 7.55,
    "latMin": 50.55,
    "latMax": 53.75,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "荷蘭國旗",
    "source": "Wikimedia Commons File:Flag of the Netherlands.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Netherlands.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "GR": {
      "src": "assets/crests/GR.svg",
      "kind": "plate",
      "alt": "省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "FR": {
      "src": "assets/crests/FR.svg",
      "kind": "plate",
      "alt": "省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "DR": {
      "src": "assets/crests/DR.svg",
      "kind": "plate",
      "alt": "省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "OV": {
      "src": "assets/crests/OV.svg",
      "kind": "plate",
      "alt": "省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "FL": {
      "src": "assets/crests/FL.svg",
      "kind": "plate",
      "alt": "省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "GE": {
      "src": "assets/crests/GE.svg",
      "kind": "plate",
      "alt": "省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "UT": {
      "src": "assets/crests/UT.svg",
      "kind": "plate",
      "alt": "省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NH": {
      "src": "assets/crests/NH.svg",
      "kind": "plate",
      "alt": "省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ZH": {
      "src": "assets/crests/ZH.svg",
      "kind": "plate",
      "alt": "省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ZE": {
      "src": "assets/crests/ZE.svg",
      "kind": "plate",
      "alt": "省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NB": {
      "src": "assets/crests/NB.svg",
      "kind": "plate",
      "alt": "省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "LI": {
      "src": "assets/crests/LI.svg",
      "kind": "plate",
      "alt": "省標誌（字母板）",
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
  "yearNote": "人口與陸地面積：CBS 70072NED 2025-01-01。省級 GDP 與人均 GDP：CBS 85924NED 2024 年暫定。附加價值比重：CBS 85925NED 2024 年暫定。港口貨運：CBS 85598NED 2024 年暫定。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，expressway 或 Major Highway）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 100000000,
      "label": "門戶港（年合計 ≥ 1 億公噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 30000000,
      "label": "區域港（≥ 3,000 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫歐洲荷蘭（European Netherlands）的 12 個省。加勒比的阿魯巴、庫拉索、聖馬丁（構成國）與博奈爾、聖尤斯特歇斯、薩巴（特殊市）不在本圖框，也不把其數字攤進 12 省。",
    "經濟規模最大的是北荷蘭與南荷蘭；人均 GDP 最高的是北荷蘭與烏特勒支。海運門戶是鹿特丹港區，其次是阿姆斯特丹與澤蘭港區。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "省級 GDP 與附加價值來自 CBS 官方區域帳戶，不是用人口占比去分攤全國 GDP。全國 GDP 欄含 Extra-Regio；Extra-Regio 與未入圖港口噸數只寫在摘要，不攤進 12 省。"
  },
  "notes": [
    "經濟色階是 2024 年當期價省級 GDP（百萬歐元，暫定）。人均 GDP 用刊上官方欄，不是本圖用 2025-01-01 人口重算。",
    "產業比重是各部門占該省附加價值。工業用 B–E（不含營造）；服務業分市場服務（總額減 A、B–E、F、O–Q）與公共等（O–Q）。",
    "農糧色階目前用農林漁占附加價值比重。分省穀物公噸產量本版待補，不以附加價值回推產量。",
    "港口貨運是 CBS 2024 年海港區過磅（暫定）。本圖已列四大港區；其餘／未知只在摘要。全國海港合計另見摘要。",
    "公路只畫 Natural Earth 的高速公路／主要幹道；鐵路為 NE 示意線。不畫地鐵與輕軌。"
  ],
  "limitations": [
    "行政區界為 Natural Earth 10m Admin 1 荷蘭省界（公有領域），已簡化。id 為 ISO 3166-2 省代碼（GR、FR…）。畫歐洲荷蘭 12 省。不是 Kadaster／CBS 官方行政界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。比利時、德國、法國北端、英國東南部等不可選、不著色、不計入荷蘭統計。漸隱沿投影框（bandDeg 0.35°）。",
    "阿魯巴、庫拉索、聖馬丁與 BES（博奈爾、聖尤斯特歇斯、薩巴）不入圖；全國人口／GDP 欄採歐洲荷蘭口徑，不加攤加勒比。",
    "省級 GDP 2024 為暫定；Nederland 欄含 Extra-Regio（LDZZ）。Extra-Regio 只在摘要，未攤到 12 省。",
    "人均 GDP 用 CBS 刊上官方欄（對應帳戶年平均人口），與 2025-01-01 人口不是同一套。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。",
    "12 省未取得可清楚再利用授權的官方省徽，故用淺色字母板。國旗為荷蘭國旗（公有領域）。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分省穀物產量、區域失業率與生育率、其餘港口逐港噸數本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 States（公有領域）；id 為 ISO 3166-2 省代碼",
    "省級 GDP／人均 GDP：CBS 85924NED（CC BY 4.0）",
    "附加價值比重：CBS 85925NED（CC BY 4.0）",
    "人口與陸地面積：CBS 70072NED（CC BY 4.0）",
    "港口：CBS 85598NED 2024（CC BY 4.0）；座標為公開約位",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of the Netherlands（Wikimedia Commons，公有領域）"
  ]
};
