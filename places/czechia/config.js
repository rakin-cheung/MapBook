/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "czechia",
  "catalog": {
    "group": "europe",
    "order": 44,
    "name": "捷克",
    "sub": "14 縣（kraje）含布拉格",
    "desc": "國家包：現行 14 縣。人口、CZSO 縣級 HDP、Eurostat 產業比重、穀物產量。無海岸；內河分港噸數近年多保密，物流色階無資料。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      15.47,
      49.8
    ]
  },
  "parent": {
    "page": "world",
    "id": "CZE",
    "label": "世界地圖"
  },
  "title": "捷克人口、縣級經濟與穀物產區",
  "name": {
    "zhHant": "捷克",
    "native": "Česko",
    "en": "Czechia"
  },
  "lang": "zh-Hant",
  "outPad": 1.8,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 49.8,
    "lonMin": 11.85,
    "lonMax": 19.05,
    "latMin": 48.35,
    "latMax": 51.25,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（14 縣）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 11.85,
    "lonMax": 19.05,
    "latMin": 48.35,
    "latMax": 51.25,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "捷克國旗",
    "source": "Wikimedia Commons File:Flag of the Czech Republic.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Czech_Republic.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "CZ010": {
      "src": "assets/crests/CZ010.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ020": {
      "src": "assets/crests/CZ020.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ031": {
      "src": "assets/crests/CZ031.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ032": {
      "src": "assets/crests/CZ032.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ041": {
      "src": "assets/crests/CZ041.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ042": {
      "src": "assets/crests/CZ042.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ051": {
      "src": "assets/crests/CZ051.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ052": {
      "src": "assets/crests/CZ052.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ053": {
      "src": "assets/crests/CZ053.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ063": {
      "src": "assets/crests/CZ063.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ064": {
      "src": "assets/crests/CZ064.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ071": {
      "src": "assets/crests/CZ071.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ072": {
      "src": "assets/crests/CZ072.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CZ080": {
      "src": "assets/crests/CZ080.svg",
      "kind": "plate",
      "alt": "縣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方縣徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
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
      "colorView": "cereal",
      "layers": [],
      "lineOpacity": 0.28
    },
    {
      "id": "logistics",
      "label": "物流與港口",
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
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤8）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，Major Highway）",
    "national": "次要幹線（Secondary Highway）"
  },
  "yearNote": "縣 HDP、人均 HDP：CZSO 2024 區域帳戶（2026-01-09 發布）。產業比重：Eurostat nama_10r_3gva 2024。人口：2024-12-31。面積：2024-01-01 官方。穀物：2024 對穀產量。內河分港噸數本版無公開可散布數列。機場旅客量待補。",
  "intro": [
    "本圖畫捷克現行 14 個縣（kraje），含布拉格首都，對齊 CZSO 2024 年區域帳戶，沒有把布拉格併入中波希米亞。",
    "捷克無海岸。經濟規模最大的是布拉格與中波希米亞；穀物產量最大的是中波希米亞與南摩拉維亞。內河分港近年多為保密，物流色階為無資料。"
  ],
  "notes": [
    "經濟色階是 2024 年當期價縣 HDP（百萬克朗）。人均 HDP 用刊上官方欄。",
    "人口色階用 2024-12-31 常住；人均帳戶用年平均人口，時點不同。",
    "產業比重：工業色階用次級產業 (B–E)+F 占該縣附加價值；農林漁用 A。市場服務為 (G–J)+(K–N)；公共等為 O–U。",
    "農糧色階用 2024 年穀物（對穀）公噸產量，不是農林漁附加價值比重。",
    "物流色階：無可用公開分港噸數，各縣為無資料（斜線），不是把全國內河貨運攤成 0。"
  ],
  "limitations": [
    "行政區界為 Natural Earth 10m Admin 1 捷克縣界（公有領域），已簡化。id 為 NUTS-3（CZ010…CZ080）。不是 ČÚZK／CZSO 官方地籍界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。德國、波蘭、斯洛伐克、奧地利等不可選、不著色、不計入捷克統計。",
    "HDP 2024 全國欄 8,069,326 百萬克朗；14 縣加總 8,058,158；差額 11,168 百萬克朗（Extra-Regio／未分配）只寫在摘要，不按人口分攤到各縣。",
    "面積是 CZSO 2024-01-01 官方面積；密度＝年底人口÷官方面積（本圖計算，不是年報已刊密度欄）。",
    "產業 (B–E)+F 含採礦、能源、營造，不是純製造業。比重來自 Eurostat，與 CZSO 總 HPH 同屬 ESA 帳戶體系，但產業細分以 Eurostat 為準。",
    "內河分港：Eurostat iww_go_aport 近年捷克分港多數為保密（@C），本版不畫港點、不編造噸數。全國內河貨運約 97.96 萬公噸（2024）只寫摘要。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "分場旅客、失業、生育率、可再散布縣徽本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 States（公有領域）；id 對照 NUTS-3 與 ISO 3166-2 CZ-*",
    "縣 HDP／人均 HDP／HPH：CZSO 區域帳戶 2024（050101-25，2026-01-09）",
    "產業比重：Eurostat nama_10r_3gva 2024（CP_MNAC）",
    "人口：CZSO 2024-12-31；面積：CZSO 2024-01-01",
    "穀物：CZSO 270229-25／2024 對穀產量",
    "內河全國合計：運輸統計／年鑑；分港本版無公開可散布數列",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of the Czech Republic（Wikimedia Commons，公有領域）"
  ],
  "ui": {
    "camera": "fly",
    "rail": true,
    "layerBar": true,
    "search": true,
    "exportImage": true,
    "fitClear": true
  },
  "maxZoom": 24,
  "theme": {
    "labelScale": 1.0
  }
};
