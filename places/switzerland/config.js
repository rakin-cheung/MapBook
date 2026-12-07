/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "switzerland",
  "catalog": {
    "group": "europe",
    "order": 38,
    "name": "瑞士",
    "sub": "26 州（Kantone）",
    "desc": "國家包：現行 26 州。人口、FSO 州 GDP、產業附加價值比重、農業比重與萊茵河港。無海岸，物流用內河港。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      8.2,
      46.8
    ]
  },
  "parent": {
    "page": "world",
    "id": "CHE",
    "label": "世界地圖"
  },
  "title": "瑞士人口、州級經濟與萊茵河港",
  "name": {
    "zhHant": "瑞士",
    "native": "Schweiz / Suisse / Svizzera / Svizra",
    "en": "Switzerland"
  },
  "lang": "zh-Hant",
  "outPad": 1.6,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 46.8,
    "lonMin": 5.7,
    "lonMax": 10.7,
    "latMin": 45.7,
    "latMax": 47.95,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（26 州）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 5.7,
    "lonMax": 10.7,
    "latMin": 45.7,
    "latMax": 47.95,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "瑞士國旗",
    "source": "Wikimedia Commons File:Flag of Switzerland.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Switzerland.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "ZH": {
      "src": "assets/crests/ZH.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BE": {
      "src": "assets/crests/BE.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "LU": {
      "src": "assets/crests/LU.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "UR": {
      "src": "assets/crests/UR.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SZ": {
      "src": "assets/crests/SZ.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "OW": {
      "src": "assets/crests/OW.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NW": {
      "src": "assets/crests/NW.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "GL": {
      "src": "assets/crests/GL.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ZG": {
      "src": "assets/crests/ZG.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "FR": {
      "src": "assets/crests/FR.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SO": {
      "src": "assets/crests/SO.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BS": {
      "src": "assets/crests/BS.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BL": {
      "src": "assets/crests/BL.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SH": {
      "src": "assets/crests/SH.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AR": {
      "src": "assets/crests/AR.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AI": {
      "src": "assets/crests/AI.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SG": {
      "src": "assets/crests/SG.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "GR": {
      "src": "assets/crests/GR.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AG": {
      "src": "assets/crests/AG.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TG": {
      "src": "assets/crests/TG.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TI": {
      "src": "assets/crests/TI.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VD": {
      "src": "assets/crests/VD.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VS": {
      "src": "assets/crests/VS.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NE": {
      "src": "assets/crests/NE.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "GE": {
      "src": "assets/crests/GE.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "JU": {
      "src": "assets/crests/JU.svg",
      "kind": "plate",
      "alt": "州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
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
      "label": "萊茵河港",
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
  "yearNote": "州 GDP、人均 GDP 與附加價值比重：FSO 2022p（2024-10-28 公布）。人口：由同次 GDP÷人均反推的年平均人口（STATPOP 分州 API 逾時待補）。面積：本圖幾何估算。萊茵河港：SRH 2023 分港；全國合計另列 2024。機場旅客量待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，expressway 或 Major Highway）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 1500000,
      "label": "主要萊茵河港（≥ 150 萬公噸）",
      "tone": "gateway",
      "scale": 1.08
    },
    {
      "min": 800000,
      "label": "區域萊茵河港（≥ 80 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列河港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫瑞士聯邦現行 26 個州（Kantone），含半州巴塞爾城市／鄉村與內／外阿彭策爾。",
    "瑞士無海岸。物流色階用巴塞爾地區萊茵河港（內河）貨運，不是海港。經濟規模最大的是蘇黎世與伯恩；人均 GDP 最高的是巴塞爾城市與楚格。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "州 GDP 與附加價值來自 FSO 官方區域帳戶，不是用人口占比去分攤全國 GDP。萊茵河港噸數是內河水側貨運；全國合計與未入圖設施只寫在摘要。"
  },
  "notes": [
    "經濟色階是 2022 年當期價州 GDP（百萬瑞士法郎，暫定 2022p）。人均 GDP 用刊上官方欄。",
    "人口色階目前用同次官方 GDP÷人均反推的年平均人口，與人均欄口徑一致；不是 STATPOP 年底常住。",
    "產業比重：工業色階用官方分組 BCF（採礦＋製造＋營造）占該州附加價值；農林漁用 A。服務業分市場服務與公共／教育健康等。",
    "農糧色階目前用農林漁占附加價值比重。分州穀物公噸產量本版待補。",
    "物流：瑞士無海港。本圖已列三個萊茵河港（2023）；無河港之州貨運為 0，不是無資料。",
    "公路只畫 Natural Earth 高速公路／主要幹道；鐵路為 NE 示意線。不畫地鐵與輕軌。"
  ],
  "limitations": [
    "行政區界為 Natural Earth 10m Admin 1 瑞士州界（公有領域），已簡化。id 為 ISO 3166-2 州代碼（ZH、BE…）。不是 swisstopo／FSO 官方行政界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。法國、德國、奧地利、義大利、列支敦斯登等不可選、不著色、不計入瑞士統計。漸隱沿投影框（bandDeg 0.28°）。",
    "州 GDP 2022p 為暫定；26 州加總等於全國欄（小數差忽略）。未把任何全國殘差分攤到各州。",
    "人口目前不是 STATPOP 年底常住：本機 PX-Web 連線逾時，故用官方 GDP÷人均的年平均人口。待補 STATPOP。",
    "面積是本圖以州界幾何估算，不是 FSO 官方面積欄；密度＝人口÷幾何面積。",
    "產業 BCF 官方分組含採礦與營造，不是純製造業。",
    "萊茵河港分港噸數為 2023；Statistik Basel-Stadt 另有 2024 全國合計只寫在摘要。巴塞爾歐洲機場主跑道在法國，未畫為瑞士境內點。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。",
    "26 州未取得可清楚再利用授權的官方州徽，故用淺色字母板。國旗為瑞士國旗（公有領域）。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分州穀物產量、區域失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 States（公有領域）；id 為 ISO 3166-2 州代碼，對照 FSO 州編號 1–26",
    "州 GDP／人均 GDP／附加價值：FSO 2022p（2024-10-28）",
    "人口：由同次 FSO GDP÷人均反推年平均人口（STATPOP 待補）",
    "萊茵河港：Schweizerische Rheinhäfen 2023；全國合計對照 Statistik Basel-Stadt",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Switzerland（Wikimedia Commons，公有領域）"
  ]
};
