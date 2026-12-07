/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "uzbekistan",
  "catalog": {
    "group": "central-asia",
    "order": 20,
    "name": "烏茲別克",
    "sub": "12 州＋卡拉卡爾帕克＋塔什干市",
    "desc": "國家包：烏茲別克 14 單位。人口（Stat.uz 2025-07-01）、GRP 與人均（2024 初步）、產業結構比重、皮棉（2024）。內陸國；分區貨運無可比官方表。鄰國為示意陸地。",
    "tags": [
      "人口",
      "GRP",
      "產業",
      "皮棉"
    ],
    "at": [
      64.5,
      41.4
    ]
  },
  "parent": {
    "page": "world",
    "id": "UZB",
    "label": "世界地圖"
  },
  "title": "烏茲別克人口、區域經濟與農糧",
  "name": {
    "zhHant": "烏茲別克",
    "native": "O‘zbekiston",
    "en": "Uzbekistan"
  },
  "lang": "zh-Hant",
  "outPad": 2.0,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 41.0,
    "lonMin": 54.8,
    "lonMax": 74.2,
    "latMin": 36.4,
    "latMax": 46.0,
    "pad": [
      36,
      28,
      36,
      52
    ],
    "innerWidth": 960
  },
  "summaryLabel": "全國摘要（本圖 14 單位）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 54.8,
    "lonMax": 74.2,
    "latMin": 36.4,
    "latMax": 46.0,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。無插圖或陸橋。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "plate",
    "alt": "烏茲別克標誌（字母板）",
    "source": "本圖在未確認國旗／國徽可再散布與使用條件時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
    "license": "本圖製作",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "QR": {
      "src": "assets/crests/QR.svg",
      "kind": "plate",
      "alt": "卡拉卡爾帕克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AN": {
      "src": "assets/crests/AN.svg",
      "kind": "plate",
      "alt": "安集延標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BU": {
      "src": "assets/crests/BU.svg",
      "kind": "plate",
      "alt": "布哈拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "JI": {
      "src": "assets/crests/JI.svg",
      "kind": "plate",
      "alt": "吉扎克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "QA": {
      "src": "assets/crests/QA.svg",
      "kind": "plate",
      "alt": "卡什卡達里亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NW": {
      "src": "assets/crests/NW.svg",
      "kind": "plate",
      "alt": "納沃伊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NG": {
      "src": "assets/crests/NG.svg",
      "kind": "plate",
      "alt": "納曼干標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SA": {
      "src": "assets/crests/SA.svg",
      "kind": "plate",
      "alt": "撒馬爾罕標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SU": {
      "src": "assets/crests/SU.svg",
      "kind": "plate",
      "alt": "蘇爾漢達里亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SI": {
      "src": "assets/crests/SI.svg",
      "kind": "plate",
      "alt": "錫爾達里亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TO": {
      "src": "assets/crests/TO.svg",
      "kind": "plate",
      "alt": "塔什干州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "FA": {
      "src": "assets/crests/FA.svg",
      "kind": "plate",
      "alt": "費爾干納標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "XO": {
      "src": "assets/crests/XO.svg",
      "kind": "plate",
      "alt": "花剌子模標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TK": {
      "src": "assets/crests/TK.svg",
      "kind": "plate",
      "alt": "塔什干市標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／共和國／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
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
      "label": "產業（工業比重）",
      "colorView": "indShare",
      "layers": [],
      "lineOpacity": 0.42
    },
    {
      "id": "resources",
      "label": "農糧與資源",
      "colorView": "cotton",
      "layers": [],
      "lineOpacity": 0.28
    },
    {
      "id": "logistics",
      "label": "物流",
      "colorView": "portsCargo",
      "layers": [
        "airports",
        "railways",
        "roads"
      ]
    }
  ],
  "layers": [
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
  "yearNote": "人口：Stat.uz 2025-07-01 常住。GRP／人均／產業結構：2024 初步區域帳戶。皮棉與小麥：SIAT 2024。分區貨運無資料。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤7）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads）",
    "national": "其他已保留幹道"
  },
  "intro": [
    "本圖畫烏茲別克（O‘zbekiston）現行 12 州、卡拉卡爾帕克斯坦共和國與塔什干市，對齊統計局 2024 年區域帳戶。",
    "塔什干市與塔什干州分開；卡拉卡爾帕克斯坦單獨入選並著色。座標為真實經緯，沒有插圖或陸橋。",
    "經濟規模集中在塔什干市、塔什干州與納沃伊；皮棉主產在卡什卡達里亞、布哈拉、花剌子模等。內陸國，分區貨運本版無資料。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "經濟色階是統計局 2024 年區域 GRP（十億蘇姆，當期價初步），不是用人口占比分攤全國 GDP。全國 GDP 與 14 區 GRP 加總之差（未按地區分配）只寫摘要。產業色階是工業占該區 GRP 結構比重。物流色階因無可對區的官方分區貨運公噸表而為無資料。"
  },
  "limitations": [
    "邊界為 Natural Earth 10m admin-1（公有領域），不是官方地籍界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖 14 單位後的示意。哈薩克、吉爾吉斯、塔吉克、阿富汗、土庫曼等不可選、不著色、不計入烏茲別克統計；漸隱沿投影框。",
    "人口為 2025-07-01 常住；與 GRP 人均所用年平均人口口徑可能不同，人均用官方刊載欄，不自行用本圖人口重算。",
    "14 區 GRP 加總與全國 GDP 之差（約 184,553.1 十億蘇姆（未按地區分配））只寫摘要，不攤區。",
    "工業／農林漁比重取自 2024 年區域 GRP 新聞稿結構（占 GVA／GRP 結構％）；塔什干市農林漁按結構為 0。不是就業結構。",
    "皮棉為「所有類別農場皮棉原料」2024；塔什干市為 0。小麥並列檔案卡。區加總等於全國刊載。",
    "內陸國：無可對 14 單位的官方分區貨運公噸表，物流色階為無資料。不編造噸數。",
    "機場旅客量待補；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。無地鐵／輕鐵。",
    "14 單位未取得可清楚再利用授權的官方徽，故用淺色字母板。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。",
    "2024 年 GRP／GDP 為初步數；SIAT 後續若修訂全國 GDP，本圖殘差說明以本版出處年份為準。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin-1（公有領域；非官方地籍）",
    "人口：Stat.uz 常住人口（2025-07-01）",
    "面積：SIAT「Yer maydoni」年初面積（2026 年初欄，千 km²）",
    "區域 GRP／人均／產業結構：Stat.uz 2024 年 yalpi hududiy mahsulot 初步新聞稿",
    "全國 GDP：Stat.uz 2024 年 ВВП／YAIM 初步（1,454,573.9 十億蘇姆）",
    "皮棉／小麥：SIAT 所有類別農場產量 2024",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M"
  ]
};
