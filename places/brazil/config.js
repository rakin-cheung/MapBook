/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "brazil",
  "catalog": {
    "group": "south-america",
    "order": 10,
    "name": "巴西",
    "sub": "26 州＋聯邦區",
    "desc": "國家包：巴西 26 州與聯邦區。人口、IBGE SCR 州級 GDP、產業附加價值比重與主要港口；真實經緯入圖。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      -51.0,
      -14.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "BRA",
    "label": "世界地圖"
  },
  "title": "巴西人口、州級經濟與港口",
  "name": {
    "zhHant": "巴西",
    "native": "Brasil",
    "en": "Brazil"
  },
  "lang": "zh-Hant",
  "outPad": 1.2,
  "projection": {
    "type": "equirectangular",
    "standardParallel": -15.0,
    "lonMin": -74.5,
    "lonMax": -32.2,
    "latMin": -34.0,
    "latMax": 5.6,
    "pad": [
      28,
      24,
      28,
      36
    ],
    "innerWidth": 980
  },
  "summaryLabel": "全國摘要（本圖 26 州＋聯邦區）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -74.5,
    "lonMax": -32.2,
    "latMin": -34.0,
    "latMax": 5.6,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "巴西國旗",
    "source": "Wikimedia Commons File:Flag of Brazil.svg。2026-12-07 下載。",
    "license": "Public domain（巴西政府作品）",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Brazil.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "RO": {
      "src": "assets/crests/RO.svg",
      "kind": "plate",
      "alt": "朗多尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AC": {
      "src": "assets/crests/AC.svg",
      "kind": "plate",
      "alt": "阿克里標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AM": {
      "src": "assets/crests/AM.svg",
      "kind": "plate",
      "alt": "亞馬遜標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "RR": {
      "src": "assets/crests/RR.svg",
      "kind": "plate",
      "alt": "羅賴馬標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "PA": {
      "src": "assets/crests/PA.svg",
      "kind": "plate",
      "alt": "帕拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AP": {
      "src": "assets/crests/AP.svg",
      "kind": "plate",
      "alt": "阿馬帕標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TO": {
      "src": "assets/crests/TO.svg",
      "kind": "plate",
      "alt": "托坎廷斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MA": {
      "src": "assets/crests/MA.svg",
      "kind": "plate",
      "alt": "馬拉尼昂標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "PI": {
      "src": "assets/crests/PI.svg",
      "kind": "plate",
      "alt": "皮奧伊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CE": {
      "src": "assets/crests/CE.svg",
      "kind": "plate",
      "alt": "塞阿拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "RN": {
      "src": "assets/crests/RN.svg",
      "kind": "plate",
      "alt": "北里奧格蘭德標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "PB": {
      "src": "assets/crests/PB.svg",
      "kind": "plate",
      "alt": "帕拉伊巴標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "PE": {
      "src": "assets/crests/PE.svg",
      "kind": "plate",
      "alt": "伯南布哥標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AL": {
      "src": "assets/crests/AL.svg",
      "kind": "plate",
      "alt": "阿拉戈斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SE": {
      "src": "assets/crests/SE.svg",
      "kind": "plate",
      "alt": "塞爾希培標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BA": {
      "src": "assets/crests/BA.svg",
      "kind": "plate",
      "alt": "巴伊亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MG": {
      "src": "assets/crests/MG.svg",
      "kind": "plate",
      "alt": "米納斯吉拉斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ES": {
      "src": "assets/crests/ES.svg",
      "kind": "plate",
      "alt": "聖埃斯皮里圖標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "RJ": {
      "src": "assets/crests/RJ.svg",
      "kind": "plate",
      "alt": "里約熱內盧標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SP": {
      "src": "assets/crests/SP.svg",
      "kind": "plate",
      "alt": "聖保羅標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "PR": {
      "src": "assets/crests/PR.svg",
      "kind": "plate",
      "alt": "巴拉那標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SC": {
      "src": "assets/crests/SC.svg",
      "kind": "plate",
      "alt": "聖卡塔琳娜標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "RS": {
      "src": "assets/crests/RS.svg",
      "kind": "plate",
      "alt": "南里奧格蘭德標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MS": {
      "src": "assets/crests/MS.svg",
      "kind": "plate",
      "alt": "南馬托格羅索標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MT": {
      "src": "assets/crests/MT.svg",
      "kind": "plate",
      "alt": "馬托格羅索標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "GO": {
      "src": "assets/crests/GO.svg",
      "kind": "plate",
      "alt": "戈亞斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "DF": {
      "src": "assets/crests/DF.svg",
      "kind": "plate",
      "alt": "聯邦區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州／聯邦區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "人口：IBGE 2024-07-01（送交 TCU）。面積：SIDRA 4714／2022。州 GDP：SCR 2024 人均×人口。產業附加價值比重：SIDRA 5938／2021。港口：ANTAQ／港務局 2024 已列港。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads）",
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
      "min": 30000000,
      "label": "區域港（≥ 3,000 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫巴西（Brasil）26 個州與聯邦區（Distrito Federal）。不畫海外飛地，也不把未入圖港口噸數攤進各州。",
    "費爾南多·迪諾羅尼亞等離島隨伯南布哥等州真實經緯入圖，沒有造陸橋、沒有嵌套小圖。",
    "經濟規模集中在聖保羅、里約熱內盧與米納斯吉拉斯；鐵礦石與穀物出海可見於馬拉尼昂的蓬塔達馬代拉、桑托斯與巴拉那瓜等港。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "州 GDP 來自 IBGE SCR 2024 公布的人均 PIB×官方人口，不是用人口占比去分攤全國 GDP。產業色階是 2021 年市政 PIB 系列在 UF 層的附加價值比重（SCR 2024 細表本環境未能下載）。港口色階只加總本圖已列港；全國水運 1,320 Mt 另見摘要。"
  },
  "notes": [
    "經濟色階是 2024 年當期價州／聯邦區 GDP（百萬雷亞爾）。人均用 SCR 2024 公布值。",
    "產業比重來自 2021 年 VAB；「工業」含採礦、製造、公用事業與營造，不是僅製造業。",
    "農糧色階目前用農林牧占 VAB 比重。分州穀物公噸產量本版待補。",
    "人口用 2024-07-01；面積用 2022 普查單位面積。"
  ],
  "limitations": [
    "邊界為 Natural Earth 10m admin-1，不是 IBGE 官方行政界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。阿根廷、玻利維亞、秘魯、哥倫比亞、委內瑞拉、圭亞那、蘇利南、法屬圭亞那、巴拉圭、烏拉圭等不可選、不著色、不計入巴西統計；漸隱沿投影框（bandDeg 0.9°）。",
    "SCR 2024 Conta da Produção 細表在本環境下載失敗（ftp.ibge.gov.br 回 500），產業細分暫用 SIDRA 5938／2021。",
    "港口僅列有公開 2024 噸數的主要港；全國水運與公共港合計遠大於已列港，差額未攤。座標為公開約位，不是官方碼頭座標。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。",
    "27 單位未取得可清楚再利用授權的官方紋章，故用淺色字母板。國旗為巴西國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分州穀物產量、失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 – States, Provinces（公有領域；非官方行政界）",
    "人口：IBGE Estimativas da população／TCU（2024-07-01）",
    "面積：SIDRA 表 4714（2022）",
    "州 GDP／人均：IBGE SCR 2024（新聞稿人均 × 人口）",
    "產業 VAB 比重：SIDRA 表 5938（2021）",
    "港口：ANTAQ／PortosRio／Portos do Paraná 2024 公開數字",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Brazil（Wikimedia Commons／公有領域）"
  ]
};
