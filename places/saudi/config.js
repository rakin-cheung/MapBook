/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "saudi",
  "catalog": {
    "group": "middle-east",
    "order": 10,
    "name": "沙烏地阿拉伯",
    "sub": "13 行政區",
    "desc": "國家包：沙烏地阿拉伯 13 個行政區。人口（2022 普查口徑）、家計可支配所得（2024 調查，代替分區 GDP）、主要海港貨運；鄰國為示意陸地。",
    "tags": [
      "人口",
      "地區收入",
      "物流與港口"
    ],
    "at": [
      45.0,
      24.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "SAU",
    "label": "世界地圖"
  },
  "title": "沙烏地阿拉伯人口、地區收入與港口",
  "name": {
    "zhHant": "沙烏地阿拉伯",
    "native": "المملكة العربية السعودية",
    "en": "Saudi Arabia"
  },
  "lang": "zh-Hant",
  "outPad": 1.35,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 24.0,
    "lonMin": 32.0,
    "lonMax": 56.8,
    "latMin": 15.2,
    "latMax": 33.2,
    "pad": [
      28,
      24,
      28,
      40
    ],
    "innerWidth": 980
  },
  "summaryLabel": "全國摘要（本圖 13 行政區）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 32.0,
    "lonMax": 56.8,
    "latMin": 15.2,
    "latMax": 33.2,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "plate",
    "alt": "沙烏地阿拉伯標誌（字母板）",
    "source": "本圖在未確認國旗／國徽可再散布與敬語使用條件時，以淺色方板加中文首字代替。不是盾牌，也不是自繪假紋章。",
    "license": "本圖製作",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "01": {
      "src": "assets/crests/01.svg",
      "kind": "plate",
      "alt": "利雅德標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "02": {
      "src": "assets/crests/02.svg",
      "kind": "plate",
      "alt": "麥加標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "03": {
      "src": "assets/crests/03.svg",
      "kind": "plate",
      "alt": "麥地那標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "04": {
      "src": "assets/crests/04.svg",
      "kind": "plate",
      "alt": "東部標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "05": {
      "src": "assets/crests/05.svg",
      "kind": "plate",
      "alt": "卡西姆標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "06": {
      "src": "assets/crests/06.svg",
      "kind": "plate",
      "alt": "哈伊勒標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "07": {
      "src": "assets/crests/07.svg",
      "kind": "plate",
      "alt": "塔布克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "08": {
      "src": "assets/crests/08.svg",
      "kind": "plate",
      "alt": "北部邊疆標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "09": {
      "src": "assets/crests/09.svg",
      "kind": "plate",
      "alt": "吉贊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "10": {
      "src": "assets/crests/10.svg",
      "kind": "plate",
      "alt": "奈季蘭標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "11": {
      "src": "assets/crests/11.svg",
      "kind": "plate",
      "alt": "巴哈標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "12": {
      "src": "assets/crests/12.svg",
      "kind": "plate",
      "alt": "焦夫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "14": {
      "src": "assets/crests/14.svg",
      "kind": "plate",
      "alt": "阿西爾標誌（字母板）",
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
      "label": "地區收入（家庭可支配所得）",
      "colorView": "hhIncomeMedian",
      "layers": []
    },
    {
      "id": "income",
      "label": "每戶所得平均",
      "colorView": "hhIncomeMean",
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
  "yearNote": "人口：GASTAT 2022 行政區數列。地區收入：HIES 2024 每戶每月可支配所得。全國 GDP：Annual NA 2024 初步（僅摘要）。港口：海事運輸統計 2024 Table 8。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，Major Highway／Beltway）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 100000000,
      "label": "門戶港（年處理貨運 ≥ 1 億公噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 20000000,
      "label": "區域港（≥ 2,000 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫沙烏地阿拉伯（Saudi Arabia）13 個官方行政區（مناطق／emirates）。不把鄰國或海域主張畫成可選陸地。",
    "GASTAT 目前不編行政區 GDP。經濟色階改用 2024 年家計收支調查的每戶每月可支配所得（中位數為主色階），圖上已寫明這不是 GDP，也沒有用人口占比去分攤全國 GDP。",
    "海運噸位高度集中在延布工業港、朱拜勒工業港、達曼與吉達；東部與麥加／麥地那沿海是主要出海口。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "本圖沒有行政區 GDP。色階是家計調查的每戶可支配所得，不是用人口占比分攤全國 4.70 兆里亞爾 GDP。港口噸數來自 GASTAT 2024 表 8，已列 11 港加總等於全國欄。"
  },
  "notes": [
    "人口用 2022 年行政區數列；2024 年中全國 35.3 百萬只有全國欄，未攤到 13 區。",
    "地區收入是每戶每月里亞爾；中位數與平均數並陳，主色階用中位數。",
    "產業與農糧行政區比重本版無官方分區表，地圖顯示無資料；全國農林漁占 GDP 約 2.5% 只寫在摘要。",
    "面積是 Natural Earth 幾何估算，不是官方面積欄。"
  ],
  "limitations": [
    "邊界為 Natural Earth 10m Admin 1（公有領域），已對應 ISO 3166-2:SA；不是沙烏地官方行政界。簡化前約 5,062 頂點。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。約旦、伊拉克、科威特、巴林、卡達、阿聯酋、阿曼、葉門、埃及邊緣等不可選、不著色、不計入沙烏地統計；漸隱沿投影框（bandDeg 0.9°）。不把海域主張畫成陸地。",
    "GASTAT 不編 13 區 GDP／GRP；全國名目 GDP 2024 初步 4,703,029 百萬里亞爾只寫在摘要，不以人口占比分攤。",
    "經濟色階是 HIES 2024 每戶可支配所得，不是 GDP，也不是每人所得。",
    "行政區產業結構與穀物產量本版待補（無資料斜線）。",
    "面積為幾何估算；與常見官方面積表（約 2.15 百萬 km²）不同，不可當成官方領土面積。",
    "港口座標為公開約位。機場旅客量待補；座標 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。Natural Earth 在本區道路未填 sov_a3，故以投影窗內幹線再裁到本圖行政區。",
    "13 區與全國未取得可清楚再利用授權、且國旗涉及宗教敬語使用限制，故用淺色字母板，未使用國旗或國徽圖檔。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。失業率、生育率、分區大學數本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1（公有領域）",
    "人口：GASTAT 人口 2010–2022 行政區數列（2022）",
    "全國人口 2024：GASTAT Population Estimates Publication 2024",
    "地區收入：GASTAT Household Income and Expenditure Survey 2024",
    "全國 GDP：GASTAT Annual National Accounts Publication 2024（初步）",
    "港口：GASTAT Maritime Transport Statistics Publication 2024 Table 8",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "區徽／國徽：字母板（本圖製作）"
  ]
};
