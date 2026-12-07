/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "austria",
  "catalog": {
    "group": "europe",
    "order": 39,
    "name": "奧地利",
    "sub": "9 邦（Bundesländer）",
    "desc": "國家包：現行 9 邦。人口、Statistik Austria 邦級 BRP、產業附加價值比重、農業比重與多瑙河港。無海岸，物流用內河港。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      14.13,
      47.52
    ]
  },
  "parent": {
    "page": "world",
    "id": "AUT",
    "label": "世界地圖"
  },
  "title": "奧地利人口、邦級經濟與多瑙河港",
  "name": {
    "zhHant": "奧地利",
    "native": "Österreich",
    "en": "Austria"
  },
  "lang": "zh-Hant",
  "outPad": 1.8,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 47.6,
    "lonMin": 9.25,
    "lonMax": 17.55,
    "latMin": 46.25,
    "latMax": 49.15,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（9 邦）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 9.25,
    "lonMax": 17.55,
    "latMin": 46.25,
    "latMax": 49.15,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "奧地利國旗",
    "source": "Wikimedia Commons File:Flag of Austria.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Austria.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "BU": {
      "src": "assets/crests/BU.svg",
      "kind": "plate",
      "alt": "邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "KA": {
      "src": "assets/crests/KA.svg",
      "kind": "plate",
      "alt": "邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NO": {
      "src": "assets/crests/NO.svg",
      "kind": "plate",
      "alt": "邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "OO": {
      "src": "assets/crests/OO.svg",
      "kind": "plate",
      "alt": "邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SZ": {
      "src": "assets/crests/SZ.svg",
      "kind": "plate",
      "alt": "邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ST": {
      "src": "assets/crests/ST.svg",
      "kind": "plate",
      "alt": "邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TR": {
      "src": "assets/crests/TR.svg",
      "kind": "plate",
      "alt": "邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VO": {
      "src": "assets/crests/VO.svg",
      "kind": "plate",
      "alt": "邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WI": {
      "src": "assets/crests/WI.svg",
      "kind": "plate",
      "alt": "邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽時，以淺色方板加中文邦名首字代替。不是盾牌，也不是自繪假紋章。",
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
      "label": "多瑙河港",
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
  "portTiers": [
    {
      "min": 2000000,
      "label": "主要多瑙河港（≥ 200 萬公噸）",
      "tone": "gateway",
      "scale": 1.08
    },
    {
      "min": 500000,
      "label": "區域多瑙河港（≥ 50 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列河港",
      "tone": "local"
    }
  ],
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤8）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，Major Highway）",
    "national": "次要幹線（Secondary Highway）"
  },
  "yearNote": "邦 BRP、人均 BRP 與附加價值比重：Statistik Austria 2024（2025-12-09 公布，VGR 修訂 September 2025）。人口：年平均 2024（Jahresdurchschnitt）。面積：本圖幾何估算。多瑙河港：2025 分港水側裝卸；Sonstige 只列摘要。機場旅客量待補。",
  "intro": [
    "本圖畫奧地利聯邦現行 9 個邦（Bundesländer）。",
    "奧地利無海岸。物流色階用多瑙河港（內河）水側貨運，不是海港。經濟規模最大的是維也納與上奧地利；人均 BRP 最高的是薩爾茨堡與維也納。"
  ],
  "notes": [
    "經濟色階是 2024 年當期價邦 BRP（百萬歐元）。人均 BRP 用刊上官方欄。",
    "人口色階用 Statistik Austria 2024 年平均人口（Jahresdurchschnitt），不是單一時點年底常住。",
    "產業比重：工業色階用次級產業 B–F（含採礦、製造、能源、供水、營造）占該邦附加價值；農林漁用 A。服務業分市場服務與公共／教育健康等。",
    "農糧色階目前用農林漁占附加價值比重。分邦穀物公噸產量本版待補。",
    "物流：奧地利無海港。本圖已列四個多瑙河港（2025）；無河港之邦貨運為 0，不是無資料。Sonstige 不攤入各邦。",
    "公路只畫 Natural Earth 高速公路／主要幹道與次要幹線；鐵路為 NE 示意線。不畫地鐵與輕軌。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "邦 BRP 與附加價值來自 Statistik Austria 官方區域帳戶，不是用人口占比去分攤全國 GDP。Extra-Regio 只寫在摘要。多瑙河港噸數是內河水側貨運；全國合計與未入圖的 Other 只寫在摘要。"
  },
  "limitations": [
    "行政區界為 Natural Earth 10m Admin 1 奧地利邦界（公有領域），已簡化。id 為 BU／KA／NO／OO／SZ／ST／TR／VO／WI。不是 BEV／Statistik Austria 官方地籍界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。德國、捷克、斯洛伐克、匈牙利、斯洛維尼亞、義大利、瑞士、列支敦斯登等不可選、不著色、不計入奧地利統計。",
    "BRP 2024 全國欄含 Extra-Regio（165 百萬歐元）；9 邦加總與「全國欄−Extra-Regio」因官方未平差四捨五入差 1 百萬歐元。未把 Extra-Regio 或任何殘差分攤到各邦。",
    "面積是本圖以邦界幾何估算，不是 Statistik Austria 官方面積欄；密度＝年平均人口÷幾何面積。",
    "產業 B–F 含採礦、能源、營造，不是純製造業。",
    "多瑙河港分港噸數為 2025；Other／Sonstige（含虛構裝卸點砂石）836,171 公噸只寫在摘要，不攤入各邦。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "分邦穀物產量、失業、生育率、可再散布邦徽本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 States（公有領域）；id 對照 ISO 3166-2 AT-1…AT-9 與 NUTS-2",
    "邦 BRP／人均 BRP／附加價值：STATISTIK AUSTRIA 2024（2025-12-09）",
    "人口：Jahresdurchschnitt 2024（STATISTIK AUSTRIA）",
    "多瑙河港：STATISTIK AUSTRIA Binnenschifffahrt 2025",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Austria（Wikimedia Commons，公有領域）"
  ]
};
