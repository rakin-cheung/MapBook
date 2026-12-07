/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "ireland",
  "catalog": {
    "group": "europe",
    "order": 25,
    "name": "愛爾蘭",
    "sub": "共和國 8 個 NUTS 3",
    "desc": "國家包：愛爾蘭共和國現行 8 個 NUTS 3 區域帳戶單位。人口、CSO 區域 GDP、產業附加價值比重、農業比重與主要港口。不含北愛爾蘭。",
    "tags": ["人口", "經濟", "產業", "農糧與資源", "物流與港口"],
    "at": [-7.9, 53.3]
  },
  "parent": {
    "page": "world",
    "id": "IRL",
    "label": "世界地圖"
  },
  "title": "愛爾蘭人口、區域經濟與港口",
  "name": {
    "zhHant": "愛爾蘭",
    "native": "Éire / Ireland",
    "en": "Ireland"
  },
  "lang": "zh-Hant",
  "outPad": 1.6,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 53.3,
    "lonMin": -10.75,
    "lonMax": -5.35,
    "latMin": 51.25,
    "latMax": 55.5,
    "pad": [36, 28, 36, 48],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（愛爾蘭共和國 8 區）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -10.75,
    "lonMax": -5.35,
    "latMin": 51.25,
    "latMax": 55.5,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內北愛爾蘭與不列顛對岸地貌是底圖，不是把該地畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "愛爾蘭國旗",
    "source": "Wikimedia Commons File:Flag of Ireland.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Ireland.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "IE041": {"src": "assets/crests/IE041.svg", "kind": "plate", "alt": "區標誌（字母板）"},
    "IE042": {"src": "assets/crests/IE042.svg", "kind": "plate", "alt": "區標誌（字母板）"},
    "IE051": {"src": "assets/crests/IE051.svg", "kind": "plate", "alt": "區標誌（字母板）"},
    "IE052": {"src": "assets/crests/IE052.svg", "kind": "plate", "alt": "區標誌（字母板）"},
    "IE053": {"src": "assets/crests/IE053.svg", "kind": "plate", "alt": "區標誌（字母板）"},
    "IE061": {"src": "assets/crests/IE061.svg", "kind": "plate", "alt": "區標誌（字母板）"},
    "IE062": {"src": "assets/crests/IE062.svg", "kind": "plate", "alt": "區標誌（字母板）"},
    "IE063": {"src": "assets/crests/IE063.svg", "kind": "plate", "alt": "區標誌（字母板）"}
  },
  "ui": {
    "camera": "fly",
    "rail": true,
    "layerBar": true,
    "search": true,
    "exportImage": true,
    "fitClear": true
  },
  "modes": [
    {"id": "people", "label": "人口", "colorView": "pop", "layers": []},
    {"id": "economy", "label": "經濟", "colorView": "grdp", "layers": []},
    {"id": "income", "label": "人均收入", "colorView": "gdpPerCapita", "layers": []},
    {"id": "industry", "label": "產業", "colorView": "mfg", "layers": [], "lineOpacity": 0.42},
    {"id": "resources", "label": "農糧與資源", "colorView": "agri", "layers": [], "lineOpacity": 0.28},
    {"id": "logistics", "label": "物流與港口", "colorView": "portsCargo", "layers": ["ports", "airports", "railways", "roads"]}
  ],
  "layers": [
    {"id": "ports", "label": "港口", "on": false, "btnIcon": "btn-layer-ports"},
    {"id": "airports", "label": "機場", "on": false},
    {"id": "railways", "label": "鐵路", "on": false},
    {"id": "roads", "label": "公路", "on": false}
  ],
  "yearNote": "人口：CSO 區域帳戶 2023 年人口欄。區域 GDP／人均 GDP／產業附加價值：CSO County Incomes and Regional GDP 2022–2023（2023 初步）。港口貨運：CSO Statistics of Port Traffic 2023。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads，expressway 或 Major Highway）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {"min": 20000000, "label": "門戶港（年合計 ≥ 2,000 萬公噸）", "tone": "gateway", "scale": 1.12},
    {"min": 3000000, "label": "區域港（≥ 300 萬公噸）", "tone": "regional"},
    {"min": 0, "label": "其他已列港", "tone": "local"}
  ],
  "intro": [
    "本圖畫愛爾蘭共和國（Republic of Ireland）現行 8 個 NUTS 3 區域帳戶單位。北愛爾蘭不畫成可選區，也不把英國／北愛爾蘭數字攤進本包；英國詳細圖見既有英國包。",
    "經濟規模最大的是都柏林與西南部區（科克／凱里）；人均 GDP 最高的是都柏林與西南部區。海運門戶是都柏林港，其次是科克與香農－福因斯。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "區域 GDP 與附加價值來自 CSO 官方區域帳戶，不是用人口占比去分攤全國 GDP。全國 A10 附加價值另有統計差異（−1,926 百萬歐元）只寫在摘要，不攤進 8 區。北愛爾蘭不在本圖統計。"
  },
  "notes": [
    "經濟色階是 2023 年當期價區域 GDP（百萬歐元，初步）。人均 GDP 用刊上官方欄，不是本圖用幾何面積或人口重算。",
    "產業比重是各部門占該區 GVA（基本價格）。工業用不含營造的 Industry；服務業分市場服務（GHI+J+K+L+MN+RST）與公共等（OPQ）。",
    "農糧色階目前用農林漁占附加價值比重。分區穀物公噸產量本版待補，不以附加價值回推產量。",
    "港口貨運是 CSO 2023 年貨運處理量。本圖已列七個主要港；其餘小港噸數只在摘要。不含北愛爾蘭港口。",
    "公路只畫 Natural Earth 的高速公路／主要幹道；鐵路為 NE 示意線。不畫地鐵與輕軌。"
  ],
  "limitations": [
    "行政區界為 Eurostat GISCO NUTS 2024（1:10M，EPSG:4326）愛爾蘭 NUTS 3，已簡化。id 為 NUTS 代碼（IE041…IE063）。畫愛爾蘭共和國 8 區。這是統計區界示意，不是 OSi 法定地籍界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖行政區後的示意。北愛爾蘭、不列顛對岸等不可選、不著色、不計入愛爾蘭共和國統計。漸隱沿投影框（bandDeg 0.4°）。英國詳細圖仍是 places/uk。",
    "北愛爾蘭不是本包可選區；不把 NI 或 UK 數字攤入 8 區或全國摘要。",
    "區域 GDP 2023 為初步。全國欄無 Extra-Regio。A10 全國加總另有統計差異 −1,926 百萬歐元，只在摘要，未攤到 8 區。",
    "人均 GDP 用 CSO 刊上官方欄（對應帳戶人口），與本圖幾何面積算出的密度不是同一套。",
    "面積目前是 GISCO 多邊形幾何估算（km²），不是 CSO／OSi 官方面積欄；密度＝人口÷幾何面積。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。",
    "8 區未取得可清楚再利用授權的官方區徽，故用淺色字母板。國旗為愛爾蘭國旗（公有領域）。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分區穀物產量、其餘小港逐港細項、失業與生育率本版待補。"
  ],
  "credits": [
    "邊界：Eurostat GISCO NUTS 2024 1:10M（需標示出處）；id 為 NUTS 3 代碼",
    "區域 GDP／人均 GDP／GVA：CSO County Incomes and Regional GDP 2022–2023（CC BY 4.0）",
    "產業附加價值比重：同上 Table 3.1（CC BY 4.0）",
    "人口：同上 Table 2.1（CC BY 4.0）",
    "港口：CSO Statistics of Port Traffic 2023 Table 5A（CC BY 4.0）；座標為公開約位",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Ireland（Wikimedia Commons，公有領域）"
  ]
};
