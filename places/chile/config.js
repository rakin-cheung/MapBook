/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "chile",
  "catalog": {
    "group": "south-america",
    "order": 40,
    "name": "智利",
    "sub": "16 大區",
    "desc": "國家包：16 大區（含首都大區與紐夫萊）。人口、中央銀行區域 PIB、農林牧漁比重、小麥產量與主要港口；復活節島／胡安·費爾南德斯按真實經緯入圖。南極主張不入圖。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      -71.0,
      -35.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "CHL",
    "label": "世界地圖"
  },
  "title": "智利人口、區域經濟與港口",
  "name": {
    "zhHant": "智利",
    "native": "Chile",
    "en": "Chile"
  },
  "lang": "zh-Hant",
  "outPad": 4.5,
  "projection": {
    "type": "equirectangular",
    "standardParallel": -35.0,
    "lonMin": -111.8,
    "lonMax": -65.8,
    "latMin": -56.6,
    "latMax": -16.8,
    "pad": [
      36,
      28,
      36,
      44
    ],
    "innerWidth": 980
  },
  "summaryLabel": "全國摘要（本圖 16 大區）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -111.8,
    "lonMax": -65.8,
    "latMin": -56.6,
    "latMax": -16.8,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。復活節島附近若無地形陰影屬裁切／解析度限制。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "智利國旗",
    "source": "Wikimedia Commons File:Flag of Chile.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Chile.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "AP": {
      "src": "assets/crests/AP.svg",
      "kind": "plate",
      "alt": "阿里卡與帕里納科塔標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TA": {
      "src": "assets/crests/TA.svg",
      "kind": "plate",
      "alt": "塔拉帕卡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AN": {
      "src": "assets/crests/AN.svg",
      "kind": "plate",
      "alt": "安托法加斯塔標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AT": {
      "src": "assets/crests/AT.svg",
      "kind": "plate",
      "alt": "阿塔卡馬標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CO": {
      "src": "assets/crests/CO.svg",
      "kind": "plate",
      "alt": "科金博標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VS": {
      "src": "assets/crests/VS.svg",
      "kind": "plate",
      "alt": "瓦爾帕萊索標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "RM": {
      "src": "assets/crests/RM.svg",
      "kind": "plate",
      "alt": "聖地牙哥首都大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "LI": {
      "src": "assets/crests/LI.svg",
      "kind": "plate",
      "alt": "奧希金斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ML": {
      "src": "assets/crests/ML.svg",
      "kind": "plate",
      "alt": "馬烏萊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NB": {
      "src": "assets/crests/NB.svg",
      "kind": "plate",
      "alt": "紐夫萊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BI": {
      "src": "assets/crests/BI.svg",
      "kind": "plate",
      "alt": "比奧比奧標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AR": {
      "src": "assets/crests/AR.svg",
      "kind": "plate",
      "alt": "阿勞卡尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "LR": {
      "src": "assets/crests/LR.svg",
      "kind": "plate",
      "alt": "河大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "LL": {
      "src": "assets/crests/LL.svg",
      "kind": "plate",
      "alt": "湖大區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "AI": {
      "src": "assets/crests/AI.svg",
      "kind": "plate",
      "alt": "艾森標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MA": {
      "src": "assets/crests/MA.svg",
      "kind": "plate",
      "alt": "麥哲倫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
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
      "label": "產業（農林牧漁比重）",
      "colorView": "agriShare",
      "layers": [],
      "lineOpacity": 0.42
    },
    {
      "id": "resources",
      "label": "農糧與資源",
      "colorView": "wheat",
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
  "yearNote": "人口：INE 普查 2024。區域 PIB：Banco Central 2024（鏈接體積、參考 2018）。農林牧漁比重：ODEPA／BC 2024 當期價。小麥：ODEPA／INE 2023/24。港口：DIRECTEMAR 2024。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 15000000,
      "label": "大門港（年合計 ≥ 1,500 萬公噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 5000000,
      "label": "區域港（≥ 500 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫智利（Chile）現行 16 個大區，含聖地牙哥首都大區與紐夫萊；對齊中央銀行 2024 年區域帳戶。",
    "復活節島（Rapa Nui）與胡安·費爾南德斯屬瓦爾帕萊索，以真實經緯入圖，沒有插圖或陸橋。智利南極領土主張不入圖、不攤配。",
    "經濟規模集中在首都大區與安托法加斯塔；貨運可見於聖安東尼奧、金特羅、梅希約內斯與比奧比奧沿岸港群。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "經濟色階是 Banco Central 2024 年鏈接體積 PIB（參考 2018），不是用人口占比分攤全國 GDP。Extrarregional 只寫在摘要。產業色階是農林牧漁占 GDP 比重（當期價），不是製造業或採礦比重。港口是 DIRECTEMAR 表 2.10 公噸。"
  },
  "notes": [
    "經濟色階單位是十億披索（miles de millones）鏈接體積；人均＝該區 PIB×10⁹÷普查人口（披索）。",
    "產業色階目前只有農林牧漁比重；2024 年分區採礦／製造／服務完整表本版未入。",
    "農糧色階是 2023/24 小麥（麵包＋硬質）公噸；「Otras」等差額不攤區。",
    "人口用普查 2024 枚舉人數；面積用不含南極主張的區表。"
  ],
  "limitations": [
    "邊界為 Natural Earth 10m admin-1，不是官方地籍界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖 16 區後的示意。阿根廷、秘魯、玻利維亞不可選、不著色、不計入智利統計；漸隱沿投影框。",
    "不把智利南極領土主張畫成可選區，也不把 Extrarregional 或港口 Otros／南極相關殘差攤進 16 區。",
    "麥哲倫區名含「Antártica Chilena」，但本圖面積與幾何不含南極主張；主張不進畫幅。",
    "鏈接體積序列不可簡單加總；官方 Subtotal regionalizado 與 16 區相加若有出入，只寫摘要。",
    "港口座標為公開約位，不是官方碼頭座標。已列港以外差額見摘要。",
    "機場旅客量待補；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。無地鐵／輕鐵。",
    "16 區未取得可清楚再利用授權的官方區徽，故用淺色字母板。國旗為智利國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分場旅客、失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1（公有領域；非官方行政界）",
    "人口：INE 普查 2024",
    "面積：國會圖書館／常見官方區表（麥哲倫不含南極主張）",
    "區域 PIB：Banco Central CCNN2018（ODEPA 轉載）2024",
    "農林牧漁比重：ODEPA／Banco Central 2024 當期價參與度",
    "小麥：ODEPA／INE 2023/24",
    "港口：DIRECTEMAR Boletín Estadístico Marítimo 2025（Datos 2024）",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Chile（Wikimedia Commons／公有領域）"
  ]
};
