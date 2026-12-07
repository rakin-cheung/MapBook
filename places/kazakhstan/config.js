/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "kazakhstan",
  "catalog": {
    "group": "central-asia",
    "order": 10,
    "name": "哈薩克",
    "sub": "17 州＋3 共和國級市",
    "desc": "國家包：哈薩克 20 單位。人口（BNS 2024 年初）、GRP 與人均（BNS 2024）、產業／農林漁比重（GVA／GRP）、小麥（BNS 2024）。內陸國；分區港運無可比官方表。鄰國為示意陸地。",
    "tags": [
      "人口",
      "GRP",
      "產業",
      "小麥"
    ],
    "at": [
      66.9,
      48.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "KAZ",
    "label": "世界地圖"
  },
  "title": "哈薩克人口、區域經濟與農糧",
  "name": {
    "zhHant": "哈薩克",
    "native": "Қазақстан",
    "en": "Kazakhstan"
  },
  "lang": "zh-Hant",
  "outPad": 1.7,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 48.0,
    "lonMin": 45.0,
    "lonMax": 88.5,
    "latMin": 39.8,
    "latMax": 56.2,
    "pad": [
      36,
      28,
      36,
      52
    ],
    "innerWidth": 960
  },
  "summaryLabel": "全國摘要（本圖 20 單位）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 45.0,
    "lonMax": 88.5,
    "latMin": 39.8,
    "latMax": 56.2,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。裏海為真實水域，無插圖或陸橋。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "plate",
    "alt": "哈薩克標誌（字母板）",
    "source": "本圖在未確認國旗／國徽可再散布與使用條件時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
    "license": "本圖製作",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "10": {
      "src": "assets/crests/10.svg",
      "kind": "plate",
      "alt": "阿拜標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "11": {
      "src": "assets/crests/11.svg",
      "kind": "plate",
      "alt": "阿克莫拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "15": {
      "src": "assets/crests/15.svg",
      "kind": "plate",
      "alt": "阿克托別標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "19": {
      "src": "assets/crests/19.svg",
      "kind": "plate",
      "alt": "阿拉木圖州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "23": {
      "src": "assets/crests/23.svg",
      "kind": "plate",
      "alt": "阿特勞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "27": {
      "src": "assets/crests/27.svg",
      "kind": "plate",
      "alt": "西哈薩克斯坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "31": {
      "src": "assets/crests/31.svg",
      "kind": "plate",
      "alt": "江布爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "33": {
      "src": "assets/crests/33.svg",
      "kind": "plate",
      "alt": "傑特蘇標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "35": {
      "src": "assets/crests/35.svg",
      "kind": "plate",
      "alt": "卡拉干達標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "39": {
      "src": "assets/crests/39.svg",
      "kind": "plate",
      "alt": "科斯塔奈標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "43": {
      "src": "assets/crests/43.svg",
      "kind": "plate",
      "alt": "克孜勒奧爾達標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "47": {
      "src": "assets/crests/47.svg",
      "kind": "plate",
      "alt": "曼吉斯套標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "55": {
      "src": "assets/crests/55.svg",
      "kind": "plate",
      "alt": "巴甫洛達爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "59": {
      "src": "assets/crests/59.svg",
      "kind": "plate",
      "alt": "北哈薩克斯坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "61": {
      "src": "assets/crests/61.svg",
      "kind": "plate",
      "alt": "突厥斯坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "62": {
      "src": "assets/crests/62.svg",
      "kind": "plate",
      "alt": "烏勒套標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "63": {
      "src": "assets/crests/63.svg",
      "kind": "plate",
      "alt": "東哈薩克斯坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "71": {
      "src": "assets/crests/71.svg",
      "kind": "plate",
      "alt": "阿斯塔納標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "75": {
      "src": "assets/crests/75.svg",
      "kind": "plate",
      "alt": "阿拉木圖市標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "79": {
      "src": "assets/crests/79.svg",
      "kind": "plate",
      "alt": "奇姆肯特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／市徽時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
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
      "colorView": "wheat",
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
  "yearNote": "人口：BNS 2024 年年初。GRP／人均：BNS 2024（已更新）。工業與農林漁比重：GVA÷該區 GRP（BNS 2024）。小麥：BNS 2024 精製後重量。海運全國數見摘要；分區港運無資料。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads）",
    "national": "其他已保留幹道"
  },
  "intro": [
    "本圖畫哈薩克（Қазақстан）現行 17 州與阿斯塔納、阿拉木圖市、奇姆肯特三個共和國級市，對齊國家統計局 2024 年區域帳戶。",
    "首都用現行官方名稱阿斯塔納。裏海岸線以真實經緯入圖，沒有插圖或陸橋。",
    "經濟規模集中在阿拉木圖市、阿斯塔納與阿特勞；小麥主產在北部草原州。哈薩克為內陸國，分區港運本版無資料。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "經濟色階是 BNS 2024 年區域 GRP（百萬堅戈，市場價格），不是用人口占比分攤全國 GDP。產業色階是工業 GVA 占該區 GRP 比重。物流色階因無可對區的官方分港公噸表而為無資料；全國海運約 280 萬公噸只寫摘要。"
  },
  "limitations": [
    "邊界為 HDX COD-AB（UNHCR 2023，CC BY-IGO），不是官方地籍界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖 20 單位後的示意。俄羅斯、中國、吉爾吉斯、烏茲別克、土庫曼等不可選、不著色、不計入哈薩克統計；漸隱沿投影框。",
    "人口為 2024 年年初常住推估；與 GRP 人均所用年平均人口口徑可能不同，人均用官方刊載欄，不自行用年初人口重算。",
    "區域 GRP 加總與全國 GDP 之差只寫摘要，不攤區。無 Extra-Regio。",
    "工業／農林漁比重＝該區對應 GVA ÷ 該區 GRP；不是就業結構。",
    "小麥為穀物表「其中：小麥」；曼吉斯套無列、若干「—」按無案件作 0。全國刊載與可見加總差額不攤區。",
    "內陸國：無可對 20 單位的官方分港裝卸公噸表，物流色階為無資料；全國海運／沿岸運量見摘要。不編造港噸。",
    "機場旅客量待補；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。無地鐵／輕鐵。",
    "20 單位未取得可清楚再利用授權的官方徽，故用淺色字母板。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。"
  ],
  "credits": [
    "邊界：HDX COD-AB Kazakhstan ADM1（UNHCR 2023；CC BY-IGO；非官方地籍）",
    "人口：BNS「按地區人口數」2024 年年初",
    "面積：BNS《2024 年哈薩克各州》年鑑表 1.2（土地資源委員會）",
    "區域 GRP／人均：BNS 2024 GRP（含未觀測經濟；已更新）",
    "工業與農林漁 GVA：BNS「按行業的地區總增加值」2024",
    "小麥：BNS「主要農作物總收穫量」2024（精製後重量）",
    "全國海運：BNS《2024 年 1–12 月運輸》海運／沿岸約 280 萬公噸（只寫摘要）",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M"
  ]
};
