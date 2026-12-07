/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "peru",
  "catalog": {
    "group": "south-america",
    "order": 35,
    "name": "秘魯",
    "sub": "26 單位（部門＋卡亞俄；利馬拆省）",
    "desc": "國家包：對齊 INEI 區域帳明細——利馬省（都會）、利馬大區（其餘省）與卡亞俄分開。人口、2025E/ 當期價 VAB、廣義工業比重、稻穀產量與公用港口。",
    "tags": [
      "秘魯",
      "南美",
      "港口",
      "礦業",
      "利馬",
      "卡亞俄"
    ]
  },
  "title": "秘魯人口、區域經濟與港口",
  "subtitle": "26 單位 · INEI 區域帳明細",
  "parent": {
    "page": "world",
    "id": "PER",
    "label": "世界地圖"
  },
  "graticule": true,
  "outPad": 1.2,
  "projection": {
    "type": "equirectangular",
    "standardParallel": -9.2,
    "lonMin": -84.5,
    "lonMax": -68.2,
    "latMin": -19.0,
    "latMax": 0.6,
    "pad": [
      32,
      28,
      32,
      40
    ],
    "innerWidth": 920
  },
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -84.5,
    "latMax": 0.6,
    "lonMax": -68.2,
    "latMin": -19.0,
    "opacity": 0.55,
    "attribution": "Natural Earth SR_50M（公有領域）"
  },
  "emblem": {
    "src": "assets/crests/PE.svg",
    "kind": "flag"
  },
  "regionEmblems": {},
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
  "portTiers": [
    {
      "min": 20000000,
      "label": "大門港（年合計 ≥ 2,000 萬公噸）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 3000000,
      "label": "區域港（≥ 300 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "其他已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫秘魯（Perú）對齊 INEI《PBI por Departamentos》明細的 26 個單位：其餘 23 個部門，加上利馬省（都會）、利馬大區（其餘省）與卡亞俄憲法省。",
    "合計列「Lima」（利馬省＋利馬大區＋卡亞俄）不入圖，以免與明細重複。圖框內鄰國只作不可選示意陸地。",
    "經濟規模集中在利馬省（都會）；貨運可見於卡亞俄、馬塔拉尼與薩拉韋里等公用港。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "經濟色階是 INEI 2025E/ 當期價部門／明細單位 VAB（千蘇爾），不是用人口占比分攤全國 PBI。全國 PBI 另含產品稅與進口關稅，稅項殘差只寫摘要。產業色階是廣義工業占該單位 VAB 比重；農糧色階是 2023 年稻穀公噸產量。"
  },
  "notes": [
    "經濟色階是 2025E/ 當期價 VAB（miles de soles）。人均＝VAB×1000÷2025 年中推估人口（蘇爾）。",
    "產業比重來自同套 2025 分活動表；「工業」含採礦油氣、製造、電氣水與營造。",
    "農糧色階用 MIDAGRI 2023 稻穀（cáscara）公噸；利馬省／利馬大區／卡亞俄表列皆為 0。",
    "人口用 2025-06-30 推估；面積為 INEI 領土表（利馬拆分見限制）。"
  ],
  "limitations": [
    "邊界為 Natural Earth 10m admin-1（利馬省與利馬其餘省、卡亞俄已分開），不是 INEI／IGN 官方地籍界。已簡化。id 為本圖穩定碼（對 ISO 3166-2／UBIGEO 見指標）。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖 26 單位後的示意。厄瓜多、哥倫比亞、巴西、玻利維亞、智利不可選、不著色、不計入秘魯統計；漸隱沿投影框（bandDeg 0.8°）。",
    "不把鄰國領土畫成可選秘魯單位，也不把全國產品稅／進口關稅或私用碼頭貨運攤進 26 單位。",
    "利馬省（都會）面積用常見刊載 2,664.67 km²；利馬大區（其餘省）＝利馬部門 34,801.59 − 該值。密度為本圖計算。",
    "港口按 APN 2024 公用碼頭公噸歸入主要所在單位；全國 127.8 Mt 含私用碼頭，差額未攤。座標為公開約位，不是官方碼頭座標。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。豪爾赫·查韋斯歸卡亞俄。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。無地鐵／輕鐵。",
    "26 單位未取得可清楚再利用授權的官方紋章，故用淺色字母板。國旗為秘魯國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分區失業率與生育率本版待補。2025 年 VAB 為估計數（E/）。"
  ],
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
      "type": "points",
      "source": "points",
      "defaultOn": false,
      "style": {
        "shape": "circle",
        "color": "#0072B2",
        "ring": "#ffffff",
        "edge": "#024e7a",
        "size": 7,
        "label": true,
        "labelMinZoom": 2.4,
        "fontSize": 11
      },
      "minZoom": 0,
      "legend": "APN 2024 公用碼頭貨運（公噸）"
    },
    {
      "id": "airports",
      "label": "機場",
      "type": "points",
      "source": "airports",
      "defaultOn": false,
      "style": {
        "shape": "diamond",
        "color": "#5B4B8A",
        "ring": "#ffffff",
        "edge": "#3a2f5c",
        "size": 6,
        "label": true,
        "labelMinZoom": 3.0,
        "fontSize": 10
      },
      "minZoom": 0,
      "legend": "OurAirports 主要民航場（旅客量待補）"
    },
    {
      "id": "railways",
      "label": "鐵路",
      "type": "lines",
      "source": "railways",
      "defaultOn": false,
      "style": {
        "color": "#6B4F3A",
        "width": 1.2
      },
      "legend": "Natural Earth 鐵路（示意）"
    },
    {
      "id": "roads",
      "label": "公路",
      "type": "lines",
      "source": "roads",
      "defaultOn": false,
      "style": {
        "color": "#8A6A3C",
        "width": 1.1
      },
      "legend": "Natural Earth 主要公路（示意）"
    },
    {
      "id": "graticule",
      "type": "graticule",
      "color": "rgba(80,70,50,0.18)"
    },
    {
      "id": "labels",
      "type": "labels",
      "color": "#2a2418"
    }
  ],
  "credits": "邊界 Natural Earth 10m（公有領域，非地籍）。人口 INEI 2025 推估。經濟 INEI PBI por Departamentos 2025E/。農糧 MIDAGRI 2023。港口 APN 2024 公用碼頭。陰影 Natural Earth SR_50M。",
  "yearNote": "經濟 2025E/（估計）；人口 2025-06-30；港口 2024；稻穀 2023。"
};
