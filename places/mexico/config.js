/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "mexico",
  "catalog": {
    "group": "north-america",
    "order": 30,
    "name": "墨西哥",
    "sub": "31 州＋墨西哥城",
    "desc": "國家包：墨西哥 31 州與墨西哥城。人口、INEGI PIBE 州／實體 GDP、產業比重、初級活動比重與主要港口；下加半島與尤卡坦按真實位置入圖。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      -102.0,
      23.5
    ]
  },
  "parent": {
    "page": "world",
    "id": "MEX",
    "label": "世界地圖"
  },
  "title": "墨西哥人口、州經濟與港口",
  "name": {
    "zhHant": "墨西哥",
    "native": "México",
    "en": "Mexico"
  },
  "lang": "zh-Hant",
  "outPad": 2.0,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 23.5,
    "lonMin": -118.5,
    "lonMax": -86.5,
    "latMin": 14.2,
    "latMax": 32.8,
    "pad": [
      28,
      24,
      28,
      40
    ],
    "innerWidth": 980
  },
  "summaryLabel": "全國摘要（本圖 31 州＋墨西哥城）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -118.5,
    "lonMax": -86.5,
    "latMin": 14.2,
    "latMax": 32.8,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "墨西哥國旗",
    "source": "Wikimedia Commons File:Flag of Mexico.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Mexico.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "AGU": {
      "src": "assets/crests/AGU.svg",
      "kind": "plate",
      "alt": "阿瓜斯卡連特斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BCN": {
      "src": "assets/crests/BCN.svg",
      "kind": "plate",
      "alt": "下加利福尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BCS": {
      "src": "assets/crests/BCS.svg",
      "kind": "plate",
      "alt": "南下加利福尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CAM": {
      "src": "assets/crests/CAM.svg",
      "kind": "plate",
      "alt": "坎佩切標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "COA": {
      "src": "assets/crests/COA.svg",
      "kind": "plate",
      "alt": "科阿韋拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "COL": {
      "src": "assets/crests/COL.svg",
      "kind": "plate",
      "alt": "科利馬標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CHP": {
      "src": "assets/crests/CHP.svg",
      "kind": "plate",
      "alt": "恰帕斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CHH": {
      "src": "assets/crests/CHH.svg",
      "kind": "plate",
      "alt": "奇瓦瓦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CMX": {
      "src": "assets/crests/CMX.svg",
      "kind": "plate",
      "alt": "墨西哥城標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "DUR": {
      "src": "assets/crests/DUR.svg",
      "kind": "plate",
      "alt": "杜蘭戈標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "GUA": {
      "src": "assets/crests/GUA.svg",
      "kind": "plate",
      "alt": "瓜納華托標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "GRO": {
      "src": "assets/crests/GRO.svg",
      "kind": "plate",
      "alt": "格雷羅標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "HID": {
      "src": "assets/crests/HID.svg",
      "kind": "plate",
      "alt": "伊達爾戈標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "JAL": {
      "src": "assets/crests/JAL.svg",
      "kind": "plate",
      "alt": "哈利斯科標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MEX": {
      "src": "assets/crests/MEX.svg",
      "kind": "plate",
      "alt": "墨西哥州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MIC": {
      "src": "assets/crests/MIC.svg",
      "kind": "plate",
      "alt": "米卻肯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MOR": {
      "src": "assets/crests/MOR.svg",
      "kind": "plate",
      "alt": "莫雷洛斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NAY": {
      "src": "assets/crests/NAY.svg",
      "kind": "plate",
      "alt": "納亞里特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NLE": {
      "src": "assets/crests/NLE.svg",
      "kind": "plate",
      "alt": "新萊昂標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "OAX": {
      "src": "assets/crests/OAX.svg",
      "kind": "plate",
      "alt": "瓦哈卡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "PUE": {
      "src": "assets/crests/PUE.svg",
      "kind": "plate",
      "alt": "普埃布拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "QUE": {
      "src": "assets/crests/QUE.svg",
      "kind": "plate",
      "alt": "克雷塔羅標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ROO": {
      "src": "assets/crests/ROO.svg",
      "kind": "plate",
      "alt": "金塔納羅奧標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SLP": {
      "src": "assets/crests/SLP.svg",
      "kind": "plate",
      "alt": "聖路易斯波托西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SIN": {
      "src": "assets/crests/SIN.svg",
      "kind": "plate",
      "alt": "錫那羅亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SON": {
      "src": "assets/crests/SON.svg",
      "kind": "plate",
      "alt": "索諾拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TAB": {
      "src": "assets/crests/TAB.svg",
      "kind": "plate",
      "alt": "塔瓦斯科標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TAM": {
      "src": "assets/crests/TAM.svg",
      "kind": "plate",
      "alt": "塔毛利帕斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TLA": {
      "src": "assets/crests/TLA.svg",
      "kind": "plate",
      "alt": "特拉斯卡拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VER": {
      "src": "assets/crests/VER.svg",
      "kind": "plate",
      "alt": "韋拉克魯斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "YUC": {
      "src": "assets/crests/YUC.svg",
      "kind": "plate",
      "alt": "尤卡坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ZAC": {
      "src": "assets/crests/ZAC.svg",
      "kind": "plate",
      "alt": "薩卡特卡斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    }
  },
  "contextLand": {
    "fade": {
      "bandDeg": 0.8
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
  "yearNote": "人口：INEGI EIC 2025《Panorama》（2025-10-15）。領土面積：同刊。州／實體 GDP：INEGI PIBE 2024，2018 年固定價（2025-12-05 公報）。產業比重：PIBE 開放資料 2023 初步 VAB。港口：SEMAR 2024 商業貨運（經公開轉述）。機場旅客量本版待補。",
  "intro": [
    "本圖畫墨西哥 31 個州與墨西哥城（32 個聯邦實體），用來對照人口、地區 GDP、產業結構與主要港口。",
    "下加利福尼亞半島與尤卡坦半島按真實經緯入圖；開頭是整幅適配，沒有嵌套小圖。",
    "經濟色階用 INEGI PIBE 2024 的 2018 年固定價；當期價全國欄只寫在摘要，不攤到各區。",
    "鄰國（美國、瓜地馬拉、貝里斯等）只作相連陸地示意，不可選、不著色、不計入本包統計。"
  ],
  "limitations": [
    "邊界為 Natural Earth 10m admin-1，不是 INEGI 官方行政界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。美國、瓜地馬拉、貝里斯、古巴邊緣等不可選、不著色、不計入墨西哥統計；漸隱沿投影框（bandDeg 0.8°）。",
    "下加半島與尤卡坦按真實位置入圖；開頭＝投影窗適配＋outPad 2.0，不是嵌套小圖。",
    "INEGI PIBE 2024：全國固定價 25,365（千億披索）；32 區加總 25,366，差額 1 未調整各區。當期價全國 33,506,847 百萬披索不攤入。",
    "產業結構用 2023 初步 VAB（開放資料）；與 2024 GDP 規模年份不同。",
    "港口為 SEMAR 2024 商業貨運，本圖列 10 港；全國 169.8 Mt，差額未攤。座標為公開約位。原始年報宜再核對。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。",
    "32 實體未取得可清楚再利用授權的官方紋章，故用淺色字母板。國旗為墨西哥國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分州穀物產量、失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 – States, Provinces（公有領域；非官方行政界）",
    "人口／領土面積：INEGI EIC 2025《Panorama sociodemográfico》",
    "州／實體 GDP：INEGI PIBE 2024（2018 年固定價；2025-12-05 公報）",
    "產業比重：INEGI PIBE 開放資料 2023 初步 VAB",
    "港口：SEMAR 2024 商業貨運（經瓜納華托州政府公開轉述）",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Mexico（Wikimedia Commons／公有領域）"
  ]
};
