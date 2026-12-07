/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "iran",
  "catalog": {
    "group": "middle-east",
    "order": 25,
    "name": "伊朗",
    "sub": "31 省",
    "desc": "國家包：伊朗 31 省。分省人口（SCI 1404）、家戶年收入（HIES 1402；無完整可再散布 GRP 表）、主要港口貨運（PMO 1402）。鄰國為示意陸地。",
    "tags": [
      "人口",
      "地區收入",
      "物流與港口"
    ],
    "at": [
      53.7,
      32.4
    ]
  },
  "parent": {
    "page": "world",
    "id": "IRN",
    "label": "世界地圖"
  },
  "title": "伊朗人口、分省收入與港口",
  "name": {
    "zhHant": "伊朗",
    "native": "ایران",
    "en": "Iran"
  },
  "lang": "zh-Hant",
  "outPad": 1.7,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 32.4,
    "lonMin": 43.8,
    "lonMax": 63.6,
    "latMin": 24.4,
    "latMax": 40.0,
    "pad": [
      32,
      26,
      32,
      48
    ],
    "innerWidth": 920
  },
  "summaryLabel": "全國摘要（本圖 31 省）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 43.8,
    "lonMax": 63.6,
    "latMin": 24.4,
    "latMax": 40.0,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "plate",
    "alt": "伊朗標誌（字母板）",
    "source": "本圖在未確認國旗／國徽可再散布與敬語使用條件時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
    "license": "本圖製作",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "01": {
      "src": "assets/crests/01.svg",
      "kind": "plate",
      "alt": "東亞塞拜然標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "02": {
      "src": "assets/crests/02.svg",
      "kind": "plate",
      "alt": "西亞塞拜然標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "03": {
      "src": "assets/crests/03.svg",
      "kind": "plate",
      "alt": "阿爾達比勒標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "04": {
      "src": "assets/crests/04.svg",
      "kind": "plate",
      "alt": "伊斯法罕標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "05": {
      "src": "assets/crests/05.svg",
      "kind": "plate",
      "alt": "伊拉姆標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "06": {
      "src": "assets/crests/06.svg",
      "kind": "plate",
      "alt": "布希勒標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "07": {
      "src": "assets/crests/07.svg",
      "kind": "plate",
      "alt": "德黑蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "08": {
      "src": "assets/crests/08.svg",
      "kind": "plate",
      "alt": "恰哈馬哈勒－巴赫蒂亞里標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "10": {
      "src": "assets/crests/10.svg",
      "kind": "plate",
      "alt": "胡齊斯坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "11": {
      "src": "assets/crests/11.svg",
      "kind": "plate",
      "alt": "贊詹標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "12": {
      "src": "assets/crests/12.svg",
      "kind": "plate",
      "alt": "塞姆南標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "13": {
      "src": "assets/crests/13.svg",
      "kind": "plate",
      "alt": "錫斯坦－俾路支標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "14": {
      "src": "assets/crests/14.svg",
      "kind": "plate",
      "alt": "法爾斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "15": {
      "src": "assets/crests/15.svg",
      "kind": "plate",
      "alt": "克爾曼標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "16": {
      "src": "assets/crests/16.svg",
      "kind": "plate",
      "alt": "庫爾德斯坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "17": {
      "src": "assets/crests/17.svg",
      "kind": "plate",
      "alt": "克爾曼沙阿標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "18": {
      "src": "assets/crests/18.svg",
      "kind": "plate",
      "alt": "科吉盧耶－博韋艾哈邁德標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "19": {
      "src": "assets/crests/19.svg",
      "kind": "plate",
      "alt": "吉蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "20": {
      "src": "assets/crests/20.svg",
      "kind": "plate",
      "alt": "洛雷斯坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "21": {
      "src": "assets/crests/21.svg",
      "kind": "plate",
      "alt": "馬贊德蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "22": {
      "src": "assets/crests/22.svg",
      "kind": "plate",
      "alt": "中央標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "23": {
      "src": "assets/crests/23.svg",
      "kind": "plate",
      "alt": "霍爾木茲甘標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "24": {
      "src": "assets/crests/24.svg",
      "kind": "plate",
      "alt": "哈馬丹標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "25": {
      "src": "assets/crests/25.svg",
      "kind": "plate",
      "alt": "亞茲德標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "26": {
      "src": "assets/crests/26.svg",
      "kind": "plate",
      "alt": "庫姆標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "27": {
      "src": "assets/crests/27.svg",
      "kind": "plate",
      "alt": "戈勒斯坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "28": {
      "src": "assets/crests/28.svg",
      "kind": "plate",
      "alt": "加茲溫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "29": {
      "src": "assets/crests/29.svg",
      "kind": "plate",
      "alt": "南呼羅珊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "30": {
      "src": "assets/crests/30.svg",
      "kind": "plate",
      "alt": "拉扎維呼羅珊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "31": {
      "src": "assets/crests/31.svg",
      "kind": "plate",
      "alt": "北呼羅珊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "32": {
      "src": "assets/crests/32.svg",
      "kind": "plate",
      "alt": "厄爾布爾士標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    }
  },
  "graticule": {
    "step": 5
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
      "label": "地區收入（家戶年收入）",
      "colorView": "hhIncomeUrban",
      "layers": []
    },
    {
      "id": "income",
      "label": "農村家戶年收入",
      "colorView": "hhIncomeRural",
      "layers": []
    },
    {
      "id": "industry",
      "label": "產業",
      "colorView": "mfg",
      "layers": []
    },
    {
      "id": "agri",
      "label": "農糧",
      "colorView": "wheat",
      "layers": []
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
      "on": true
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
    "labelScale": 0.92
  },
  "intro": "本圖看伊朗 31 個省的人口分布、家戶收入水準與主要港口貨運。裡海與波斯灣／阿曼灣沿岸島嶼按真實座標，沒有插圖或陸橋。",
  "yearNote": "人口 SCI 1404 推估；家戶收入 HIES 1402；港口 PMO 1402（約 2023/03–2024/03）。",
  "credits": [
    "行政區界：Natural Earth 10m Admin 1（公有領域）；id 為 ISO 3166-2:IR。不是官方地籍界",
    "人口：伊朗統計中心（SCI）1404 年省級推估（經公開轉引表）",
    "面積：公開參考表（非地籍）；全國另列世界銀行陸域供對照",
    "家戶收入：SCI《家戶收支調查》1402 年摘要表（城鄉年收入，千里亞爾）",
    "港口：組織港口與航海局（PMO）1402 年裝卸合計",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路／陸地／地形：Natural Earth（公有領域）"
  ],
  "limitations": [
    "行政區界用 Natural Earth 10m，不是官方地籍。Natural Earth 把阿布穆薩（Abu Musa）等部分波斯灣島畫進霍爾木茲甘；大通布／小通布未入面。阿聯酋亦主張阿布穆薩與通布群島。本圖只跟資料來源幾何，不是主權認定。",
    "SCI 有 1402 區域帳戶（省級 GRP，固定價／當期價），但本版未能從 amar.org.ir／可再散布管道取得完整 31 省 GRP 水準表，故不編造、不分攤全國 GDP。經濟色階改用 HIES 1402 都市家戶年收入；另以農村家戶年收入做第二收入模式。兩者都不是地區 GDP，不可加總。",
    "31 省人口加總與 SCI 1404 全國欄之差額只寫摘要，不攤省。面積為公開參考量級，加總與全國參考欄差額亦不攤省。",
    "省級農／工／服附加價值比重與分省小麥產量本版無已核對的完整官方表，產業與農糧色階為無資料。",
    "港口為 PMO 1402 公噸。無已列港之省貨運為 0，不是無資料。未在本圖點位之其餘 PMO 港噸數只寫摘要。",
    "機場旅客量待補；鐵公路為 Natural Earth 示意。不畫地鐵／輕軌。新可選圖層預設關閉。",
    "31 省未取得可清楚再利用授權的官方省徽，故用淺色字母板。失業率與生育率區域表本版待補。"
  ]
};
