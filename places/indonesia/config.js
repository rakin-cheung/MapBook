/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "indonesia",
  "catalog": {
    "group": "southeast-asia",
    "order": 60,
    "name": "印尼",
    "sub": "現行 38 省",
    "desc": "國家包：印尼 38 省（含 2022 年巴布亞分省）。人口、BPS 省別地區生產總值、人均與主要海港位置；群島按真實經緯同框。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      118.0,
      -2.5
    ]
  },
  "parent": {
    "page": "world",
    "id": "IDN",
    "label": "世界地圖"
  },
  "title": "印尼人口、省級經濟與港口",
  "name": {
    "zhHant": "印尼",
    "native": "Indonesia",
    "en": "Indonesia"
  },
  "lang": "zh-Hant",
  "outPad": 1.7,
  "projection": {
    "type": "equirectangular",
    "standardParallel": -2.0,
    "lonMin": 94.5,
    "lonMax": 141.5,
    "latMin": -11.5,
    "latMax": 6.5,
    "pad": [
      24,
      22,
      24,
      36
    ],
    "innerWidth": 1100
  },
  "summaryLabel": "全國摘要（本圖 38 省）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 94.5,
    "lonMax": 141.5,
    "latMin": -11.5,
    "latMax": 6.5,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "印尼國旗（Merah Putih）",
    "source": "簡易 SVG 重繪紅白旗（公有領域圖樣）。2026-12-07。",
    "license": "Public domain design",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Indonesia.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "11": {
      "src": "assets/crests/11.svg",
      "kind": "plate",
      "alt": "亞齊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "12": {
      "src": "assets/crests/12.svg",
      "kind": "plate",
      "alt": "北蘇門答臘標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "13": {
      "src": "assets/crests/13.svg",
      "kind": "plate",
      "alt": "西蘇門答臘標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "14": {
      "src": "assets/crests/14.svg",
      "kind": "plate",
      "alt": "廖內標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "15": {
      "src": "assets/crests/15.svg",
      "kind": "plate",
      "alt": "占碑標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "16": {
      "src": "assets/crests/16.svg",
      "kind": "plate",
      "alt": "南蘇門答臘標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "17": {
      "src": "assets/crests/17.svg",
      "kind": "plate",
      "alt": "明古魯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "18": {
      "src": "assets/crests/18.svg",
      "kind": "plate",
      "alt": "楠榜標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "19": {
      "src": "assets/crests/19.svg",
      "kind": "plate",
      "alt": "邦加－勿里洞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "21": {
      "src": "assets/crests/21.svg",
      "kind": "plate",
      "alt": "廖內群島標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "31": {
      "src": "assets/crests/31.svg",
      "kind": "plate",
      "alt": "雅加達特區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "32": {
      "src": "assets/crests/32.svg",
      "kind": "plate",
      "alt": "西爪哇標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "33": {
      "src": "assets/crests/33.svg",
      "kind": "plate",
      "alt": "中爪哇標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "34": {
      "src": "assets/crests/34.svg",
      "kind": "plate",
      "alt": "日惹特區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "35": {
      "src": "assets/crests/35.svg",
      "kind": "plate",
      "alt": "東爪哇標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "36": {
      "src": "assets/crests/36.svg",
      "kind": "plate",
      "alt": "萬丹標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "51": {
      "src": "assets/crests/51.svg",
      "kind": "plate",
      "alt": "峇里標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "52": {
      "src": "assets/crests/52.svg",
      "kind": "plate",
      "alt": "西努沙登加拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "53": {
      "src": "assets/crests/53.svg",
      "kind": "plate",
      "alt": "東努沙登加拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "61": {
      "src": "assets/crests/61.svg",
      "kind": "plate",
      "alt": "西加里曼丹標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "62": {
      "src": "assets/crests/62.svg",
      "kind": "plate",
      "alt": "中加里曼丹標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "63": {
      "src": "assets/crests/63.svg",
      "kind": "plate",
      "alt": "南加里曼丹標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "64": {
      "src": "assets/crests/64.svg",
      "kind": "plate",
      "alt": "東加里曼丹標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "65": {
      "src": "assets/crests/65.svg",
      "kind": "plate",
      "alt": "北加里曼丹標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "71": {
      "src": "assets/crests/71.svg",
      "kind": "plate",
      "alt": "北蘇拉威西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "72": {
      "src": "assets/crests/72.svg",
      "kind": "plate",
      "alt": "中蘇拉威西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "73": {
      "src": "assets/crests/73.svg",
      "kind": "plate",
      "alt": "南蘇拉威西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "74": {
      "src": "assets/crests/74.svg",
      "kind": "plate",
      "alt": "東南蘇拉威西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "75": {
      "src": "assets/crests/75.svg",
      "kind": "plate",
      "alt": "哥倫打洛標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "76": {
      "src": "assets/crests/76.svg",
      "kind": "plate",
      "alt": "西蘇拉威西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "81": {
      "src": "assets/crests/81.svg",
      "kind": "plate",
      "alt": "馬魯古標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "82": {
      "src": "assets/crests/82.svg",
      "kind": "plate",
      "alt": "北馬魯古標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "91": {
      "src": "assets/crests/91.svg",
      "kind": "plate",
      "alt": "西巴布亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "92": {
      "src": "assets/crests/92.svg",
      "kind": "plate",
      "alt": "西南巴布亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "94": {
      "src": "assets/crests/94.svg",
      "kind": "plate",
      "alt": "巴布亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "95": {
      "src": "assets/crests/95.svg",
      "kind": "plate",
      "alt": "南巴布亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "96": {
      "src": "assets/crests/96.svg",
      "kind": "plate",
      "alt": "中巴布亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "97": {
      "src": "assets/crests/97.svg",
      "kind": "plate",
      "alt": "高地巴布亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "人口：Kemendagri Dukcapil 2024-06-30 行政登記。地區生產總值：BPS 2024 年當期價省別 PDRB。面積：RBI 溶解幾何示意。產業分省比重與分港貨運噸本版待補；全國產業與貨櫃 TEU 見世界銀行。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，Major Highway／Beltway）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 1,
      "label": "已列主要海港（分港噸位待補）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫印尼現行 38 省，含 2022 年新設的南巴布亞、中巴布亞、高地巴布亞與西南巴布亞。蘇門答臘、爪哇、加里曼丹、蘇拉威西、努沙登加拉、馬魯古與巴布亞群島按真實經緯同框，沒有造陸橋，也沒有嵌套小圖。",
    "地區生產總值最大的是雅加達特區、東爪哇與西爪哇；人口最多的是西爪哇、東爪哇與中爪哇。東部省分面積大、人口與產出較小。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "省別 PDRB 來自 BPS 官方地區帳戶（經公開轉述核對），不是用人口占比去分攤全國 GDP。38 省加總與國民帳戶 GDP 不一定相同；差額不攤到各省。產業分省比重與分港貨運本版為無資料，不要把全國比重套到各省。"
  },
  "notes": [
    "經濟色階是 2024 年當期價省別 PDRB（十億盾）。人均＝PDRB×1,000÷行政登記人口（百萬盾／人，本圖計算），不是另刊人均欄。",
    "人口是內政部戶政行政登記，不是 BPS 年中推估；與帳戶年份同為 2024，但仍屬兩套口徑。",
    "產業與農糧色階目前各省無資料（斜線）。全國農林漁／工業／製造／服務占 GDP 見摘要（世界銀行 2025）。",
    "港口圖層只標主要海港位置；分港噸位待官方表。全國貨櫃 TEU 2024 見摘要。"
  ],
  "limitations": [
    "行政區界來自 BIG RBI 1:50k 縣市界溶解為 38 省的開放加工檔（CC BY 4.0；須標示 BIG），已簡化約 0.02°。RBI 行政界為示意（batas indikatif），不是法定地籍界，也不是 Natural Earth。",
    "省代碼用 BPS SIRUSA（11–97；巴布亞六省為 91／92／94／95／96／97）。與部分 Kemendagri 編碼在巴布亞六省不同，對帳時以 BPS 為準。",
    "不把馬來西亞、新加坡、菲律賓、巴布亞紐幾內亞、東帝汶、澳洲畫成可選區，也不計入本圖統計。不把海域主張畫成陸地。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意；漸隱沿投影框（bandDeg 0.9°）。",
    "群島不相連。圖框同時包含全境，中間是海。沒有偽裝陸橋，也沒有嵌套小圖。開頭＝投影窗適配＋outPad 1.7。",
    "PDRB 2024 當期價取自 Databoks 轉述的 BPS 38 省表；本任務未能直接下載 BPS 年刊 PDF（站方 403）。若之後拿到官方表，應逐格覆核。",
    "分省產業（lapangan usaha）比重本版無資料。全國產業比重用世界銀行，不可套到各省。",
    "分港／分省貨運噸本版無資料；全國貨櫃 TEU 用世界銀行 2024。機場旅客量待補。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。不畫地鐵與輕軌。",
    "38 省未取得可清楚再利用授權的官方省徽，故用淺色字母板。國旗為紅白旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分省穀物、失業與生育率本版待補。"
  ],
  "credits": [
    "邊界：BIG RBI 1:50k 縣市界溶解 38 省（經 indonesia-geojson-maps 加工，CC BY 4.0；須標示 BIG）",
    "人口：Kemendagri Dukcapil 2024-06-30 行政登記（公開轉述）",
    "省別 PDRB：BPS 2024 當期價（Databoks Katadata 轉述之 38 省表）",
    "全國產業比重與貨櫃 TEU：世界銀行 WDI（2025／2024）",
    "機場座標：OurAirports；旅客量待補",
    "港口位置：公開約位／UN LOCODE 量級；分港噸位待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Merah Putih（公有領域圖樣）"
  ]
};
