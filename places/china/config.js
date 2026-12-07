/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "china",
  "catalog": {
    "group": "east-asia",
    "order": 5,
    "name": "中國",
    "sub": "大陸 31 省級政區",
    "desc": "國家包：大陸 31 個省、自治區、直轄市。人口、地區生產總值、三次產業、工業比重與主要港口。臺灣、香港、澳門不畫成可選區，也不併入本包統計。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      104.0,
      35.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "CHN",
    "label": "世界地圖"
  },
  "title": "中國大陸人口、地區經濟與港口",
  "name": {
    "zhHant": "中國",
    "native": "中国",
    "en": "China"
  },
  "lang": "zh-Hant",
  "outPad": 1.6,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 35.0,
    "lonMin": 73.0,
    "lonMax": 135.5,
    "latMin": 17.5,
    "latMax": 54.0,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 780
  },
  "summaryLabel": "全國摘要（本圖 31 省）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 73.0,
    "lonMax": 135.5,
    "latMin": 17.5,
    "latMax": 54.0,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國與臺港澳地貌是底圖，不是把那些地方畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "中華人民共和國國旗",
    "source": "Wikimedia Commons File:Flag of the People's Republic of China.svg。2026-12-06 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_the_People%27s_Republic_of_China.svg",
    "downloaded": "2026-12-06"
  },
  "regionEmblems": {
    "11": {
      "src": "assets/crests/11.svg",
      "kind": "plate",
      "alt": "北京標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "12": {
      "src": "assets/crests/12.svg",
      "kind": "plate",
      "alt": "天津標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "13": {
      "src": "assets/crests/13.svg",
      "kind": "plate",
      "alt": "河北標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "14": {
      "src": "assets/crests/14.svg",
      "kind": "plate",
      "alt": "山西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "15": {
      "src": "assets/crests/15.svg",
      "kind": "plate",
      "alt": "內蒙古標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "21": {
      "src": "assets/crests/21.svg",
      "kind": "plate",
      "alt": "遼寧標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "22": {
      "src": "assets/crests/22.svg",
      "kind": "plate",
      "alt": "吉林標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "23": {
      "src": "assets/crests/23.svg",
      "kind": "plate",
      "alt": "黑龍江標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "31": {
      "src": "assets/crests/31.svg",
      "kind": "plate",
      "alt": "上海標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "32": {
      "src": "assets/crests/32.svg",
      "kind": "plate",
      "alt": "江蘇標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "33": {
      "src": "assets/crests/33.svg",
      "kind": "plate",
      "alt": "浙江標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "34": {
      "src": "assets/crests/34.svg",
      "kind": "plate",
      "alt": "安徽標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "35": {
      "src": "assets/crests/35.svg",
      "kind": "plate",
      "alt": "福建標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "36": {
      "src": "assets/crests/36.svg",
      "kind": "plate",
      "alt": "江西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "37": {
      "src": "assets/crests/37.svg",
      "kind": "plate",
      "alt": "山東標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "41": {
      "src": "assets/crests/41.svg",
      "kind": "plate",
      "alt": "河南標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "42": {
      "src": "assets/crests/42.svg",
      "kind": "plate",
      "alt": "湖北標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "43": {
      "src": "assets/crests/43.svg",
      "kind": "plate",
      "alt": "湖南標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "44": {
      "src": "assets/crests/44.svg",
      "kind": "plate",
      "alt": "廣東標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "45": {
      "src": "assets/crests/45.svg",
      "kind": "plate",
      "alt": "廣西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "46": {
      "src": "assets/crests/46.svg",
      "kind": "plate",
      "alt": "海南標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "50": {
      "src": "assets/crests/50.svg",
      "kind": "plate",
      "alt": "重慶標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "51": {
      "src": "assets/crests/51.svg",
      "kind": "plate",
      "alt": "四川標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "52": {
      "src": "assets/crests/52.svg",
      "kind": "plate",
      "alt": "貴州標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "53": {
      "src": "assets/crests/53.svg",
      "kind": "plate",
      "alt": "雲南標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "54": {
      "src": "assets/crests/54.svg",
      "kind": "plate",
      "alt": "西藏標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "61": {
      "src": "assets/crests/61.svg",
      "kind": "plate",
      "alt": "陝西標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "62": {
      "src": "assets/crests/62.svg",
      "kind": "plate",
      "alt": "甘肅標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "63": {
      "src": "assets/crests/63.svg",
      "kind": "plate",
      "alt": "青海標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "64": {
      "src": "assets/crests/64.svg",
      "kind": "plate",
      "alt": "寧夏標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-06"
    },
    "65": {
      "src": "assets/crests/65.svg",
      "kind": "plate",
      "alt": "新疆標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "年末常住人口：《中國統計年鑑2025》表2-5（2024年底）。地區GDP／人均／產業構成：同書表3-9（2024年初步核算）。港口貨運：交通運輸部 2024 年吞吐量。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads；未另拆高鐵）",
    "expressway": "高速公路／主要幹線（Natural Earth 10m Roads，Major Highway／Beltway）",
    "national": "其他已保留幹線"
  },
  "portTiers": [
    {
      "min": 800000000,
      "label": "門戶港（年合計 ≥ 8 億公噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 300000000,
      "label": "區域港（≥ 3 億公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖只畫中國大陸 31 個省級政區（省、自治區、直轄市）。臺灣、香港、澳門若落在投影框內，只作相連陸地示意（不可選、不著色、不計入本包統計）；詳細地圖以既有臺灣、香港地方包為準。",
    "人口與經濟高度集中在東部沿海：廣東、江蘇、山東地區生產總值居前；北京、上海人均最高。海運門戶在寧波舟山、唐山、上海、青島、廣州等港。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "各地區生產總值加總不等於全國 GDP；全國人口含現役軍人而分省未含。本圖著色與排名只用 31 省官方列。不可把未入圖地區數字攤到各省，也不可用人口占比去分攤全國 GDP。"
  },
  "notes": [
    "經濟色階是 2024 年現價地區生產總值（億元，初步核算）。人均用刊上官方欄（元），不是本圖用年末人口重算。",
    "產業：工業比重＝工業增加值÷地區生產總值；農業色階用第一產業構成；服務業用第三產業構成。營建另列於檔案卡。",
    "農糧色階目前用第一產業占地區生產總值比重。分省穀物公噸產量本版待補，不以附加價值回推產量。",
    "港口貨運是交通運輸部 2024 年貨物吞吐量（公噸）。內陸未列港省份為 0。全國港口總吞吐量只在摘要說明，不攤進各省。",
    "公路只畫 Natural Earth 的高速公路／主要幹線；鐵路為 NE 示意線，未拆高鐵。不畫地鐵與輕軌。",
    "不畫海事職權、斷續線或島礁宣示為陸地。"
  ],
  "limitations": [
    "行政區界取自 Natural Earth 10m Admin 1（公有領域），已簡化。id 為 GB/T 2260 省級代碼。只畫大陸 31 省級政區；西沙等島礁要素未收入本圖可選區。",
    "臺灣、香港、澳門不入選、不造陸橋。若落在投影框內，併入 contextLand（不可選、不著色、不計入本包統計）。全國統計若官方口徑含或不含這些地區，在摘要與限制中註明，不攤賦。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖 31 省後的示意。鄰國與臺港澳不可選、不著色、不計入本圖統計。漸隱沿投影框（bandDeg 0.55°）。",
    "地區生產總值加總（約 1,340,313 億元）不等於全國 GDP（年鑑表3-1：1,349,083.5 億元，2024）。不可用人口占比分攤全國 GDP。",
    "全國年末人口（14.0828 億）含現役軍人；31 省加總少於此數，差額屬軍人等未分到省的人口，不是把臺港澳併進全國欄。",
    "陸域面積為公開通行數字（與各省統計年鑑常用陸地面積一致的彙整），非本圖自測；密度＝年末人口÷此面積。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是測繪／國鐵測線。NE 鐵路未穩定標示高鐵。",
    "31 省未取得可清楚再利用授權的官方省徽，故用淺色字母板。國旗為五星紅旗（公有領域）。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分省穀物產量、區域失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 – States and Provinces（公有領域）；id 為 GB/T 2260",
    "地區 GDP／人均／產業：國家統計局《中國統計年鑑2025》表3-9（2024 初步核算）",
    "人口：同書表2-5 分地區年末人口數（2024）",
    "全國 GDP：同書表3-1 國內生產總值（2024）",
    "港口：交通運輸部《2024年港口貨物、集裝箱吞吐量》；座標為公開約位",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of the People's Republic of China（Wikimedia Commons，公有領域）"
  ]
};
