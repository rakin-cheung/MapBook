/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "cote-divoire",
  "catalog": {
    "group": "africa",
    "order": 51,
    "name": "象牙海岸",
    "sub": "14 區（2011 改制；RGPH 2021）",
    "desc": "國家包：14 區（含阿必尚／亞穆蘇克羅自治區）。人口 RGPH 2021；可可 CCC 2023（地區表加總）；港口 PAA／PASP 2024。尚無官方區級 GDP。",
    "tags": [
      "人口",
      "經濟待補",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      -5.5,
      7.5
    ]
  },
  "parent": {
    "page": "world",
    "id": "CIV",
    "label": "世界地圖"
  },
  "title": "象牙海岸人口、十四區與港口",
  "name": {
    "zhHant": "象牙海岸",
    "native": "Côte d'Ivoire",
    "en": "Côte d'Ivoire"
  },
  "lang": "zh-Hant",
  "outPad": 2.4,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 7.55,
    "lonMin": -8.85,
    "lonMax": -2.2,
    "latMin": 4.15,
    "latMax": 10.95,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 720
  },
  "summaryLabel": "全國摘要（ANStat／CCC／港務口徑；地區 GDP 待補）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -8.85,
    "lonMax": -2.2,
    "latMin": 4.15,
    "latMax": 10.95,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "象牙海岸國旗",
    "source": "象牙海岸國旗（橙／白／綠直條）為公有領域設計。本圖以 SVG 重繪。",
    "license": "Public domain design; SVG redraw",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_C%C3%B4te_d%27Ivoire.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "AB": {
      "src": "assets/crests/AB.svg",
      "kind": "plate",
      "alt": "阿必尚標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BS": {
      "src": "assets/crests/BS.svg",
      "kind": "plate",
      "alt": "下薩桑德拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "CM": {
      "src": "assets/crests/CM.svg",
      "kind": "plate",
      "alt": "科莫埃標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "DN": {
      "src": "assets/crests/DN.svg",
      "kind": "plate",
      "alt": "登蓋萊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "GD": {
      "src": "assets/crests/GD.svg",
      "kind": "plate",
      "alt": "戈－吉布阿標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "LC": {
      "src": "assets/crests/LC.svg",
      "kind": "plate",
      "alt": "湖泊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "LG": {
      "src": "assets/crests/LG.svg",
      "kind": "plate",
      "alt": "潟湖標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MG": {
      "src": "assets/crests/MG.svg",
      "kind": "plate",
      "alt": "山區標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SM": {
      "src": "assets/crests/SM.svg",
      "kind": "plate",
      "alt": "薩桑德拉－馬拉韋標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SV": {
      "src": "assets/crests/SV.svg",
      "kind": "plate",
      "alt": "薩瓦納標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "VB": {
      "src": "assets/crests/VB.svg",
      "kind": "plate",
      "alt": "班達馬河谷標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "WR": {
      "src": "assets/crests/WR.svg",
      "kind": "plate",
      "alt": "沃羅巴標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "YM": {
      "src": "assets/crests/YM.svg",
      "kind": "plate",
      "alt": "亞穆蘇克羅標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "ZZ": {
      "src": "assets/crests/ZZ.svg",
      "kind": "plate",
      "alt": "贊贊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方區徽時，以淺色方板加中文名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    }
  },
  "intro": "本圖畫 2011 年改制後的 14 個區（districts），含阿必尚與亞穆蘇克羅兩個自治區，對齊 RGPH 2021。ANStat 全國帳戶只有全國 PIB，沒有可再散布的 14 區 GDP／GVA，故經濟色階為無資料，不按人口分攤。可可用 CCC 2023 地區表加總到區；港口用 2024 年阿必尚與聖佩德羅公噸。",
  "yearNote": "人口：RGPH 2021（普查）。面積：geo-ref 區表／ANStat 全國 322,467 km²。全國 PIB：ANStat 2023 確定／2024 暫定（摘要）。可可：CCC 2023。港口：PAA／PASP 2024。",
  "credits": "邊界 geoBoundaries CIV ADM1（CC BY 4.0，已簡化，非地籍）。地形 Natural Earth SR_50M。鐵公路 Natural Earth 10m。",
  "limitations": [
    "行政層級：2011 年起 14 區（12 普通區＋阿必尚／亞穆蘇克羅自治區）。其下尚有 31→33 地區（régions）等；本圖不拆到地區。若日後帳戶改以地區編製，需另開一版，不得把舊區數字拆到新單位。",
    "ANStat／DCN 刊全國帳戶，未見可再散布的 14 區 GDP／GVA；經濟模式已改名，色階無資料。不把全國 PIB 按人口分攤。世界圖 WDI 2025 約 998 億美元只寫摘要，不作色階。",
    "面積：區表加總 321,653 km²，與 ANStat 全國欄 322,467 km² 差 814 km²，差額只寫摘要。不是地籍。",
    "產業結構無區級官方表；產業模式色階無資料。",
    "可可：CCC 官方是地區表，本圖加總至區；未列地區的區記 0（表合計對得上全國）。2024 全國約 189.04 萬公噸只寫摘要，無完整區表。",
    "港口：阿必尚（阿必尚自治區）、聖佩德羅（下薩桑德拉）2024 年公噸入色階；無已列港的區記 0。點位為公開約位。兩港加總等於刊載合計，差額 0。",
    "機場旅客量待補；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。只畫高速／主幹。不畫地鐵／輕軌。可選圖層預設關閉。",
    "14 區未取得可清楚再利用授權的官方區徽，故用淺色字母板。國旗為象牙海岸國旗。",
    "鄰國（利比里亞、幾內亞、馬利、布吉納法索、迦納）是示意陸地，不可選、不入統計，不是主權判斷。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。"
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
      "label": "經濟（地區 GDP 待補）",
      "colorView": "grdp",
      "layers": []
    },
    {
      "id": "industry",
      "label": "產業",
      "colorView": "goods",
      "layers": [],
      "lineOpacity": 0.42
    },
    {
      "id": "resources",
      "label": "農糧與資源",
      "colorView": "cocoa",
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
      "on": false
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
  "graticule": true,
  "ui": {
    "camera": "fly",
    "rail": true,
    "layerBar": true,
    "search": true,
    "exportImage": true,
    "fitClear": true
  }
};
