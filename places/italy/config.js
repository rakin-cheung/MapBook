/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "italy",
  "catalog": {
    "group": "europe",
    "order": 40,
    "name": "義大利",
    "sub": "20 個大區",
    "desc": "國家包：現行 20 個大區（含西西里、薩丁尼亞）。人口、ISTAT 區域 GDP、產業附加價值比重、農業比重與主要海港。聖馬利諾與梵蒂岡不入統計。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      12.5,
      42.5
    ]
  },
  "parent": {
    "page": "world",
    "id": "ITA",
    "label": "世界地圖"
  },
  "title": "義大利人口、大區經濟與港口",
  "name": {
    "zhHant": "義大利",
    "native": "Italia",
    "en": "Italy"
  },
  "lang": "zh-Hant",
  "outPad": 1.6,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 42.0,
    "lonMin": 6.2,
    "lonMax": 19.0,
    "latMin": 36.4,
    "latMax": 47.3,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（20 大區）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 6.2,
    "lonMax": 19.0,
    "latMin": 36.4,
    "latMax": 47.3,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "義大利國旗",
    "source": "Wikimedia Commons File:Flag of Italy.svg。2026-12-06 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Italy.svg",
    "downloaded": "2026-12-06"
  },
  "regionEmblems": {
    "01": {
      "src": "assets/crests/01.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "02": {
      "src": "assets/crests/02.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "03": {
      "src": "assets/crests/03.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "04": {
      "src": "assets/crests/04.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "05": {
      "src": "assets/crests/05.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "06": {
      "src": "assets/crests/06.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "07": {
      "src": "assets/crests/07.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "08": {
      "src": "assets/crests/08.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "09": {
      "src": "assets/crests/09.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "10": {
      "src": "assets/crests/10.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "11": {
      "src": "assets/crests/11.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "12": {
      "src": "assets/crests/12.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "13": {
      "src": "assets/crests/13.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "14": {
      "src": "assets/crests/14.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "15": {
      "src": "assets/crests/15.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "16": {
      "src": "assets/crests/16.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "17": {
      "src": "assets/crests/17.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "18": {
      "src": "assets/crests/18.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "19": {
      "src": "assets/crests/19.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "20": {
      "src": "assets/crests/20.svg",
      "kind": "plate",
      "alt": "大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方大區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "人口與面積：ISTAT 常住人口 31.12.2024；面積為 ISTAT 行政界 01.01.2025。大區 GDP、人均 GDP 與附加價值比重：ISTAT Conti economici territoriali 2023（半定稿，2025-01）。港口貨運：Assoporti 2024。機場旅客量本版待補。",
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
    "本圖畫義大利共和國現行 20 個大區（regioni），含西西里與薩丁尼亞。聖馬利諾、梵蒂岡不是義大利統計大區，若落在投影窗內只作示意陸地。",
    "經濟規模最大的是倫巴底、拉齊奧與威尼托；人均 GDP 最高的是特倫蒂諾－上阿迪傑。海運門戶在的里雅斯特、熱那亞、焦亞陶羅等。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "大區 GDP 與附加價值來自 ISTAT Conti economici territoriali 官方列，不是用人口占比去分攤全國 GDP。Extra-regio 793 百萬歐元只寫在摘要，不攤進各大區。港口色階目前只加總本圖已列的八港；全國海港合計 480.7 Mt 另見摘要。"
  },
  "notes": [
    "經濟色階是 2023 年當期價大區 GDP（百萬歐元，半定稿）。人均 GDP 用刊上官方欄，不是本圖用年底人口重算。",
    "產業比重是各部門占該區附加價值。工業用 industria in senso stretto；服務為合計，未拆公共服務。",
    "農糧色階目前用農林漁占附加價值比重。分區穀物公噸產量本版待補，不以附加價值回推產量。",
    "港口貨運是 Assoporti 2024 年海港合計。本圖已列八港；無已列海港之大區為 0。全國海港 480.7 Mt 只在摘要說明。",
    "公路只畫 Natural Earth 的高速公路／主要幹道；鐵路為 NE 示意線。不畫地鐵與輕軌。"
  ],
  "limitations": [
    "行政區界為 ISTAT Confini delle unità amministrative a fini statistici（generalizzati，01.01.2025，CC BY 4.0），已簡化約 0.008°。id 為 ISTAT 大區代碼 01–20。畫 20 大區。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。法國、瑞士、奧地利、斯洛維尼亞、克羅埃西亞，以及聖馬利諾、梵蒂岡等不可選、不著色、不計入義大利統計。漸隱沿投影框（bandDeg 0.45°）。",
    "ISTAT 年底人口與 Conti 人均 GDP 所用年平均／年中人口不是同一套；人均 GDP 以 Conti Tavola 15 官方欄為準。",
    "大區 GDP 2023 為半定稿；Italia 欄 2,128,001.4 百萬歐元。Extra-regio 793.0 未入各大區。2024 區域絕對額未見於 2025-12 附表（僅人均與成長率），故經濟色階用 2023。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是 IGM／RFI 測線。",
    "20 大區未取得可清楚再利用授權的官方區徽，故用淺色字母板。國旗為義大利國旗（公有領域）。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分區穀物產量、區域失業率與生育率、其餘海港逐港噸數本版待補。"
  ],
  "credits": [
    "邊界：ISTAT Confini amministrativi generalizzati 01.01.2025（CC BY 4.0）；id 為 ISTAT 大區代碼",
    "大區 GDP／人均 GDP／附加價值：ISTAT Conti economici territoriali 2021–2023（2025-01）",
    "人口：ISTAT Censimento e dinamica della popolazione 31.12.2024（2025-12）",
    "港口：Assoporti Movimenti portuali 2024；座標為公開約位",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Italy（Wikimedia Commons，公有領域）"
  ]
};
