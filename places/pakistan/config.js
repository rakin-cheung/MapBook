/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "pakistan",
  "catalog": {
    "group": "south-asia",
    "order": 15,
    "name": "巴基斯坦",
    "sub": "4 省＋伊斯蘭堡（普查／HIES 單位）",
    "desc": "國家包：對齊普查 2023／HIES 的 5 個單位。人口、家戶收入（無省級 GDP）、小麥與主要海港。阿扎德克什米爾與 Gilgit-Baltistan 不畫成可選省。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      69.3,
      30.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "PAK",
    "label": "世界地圖"
  },
  "title": "巴基斯坦人口、分省收入與港口",
  "name": {
    "zhHant": "巴基斯坦",
    "native": "پاکستان / Pakistan",
    "en": "Pakistan"
  },
  "lang": "zh-Hant",
  "outPad": 2.0,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 30.0,
    "lonMin": 60.5,
    "lonMax": 78.0,
    "latMin": 23.4,
    "latMax": 37.35,
    "pad": [
      36,
      28,
      36,
      52
    ],
    "innerWidth": 640
  },
  "summaryLabel": "全國摘要（本圖 5 單位）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 60.5,
    "lonMax": 78.0,
    "latMin": 23.4,
    "latMax": 37.35,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國與爭議區地貌是底圖，不是把那些地方畫進本圖可選行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "巴基斯坦國旗",
    "source": "Wikimedia Commons File:Flag of Pakistan.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Pakistan.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "PK-PB": {
      "src": "assets/crests/PK-PB.svg",
      "kind": "plate",
      "alt": "旁遮普標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽／區徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "PK-SD": {
      "src": "assets/crests/PK-SD.svg",
      "kind": "plate",
      "alt": "信德標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽／區徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "PK-KP": {
      "src": "assets/crests/PK-KP.svg",
      "kind": "plate",
      "alt": "開伯爾－普什圖標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽／區徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "PK-BA": {
      "src": "assets/crests/PK-BA.svg",
      "kind": "plate",
      "alt": "俾路支標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽／區徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "PK-IS": {
      "src": "assets/crests/PK-IS.svg",
      "kind": "plate",
      "alt": "伊斯蘭堡首都區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽／區徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    }
  },
  "intro": [
    "本圖畫普查 Table 1／HIES 對得上的 5 個單位：旁遮普、信德、開伯爾－普什圖（含前 FATA）、俾路支、伊斯蘭堡首都區。",
    "PBS 目前不編官方省級 GRP；經濟色階用 HIES 2018-19 家戶月均收入，不是 GDP。",
    "阿扎德查謨－克什米爾與 Gilgit-Baltistan：相關地區地位有國際爭議，部分統計另列；本圖不作主權或政治地位認定。本圖不把它們畫成可選省，人口只寫摘要。",
    "印度管治的查謨－克什米爾與拉達克不畫成巴基斯坦可選區；細節見印度包。"
  ],
  "limitations": [
    "行政區界用 Natural Earth 10m，不是官方地籍。前 FATA 已併入 KP（與普查／HIES 口徑一致）。",
    "阿扎德克什米爾與 Gilgit-Baltistan 不可選、不著色；陸域只在 contextLand 示意。印管查謨－克什米爾／拉達克與鄰國同為 context。",
    "PBS 不編省級 GDP／GRDP；經濟色階是 HIES 家戶月均名目收入，消費色階用同表消費支出。兩者都不是地區 GDP，不可加總。全國 GDP（2024-25 暫定）只寫摘要，不按人口分攤。",
    "伊斯蘭堡在 HIES 2018-19 無分列收入／消費，經濟與消費色階為無資料。",
    "省級農／工／服附加價值比重本版無官方全表，產業色階為無資料；全國產業比重只寫摘要。",
    "小麥為 MNFS 2023-24 分省產量；伊斯蘭堡記 0。分省加總與全國欄差額（若有）只寫摘要。",
    "港口列卡拉奇、卡西姆、瓜達爾 FY 2023-24 公噸。無已列港之單位貨運為 0。",
    "機場旅客量待補；座標 OurAirports。鐵公路為 Natural Earth 示意。不畫地鐵／輕軌。",
    "5 單位未取得可清楚再利用授權的官方省徽，故用淺色字母板。失業率與生育率區域表本版待補。"
  ],
  "credits": [
    "行政區界：Natural Earth 10m Admin 1（公有領域）；id 為 ISO 3166-2:PK。不是官方地籍界",
    "人口／面積：PBS 普查 2023 Table 1",
    "家戶收入與消費：PBS HIES 2018-19",
    "全國 GDP／產業比重：PBS 國民帳戶（僅摘要；無省級 GRP）",
    "小麥：MNFS Cap 2024／Crop Area & Production 2023-24",
    "港口：KPT、PQA、經濟調查轉引 GPA（FY 2023-24）",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路／陸地／地形：Natural Earth（公有領域）",
    "國旗：公有領域構圖"
  ],
  "yearNote": "人口／面積：普查 2023。家戶收入／消費：HIES 2018-19。小麥與港口：2023-24。全國 GDP：2024-25 暫定（僅摘要）。行政單位：4 省＋ICT（前 FATA 併入 KP）。",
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
      "colorView": "wheat",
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
      "on": true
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
  "portTiers": [
    {
      "min": 30000000,
      "tone": "gateway",
      "label": "大型海港"
    },
    {
      "min": 1000000,
      "tone": "regional",
      "label": "區域港"
    },
    {
      "min": 0,
      "tone": "local",
      "label": "其他已列港"
    }
  ]
};
