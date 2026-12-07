/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "belgium",
  "catalog": {
    "group": "europe",
    "order": 37,
    "name": "比利時",
    "sub": "10 省＋布魯塞爾首都區",
    "desc": "國家包：官方區域帳戶的 10 個省加布魯塞爾首都區（共 11 單位）。人口、Eurostat／NAI 區域 GDP、產業附加價值比重與主要海港。語言社群不是著色單位。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      4.47,
      50.5
    ]
  },
  "parent": {
    "page": "world",
    "id": "BEL",
    "label": "世界地圖"
  },
  "title": "比利時人口、區域經濟與港口",
  "name": {
    "zhHant": "比利時",
    "native": "België / Belgique / Belgien",
    "en": "Belgium"
  },
  "lang": "zh-Hant",
  "outPad": 1.35,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 50.5,
    "lonMin": 2.35,
    "lonMax": 6.55,
    "latMin": 49.35,
    "latMax": 51.65,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（10 省＋布魯塞爾首都區）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 2.35,
    "lonMax": 6.55,
    "latMin": 49.35,
    "latMax": 51.65,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "比利時國旗",
    "source": "Wikimedia Commons File:Flag of Belgium.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Belgium.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "BRU": {
      "src": "assets/crests/BRU.svg",
      "kind": "plate",
      "alt": "區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／區徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VAN": {
      "src": "assets/crests/VAN.svg",
      "kind": "plate",
      "alt": "區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／區徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VLI": {
      "src": "assets/crests/VLI.svg",
      "kind": "plate",
      "alt": "區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／區徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VOV": {
      "src": "assets/crests/VOV.svg",
      "kind": "plate",
      "alt": "區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／區徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VBR": {
      "src": "assets/crests/VBR.svg",
      "kind": "plate",
      "alt": "區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／區徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VWV": {
      "src": "assets/crests/VWV.svg",
      "kind": "plate",
      "alt": "區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／區徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WBR": {
      "src": "assets/crests/WBR.svg",
      "kind": "plate",
      "alt": "區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／區徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WHT": {
      "src": "assets/crests/WHT.svg",
      "kind": "plate",
      "alt": "區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／區徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WLG": {
      "src": "assets/crests/WLG.svg",
      "kind": "plate",
      "alt": "區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／區徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WLX": {
      "src": "assets/crests/WLX.svg",
      "kind": "plate",
      "alt": "區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／區徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WNA": {
      "src": "assets/crests/WNA.svg",
      "kind": "plate",
      "alt": "區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／區徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "人口：Statbel 2025-01-01。區域 GDP 與人均：Eurostat nama_10r_3gdp 2024 年暫定（NAI）。附加價值比重：nama_10r_3gva 2024 年暫定。港口：Eurostat mar_go_aa 2024。機場旅客量本版待補。",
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
      "min": 10000000,
      "label": "區域港（≥ 1,000 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫比利時官方區域帳戶的 11 個單位：法蘭德斯 5 省、瓦隆 5 省，以及布魯塞爾首都區。語言社群（荷語／法語／德語）不是本圖著色單位。",
    "經濟規模最大的是安特衛普省與布魯塞爾首都區；人均 GDP 最高的是布魯塞爾與瓦隆布拉班特。海運門戶是安特衛普－布魯日港（合併口徑）。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "區域 GDP 與附加價值來自 NAI／Eurostat 官方區域帳戶，不是用人口占比去分攤全國 GDP。Extra-Regio 與安特衛普－布魯日合併港噸數只寫在摘要／港點，不攤進 11 區。"
  },
  "notes": [
    "經濟色階是 2024 年當期價區域 GDP（百萬歐元，暫定）。人均 GDP 用刊上 EUR_HAB，不是本圖用 2025-01-01 人口重算。",
    "產業比重是各部門占該區附加價值。工業用 B–E（不含營造）；服務業分市場服務與公共等（O–Q）。",
    "農糧色階目前用農林漁占附加價值比重。分區穀物公噸產量本版待補。",
    "港口：根特、奧斯坦德可獨歸一省並入省級色階；安特衛普－布魯日為 2022 年後合併碼，跨兩省，只在摘要與港點。",
    "分區面積由人口÷Kerncijfers 密度回推；全國陸域用 Statbel 30,689 km²。公路只畫高速公路／主要幹道；不畫地鐵與輕軌。"
  ],
  "limitations": [
    "行政區界為 Natural Earth 10m Admin 1（公有領域），已簡化。id 為 ISO 3166-2（BRU、VAN…）。不是 Statbel／NGI 官方行政界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。法國、荷蘭、德國、盧森堡等不可選、不著色、不計入比利時統計。漸隱沿投影框（bandDeg 0.35°）。",
    "選 11 單位（10 省＋布魯塞爾）是因為 Eurostat／NAI 在 NUTS 2 有官方 GDP 與附加價值；若只用三區（法蘭德斯／瓦隆／布魯塞爾）會丟失省級帳戶。語言社群不作色階。",
    "區域 GDP 2024 為暫定（p）；Belgium 欄含 Extra-Regio（BEZ≈196 百萬歐元）。Extra-Regio 只在摘要，未攤到 11 區。",
    "人均 GDP 用 Eurostat 刊上官方欄，與 2025-01-01 人口不是同一套。",
    "分區面積本版由人口÷刊上密度回推，不是地籍官方面積欄；11 區回推加總與全國 30,689 有小差額，全國用全國欄。",
    "安特衛普－布魯日合併港跨安特衛普省與西法蘭德斯；省級港口色階不攤合併碼，避免虛構拆分。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。",
    "11 區未取得可清楚再利用授權的官方省／區徽，故用淺色字母板。國旗為比利時國旗（公有領域）。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分區穀物產量、區域失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 States（公有領域）；id 為 ISO 3166-2",
    "區域 GDP／人均 GDP：Eurostat nama_10r_3gdp／NAI（標示出處）",
    "附加價值比重：Eurostat nama_10r_3gva／NAI",
    "人口：Statbel 2025-01-01；密度：Kerncijfers 2025",
    "全國陸域面積：Statbel Land cover",
    "港口：Eurostat mar_go_aa 2024；座標為公開約位",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Belgium（Wikimedia Commons，公有領域）"
  ]
};
