/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "egypt",
  "catalog": {
    "group": "africa",
    "order": 20,
    "name": "埃及",
    "sub": "27 省（MPED 地區帳戶）",
    "desc": "國家包：埃及 27 省。人口（CAPMAS 2024/1/1）、地區 GDP（MPED 2020/21）、農／製造比重、已列海港貨運。加薩等鄰區為示意陸地。",
    "tags": [
      "人口",
      "地區 GDP",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      30.5,
      26.5
    ]
  },
  "parent": {
    "page": "world",
    "id": "EGY",
    "label": "世界地圖"
  },
  "title": "埃及人口、地區 GDP 與港口",
  "name": {
    "zhHant": "埃及",
    "native": "مصر",
    "en": "Egypt"
  },
  "lang": "zh-Hant",
  "outPad": 2.8,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 26.5,
    "lonMin": 24.45,
    "lonMax": 37.15,
    "latMin": 21.65,
    "latMax": 31.85,
    "pad": [
      32,
      26,
      32,
      44
    ],
    "innerWidth": 720
  },
  "summaryLabel": "全國摘要（本圖 27 省）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 24.45,
    "lonMax": 37.15,
    "latMin": 21.65,
    "latMax": 31.85,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "埃及國旗",
    "source": "Wikimedia Commons File:Flag of Egypt.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Egypt.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "EG-C": {
      "src": "assets/crests/EG-C.svg",
      "kind": "plate",
      "alt": "開羅標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-GZ": {
      "src": "assets/crests/EG-GZ.svg",
      "kind": "plate",
      "alt": "吉薩標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-ALX": {
      "src": "assets/crests/EG-ALX.svg",
      "kind": "plate",
      "alt": "亞歷山大標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-KB": {
      "src": "assets/crests/EG-KB.svg",
      "kind": "plate",
      "alt": "蓋尤比亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-SHR": {
      "src": "assets/crests/EG-SHR.svg",
      "kind": "plate",
      "alt": "東部省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-DK": {
      "src": "assets/crests/EG-DK.svg",
      "kind": "plate",
      "alt": "達卡赫利亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-BH": {
      "src": "assets/crests/EG-BH.svg",
      "kind": "plate",
      "alt": "布海拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-PTS": {
      "src": "assets/crests/EG-PTS.svg",
      "kind": "plate",
      "alt": "塞得港標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-GH": {
      "src": "assets/crests/EG-GH.svg",
      "kind": "plate",
      "alt": "西部省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-MNF": {
      "src": "assets/crests/EG-MNF.svg",
      "kind": "plate",
      "alt": "米努夫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-KFS": {
      "src": "assets/crests/EG-KFS.svg",
      "kind": "plate",
      "alt": "謝赫村標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-FYM": {
      "src": "assets/crests/EG-FYM.svg",
      "kind": "plate",
      "alt": "法尤姆標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-MN": {
      "src": "assets/crests/EG-MN.svg",
      "kind": "plate",
      "alt": "明亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-AST": {
      "src": "assets/crests/EG-AST.svg",
      "kind": "plate",
      "alt": "艾斯尤特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-SUZ": {
      "src": "assets/crests/EG-SUZ.svg",
      "kind": "plate",
      "alt": "蘇伊士標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-MT": {
      "src": "assets/crests/EG-MT.svg",
      "kind": "plate",
      "alt": "馬特魯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-DT": {
      "src": "assets/crests/EG-DT.svg",
      "kind": "plate",
      "alt": "杜姆亞特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-SHG": {
      "src": "assets/crests/EG-SHG.svg",
      "kind": "plate",
      "alt": "索哈傑標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-IS": {
      "src": "assets/crests/EG-IS.svg",
      "kind": "plate",
      "alt": "伊斯梅利亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-BNS": {
      "src": "assets/crests/EG-BNS.svg",
      "kind": "plate",
      "alt": "貝尼蘇韋夫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-KN": {
      "src": "assets/crests/EG-KN.svg",
      "kind": "plate",
      "alt": "基納標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-ASN": {
      "src": "assets/crests/EG-ASN.svg",
      "kind": "plate",
      "alt": "阿斯旺標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-BA": {
      "src": "assets/crests/EG-BA.svg",
      "kind": "plate",
      "alt": "紅海省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-JS": {
      "src": "assets/crests/EG-JS.svg",
      "kind": "plate",
      "alt": "南西奈標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-SIN": {
      "src": "assets/crests/EG-SIN.svg",
      "kind": "plate",
      "alt": "北西奈標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-LX": {
      "src": "assets/crests/EG-LX.svg",
      "kind": "plate",
      "alt": "盧克索標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EG-WAD": {
      "src": "assets/crests/EG-WAD.svg",
      "kind": "plate",
      "alt": "新河谷標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    }
  },
  "intro": [
    "本圖畫埃及現行 27 省，對齊計畫部（MPED）2020/2021 會計年度地區 GDP（網站年標 2021/2020）。",
    "西奈半島與尼羅河三角洲按真實座標入圖，沒有插圖或陸橋。加薩不是埃及省，窗內只作鄰區示意。",
    "經濟規模最大的是開羅與吉薩；已列貨運港以亞歷山大、杜姆亞特為主。"
  ],
  "yearNote": "人口：CAPMAS，2024/1/1。面積：CAPMAS 總面積參考系列。地區 GDP 與農／製造：MPED，2020/2021。港口：2023 年政府報道已具名港（經媒體轉載）。機場旅客量本版待補。分省穀物產量本版待補。",
  "credits": [
    "邊界：Natural Earth 10m Admin 1（公有領域）；id 為 ISO 3166-2。不是官方地籍界",
    "地區 GDP：MPED GDP by Governorate，2020/2021",
    "農／製造附加價值：MPED 同套帳戶",
    "人口：CAPMAS Statistical Yearbook 2024，2024/1/1",
    "面積：CAPMAS 總面積系列（經公開表轉載）",
    "港口：2023 年政府港口績效報道（經 Almal News 轉載）；座標為公開約位",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Egypt（Wikimedia Commons，公有領域）"
  ],
  "limitations": [
    "行政區界為 Natural Earth 10m Admin 1（公有領域），已簡化。id 為 ISO 3166-2（EG-*）。不是埃及官方地籍界。",
    "本圖畫 27 省。加薩地帶不是埃及領土，不可選、不著色、不計入埃及統計。利比亞、蘇丹、以色列、沙烏地、約旦等窗內為 contextLand。",
    "不把海域主張畫成陸域。哈利卜等爭議三角若落在紅海省界內，仍依 Natural Earth 省面，不是本圖對主權的判斷。",
    "地區 GDP 為 MPED Total Governorate GDP（2020/2021）。27 省加總低於全國 Total Governorate GDP，未分配殘差約 927.7 億埃及鎊只寫摘要，不攤省。關稅與「含關稅全國 GDP」亦只寫摘要。不是按人口分攤全國 GDP。",
    "人口 27 省加總等於全國欄。密度為本圖計算。人均 GDP 用 2020/21 地區 GDP÷2024/1/1 人口，兩套年份不同。",
    "產業色階用製造業占該省 Total Governorate GDP 比重；農糧色階用農業附加價值（百萬鎊），不是分省小麥／稻米公噸（本版未取得可核對分省產量表）。",
    "港口色階僅亞歷山大、杜姆亞特兩港有 2023 具名公噸；全國約 181 Mt，其餘約 83 Mt（含蘇伊士運河經濟區與紅海港合計等）只寫摘要。無已列港的省記 0。",
    "機場旅客量待補；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。不畫地鐵／輕軌。可選圖層預設關閉。",
    "27 省未取得可清楚再利用授權的官方省徽，故用淺色字母板。國旗為埃及國旗（公有領域）。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。區域失業率與生育率、分場旅客、分省穀物本版待補。"
  ],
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
      "colorView": "agriGva",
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
  "graticule": true
};
