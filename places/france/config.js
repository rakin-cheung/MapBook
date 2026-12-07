/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "france",
  "catalog": {
    "group": "europe",
    "order": 10,
    "name": "法國",
    "sub": "本土與科西嘉 13 大區",
    "desc": "國家包：2016 年改制後的 13 個本土大區（含科西嘉）。人口、官方區域 GDP、產業附加價值、農業比重與港口；海外省不畫進同一框。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      2.5,
      46.5
    ]
  },
  "parent": {
    "page": "world",
    "id": "FRA",
    "label": "世界地圖"
  },
  "title": "法國人口、區域經濟與港口",
  "name": {
    "zhHant": "法國",
    "native": "France",
    "en": "France"
  },
  "lang": "zh-Hant",
  "outPad": 1.6,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 46.25,
    "lonMin": -5.5,
    "lonMax": 10.0,
    "latMin": 41.0,
    "latMax": 51.5,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（本土 13 區）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -5.5,
    "lonMax": 10.0,
    "latMin": 41.0,
    "latMax": 51.5,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "法國國旗",
    "source": "Wikimedia Commons File:Flag of France.svg。2026-12-06 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_France.svg",
    "downloaded": "2026-12-06"
  },
  "regionEmblems": {
    "11": {
      "src": "assets/crests/11.svg",
      "kind": "plate",
      "alt": "法蘭西島標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "24": {
      "src": "assets/crests/24.svg",
      "kind": "plate",
      "alt": "中央－羅亞爾河谷標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "27": {
      "src": "assets/crests/27.svg",
      "kind": "plate",
      "alt": "勃艮第－弗朗什－孔泰標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "28": {
      "src": "assets/crests/28.svg",
      "kind": "plate",
      "alt": "諾曼第標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "32": {
      "src": "assets/crests/32.svg",
      "kind": "plate",
      "alt": "上法蘭西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "44": {
      "src": "assets/crests/44.svg",
      "kind": "plate",
      "alt": "大東部標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "52": {
      "src": "assets/crests/52.svg",
      "kind": "plate",
      "alt": "盧瓦爾河地區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "53": {
      "src": "assets/crests/53.svg",
      "kind": "plate",
      "alt": "布列塔尼標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "75": {
      "src": "assets/crests/75.svg",
      "kind": "plate",
      "alt": "新阿基坦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "76": {
      "src": "assets/crests/76.svg",
      "kind": "plate",
      "alt": "奧克西塔尼標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "84": {
      "src": "assets/crests/84.svg",
      "kind": "plate",
      "alt": "奧弗涅－隆河－阿爾卑斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "93": {
      "src": "assets/crests/93.svg",
      "kind": "plate",
      "alt": "普羅旺斯－阿爾卑斯－蔚藍海岸標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "94": {
      "src": "assets/crests/94.svg",
      "kind": "plate",
      "alt": "科西嘉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "法定人口：Décret 2025-1362，自 2026-01-01 適用的人口市鎮數。面積：Insee 區域通行官方面積。區域 GDP 與人均 GDP、產業附加價值比重：Insee 2024 年暫定（2026-05 刊）。港口貨運：SDES 2024。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads；未另拆 TGV）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，expressway 或 Major Highway）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 50000000,
      "label": "門戶港（年合計 ≥ 5,000 萬公噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 10000000,
      "label": "區域港（≥ 1,000 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港（≥ 100 萬公噸）",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖只畫法國本土（métropole）與科西嘉，共 13 個大區（2016 年改制後）。圭亞那、留尼旺、瓜德羅普、馬丁尼克、馬約特等海外省／海外領土不畫進同一框，以免等距長方投影把本土縮到看不清。",
    "人口與 GDP 都高度集中在法蘭西島（Île-de-France）；工業比重相對高的是諾曼第與中央－羅亞爾河谷；海運門戶在諾曼第的 Haropa、地中海的馬賽，以及上法蘭西的敦克爾克與加萊。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "Insee 全國帳戶含海外省與 Saint-Martin；本圖著色與排名只用本土 13 區的官方列。不可把未入圖的海外數字攤到各區，也不可用人口占比去分攤全國 GDP。"
  },
  "notes": [
    "經濟色階是 2024 年當期價區域 GDP（百萬歐元，暫定）。人均 GDP 用刊上官方欄，不是本圖用法定人口重算。",
    "產業比重是各部門占該區附加價值（valeur ajoutée）。工業含製造業、採礦及其他；「服務業」色階用主要市場服務；公共行政等另列於檔案卡。",
    "農糧色階目前用農業占附加價值比重。分區穀物／小麥公噸產量（Agreste SAA）本版待補，不以附加價值回推產量。",
    "港口貨運是 SDES 2024 年進出合計公噸（含 tare）。內陸大區無海港者為 0。全國法國（含海外）325.5 Mt 只在摘要說明。",
    "公路只畫 Natural Earth 的高速公路／主要幹道；鐵路為 NE 示意線，未拆 TGV。不畫地鐵與輕軌。"
  ],
  "limitations": [
    "行政區界由 Natural Earth 10m 法國省界依 2016 年大區歸屬合併而成（公有領域），已簡化。id 為 INSEE code région。只畫本土＋科西嘉 13 區。",
    "海外省／海外領土不入圖、不造陸橋、不拉近。全國統計若官方口徑含海外，在摘要與限制中註明，不攤進圖上 13 區。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。比利時、盧森堡、德國、瑞士、義大利、西班牙、英國對岸、安道爾等不可選、不著色、不計入法國統計；摩納哥若在框內同樣處理。漸隱沿投影框（bandDeg 0.4°）。",
    "法定人口（Décret 2025-1362）與區域帳戶計算人均 GDP 所用的人口估計不是同一套；人均 GDP 以 Insee 刊上官方欄為準。",
    "區域 GDP 2024 為暫定；本土總額 2,862,998 百萬歐元。法國（含 Saint-Martin）2,918,844 百萬歐元。Mayotte 2024 刊上為 nd。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是 IGN／SNCF 測線。NE 鐵路未穩定標示 TGV。",
    "13 區未取得可清楚再利用授權的官方區徽，故用淺色字母板。國旗為法國國旗（公有領域）。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。Agreste 分區穀物產量、區域失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 省界合併為 2016 年 13 大區（公有領域）；id 為 INSEE code région",
    "區域 GDP／人均 GDP／附加價值：Insee 區域帳戶 2024 暫定（2026-05 刊）",
    "人口：Décret n° 2025-1362 認證之人口市鎮數（自 2026-01-01 適用）",
    "面積：Insee 區域通行官方面積",
    "港口：SDES 海運貨運 2024 開放資料；座標為公開約位",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of France（Wikimedia Commons，公有領域）"
  ]
};
