/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "malaysia",
  "catalog": {
    "group": "southeast-asia",
    "order": 70,
    "name": "馬來西亞",
    "sub": "13 州與 3 個聯邦直轄區",
    "desc": "國家包：按實際管治的 16 個州／直轄區著色。人口、官方州別 GDP、產業、農糧與港口；半島與東馬同框，中間是海。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ]
  },
  "parent": { "page": "world", "id": "MYS", "label": "世界地圖" },
  "title": "馬來西亞人口、州別經濟與港口",
  "name": {
    "zhHant": "馬來西亞",
    "native": "Malaysia",
    "en": "Malaysia"
  },
  "lang": "zh-Hant",
  "outPad": 2.0,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 4.1,
    "lonMin": 99.0,
    "lonMax": 119.85,
    "latMin": 0.25,
    "latMax": 7.95,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 99.0,
    "lonMax": 119.8666667,
    "latMin": 0.2666667,
    "latMax": 7.9666667,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內泰國、新加坡、文萊與印尼的地貌是底圖，不是把鄰國畫進本圖行政範圍。半島與東馬之間是海，沒有把兩塊陸地拉近。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "馬來西亞國旗（Jalur Gemilang）",
    "source": "Wikimedia Commons File:Flag of Malaysia.svg。2026-12-04 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Malaysia.svg",
    "downloaded": "2026-12-04"
  },
  "regionEmblems": {
    "01": {
      "src": "assets/crests/01.svg",
      "kind": "plate",
      "alt": "柔佛州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "02": {
      "src": "assets/crests/02.svg",
      "kind": "plate",
      "alt": "吉打州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "03": {
      "src": "assets/crests/03.svg",
      "kind": "plate",
      "alt": "吉蘭丹州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "04": {
      "src": "assets/crests/04.svg",
      "kind": "plate",
      "alt": "馬六甲州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "05": {
      "src": "assets/crests/05.svg",
      "kind": "plate",
      "alt": "森美蘭州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "06": {
      "src": "assets/crests/06.svg",
      "kind": "plate",
      "alt": "彭亨州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "07": {
      "src": "assets/crests/07.svg",
      "kind": "plate",
      "alt": "檳城州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "08": {
      "src": "assets/crests/08.svg",
      "kind": "plate",
      "alt": "霹靂州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "09": {
      "src": "assets/crests/09.svg",
      "kind": "plate",
      "alt": "玻璃市州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "10": {
      "src": "assets/crests/10.svg",
      "kind": "plate",
      "alt": "雪蘭莪州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "11": {
      "src": "assets/crests/11.svg",
      "kind": "plate",
      "alt": "登嘉樓州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "12": {
      "src": "assets/crests/12.svg",
      "kind": "plate",
      "alt": "沙巴州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "13": {
      "src": "assets/crests/13.svg",
      "kind": "plate",
      "alt": "砂拉越州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "14": {
      "src": "assets/crests/14.svg",
      "kind": "plate",
      "alt": "聯邦直轄區吉隆坡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "15": {
      "src": "assets/crests/15.svg",
      "kind": "plate",
      "alt": "聯邦直轄區納閩標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
    },
    "16": {
      "src": "assets/crests/16.svg",
      "kind": "plate",
      "alt": "聯邦直轄區布城標誌（字母板）",
      "source": "本圖在未取得可再散布的官方州徽／州旗時，以淺色方板加中文州名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-04"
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
      "id": "industry",
      "label": "產業",
      "colorView": "mfg",
      "layers": [],
      "lineOpacity": 0.42
    },
    {
      "id": "resources",
      "label": "農糧與資源",
      "colorView": "paddy",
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
  "yearNote": "人口 2026 年中估計；面積 2025（JUPEM 等）；州別 GDP 2025 年初步數（2015 年不變價與當期價）；稻米 2024；港口貨運與機場旅客 2025（交通部年報）；失業率 2025 年平均；總和生育率 2025；商品貿易 2025 曆月加總；國民帳戶 GDP／GNI 2025。油棕種植面積截至 2025 年 12 月（棕油局）；全國稻米自給率 2024 年 52.9%（數量口徑）；公立大學與私立大專 2024。全國（含東馬）與州別官方耕地存量仍待補；半島 2024 年農業用地已入全國摘要。",
  "lineLabels": {},
  "lineLegend": {
    "main": "普通鐵路（OSM railway=rail：馬來亞鐵道 KTM、沙巴州鐵等）",
    "expressway": "高速公路（OSM highway=motorway）",
    "national": "主幹／聯邦級主路（OSM highway=trunk，已簡化）"
  },
  "portTiers": [
    {
      "min": 100000000,
      "label": "門戶港（年合計 ≥ 1 億運費噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 20000000,
      "label": "區域港（≥ 2,000 萬運費噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港（交通部表 3.2 其餘各列，含沙巴官方合計）",
      "tone": "local"
    }
  ],
  "intro": [
    "馬來西亞分成不相連的兩塊陸地：西邊是馬來半島，東邊是婆羅洲上的沙巴、砂拉越與納閩。中間是海。本圖按實際比例把兩側放在同一圖框，沒有把它們拉近，也沒有畫陸橋。",
    "人與製造業主要在半島西岸，尤其是雪蘭莪、柔佛與檳城；地區 GDP 最大的是雪蘭莪，其次是吉隆坡。砂拉越與沙巴的礦業比重大，但全國礦業還有一塊記在「Supra」，不是任何一州。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "州別 GDP 全國總額含「Supra」。那不是第 17 個州，也不能按人口或礦業占比分攤到各州。同樣地，不可用人口占比去分攤國民帳戶的全國 GDP。"
  },
  "notes": [
    "經濟色階預設是 2015 年不變價、購買者價格的州別 GDP（2025 年初步數）。當期價與官方人均 GDP（當期價）可在次要色階與檔案卡看到。",
    "產業比重是各部門占該區不變價 GDP，不是就業結構。官方標「a」（增加價值少於 500 萬令吉）的格子不編造數字。",
    "稻米是 2024 年官方產量。全國用官方全國列。每人產量只供讀圖，不是州級糧食自給率。",
    "港口貨運是交通部 2025 年表 3.2 的全部 15 列，單位運費噸。沙巴是官方合計，點位只是代表位置。15 列加總與刊上全國總計相差 2 千運費噸，是進位，本圖不改官方總計，也不把差額攤到各港。",
    "公路只畫高速公路與主幹，不畫一般道路。鐵路只畫已營運的普通鐵路，不畫地鐵、輕軌與興建中的東海岸鐵路。"
  ],
  "limitations": [
    "行政區界來自 DOSM 開放的州界檔，已簡化約 0.002°。只畫馬來西亞實際管治、課稅的 13 州與 3 個聯邦直轄區。新加坡、文萊、印尼、泰國不可選、不著色、不納入本圖統計。",
    "官方行政區界檔沒有列入的海上導島或未實際管治的礁嶼，本圖不自行加入。全國土地面積用刊上 16 區官方數加總；是否另含未畫入的主張範圍，不以本圖幾何去改官方面積。",
    "半島與東馬不相連。圖框同時包含兩側，中間是海。沒有偽裝陸橋，也沒有把兩塊陸地拉近。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意，用來避免半島或婆羅洲看起來像孤島。鄰國沒有本圖指標。漸隱是沿圖框的等寬帶（bandDeg 0.45°）。",
    "州別 GDP 的 2025 年數字是初步數，2015 年不變價是本圖經濟色階；當期價另列。帳上「Supra」2025 年不變價 43,257 百萬令吉（當期價 59,469 百萬令吉），不是州，不畫成一區，也不分攤。",
    "國民帳戶 2025 年名目 GDP 約 2,023,076 百萬令吉，與州別帳戶當期價全國總額 2,025,379 百萬令吉接近但不是同一套，不可代兌，也不可用人口占比分攤。SNA 沒有同檔的官方美元總額，本圖不自行換匯。",
    "官方標「a」的部門（例如吉隆坡農業、布城農業與製造業）是增加價值少於 500 萬令吉，本圖作無資料，不當作零。納閩與布城礦業在刊上為「—」，依該表處理為無此項／零，並與「a」分開。",
    "油棕已用棕油局 2025 年 12 月州別種植面積；原棕油有些州在產量表合併為「Other States」，本圖不分攤產量。全國（含東馬）與州別官方耕地／農耕土地存量仍待補：目前只有半島 2024 年農業用地 5,442,812.2 公頃（農業局，《Agrofood Statistics 2024》表 9.1），不能當成全國耕地，也不以作物表加總（該表不含油棕）回推。橡膠州別官方產量本版仍待補。師訓學院、理工學院與社區學院沒有官方州別校數，只在全國合計列出，不分攤。",
    "交通部表 3.2 沒有分開列出的工業港或漁港不估列。沙巴各港在官方表是合計一列，本圖不把它拆成亞庇、山打根、斗湖等地的貨量。",
    "柔佛港（巴西古當）、民都魯港的 UN/LOCODE 沒有座標，丹絨布魯阿斯亦然（本圖對後者改用 Natural Earth「Malacca」約位）。這幾處點位精度有限，見各港 coordSource，不是官方港界樁。",
    "機場座標來自 OurAirports，不是 AIP。表 4.5 中 2025 年旅客為「—」的刁曼、邦咯，以及合計的 STOL 砂拉越、STOL 沙巴，不畫成單一點。熱浪島雖列為小場且 OurAirports 標無定期航班，但交通部表有 2025 年旅客，故仍列入並註明。",
    "鐵公路幾何來自 OpenStreetMap（ODbL），已簡化，不是測繪局測線。不畫地鐵與輕軌（這是國家包）。馬來西亞尚無已營運高速鐵路。",
    "16 個州／直轄區未取得可清楚再利用授權的官方州徽或州旗，故用淺色字母板。國旗為 Jalur Gemilang（公有領域）。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。精確等高線與官方峰高都不在本圖。"
  ],
  "credits": [
    "邊界：DOSM data-open 州界（Open Data License），已簡化；id 為 ISO 3166-2:MY／DOSM code_state",
    "州別 GDP：DOSM《GDP by State, 2025》（2026-07-01），2015 年不變價與當期價；Supra 未入圖",
    "人口：OpenDOSM 州別／全國人口表 2026 年中估計；面積：環境統計彙編 2025 表 1.13（JUPEM 等）",
    "港口貨運：交通部《運輸統計 2025》表 3.2；座標優先 UN/LOCODE，缺者見各港說明",
    "機場旅客：同書表 4.5；座標 OurAirports",
    "鐵路／公路：OpenStreetMap（ODbL），只保留高速公路、主幹與普通鐵路",
    "相連陸地：Natural Earth 10m Land（公有領域）；地形陰影：Natural Earth SR_50M（公有領域）",
    "國旗：Jalur Gemilang（Wikimedia Commons，公有領域）",
    "國民帳戶 GDP／GNI：OpenDOSM 年報數列 2025；商品貿易：OpenDOSM 月報 2025 年加總；失業與生育：勞動力調查與生命統計 2025；稻米：OpenDOSM 作物州表 2024；稻米自給率：KPKM《Agrofood Statistics 2024》表 5.2；油棕面積：MPOB 2025 年 12 月；大專：OpenDOSM IPTA 與《My Local Stats 2024》表 6.25／6.34；半島農業用地：同書表 9.1"
  ],
  "extraLabels": [
    {
      "lon": 99.82,
      "lat": 6.35,
      "dy": -8,
      "text": "蘭卡威",
      "fill": "#6a6256",
      "fontSize": 9,
      "anchor": "middle"
    }
  ]
};
