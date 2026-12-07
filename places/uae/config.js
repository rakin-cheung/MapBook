/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "uae",
  "catalog": {
    "group": "middle-east",
    "order": 20,
    "name": "阿聯酋",
    "sub": "7 酋長國",
    "desc": "國家包：阿聯酋七酋長國。分酋人口（2023）、名目 GDP（2023）、製造業比重（部分）、港口貨運（部分）；鄰國為示意陸地。",
    "tags": [
      "人口",
      "地區 GDP",
      "物流與港口"
    ],
    "at": [
      54.5,
      24.4
    ]
  },
  "parent": {
    "page": "world",
    "id": "ARE",
    "label": "世界地圖"
  },
  "title": "阿聯酋人口、地區 GDP 與港口",
  "name": {
    "zhHant": "阿聯酋",
    "native": "الإمارات العربية المتحدة",
    "en": "United Arab Emirates"
  },
  "lang": "zh-Hant",
  "outPad": 1.55,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 24.4,
    "lonMin": 50.9,
    "lonMax": 57.05,
    "latMin": 22.35,
    "latMax": 26.55,
    "pad": [
      28,
      24,
      28,
      40
    ],
    "innerWidth": 980
  },
  "summaryLabel": "全國摘要（本圖 7 酋長國）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 50.9,
    "lonMax": 57.05,
    "latMin": 22.35,
    "latMax": 26.55,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "plate",
    "alt": "阿聯酋標誌（字母板）",
    "source": "本圖在未確認國旗／國徽可再散布與敬語使用條件時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
    "license": "本圖製作",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "AZ": {
      "src": "assets/crests/AZ.svg",
      "kind": "plate",
      "alt": "阿布達比標誌（字母板）",
      "source": "本圖在未取得可再散布的官方酋徽時，以淺色方板加中文酋名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "DU": {
      "src": "assets/crests/DU.svg",
      "kind": "plate",
      "alt": "杜拜標誌（字母板）",
      "source": "本圖在未取得可再散布的官方酋徽時，以淺色方板加中文酋名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SH": {
      "src": "assets/crests/SH.svg",
      "kind": "plate",
      "alt": "沙迦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方酋徽時，以淺色方板加中文酋名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AJ": {
      "src": "assets/crests/AJ.svg",
      "kind": "plate",
      "alt": "阿治曼標誌（字母板）",
      "source": "本圖在未取得可再散布的官方酋徽時，以淺色方板加中文酋名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "UQ": {
      "src": "assets/crests/UQ.svg",
      "kind": "plate",
      "alt": "烏姆蓋萬標誌（字母板）",
      "source": "本圖在未取得可再散布的官方酋徽時，以淺色方板加中文酋名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "RK": {
      "src": "assets/crests/RK.svg",
      "kind": "plate",
      "alt": "拉斯海瑪標誌（字母板）",
      "source": "本圖在未取得可再散布的官方酋徽時，以淺色方板加中文酋名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "FU": {
      "src": "assets/crests/FU.svg",
      "kind": "plate",
      "alt": "富查伊拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方酋徽時，以淺色方板加中文酋名首字代替。不是盾牌，也不是自繪假紋章。",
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
      "label": "經濟規模（地區 GDP）",
      "colorView": "grdp",
      "layers": []
    },
    {
      "id": "income",
      "label": "人均 GDP",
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
      "id": "roads",
      "label": "公路",
      "on": false
    }
  ],
  "yearNote": "人口：各酋統計中心／SCAD 2023。地區 GDP：各酋 2023 名目（當期價）。港口：阿布達比一般貨物＋富查伊拉油品 2023；傑貝阿里見 TEU。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（本區 Natural Earth 無可用線）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 50000000,
      "label": "門戶港（年處理 ≥ 5,000 萬公噸）",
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
      "label": "其他已列港／僅 TEU",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫阿聯酋（United Arab Emirates）七個官方酋長國。不把鄰國、阿曼飛地或海域爭議島畫成可選陸地。",
    "經濟色階用各酋統計中心 2023 年名目 GDP（有表的六酋）；烏姆蓋萬本版無官方 GDP，顯示無資料。沒有用人口占比去分攤全國 GDP。",
    "貨運高度集中在富查伊拉（油品）與阿布達比港群；傑貝阿里以貨櫃 TEU 見港口點，本版不與公噸色階混算。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "地區色階是各酋自己公布的名目 GDP，不是把全國 1.92 兆迪拉姆按人口攤開。烏姆蓋萬人口與 GDP 本版皆無 2023 官方分列，殘差只留在摘要。"
  },
  "notes": [
    "人口以 2023 為主；阿布達比用 SCAD 普查修訂 R1。全國 2023／2024 只有摘要欄。",
    "富查伊拉 GDP 年鑑以「27 十億」公布，本圖寫 27,000 百萬迪拉姆。",
    "製造業／農林漁比重僅阿布達比與拉斯海瑪有活動別表。",
    "面積為公開統計常用值（杜拜用 dubai.ae）；全國陸域 71,023.6 km² 見 FCSC。"
  ],
  "limitations": [
    "邊界為 Natural Earth 10m Admin 1（公有領域），已對應 ISO 3166-2:AE；不是阿聯酋官方地籍界。NE 兩塊 Neutral Zone（含疑似阿曼 Madha 一帶）不畫成酋長國。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖七酋後的示意。沙烏地、阿曼（含 Musandam 半島飛地與其他落入圖框的阿曼領土）不可選、不著色、不計入阿聯酋統計。不把大通布／小通布／阿布穆薩等爭議島畫成無爭議阿聯酋陸地。",
    "烏姆蓋萬 2023 人口與 GDP 本版無已核對官方分列；地圖為無資料，不以全國減已列酋回填。",
    "全國名目 GDP 2023（約 1.919 兆迪拉姆）減已列六酋合計的差額約 557 億迪拉姆只寫摘要（含烏姆蓋萬與口徑差），不攤進圖上單位。",
    "港口公噸口徑不一：阿布達比為一般貨物、富查伊拉為油品吞吐量；杜拜傑貝阿里本版只列 TEU。不是全國海運總噸。",
    "機場旅客量待補；座標 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化；本區無可用 NE 鐵路線。",
    "七酋與全國未取得可清楚再利用授權的官方紋章／國旗使用條件，故用淺色字母板。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。失業率、生育率、分酋穀物產量、分場旅客本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1（公有領域）",
    "人口：SCAD 普查 2023 修訂；各酋統計中心 2023 估計；全國 FCSC Unified UAE Numbers",
    "地區 GDP：SCAD／DSC／DSCD／Ajman SC／RAK CSS／Fujairah SC 2023",
    "全國 GDP：FCSC 2024；World Bank WDI 2023（迪拉姆）",
    "港口：SCAD 運輸統計；Port of Fujairah；DP World（TEU）",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "區徽／國徽：字母板（本圖製作）"
  ]
};
