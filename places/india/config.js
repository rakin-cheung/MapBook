/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "india",
  "catalog": {
    "group": "south-asia",
    "order": 10,
    "name": "印度",
    "sub": "28 邦＋8 中央直轄區",
    "desc": "國家包：現行 36 個邦／中央直轄區。人口推估、NSO／RBI 邦級 GSDP、NSVA 產業比重與主要港貨運。爭議界以實際統計可對位的管治範圍為準並註明。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      78.5,
      22
    ]
  },
  "parent": {
    "page": "world",
    "id": "IND",
    "label": "世界地圖"
  },
  "title": "印度人口、邦級經濟與港口",
  "name": {
    "zhHant": "印度",
    "native": "भारत / India",
    "en": "India"
  },
  "lang": "zh-Hant",
  "outPad": 1.6,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 22,
    "lonMin": 68,
    "lonMax": 98,
    "latMin": 6,
    "latMax": 37.5,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（本圖 36 邦／區）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 68,
    "lonMax": 98,
    "latMin": 6,
    "latMax": 37.5,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "印度國旗",
    "source": "Wikimedia Commons File:Flag of India.svg。2026-12-06 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_India.svg",
    "downloaded": "2026-12-06"
  },
  "regionEmblems": {
    "AN": {
      "src": "assets/crests/AN.svg",
      "kind": "plate",
      "alt": "安達曼－尼科巴群島標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "AP": {
      "src": "assets/crests/AP.svg",
      "kind": "plate",
      "alt": "安得拉邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "AR": {
      "src": "assets/crests/AR.svg",
      "kind": "plate",
      "alt": "阿魯納恰爾邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "AS": {
      "src": "assets/crests/AS.svg",
      "kind": "plate",
      "alt": "阿薩姆邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "BR": {
      "src": "assets/crests/BR.svg",
      "kind": "plate",
      "alt": "比哈爾邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "CH": {
      "src": "assets/crests/CH.svg",
      "kind": "plate",
      "alt": "昌迪加爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "CT": {
      "src": "assets/crests/CT.svg",
      "kind": "plate",
      "alt": "恰蒂斯加爾邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "DH": {
      "src": "assets/crests/DH.svg",
      "kind": "plate",
      "alt": "達德拉－納加爾哈維利和達曼－第烏標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "DL": {
      "src": "assets/crests/DL.svg",
      "kind": "plate",
      "alt": "德里標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "GA": {
      "src": "assets/crests/GA.svg",
      "kind": "plate",
      "alt": "果阿邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "GJ": {
      "src": "assets/crests/GJ.svg",
      "kind": "plate",
      "alt": "古吉拉特邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "HP": {
      "src": "assets/crests/HP.svg",
      "kind": "plate",
      "alt": "喜馬偕爾邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "HR": {
      "src": "assets/crests/HR.svg",
      "kind": "plate",
      "alt": "哈里亞納邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "JH": {
      "src": "assets/crests/JH.svg",
      "kind": "plate",
      "alt": "賈坎德邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "JK": {
      "src": "assets/crests/JK.svg",
      "kind": "plate",
      "alt": "查謨－克什米爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KA": {
      "src": "assets/crests/KA.svg",
      "kind": "plate",
      "alt": "卡納塔克邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "KL": {
      "src": "assets/crests/KL.svg",
      "kind": "plate",
      "alt": "喀拉拉邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "LA": {
      "src": "assets/crests/LA.svg",
      "kind": "plate",
      "alt": "拉達克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "LD": {
      "src": "assets/crests/LD.svg",
      "kind": "plate",
      "alt": "拉克沙群島標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MH": {
      "src": "assets/crests/MH.svg",
      "kind": "plate",
      "alt": "馬哈拉施特拉邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "ML": {
      "src": "assets/crests/ML.svg",
      "kind": "plate",
      "alt": "梅加拉亞邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MN": {
      "src": "assets/crests/MN.svg",
      "kind": "plate",
      "alt": "曼尼普爾邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MP": {
      "src": "assets/crests/MP.svg",
      "kind": "plate",
      "alt": "中央邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "MZ": {
      "src": "assets/crests/MZ.svg",
      "kind": "plate",
      "alt": "米佐拉姆邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "NL": {
      "src": "assets/crests/NL.svg",
      "kind": "plate",
      "alt": "那加蘭邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "OR": {
      "src": "assets/crests/OR.svg",
      "kind": "plate",
      "alt": "奧迪薩邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "PB": {
      "src": "assets/crests/PB.svg",
      "kind": "plate",
      "alt": "旁遮普邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "PY": {
      "src": "assets/crests/PY.svg",
      "kind": "plate",
      "alt": "本地治里標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "RJ": {
      "src": "assets/crests/RJ.svg",
      "kind": "plate",
      "alt": "拉賈斯坦邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "SK": {
      "src": "assets/crests/SK.svg",
      "kind": "plate",
      "alt": "錫金標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TG": {
      "src": "assets/crests/TG.svg",
      "kind": "plate",
      "alt": "泰倫加納邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TN": {
      "src": "assets/crests/TN.svg",
      "kind": "plate",
      "alt": "坦米爾納德邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TR": {
      "src": "assets/crests/TR.svg",
      "kind": "plate",
      "alt": "特里普拉邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "UP": {
      "src": "assets/crests/UP.svg",
      "kind": "plate",
      "alt": "北方邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "UT": {
      "src": "assets/crests/UT.svg",
      "kind": "plate",
      "alt": "北阿坎德邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "WB": {
      "src": "assets/crests/WB.svg",
      "kind": "plate",
      "alt": "西孟加拉邦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方邦徽／區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "人口：MoHFW 技術組 2011–2036 推估之 2024 年（NCRB 附錄轉載）。面積：通行官方面積（km²）。GSDP／人均 NSDP：RBI Handbook 2024-25 轉載 NSO，會計年度 2023-24（當期價）。產業比重：同年度 NSVA。主要港貨運：MoPSW PDMP 2023-24 進階估計。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads；未另拆高鐵）",
    "expressway": "主要高速公路／國道示意（Natural Earth 10m Roads，Major Highway）",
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
      "min": 40000000,
      "label": "區域港（≥ 4,000 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列主要港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫印度現行 28 個邦與 8 個中央直轄區（LGD／india.gov.in 口徑，含 2019 年查謨－克什米爾與拉達克改制、2020 年達德拉－納加爾哈維利與達曼－第烏合併後的 36 區）。",
    "經濟規模高度集中在馬哈拉施特拉、坦米爾納德、北方邦與卡納塔克；主要海運門戶在奧迪薩的帕拉迪普、古吉拉特的丁達亞爾（坎德拉）與馬哈拉施特拉的 JNPA／孟買。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "古吉拉特等邦若 GSDP 刊上為「—」，地圖畫成無資料，不可用人口占比去分攤全國或已刊邦加總。查謨－克什米爾／拉達克邊界與統計只對應資料來源可編列範圍；相關地區地位有爭議，本圖不作主權或政治地位認定。"
  },
  "notes": [
    "經濟色階是 2023-24 會計年度當期價 GSDP（₹ crore）。人均用 RBI Table 19 人均 NSDP（₹），不是本圖用推估人口重算。",
    "產業比重來自 NSVA（淨附加價值）部門占總 NSVA；工業＝採礦＋製造＋電氣公用。古吉拉特雖缺 GSDP，仍有 NSVA 比重可著色。",
    "農糧色階目前用農業占 NSVA 比重，不是穀物公噸產量。",
    "港口只列 12 個主要港（MoPSW）；非主要港與內陸邦為 0。全國主要港合計約 8.18 億公噸只在摘要。",
    "公路只畫 NE Major Highway；鐵路為 NE 示意線。不畫地鐵與輕軌。"
  ],
  "limitations": [
    "行政區界取 Natural Earth 10m Admin 1（公有領域），已簡化。id 為 ISO 3166-2 去掉 IN-。名單對齊 LGD 現行 28 邦＋8 區。",
    "查謨－克什米爾與拉達克：相關地區邊界、控制與地位有國際爭議。NE 幾何與統計只對應印度官方帳戶可編列範圍；本圖只呈現資料來源範圍，不作主權或政治地位認定。統計數字為 NSO／RBI 對 UT 的列。",
    "相連陸地（contextLand）是 NE 10m 陸地扣除本圖行政區後的示意。巴基斯坦、中國、尼泊爾、不丹、孟加拉、緬甸、斯里蘭卡等不可選、不著色、不計入印度統計。漸隱沿投影框（bandDeg 0.6°）。",
    "GSDP 2023-24：古吉拉特、達德拉－納加爾哈維利和達曼－第烏、拉克沙群島刊上為「—」，本圖無資料。已刊邦加總≠全國 GDP。",
    "人口為 2024 推估（基期 2011 普查），不是新普查。面積為通行官方面積；查謨－克什米爾／拉達克面積數字含官方地理參照口徑，與可選幾何範圍可能不完全一致。",
    "機場旅客量待補；座標為 OurAirports。",
    "鐵公路來自 Natural Earth，已大幅簡化，不是官方測線。",
    "36 區未取得可清楚再利用授權的官方邦徽，故用淺色字母板。國旗為印度國旗（公有領域）。",
    "本版未做山地範圍平滑外框；邦級失業率、生育率、分區穀物產量待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1（公有領域）；邦／區名單對照 LGD",
    "GSDP／人均 NSDP：RBI Handbook of Statistics on Indian States 2024-25（Table 21／19），來源 NSO／MoSPI",
    "產業比重：NSO Net State Value Added by Economic Activity 2023-24（RBI 轉載）",
    "人口推估：MoHFW Technical Group 2011–2036（NCRB 2024 附錄轉載）",
    "面積：通行官方面積（Survey of India／政府公開表）",
    "主要港貨運：MoPSW PDMP 2023-24 進階估計；座標為公開約位",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of India（Wikimedia Commons，公有領域）"
  ]
};
