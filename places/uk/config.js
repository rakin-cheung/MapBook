/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "uk",
  "catalog": {
    "group": "europe",
    "order": 20,
    "name": "英國",
    "sub": "聯合王國 12 個 ITL1",
    "desc": "國家包：英格蘭 9 區＋蘇格蘭、威爾斯、北愛爾蘭。人口、ONS 區域 GDP、產業 GVA、農業比重與港口；皇屬地與海外領土不畫進同一框。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      -2.5,
      54.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "GBR",
    "label": "世界地圖"
  },
  "title": "英國人口、區域經濟與港口",
  "name": {
    "zhHant": "英國",
    "native": "United Kingdom",
    "en": "United Kingdom"
  },
  "lang": "zh-Hant",
  "outPad": 1.8,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 54.5,
    "lonMin": -9.0,
    "lonMax": 2.5,
    "latMin": 49.5,
    "latMax": 61.0,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（本圖 12 個 ITL1）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -9.0,
    "lonMax": 2.5,
    "latMin": 49.5,
    "latMax": 61.0,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "聯合王國國旗",
    "source": "Wikimedia Commons File:Flag of the United Kingdom.svg。2026-12-06 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_the_United_Kingdom.svg",
    "downloaded": "2026-12-06"
  },
  "regionEmblems": {
    "TLC": {
      "src": "assets/crests/TLC.svg",
      "kind": "plate",
      "alt": "東北英格蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TLD": {
      "src": "assets/crests/TLD.svg",
      "kind": "plate",
      "alt": "西北英格蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TLE": {
      "src": "assets/crests/TLE.svg",
      "kind": "plate",
      "alt": "約克郡與亨伯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TLF": {
      "src": "assets/crests/TLF.svg",
      "kind": "plate",
      "alt": "東米德蘭茲標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TLG": {
      "src": "assets/crests/TLG.svg",
      "kind": "plate",
      "alt": "西米德蘭茲標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TLH": {
      "src": "assets/crests/TLH.svg",
      "kind": "plate",
      "alt": "東英格蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TLI": {
      "src": "assets/crests/TLI.svg",
      "kind": "plate",
      "alt": "倫敦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TLJ": {
      "src": "assets/crests/TLJ.svg",
      "kind": "plate",
      "alt": "東南英格蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TLK": {
      "src": "assets/crests/TLK.svg",
      "kind": "plate",
      "alt": "西南英格蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TLL": {
      "src": "assets/crests/TLL.svg",
      "kind": "plate",
      "alt": "威爾斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TLM": {
      "src": "assets/crests/TLM.svg",
      "kind": "plate",
      "alt": "蘇格蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "TLN": {
      "src": "assets/crests/TLN.svg",
      "kind": "plate",
      "alt": "北愛爾蘭標誌（字母板）",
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
  "yearNote": "人口：ONS 區域帳戶 Table 6，2024 年居民人口。面積：ONS ITL1（2021-01）BGC。區域 GDP 與人均 GDP：ONS 2024 年暫定（2026-09 刊）。產業 GVA 比重：ONS Table 1c 2024。港口貨運：DfT PORT0101 2024。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads；未另拆高速鐵路）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，Major Highway／expressway）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 40000000,
      "label": "門戶港（年合計 ≥ 4,000 萬公噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 15000000,
      "label": "區域港（≥ 1,500 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港（≥ 500 萬公噸）",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫聯合王國（United Kingdom）12 個 ITL1 統計區：英格蘭 9 個區域，加上蘇格蘭、威爾斯、北愛爾蘭。曼島、澤西、根西等皇屬地，以及直布羅陀、福克蘭等海外領土不畫進同一框，也不造陸橋。",
    "GDP 高度集中在倫敦與東南；製造業比重相對高的多在威爾斯與英格蘭中北部；海運門戶在倫敦（泰晤士）、亨伯、南安普敦、米爾福德與利物浦。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "ONS 英國全國 GDP 含 Extra-Regio（無法歸區活動）。本圖著色與排名只用 12 個 ITL1 的官方列。不可把 Extra-Regio、皇屬地或海外領土數字攤到各區，也不可用人口占比去分攤全國 GDP。蘇格蘭用 ONS ITL1，不與蘇格蘭政府另刊 GDP 混算。"
  },
  "notes": [
    "經濟色階是 2024 年當期市場價格區域 GDP（百萬英鎊，暫定）。人均 GDP 用刊上官方欄（職場所在地 GDP ÷ 居民人口）。",
    "產業比重是各部門占該區 GVA。製造業為 SIC C；「市場服務」為 G–T 扣除 O/P/Q；公共行政等另列於檔案卡。",
    "農糧色階目前用農林漁占 GVA 比重。分區穀物公噸產量本版待補，不以附加價值回推產量。",
    "港口貨運是 DfT 2024 年雙向合計。內陸區無已列海港者為 0。全國主要港口 421.0 Mt 只在摘要說明。",
    "公路只畫 Natural Earth 的主要幹道／高速公路；鐵路為 NE 示意線。不畫地鐵與輕軌。"
  ],
  "limitations": [
    "行政區界為 ONS Open Geography ITL1（January 2021）BGC（OGL v3.0，含 OS／ONS IPR），已簡化供網頁顯示。id 為 ITL121CD。只畫聯合王國 12 區。",
    "皇屬地（曼島、澤西、根西）與海外領土不入圖、不造陸橋、不拉近。全國統計若口徑不同，在摘要與限制中註明，不攤進圖上 12 區。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。愛爾蘭共和國、法國／比利時／荷蘭對岸、曼島等不可選、不著色、不計入英國統計；漸隱沿投影框（bandDeg 0.45°）。",
    "區域 GDP 2024 為暫定；12 區合計 2,858,867 百萬英鎊。英國（含 Extra-Regio）2,884,006 百萬英鎊，其中 Extra-Regio 25,140 百萬英鎊。",
    "人均 GDP 會受跨區通勤扭曲；倫敦偏高。人口與人均欄用同一套 ONS 居民人口。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是 OS／Network Rail 測線。",
    "12 區未取得可清楚再利用授權的官方區徽，故用淺色字母板。國旗為聯合王國國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分區穀物產量、區域失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：ONS Open Geography ITL1 January 2021 BGC（OGL v3.0）",
    "區域 GDP／人均 GDP／人口：ONS Regional GDP all ITL regions 1998–2024（2026-09 刊）",
    "產業 GVA：ONS Regional GVA by industry Table 1c（re424b1）",
    "港口：DfT PORT0101 2024；座標為公開約位",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of the United Kingdom（Wikimedia Commons）"
  ]
};
