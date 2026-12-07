/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "israel",
  "catalog": {
    "group": "middle-east",
    "order": 20,
    "name": "以色列",
    "sub": "6 個 CBS 統計區",
    "desc": "國家包：CBS 6 區。人口、受雇者月毛收入、受雇職位數、港口。無官方分區 GDP。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      34.85,
      31.5
    ]
  },
  "parent": {
    "page": "world",
    "id": "ISR",
    "label": "世界地圖"
  },
  "title": "以色列人口、分區收入與海港",
  "name": {
    "zhHant": "以色列",
    "native": "ישראל",
    "en": "Israel"
  },
  "lang": "zh-Hant",
  "outPad": 1.6,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 31.5,
    "lonMin": 34.05,
    "lonMax": 35.9,
    "latMin": 29.4,
    "latMax": 33.45,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（6 區＋爭議說明）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 34.0333333,
    "lonMax": 35.9,
    "latMin": 29.4,
    "latMax": 33.4666667,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國／西岸／加薩地貌是底圖，不是把那些地方畫進本圖可選行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "以色列國旗",
    "source": "Wikimedia Commons File:Flag of Israel.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Israel.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {},
  "modes": [
    {
      "id": "people",
      "label": "人口",
      "colorView": "pop",
      "layers": []
    },
    {
      "id": "economy",
      "label": "受雇者月毛收入",
      "colorView": "avgGrossIncome",
      "layers": []
    },
    {
      "id": "income",
      "label": "受雇職位數",
      "colorView": "employeeJobs",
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
  "yearNote": "人口：CBS 2023-12-31。收入：HES 2021 Table 8。受雇職缺：CBS 雇主人口統計 2024。全國 GDP 人均：CBS NA 2023。港口貨運：ASPA 2023 轉引。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 20000000,
      "label": "門戶港（年貨運 ≥ 2,000 萬公噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 1000000,
      "label": "區域港（≥ 100 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫以色列中央統計局（CBS）現行 6 個統計／行政區（מחוז）。不加薩走廊為可選以色列區；不把巴勒斯坦權力機構民管區畫成無爭議以色列區。",
    "CBS 與 OECD 均指出以色列不編分區 GDP。經濟色階改用 2021 年家計支出調查的受雇者月毛收入（平均），圖上已寫明這不是 GDP，也沒有用人口占比分攤全國 GDP。",
    "東耶路撒冷落在耶路撒冷區、戈蘭高地落在北部區（戈蘭分區）的官方統計與行政範圍內；相關地區地位有國際爭議；本圖不作主權或政治地位認定。本圖邊界來源亦非官方地籍界。",
    "「猶太與撒瑪利亞地區」（約旦河西岸以色列定居點統計列）有官方人口／職缺／收入數字，但不畫成可選區，只寫在摘要，並註明相關地區地位有國際爭議；本圖不作主權或政治地位認定。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "本圖沒有分區 GDP。色階是受雇者月毛收入或受雇職位數，不是用人口占比分攤全國 GDP。「猶太與撒瑪利亞」官方數列只在摘要，不併進其他區。"
  },
  "notes": [
    "可選 6 區人口加總 9,410,100；全國 9,914,700 的差額是「猶太與撒瑪利亞地區」504,700（含外國人），不攤進 6 區。",
    "收入是 2021 年居住地口徑；職缺是 2024 年工作地口徑；兩者不可加總互推。",
    "分區產業／農業附加價值本版無官方表，地圖顯示無資料；全國農林漁占 GDP 約 1.3%（WDI 2024）只寫摘要。",
    "面積用 CBS 官方面積；密度為本圖計算。"
  ],
  "limitations": [
    "邊界為 geoBoundaries ISR ADM1（公有領域，來源標示 Wikimedia／geoBoundaries，代表年約 2006），已對應 ISO 3166-2；不是以色列官方地籍或政治定界。簡化後約 972 頂點。",
    "爭端說明：以色列在官方統計與行政中納入東耶路撒冷、戈蘭高地，並另列「猶太與撒瑪利亞地區」以色列定居點；相關地區地位有國際爭議；本圖只呈現統計與資料來源範圍，不作主權或政治地位認定。本圖不把加薩畫成可選以色列區，也不把巴勒斯坦權力機構民管區畫成無爭議以色列區。",
    "相連陸地（contextLand）是 Natural Earth 陸地扣除 6 區後的示意；鄰國與加薩／西岸示意不可選、不著色、不計入本包統計。",
    "港口貨運轉引自 ASPA 2023 公開報導，本版未核對 ASPA 原始 PDF。",
    "鐵路／公路為 Natural Earth 示意線；機場旅客量待補。無地鐵／輕軌圖層。",
    "地形陰影為 Natural Earth SR_50M，解析度粗；窗內可見的鄰境地貌是底圖。"
  ],
  "credits": [
    "邊界：geoBoundaries ISR ADM1（公有領域）",
    "人口／面積：CBS Statistical Abstract 2024 表 2.17；地理表 1.1（2022）",
    "受雇者收入：CBS HES 2021 Income of Persons Table 8",
    "受雇職缺：CBS 雇主人口統計地理拆分 2024（開放資料再刊）",
    "全國 GDP 人均：CBS 國民帳戶 2023",
    "港口貨運：ASPA 2023（經 Port2Port／海法港報導轉引）",
    "機場座標：OurAirports；鐵路／公路／陸地／陰影：Natural Earth（公有領域）",
    "國旗：Flag of Israel（Wikimedia Commons，公有領域）"
  ],
  "ui": {
    "camera": "fly",
    "rail": true,
    "layerBar": true,
    "search": true,
    "exportImage": true,
    "fitClear": true
  }
};
