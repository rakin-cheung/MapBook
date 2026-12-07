/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "spain",
  "catalog": {
    "group": "europe",
    "order": 50,
    "name": "西班牙",
    "sub": "17 自治區＋休達、梅利利亞",
    "desc": "國家包：17 個自治區加休達、梅利利亞。人口、INE 區域 GDP、產業附加價值比重、農業比重與主要國家級海港。加那利群島按真實經緯入圖。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      -3.7,
      40.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "ESP",
    "label": "世界地圖"
  },
  "title": "西班牙人口、自治區經濟與港口",
  "name": {
    "zhHant": "西班牙",
    "native": "España",
    "en": "Spain"
  },
  "lang": "zh-Hant",
  "outPad": 2.0,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 40.0,
    "lonMin": -18.5,
    "lonMax": 4.85,
    "latMin": 27.35,
    "latMax": 44.05,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（17 自治區＋休達、梅利利亞）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -18.5,
    "lonMax": 4.85,
    "latMin": 27.35,
    "latMax": 44.05,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國與北非地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "西班牙國旗",
    "source": "Wikimedia Commons File:Flag of Spain.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Spain.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "01": {
      "src": "assets/crests/01.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "02": {
      "src": "assets/crests/02.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "03": {
      "src": "assets/crests/03.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "04": {
      "src": "assets/crests/04.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "05": {
      "src": "assets/crests/05.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "06": {
      "src": "assets/crests/06.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "07": {
      "src": "assets/crests/07.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "08": {
      "src": "assets/crests/08.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "09": {
      "src": "assets/crests/09.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "10": {
      "src": "assets/crests/10.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "11": {
      "src": "assets/crests/11.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "12": {
      "src": "assets/crests/12.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "13": {
      "src": "assets/crests/13.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "14": {
      "src": "assets/crests/14.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "15": {
      "src": "assets/crests/15.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "16": {
      "src": "assets/crests/16.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "17": {
      "src": "assets/crests/17.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "18": {
      "src": "assets/crests/18.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "19": {
      "src": "assets/crests/19.svg",
      "kind": "plate",
      "alt": "自治區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方自治區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "人口：INE 2025-01-01。區域 GDP：INE CRE 2024 當期價（2025-12-16）。人均 GDP：同一套 CRE 的 2025-09-30 avance 官方欄。附加價值比重：CRE 表 76923 2024(A)。港口：Puertos del Estado 2024。機場旅客量本版待補。",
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
      "min": 15000000,
      "label": "區域港（≥ 1,500 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫西班牙 17 個自治區，以及休達、梅利利亞兩個自治市。加那利群島、巴里阿里群島、休達與梅利利亞都按真實經緯入圖，沒有陸橋、沒有嵌套小圖。",
    "經濟規模最大的是馬德里與加泰隆尼亞；人均 GDP 最高的是馬德里、巴斯克與納瓦拉。海運門戶在阿爾赫西拉斯灣、巴倫西亞與巴塞隆納。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "自治區 GDP 與附加價值來自 INE Contabilidad Regional de España 官方列，不是用人口占比去分攤全國 GDP。Territorio extrarregional 1,449 百萬歐元只寫在摘要，不攤進各區。港口色階目前只加總本圖已列港；全國國家級海港合計 557.8 Mt 另見摘要。"
  },
  "notes": [
    "經濟色階是 2024 年當期價區域 GDP（百萬歐元，avance，2025-12-16 刊）。人均 GDP 用 2025-09-30 avance 官方欄，不是本圖用 2025-01-01 人口重算。",
    "產業比重是各部門占該區附加價值。工業用 CRE 的 B_E（含能源與供水）；服務為合計，未拆公共服務。",
    "農糧色階目前用農林漁占附加價值比重。分區穀物公噸產量本版待補，不以附加價值回推產量。",
    "港口貨運是 Puertos del Estado 2024 年國家級港合計。本圖已列十五港；無已列海港之自治區為 0。全國 557.8 Mt 只在摘要說明。",
    "公路只畫 Natural Earth 的高速公路／主要幹道；鐵路為 NE 示意線。不畫地鐵與輕軌。",
    "加那利群島離半島約 1,000 km，靠 outPad 2.0 讓半島在開頭較可讀；縮出後仍見群島。"
  ],
  "limitations": [
    "行政區界為 Natural Earth 10m Admin 1 省界溶解成 17 自治區＋休達＋梅利利亞，不是 IGN／INE 官方行政界。已簡化約 0.01°。id 為 INE 自治區代碼 01–19。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。葡萄牙、法國、安道爾、直布羅陀、摩洛哥等不可選、不著色、不計入西班牙統計。漸隱沿投影框（bandDeg 0.55°）。",
    "休達、梅利利亞在 INE CRE 與人口統計中均為獨立官方單位，故畫成可選區並納入著色。",
    "面積由 NE 溶解面以 EPSG:6933 估算，不是 INE 官方面積；密度僅供相對比較。",
    "人均 GDP 官方欄來自 2025-09-30 avance；區域 GDP 絕對額取 2025-12-16 刊（數值略有修訂）。CRE 人均所用人口基數不是本圖 2025-01-01 人口。",
    "Territorio extrarregional 1,449 百萬歐元未入各區。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是 IGN 測線。",
    "19 個單位未取得可清楚再利用授權的官方區徽，故用淺色字母板。國旗為西班牙國旗（公有領域）。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分區穀物產量、區域失業率與生育率、其餘海港逐港噸數本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1（公有領域；非官方行政界）；id 為 INE 自治區代碼",
    "區域 GDP：INE Contabilidad Regional de España 2024（2025-12-16）",
    "人均 GDP：INE CRE 2024 avance（2025-09-30）",
    "附加價值結構：INE CRE 表 76923 2024(A)",
    "人口：INE 2025-01-01 人口數字",
    "港口：Puertos del Estado Informe de Gestión 2024；座標為公開約位",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Spain（Wikimedia Commons，公有領域）"
  ]
};
