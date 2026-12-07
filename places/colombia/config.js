/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "colombia",
  "catalog": {
    "group": "south-america",
    "order": 30,
    "name": "哥倫比亞",
    "sub": "32 省＋波哥大",
    "desc": "國家包：32 省與波哥大首都區。人口、DANE 省級 PIB、產業附加價值比重、水稻產量與主要港口區；聖安德烈斯按真實經緯入圖。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      -74.1,
      4.7
    ]
  },
  "parent": {
    "page": "world",
    "id": "COL",
    "label": "世界地圖"
  },
  "title": "哥倫比亞人口、省級經濟與港口",
  "name": {
    "zhHant": "哥倫比亞",
    "native": "Colombia",
    "en": "Colombia"
  },
  "lang": "zh-Hant",
  "outPad": 2.4,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 4.5,
    "lonMin": -82.2,
    "lonMax": -66.4,
    "latMin": -4.4,
    "latMax": 13.7,
    "pad": [
      32,
      28,
      32,
      40
    ],
    "innerWidth": 920
  },
  "summaryLabel": "全國摘要（本圖 32 省＋波哥大）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -82.2,
    "lonMax": -66.4,
    "latMin": -4.4,
    "latMax": 13.7,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "哥倫比亞國旗",
    "source": "Wikimedia Commons File:Flag of Colombia.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Colombia.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "91": {
      "src": "assets/crests/91.svg",
      "kind": "plate",
      "alt": "亞馬遜標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "05": {
      "src": "assets/crests/05.svg",
      "kind": "plate",
      "alt": "安蒂奧基亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "81": {
      "src": "assets/crests/81.svg",
      "kind": "plate",
      "alt": "阿勞卡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "08": {
      "src": "assets/crests/08.svg",
      "kind": "plate",
      "alt": "大西洋標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "11": {
      "src": "assets/crests/11.svg",
      "kind": "plate",
      "alt": "波哥大首都區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "13": {
      "src": "assets/crests/13.svg",
      "kind": "plate",
      "alt": "玻利瓦爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "15": {
      "src": "assets/crests/15.svg",
      "kind": "plate",
      "alt": "博亞卡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "17": {
      "src": "assets/crests/17.svg",
      "kind": "plate",
      "alt": "卡爾達斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "18": {
      "src": "assets/crests/18.svg",
      "kind": "plate",
      "alt": "卡克塔標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "85": {
      "src": "assets/crests/85.svg",
      "kind": "plate",
      "alt": "卡薩納雷標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "19": {
      "src": "assets/crests/19.svg",
      "kind": "plate",
      "alt": "考卡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "20": {
      "src": "assets/crests/20.svg",
      "kind": "plate",
      "alt": "塞薩爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "27": {
      "src": "assets/crests/27.svg",
      "kind": "plate",
      "alt": "喬科標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "23": {
      "src": "assets/crests/23.svg",
      "kind": "plate",
      "alt": "科爾多巴標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "25": {
      "src": "assets/crests/25.svg",
      "kind": "plate",
      "alt": "昆迪納馬卡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "94": {
      "src": "assets/crests/94.svg",
      "kind": "plate",
      "alt": "瓜伊尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "95": {
      "src": "assets/crests/95.svg",
      "kind": "plate",
      "alt": "瓜維亞雷標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "41": {
      "src": "assets/crests/41.svg",
      "kind": "plate",
      "alt": "維拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "44": {
      "src": "assets/crests/44.svg",
      "kind": "plate",
      "alt": "瓜希拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "47": {
      "src": "assets/crests/47.svg",
      "kind": "plate",
      "alt": "馬格達萊納標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "50": {
      "src": "assets/crests/50.svg",
      "kind": "plate",
      "alt": "梅塔標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "52": {
      "src": "assets/crests/52.svg",
      "kind": "plate",
      "alt": "納里尼奧標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "54": {
      "src": "assets/crests/54.svg",
      "kind": "plate",
      "alt": "北桑坦德標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "86": {
      "src": "assets/crests/86.svg",
      "kind": "plate",
      "alt": "普圖馬約標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "63": {
      "src": "assets/crests/63.svg",
      "kind": "plate",
      "alt": "金迪奧標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "66": {
      "src": "assets/crests/66.svg",
      "kind": "plate",
      "alt": "里薩拉爾達標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "88": {
      "src": "assets/crests/88.svg",
      "kind": "plate",
      "alt": "聖安德烈斯－普羅維登西亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "68": {
      "src": "assets/crests/68.svg",
      "kind": "plate",
      "alt": "桑坦德標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "70": {
      "src": "assets/crests/70.svg",
      "kind": "plate",
      "alt": "蘇克雷標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "73": {
      "src": "assets/crests/73.svg",
      "kind": "plate",
      "alt": "托利馬標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "76": {
      "src": "assets/crests/76.svg",
      "kind": "plate",
      "alt": "考卡山谷標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "97": {
      "src": "assets/crests/97.svg",
      "kind": "plate",
      "alt": "沃佩斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "99": {
      "src": "assets/crests/99.svg",
      "kind": "plate",
      "alt": "維查達標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／首都區紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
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
      "colorView": "rice",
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
  "yearNote": "人口：DANE 推估（HDX COD 2024）。省級 PIB／人均／產業：DANE 2024 初步（pr）。水稻：UPRA EVA 2024。港口：SuperTransporte 2024（暫定）。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 40000000,
      "label": "大門港區（年合計 ≥ 4,000 萬公噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 10000000,
      "label": "區域港區（≥ 1,000 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港區",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫哥倫比亞（Colombia）32 個省與波哥大首都區（Bogotá, D.C.）。波哥大不併入昆迪納馬卡。",
    "聖安德烈斯、普羅維登西亞等島以真實經緯入圖，不做插圖或陸橋。圖框內鄰國只作不可選示意陸地。",
    "經濟規模集中在波哥大、安蒂奧基亞與考卡山谷；貨運可見於卡塔赫納、謝納加與布埃納文圖拉等港區。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "經濟色階是 DANE 2024 初步的當期價省級 PIB（十億披索），不是用人口占比分攤全國 GDP。產業色階是廣義工業／商品生產占該省 VAB 比重（含採礦、製造、公用與營造），不是純製造業就業。農糧色階是水稻公噸產量，不是農林漁 VAB 比重。"
  },
  "notes": [
    "經濟色階是 2024 年當期價省級 PIB（miles de millones de pesos）。人均取自 DANE 同附件。",
    "產業比重來自同套 2024 分省 12 類附加價值；「工業」含採礦、製造、公用事業與營造。",
    "農糧色階用 UPRA EVA 2024 水稻產量（公噸）。無列產省為 0。",
    "人口用 2024 年推估；面積為公開參考值（見限制）。"
  ],
  "limitations": [
    "邊界為 Natural Earth 10m admin-1，不是 IGAC／DANE 官方地籍界。已簡化約 0.025°。id 為 DIVIPOLA 省碼。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖 33 單位後的示意。委內瑞拉、巴西、秘魯、厄瓜多、巴拿馬不可選、不著色、不計入哥倫比亞統計；漸隱沿投影框（bandDeg 0.8°）。",
    "不把鄰國領土畫成可選哥倫比亞省，也不把馬格達萊納河其餘港區或其他全國殘差攤進各省。33 單位 PIB 加總與全國欄差僅四捨五入，見摘要。",
    "面積為公開整理的參考面積（常見 MGN／IGAC 量級），不是地籍官方面積；密度為本圖計算。",
    "港口按 SuperTransporte 港口區公噸歸入主要所在省；全國合計大於已列港區時差額（含馬格達萊納河其餘）未攤。座標為公開約位，不是官方碼頭座標。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。無地鐵／輕鐵。",
    "33 單位未取得可清楚再利用授權的官方紋章，故用淺色字母板。國旗為哥倫比亞國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分省失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1（公有領域；非官方行政界）",
    "人口：DANE 推估經 HDX COD 2024",
    "面積：公開參考面積（常見 MGN／IGAC 量級）",
    "省級 PIB／人均／產業：DANE Cuentas Departamentales 2024 初步",
    "水稻：UPRA EVA 2024（datos.gov.co）",
    "港口：Superintendencia de Transporte 港口區貨運 2024（暫定）",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Colombia（Wikimedia Commons／公有領域）"
  ],
  "graticule": true
};
