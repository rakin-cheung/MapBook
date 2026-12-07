/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "russia",
  "catalog": {
    "group": "europe",
    "order": 40,
    "name": "俄羅斯",
    "sub": "84 個聯邦主體（全境）",
    "desc": "國家包：全俄羅斯聯邦 84 個統計可對位主體（含加里寧格勒飛地；克里米亞／塞瓦斯托波爾標爭議）。人口、Rosstat GRP、產業比重與主要海港位置。目錄歸歐洲組，範圍含亞洲部分。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      90.0,
      60.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "RUS",
    "label": "世界地圖"
  },
  "title": "俄羅斯人口、地區經濟與港口",
  "name": {
    "zhHant": "俄羅斯",
    "native": "Россия",
    "en": "Russia"
  },
  "lang": "zh-Hant",
  "outPad": 2.2,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 60.0,
    "lonMin": 19.0,
    "lonMax": 180.0,
    "latMin": 41.0,
    "latMax": 82.0,
    "pad": [
      28,
      24,
      28,
      40
    ],
    "innerWidth": 980
  },
  "summaryLabel": "全國摘要（本圖 84 主體）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 19.0,
    "lonMax": 180.0,
    "latMin": 41.0,
    "latMax": 82.0,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到經度 19°–180°。楚科奇日界線以東（本圖經度>180）無陰影底圖；窗內鄰國地貌是底圖，不是行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "俄羅斯國旗",
    "source": "俄羅斯國旗三色（白／藍／紅）。公有領域；本圖為簡化 SVG。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Russia.svg",
    "downloaded": "2026-12-06"
  },
  "regionEmblems": {
    "AD": {
      "src": "assets/crests/AD.svg",
      "kind": "plate",
      "alt": "阿迪格標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "AL": {
      "src": "assets/crests/AL.svg",
      "kind": "plate",
      "alt": "阿爾泰共和國標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ALT": {
      "src": "assets/crests/ALT.svg",
      "kind": "plate",
      "alt": "阿爾泰邊疆區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "AMU": {
      "src": "assets/crests/AMU.svg",
      "kind": "plate",
      "alt": "阿穆爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ARK": {
      "src": "assets/crests/ARK.svg",
      "kind": "plate",
      "alt": "阿爾漢格爾斯克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "AST": {
      "src": "assets/crests/AST.svg",
      "kind": "plate",
      "alt": "阿斯特拉罕標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "BA": {
      "src": "assets/crests/BA.svg",
      "kind": "plate",
      "alt": "巴什科爾托斯坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "BEL": {
      "src": "assets/crests/BEL.svg",
      "kind": "plate",
      "alt": "別爾哥羅德標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "BRY": {
      "src": "assets/crests/BRY.svg",
      "kind": "plate",
      "alt": "布良斯克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "BU": {
      "src": "assets/crests/BU.svg",
      "kind": "plate",
      "alt": "布里亞特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "CE": {
      "src": "assets/crests/CE.svg",
      "kind": "plate",
      "alt": "車臣標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "CHE": {
      "src": "assets/crests/CHE.svg",
      "kind": "plate",
      "alt": "車里雅賓斯克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "CHU": {
      "src": "assets/crests/CHU.svg",
      "kind": "plate",
      "alt": "楚科奇標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "CR": {
      "src": "assets/crests/CR.svg",
      "kind": "plate",
      "alt": "克里米亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "CU": {
      "src": "assets/crests/CU.svg",
      "kind": "plate",
      "alt": "楚瓦什標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "DA": {
      "src": "assets/crests/DA.svg",
      "kind": "plate",
      "alt": "達吉斯坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "IN": {
      "src": "assets/crests/IN.svg",
      "kind": "plate",
      "alt": "印古什標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "IRK": {
      "src": "assets/crests/IRK.svg",
      "kind": "plate",
      "alt": "伊爾庫茨克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "IVA": {
      "src": "assets/crests/IVA.svg",
      "kind": "plate",
      "alt": "伊万諾沃標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KB": {
      "src": "assets/crests/KB.svg",
      "kind": "plate",
      "alt": "卡巴爾達－巴爾卡爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KC": {
      "src": "assets/crests/KC.svg",
      "kind": "plate",
      "alt": "卡拉恰伊－切爾克斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KDA": {
      "src": "assets/crests/KDA.svg",
      "kind": "plate",
      "alt": "克拉斯諾達爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KEM": {
      "src": "assets/crests/KEM.svg",
      "kind": "plate",
      "alt": "克麥羅沃標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KGD": {
      "src": "assets/crests/KGD.svg",
      "kind": "plate",
      "alt": "加里寧格勒標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KGN": {
      "src": "assets/crests/KGN.svg",
      "kind": "plate",
      "alt": "庫爾干標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KHA": {
      "src": "assets/crests/KHA.svg",
      "kind": "plate",
      "alt": "哈巴羅夫斯克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KHM": {
      "src": "assets/crests/KHM.svg",
      "kind": "plate",
      "alt": "漢特－曼西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KIR": {
      "src": "assets/crests/KIR.svg",
      "kind": "plate",
      "alt": "基洛夫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KK": {
      "src": "assets/crests/KK.svg",
      "kind": "plate",
      "alt": "哈卡斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KL": {
      "src": "assets/crests/KL.svg",
      "kind": "plate",
      "alt": "卡爾梅克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KLU": {
      "src": "assets/crests/KLU.svg",
      "kind": "plate",
      "alt": "卡盧加標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KO": {
      "src": "assets/crests/KO.svg",
      "kind": "plate",
      "alt": "科米標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KOS": {
      "src": "assets/crests/KOS.svg",
      "kind": "plate",
      "alt": "科斯特羅馬標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KR": {
      "src": "assets/crests/KR.svg",
      "kind": "plate",
      "alt": "卡累利阿標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KRS": {
      "src": "assets/crests/KRS.svg",
      "kind": "plate",
      "alt": "庫爾斯克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KYA": {
      "src": "assets/crests/KYA.svg",
      "kind": "plate",
      "alt": "克拉斯諾亞爾斯克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "LEN": {
      "src": "assets/crests/LEN.svg",
      "kind": "plate",
      "alt": "列寧格勒標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "LIP": {
      "src": "assets/crests/LIP.svg",
      "kind": "plate",
      "alt": "利佩茨克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MAG": {
      "src": "assets/crests/MAG.svg",
      "kind": "plate",
      "alt": "馬加丹標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ME": {
      "src": "assets/crests/ME.svg",
      "kind": "plate",
      "alt": "馬里埃爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MO": {
      "src": "assets/crests/MO.svg",
      "kind": "plate",
      "alt": "莫爾多瓦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MOS": {
      "src": "assets/crests/MOS.svg",
      "kind": "plate",
      "alt": "莫斯科州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MOW": {
      "src": "assets/crests/MOW.svg",
      "kind": "plate",
      "alt": "莫斯科市標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MUR": {
      "src": "assets/crests/MUR.svg",
      "kind": "plate",
      "alt": "摩爾曼斯克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NEN": {
      "src": "assets/crests/NEN.svg",
      "kind": "plate",
      "alt": "涅涅茨標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NGR": {
      "src": "assets/crests/NGR.svg",
      "kind": "plate",
      "alt": "諾夫哥羅德標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NIZ": {
      "src": "assets/crests/NIZ.svg",
      "kind": "plate",
      "alt": "下諾夫哥羅德標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NVS": {
      "src": "assets/crests/NVS.svg",
      "kind": "plate",
      "alt": "新西伯利亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "OMS": {
      "src": "assets/crests/OMS.svg",
      "kind": "plate",
      "alt": "鄂木斯克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ORE": {
      "src": "assets/crests/ORE.svg",
      "kind": "plate",
      "alt": "奧倫堡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ORL": {
      "src": "assets/crests/ORL.svg",
      "kind": "plate",
      "alt": "奧廖爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "PER": {
      "src": "assets/crests/PER.svg",
      "kind": "plate",
      "alt": "彼爾姆標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "PNZ": {
      "src": "assets/crests/PNZ.svg",
      "kind": "plate",
      "alt": "奔薩標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "PRI": {
      "src": "assets/crests/PRI.svg",
      "kind": "plate",
      "alt": "濱海邊疆區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "PSK": {
      "src": "assets/crests/PSK.svg",
      "kind": "plate",
      "alt": "普斯科夫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ROS": {
      "src": "assets/crests/ROS.svg",
      "kind": "plate",
      "alt": "羅斯托夫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "RYA": {
      "src": "assets/crests/RYA.svg",
      "kind": "plate",
      "alt": "梁贊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SA": {
      "src": "assets/crests/SA.svg",
      "kind": "plate",
      "alt": "薩哈（雅庫特）標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SAK": {
      "src": "assets/crests/SAK.svg",
      "kind": "plate",
      "alt": "薩哈林標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SAM": {
      "src": "assets/crests/SAM.svg",
      "kind": "plate",
      "alt": "薩馬拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SAR": {
      "src": "assets/crests/SAR.svg",
      "kind": "plate",
      "alt": "薩拉托夫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SE": {
      "src": "assets/crests/SE.svg",
      "kind": "plate",
      "alt": "北奧塞梯－阿蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SEV": {
      "src": "assets/crests/SEV.svg",
      "kind": "plate",
      "alt": "塞瓦斯托波爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SMO": {
      "src": "assets/crests/SMO.svg",
      "kind": "plate",
      "alt": "斯摩棱斯克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SPE": {
      "src": "assets/crests/SPE.svg",
      "kind": "plate",
      "alt": "聖彼得堡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "STA": {
      "src": "assets/crests/STA.svg",
      "kind": "plate",
      "alt": "斯塔夫羅波爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SVE": {
      "src": "assets/crests/SVE.svg",
      "kind": "plate",
      "alt": "斯維爾德洛夫斯克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TA": {
      "src": "assets/crests/TA.svg",
      "kind": "plate",
      "alt": "韃靼斯坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TAM": {
      "src": "assets/crests/TAM.svg",
      "kind": "plate",
      "alt": "坦波夫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TOM": {
      "src": "assets/crests/TOM.svg",
      "kind": "plate",
      "alt": "托木斯克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TUL": {
      "src": "assets/crests/TUL.svg",
      "kind": "plate",
      "alt": "圖拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TVE": {
      "src": "assets/crests/TVE.svg",
      "kind": "plate",
      "alt": "特維爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TY": {
      "src": "assets/crests/TY.svg",
      "kind": "plate",
      "alt": "圖瓦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TYU": {
      "src": "assets/crests/TYU.svg",
      "kind": "plate",
      "alt": "秋明標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "UD": {
      "src": "assets/crests/UD.svg",
      "kind": "plate",
      "alt": "烏德穆爾特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ULY": {
      "src": "assets/crests/ULY.svg",
      "kind": "plate",
      "alt": "烏里揚諾夫斯克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "VGG": {
      "src": "assets/crests/VGG.svg",
      "kind": "plate",
      "alt": "伏爾加格勒標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "VLA": {
      "src": "assets/crests/VLA.svg",
      "kind": "plate",
      "alt": "弗拉基米爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "VLG": {
      "src": "assets/crests/VLG.svg",
      "kind": "plate",
      "alt": "沃洛格達標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "VOR": {
      "src": "assets/crests/VOR.svg",
      "kind": "plate",
      "alt": "沃羅涅日標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "YAN": {
      "src": "assets/crests/YAN.svg",
      "kind": "plate",
      "alt": "亞馬爾－涅涅茨標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "YAR": {
      "src": "assets/crests/YAR.svg",
      "kind": "plate",
      "alt": "雅羅斯拉夫爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "YEV": {
      "src": "assets/crests/YEV.svg",
      "kind": "plate",
      "alt": "猶太自治州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ZAB": {
      "src": "assets/crests/ZAB.svg",
      "kind": "plate",
      "alt": "外貝加爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方主體徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "人口：Rosstat／EMISS 61751，2024-01-01。地區 GRP 與產業比重：EMISS 61497，2024 年當期價。面積：Rosstat 年鑑口径主體面積。港口貨運與機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 1,
      "label": "已列港（噸數待補）",
      "tone": "local"
    },
    {
      "min": 0,
      "label": "無已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫俄羅斯聯邦 84 個統計可對位的聯邦主體，含歐洲與亞洲部分、加里寧格勒飛地，以及標明爭議的克里米亞與塞瓦斯托波爾。",
    "目錄放在「歐洲」組，但範圍是全境，不是只畫歐洲俄羅斯。楚科奇日界線以東尖角因引擎限制未入圖。",
    "經濟規模最大的是莫斯科市；資源型主體（漢特－曼西、亞馬爾－涅涅茨等）GRP 亦高。海港門戶分布在黑海、波羅的海、北極與遠東。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "地區 GRP 來自 Rosstat 官方列，不是用人口占比去分攤全國 GDP。克里米亞與塞瓦斯托波爾有帳戶數字，但屬爭議區。頓涅茨克、盧甘斯克、赫爾松、札波羅熱的控制與地位有爭議；本圖不畫成可選主體，也不把其數字攤進其他區。"
  },
  "notes": [
    "經濟色階是 2024 年當期價地區 GRP（百萬盧布）。人均 GRP 為本圖用官方 GRP÷2024-01-01 人口算出。",
    "產業比重是各部門占該主體 GRP（A 農林漁；B–E 生產／工業；F 營造；G–T 服務）。",
    "農糧色階目前用農林漁占 GRP 比重。分主體穀物公噸產量本版待補。",
    "港口目前只列主要海港位置；貨運公噸待補。主體 portsCargo 暫為 0，不是把全國噸數攤進各區。",
    "公路只畫 Natural Earth 的高速公路／主要幹道；鐵路為 NE 示意線。不畫地鐵與輕軌。",
    "加里寧格勒維持真實經緯，無陸橋、無嵌套小圖；靠 outPad 讓本體可讀。"
  ],
  "limitations": [
    "行政區界為 Natural Earth 10m Admin 1（adm0_a3=RUS，公有領域），已大幅簡化，不是官方行政界。id 為 ISO 3166-2（去掉 RU-；克里米亞 CR、塞瓦斯托波爾 SEV）。畫 84 主體。",
    "目錄歸 europe 組，但本包覆蓋全俄羅斯聯邦（含西伯利亞與遠東），不是只畫歐洲俄羅斯。",
    "楚科奇跨日界線：引擎不處理跨 ±180° 的多邊形，故只畫 ≤180°E 的部分；日界線以東（西半球）尖角未入圖，面積與人口仍用官方全主體數字。",
    "克里米亞、塞瓦斯托波爾：2014 年後列入 Rosstat；其地位有國際爭議。本圖可選並標爭議，只表示統計與資料來源範圍，不作主權或政治地位認定。",
    "頓涅茨克、盧甘斯克、赫爾松、札波羅熱：控制與地位有爭議，本圖不畫成可選俄羅斯主體。全國人口與 GRP 用「未計入新主體」列，避免把片面納入區攤進其他主體。",
    "秋明、阿爾漢格爾斯克用「不含自治區」列；漢特－曼西、亞馬爾－涅涅茨、涅涅茨另列，避免重複計算。",
    "全國面積為本圖 84 主體面積加總（約 1,666 萬 km²），與年鑑全國欄可能因水体／口徑／未入圖領土而不同。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。鄰國不可選、不著色、不計入本圖統計。漸隱沿投影框（bandDeg 0.7°）。",
    "港口貨運、機場旅客量、分主體穀物、失業與生育率、可再散布的主體徽本版待補。主體徽為字母板。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。本版未另做山地範圍平滑外框。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 States（公有領域）；id 為 ISO 3166-2 主體代碼",
    "地區 GRP／產業：Rosstat EMISS 61497（當期價，2024）",
    "人口：Rosstat EMISS 61751（2024-01-01）",
    "面積：Rosstat 年鑑口径主體面積（тыс. км²）",
    "港口座標：公開約位（UN/LOCODE／通行港址）；噸數待補",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M（至 180°E）",
    "國旗：俄羅斯國旗（公有領域）"
  ]
};
