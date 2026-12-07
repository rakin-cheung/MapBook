/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "us",
  "catalog": {
    "group": "north-america",
    "order": 10,
    "name": "美國",
    "sub": "50 州＋華盛頓特區",
    "desc": "國家包：美利堅合眾 50 州與 DC。人口、BEA 州 GDP、產業比重、農業比重與主要港口；海外領土不畫進同一框。阿拉斯加與夏威夷按真實位置入圖。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      -98.5,
      39.5
    ]
  },
  "parent": {
    "page": "world",
    "id": "USA",
    "label": "世界地圖"
  },
  "title": "美國人口、州經濟與港口",
  "name": {
    "zhHant": "美國",
    "native": "United States",
    "en": "United States"
  },
  "lang": "zh-Hant",
  "outPad": 2.0,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 38.0,
    "lonMin": -179.5,
    "lonMax": -65.5,
    "latMin": 17.5,
    "latMax": 71.8,
    "pad": [
      28,
      24,
      28,
      40
    ],
    "innerWidth": 980
  },
  "summaryLabel": "全國摘要（本圖 50 州＋DC）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -179.5,
    "lonMax": -65.5,
    "latMin": 17.5,
    "latMax": 71.8,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "美國國旗",
    "source": "Wikimedia Commons File:Flag of the United States.svg。2026-12-06 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_the_United_States.svg",
    "downloaded": "2026-12-06"
  },
  "regionEmblems": {
    "AL": {
      "src": "assets/crests/AL.svg",
      "kind": "plate",
      "alt": "阿拉巴馬標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "AK": {
      "src": "assets/crests/AK.svg",
      "kind": "plate",
      "alt": "阿拉斯加標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "AZ": {
      "src": "assets/crests/AZ.svg",
      "kind": "plate",
      "alt": "亞利桑那標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "AR": {
      "src": "assets/crests/AR.svg",
      "kind": "plate",
      "alt": "阿肯色標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "CA": {
      "src": "assets/crests/CA.svg",
      "kind": "plate",
      "alt": "加利福尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "CO": {
      "src": "assets/crests/CO.svg",
      "kind": "plate",
      "alt": "科羅拉多標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "CT": {
      "src": "assets/crests/CT.svg",
      "kind": "plate",
      "alt": "康乃狄克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "DE": {
      "src": "assets/crests/DE.svg",
      "kind": "plate",
      "alt": "德拉瓦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "DC": {
      "src": "assets/crests/DC.svg",
      "kind": "plate",
      "alt": "華盛頓特區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "FL": {
      "src": "assets/crests/FL.svg",
      "kind": "plate",
      "alt": "佛羅里達標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "GA": {
      "src": "assets/crests/GA.svg",
      "kind": "plate",
      "alt": "喬治亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "HI": {
      "src": "assets/crests/HI.svg",
      "kind": "plate",
      "alt": "夏威夷標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ID": {
      "src": "assets/crests/ID.svg",
      "kind": "plate",
      "alt": "愛達荷標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "IL": {
      "src": "assets/crests/IL.svg",
      "kind": "plate",
      "alt": "伊利諾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "IN": {
      "src": "assets/crests/IN.svg",
      "kind": "plate",
      "alt": "印第安納標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "IA": {
      "src": "assets/crests/IA.svg",
      "kind": "plate",
      "alt": "愛荷華標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KS": {
      "src": "assets/crests/KS.svg",
      "kind": "plate",
      "alt": "堪薩斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KY": {
      "src": "assets/crests/KY.svg",
      "kind": "plate",
      "alt": "肯塔基標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "LA": {
      "src": "assets/crests/LA.svg",
      "kind": "plate",
      "alt": "路易安那標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ME": {
      "src": "assets/crests/ME.svg",
      "kind": "plate",
      "alt": "緬因標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MD": {
      "src": "assets/crests/MD.svg",
      "kind": "plate",
      "alt": "馬里蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MA": {
      "src": "assets/crests/MA.svg",
      "kind": "plate",
      "alt": "麻薩諸塞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MI": {
      "src": "assets/crests/MI.svg",
      "kind": "plate",
      "alt": "密西根標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MN": {
      "src": "assets/crests/MN.svg",
      "kind": "plate",
      "alt": "明尼蘇達標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MS": {
      "src": "assets/crests/MS.svg",
      "kind": "plate",
      "alt": "密西西比標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MO": {
      "src": "assets/crests/MO.svg",
      "kind": "plate",
      "alt": "密蘇里標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MT": {
      "src": "assets/crests/MT.svg",
      "kind": "plate",
      "alt": "蒙大拿標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NE": {
      "src": "assets/crests/NE.svg",
      "kind": "plate",
      "alt": "內布拉斯加標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NV": {
      "src": "assets/crests/NV.svg",
      "kind": "plate",
      "alt": "內華達標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NH": {
      "src": "assets/crests/NH.svg",
      "kind": "plate",
      "alt": "新罕布夏標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NJ": {
      "src": "assets/crests/NJ.svg",
      "kind": "plate",
      "alt": "紐澤西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NM": {
      "src": "assets/crests/NM.svg",
      "kind": "plate",
      "alt": "新墨西哥標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NY": {
      "src": "assets/crests/NY.svg",
      "kind": "plate",
      "alt": "紐約標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NC": {
      "src": "assets/crests/NC.svg",
      "kind": "plate",
      "alt": "北卡羅來納標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ND": {
      "src": "assets/crests/ND.svg",
      "kind": "plate",
      "alt": "北達科他標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "OH": {
      "src": "assets/crests/OH.svg",
      "kind": "plate",
      "alt": "俄亥俄標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "OK": {
      "src": "assets/crests/OK.svg",
      "kind": "plate",
      "alt": "奧克拉荷馬標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "OR": {
      "src": "assets/crests/OR.svg",
      "kind": "plate",
      "alt": "奧勒岡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "PA": {
      "src": "assets/crests/PA.svg",
      "kind": "plate",
      "alt": "賓夕法尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "RI": {
      "src": "assets/crests/RI.svg",
      "kind": "plate",
      "alt": "羅德島標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SC": {
      "src": "assets/crests/SC.svg",
      "kind": "plate",
      "alt": "南卡羅來納標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SD": {
      "src": "assets/crests/SD.svg",
      "kind": "plate",
      "alt": "南達科他標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TN": {
      "src": "assets/crests/TN.svg",
      "kind": "plate",
      "alt": "田納西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TX": {
      "src": "assets/crests/TX.svg",
      "kind": "plate",
      "alt": "德克薩斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "UT": {
      "src": "assets/crests/UT.svg",
      "kind": "plate",
      "alt": "猶他標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "VT": {
      "src": "assets/crests/VT.svg",
      "kind": "plate",
      "alt": "佛蒙特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "VA": {
      "src": "assets/crests/VA.svg",
      "kind": "plate",
      "alt": "維吉尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "WA": {
      "src": "assets/crests/WA.svg",
      "kind": "plate",
      "alt": "華盛頓標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "WV": {
      "src": "assets/crests/WV.svg",
      "kind": "plate",
      "alt": "西維吉尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "WI": {
      "src": "assets/crests/WI.svg",
      "kind": "plate",
      "alt": "威斯康辛標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "WY": {
      "src": "assets/crests/WY.svg",
      "kind": "plate",
      "alt": "懷俄明標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "人口：Census Vintage 2024 州居民估計。面積：Cartographic Boundary 2024 州 ALAND+AWATER。州 GDP 與產業比重：BEA SAGDP2 2024 年當期美元。港口貨運：USACE／BTS 2023 Top25（短噸）。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads；未另拆高速鐵路）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，Major Highway／expressway）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 150000000,
      "label": "門戶港（年合計 ≥ 1.5 億短噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 50000000,
      "label": "區域港（≥ 5,000 萬短噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港（Top25 其餘）",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫美利堅合眾（United States）50 州與華盛頓特區。波多黎各、關島、美屬維京群島等海外領土不畫進同一框，也不造陸橋、不拉近。",
    "阿拉斯加與夏威夷按真實經緯入圖（與馬來西亞半島／婆羅洲同一做法）。引擎沒有與全圖範圍分開的開頭視野設定，所以開頭是整幅真實範圍的適配畫面；縮出後仍可見阿拉斯加與夏威夷。連續 48 州在畫面中部偏右，不會被嵌套小圖取代。",
    "經濟規模高度集中在加利福尼亞、德克薩斯與紐約；海運門戶在墨西哥灣（休士頓、南路易安那、科珀斯克里斯蒂）與紐約／紐澤西。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "BEA 全國 GDP 與各州加總之差反映海外活動（境外軍事等），不可攤到各州。海外領土數字也不攤進圖上 51 區。不可用人口占比去分攤全國 GDP。"
  },
  "notes": [
    "經濟色階是 2024 年當期美元州 GDP（百萬美元）。人均 GDP＝州 GDP×1e6÷Census 2024 居民人口（本圖計算）。",
    "產業比重是各部門占該州 GDP（SAGDP2）。製造業為 Line 12；民間服務提供產業為 Line 92；政府為 Line 83。",
    "農糧色階目前用農林漁占 GDP 比重。分州穀物公噸產量本版待補，不以附加價值回推產量。",
    "港口貨運是 USACE／BTS 2023 年 Top25 短噸。內陸州無已列港者為 0。紐約／紐澤西港整列歸紐約州。全國 Top25 約 18.7 億短噸。",
    "公路只畫 Natural Earth 的主要幹道／高速公路；鐵路為 NE 示意線。不畫地鐵與輕軌。"
  ],
  "limitations": [
    "海外領土（波多黎各、關島等）不入圖、不造陸橋、不拉近。全國統計若口徑含它們或海外活動，在摘要與限制中註明，不攤進圖上 51 區。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。加拿大、墨西哥、古巴等不可選、不著色、不計入美國統計；漸隱沿投影框（bandDeg 0.55°）。",
    "引擎沒有與幾何全幅分開的開頭視野（homeView）。開頭＝投影窗適配；阿拉斯加、夏威夷以真實位置入圖，可用縮出查看。阿拉斯加已去掉跨日界線、落在東經的阿留申碎片（引擎不處理 ±180°）。",
    "BEA 2024 州 GDP；全國合計 29,380,991 百萬美元，本圖 51 區加總 29,222,370 百萬美元，差額約 158,621 百萬美元為海外活動，未攤入。",
    "人均 GDP 會受跨州通勤扭曲；華盛頓特區偏高。人口用 Census 2024，GDP 用 BEA 2024，年份對齊但機關不同。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是 TIGER／FHWA 測線。",
    "51 區未取得可清楚再利用授權的官方州徽，故用淺色字母板。國旗為美國國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分州穀物產量、州失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：U.S. Census Bureau Cartographic Boundary Files 2024 States（1:5,000,000）",
    "人口：Census Population Estimates Vintage 2024（NST-EST2024-ALLDATA）",
    "州 GDP／產業：BEA SAGDP2 Gross Domestic Product by State（2024，當期美元）",
    "港口：USACE WCSC 2023 via BTS Port Performance Freight Statistics 2026 Annual Report Table 5",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of the United States（Wikimedia Commons）"
  ]
};
