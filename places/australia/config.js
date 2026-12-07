/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "australia",
  "catalog": {
    "group": "oceania",
    "order": 10,
    "name": "澳洲",
    "sub": "6 州＋北領地＋首都領地",
    "desc": "國家包：澳洲 6 州與北領地、首都領地。人口、ABS 州帳戶 GSP、產業比重、農林漁／礦業比重與主要國際海運港；塔斯馬尼亞按真實位置入圖。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      134.0,
      -25.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "AUS",
    "label": "世界地圖"
  },
  "title": "澳洲人口、州級經濟與港口",
  "name": {
    "zhHant": "澳洲",
    "native": "Australia",
    "en": "Australia"
  },
  "lang": "zh-Hant",
  "outPad": 1.6,
  "projection": {
    "type": "equirectangular",
    "standardParallel": -25.0,
    "lonMin": 112.5,
    "lonMax": 159.5,
    "latMin": -44.2,
    "latMax": -9.5,
    "pad": [
      28,
      24,
      28,
      40
    ],
    "innerWidth": 980
  },
  "summaryLabel": "全國摘要（本圖 6 州＋2 領地）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 112.5,
    "lonMax": 159.5,
    "latMin": -44.2,
    "latMax": -9.5,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "澳洲國旗",
    "source": "Wikimedia Commons File:Flag of Australia (converted).svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Australia_(converted).svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "NSW": {
      "src": "assets/crests/NSW.svg",
      "kind": "plate",
      "alt": "新南威爾斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／領地紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VIC": {
      "src": "assets/crests/VIC.svg",
      "kind": "plate",
      "alt": "維多利亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／領地紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "QLD": {
      "src": "assets/crests/QLD.svg",
      "kind": "plate",
      "alt": "昆士蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／領地紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SA": {
      "src": "assets/crests/SA.svg",
      "kind": "plate",
      "alt": "南澳標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／領地紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WA": {
      "src": "assets/crests/WA.svg",
      "kind": "plate",
      "alt": "西澳標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／領地紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TAS": {
      "src": "assets/crests/TAS.svg",
      "kind": "plate",
      "alt": "塔斯馬尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／領地紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NT": {
      "src": "assets/crests/NT.svg",
      "kind": "plate",
      "alt": "北領地標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／領地紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ACT": {
      "src": "assets/crests/ACT.svg",
      "kind": "plate",
      "alt": "首都領地標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／領地紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "人口：ABS 2025-06-30 ERP。陸地面積：ASGS Ed.4（2026）STE。州／領地 GSP：State Accounts 2025-26 當期價。產業比重：同帳 GVA 當期價。港口：BITRE ASF 2023-24 國際貨重。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，Major Highway／Beltway）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 200000000,
      "label": "門戶港（年國際貨重 ≥ 2 億公噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 50000000,
      "label": "區域港（≥ 5,000 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫澳洲（Australia）6 個州與北領地、首都領地。不畫 Christmas、Cocos、Norfolk、Jervis Bay 等 Other Territories，也不把其人口或產出攤進圖上 8 區。",
    "塔斯馬尼亞按真實經緯入圖，沒有造陸橋、沒有嵌套小圖。引擎開頭是整幅投影窗適配；本圖設 outPad 1.6，讓主陸在開頭較可讀，縮出後仍見塔斯馬尼亞。",
    "經濟規模集中在新南威爾斯、維多利亞、昆士蘭與西澳；國際海運噸位高度集中在皮爾巴拉（黑德蘭、沃爾科特、丹皮爾）與昆士蘭／紐卡索煤礦港。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "州／領地 GSP 來自 ABS 官方州帳戶，不是用人口占比去分攤全國 GDP。2025-26 年 8 區加總等於 Australia 欄。港口色階只加總本圖已列港的國際貨重；全國 1,558.2 Mt 另見摘要。"
  },
  "notes": [
    "經濟色階是 2025-26 年當期價州／領地 GSP（百萬澳元）。人均 GSP 用本圖以 2025-06-30 ERP 計算。",
    "產業比重來自當期價產業附加價值；svc 為扣除農礦製造營造與公共行政後的其餘產業。",
    "農糧色階目前用農林漁占 GVA 比重。分州穀物公噸產量本版待補。資源閱讀可另看礦業比重。",
    "人口用 2025-06-30；陸地面積用 ASGS 2026 STE。"
  ],
  "limitations": [
    "邊界為 ABS ASGS Edition 4（2026）STE 行政界（CC BY 4.0），已簡化；不是地籍法定界。",
    "Jervis Bay Territory 在 ASGS 歸 Other Territories（code 9），本圖不畫成獨立單元，也不併入首都領地。ABS 州帳戶本身亦僅刊 8 個州／領地。",
    "Christmas Island、Cocos (Keeling) Islands、Norfolk Island 等境外領土不入圖框，全國人口差額（Other Territories 約 5,011 人）只寫在摘要。",
    "新南威爾斯幾何含羅德豪島（約 159°E），按真實經緯；開頭視野因 outPad 偏重主陸。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。印尼、東帝汶、巴布亞紐幾內亞等不可選、不著色、不計入澳洲統計；漸隱沿投影框（bandDeg 0.9°）。不把海域主張畫成陸地。",
    "塔斯馬尼亞按真實位置入圖；等距圓柱在南北跨度上主陸較扁。開頭＝投影窗適配＋outPad 1.6，不是嵌套小圖。",
    "ABS 2025-26 年 GSP：Australia 欄 2,938,497 百萬澳元；8 區加總相同，無未攤殘差。",
    "港口為 BITRE ASF 2023-24 國際海運貨重；本圖列 8 港，全國 1,558.2 Mt，差額未攤。座標為公開約位。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。",
    "8 區未取得可清楚再利用授權的官方紋章，故用淺色字母板。國旗為澳洲國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分州穀物產量、失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：ABS ASGS Edition 4（2026）STE（CC BY 4.0）",
    "人口：ABS National, state and territory population, June 2025",
    "陸地面積：ABS ASGS Ed.4 STE AREASQKM26",
    "州／領地 GSP：ABS State Accounts 2025-26 Table 1（當期價）",
    "產業比重：ABS State Accounts 2025-26 Tables 2–9（當期價 GVA）",
    "港口：BITRE Australian Sea Freight 2023–24 Table 1.4",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Australia（Wikimedia Commons／公有領域）"
  ]
};
