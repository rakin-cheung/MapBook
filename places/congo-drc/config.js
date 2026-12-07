/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "congo-drc",
  "catalog": {
    "group": "africa",
    "order": 52,
    "name": "剛果民主共和國",
    "sub": "26 省（2015 改制；INS 2019 人口／面積）",
    "desc": "國家包：現行 26 省（含金夏沙省／市）。人口與面積對齊 INS Annuaire 2020 Tableau 28（2019）。INS／BCC 尚無可再散布省級 GDP，經濟色階無資料；港口為 BCC／SCTP 2024 Matadi／Boma／Kinshasa。勿與剛果共和國（COG）混淆。",
    "tags": [
      "人口",
      "經濟待補",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      23.5,
      -2.5
    ]
  },
  "parent": {
    "page": "world",
    "id": "COD",
    "label": "世界地圖"
  },
  "title": "剛果民主共和國人口、二十六省與港口",
  "name": {
    "zhHant": "剛果民主共和國",
    "native": "République démocratique du Congo",
    "en": "Democratic Republic of the Congo"
  },
  "lang": "zh-Hant",
  "outPad": 3.5,
  "projection": {
    "type": "equirectangular",
    "standardParallel": -4.0,
    "lonMin": 11.5,
    "lonMax": 31.8,
    "latMin": -13.6,
    "latMax": 5.6,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 720
  },
  "summaryLabel": "全國摘要（INS／BCC／SCTP 口徑；地區 GDP 待補）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 11.5,
    "lonMax": 31.8,
    "latMin": -13.6,
    "latMax": 5.6,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國與卡賓達走廊地貌是底圖，不是把那些地方畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "剛果民主共和國國旗",
    "source": "剛果民主共和國國旗為公有領域設計。本圖以 SVG 幾何重繪，非掃描檔。",
    "license": "Public domain design; SVG redraw",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_the_Democratic_Republic_of_the_Congo.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "KN": {
      "src": "assets/crests/KN.svg",
      "kind": "plate",
      "alt": "金夏沙標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BC": {
      "src": "assets/crests/BC.svg",
      "kind": "plate",
      "alt": "中剛果標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "KG": {
      "src": "assets/crests/KG.svg",
      "kind": "plate",
      "alt": "寬果標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "KL": {
      "src": "assets/crests/KL.svg",
      "kind": "plate",
      "alt": "奎盧標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MN": {
      "src": "assets/crests/MN.svg",
      "kind": "plate",
      "alt": "邁恩東貝標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "EQ": {
      "src": "assets/crests/EQ.svg",
      "kind": "plate",
      "alt": "赤道標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SU": {
      "src": "assets/crests/SU.svg",
      "kind": "plate",
      "alt": "南烏班吉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NU": {
      "src": "assets/crests/NU.svg",
      "kind": "plate",
      "alt": "北烏班吉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MO": {
      "src": "assets/crests/MO.svg",
      "kind": "plate",
      "alt": "蒙加拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TU": {
      "src": "assets/crests/TU.svg",
      "kind": "plate",
      "alt": "楚阿帕標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TO": {
      "src": "assets/crests/TO.svg",
      "kind": "plate",
      "alt": "喬波標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "BU": {
      "src": "assets/crests/BU.svg",
      "kind": "plate",
      "alt": "下烏埃萊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "HU": {
      "src": "assets/crests/HU.svg",
      "kind": "plate",
      "alt": "上烏埃萊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "IT": {
      "src": "assets/crests/IT.svg",
      "kind": "plate",
      "alt": "伊圖里標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "NK": {
      "src": "assets/crests/NK.svg",
      "kind": "plate",
      "alt": "北基伍標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SK": {
      "src": "assets/crests/SK.svg",
      "kind": "plate",
      "alt": "南基伍標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "MA": {
      "src": "assets/crests/MA.svg",
      "kind": "plate",
      "alt": "馬涅馬標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "HK": {
      "src": "assets/crests/HK.svg",
      "kind": "plate",
      "alt": "上加丹加標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "LU": {
      "src": "assets/crests/LU.svg",
      "kind": "plate",
      "alt": "盧阿拉巴標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "HL": {
      "src": "assets/crests/HL.svg",
      "kind": "plate",
      "alt": "上洛馬米標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "TA": {
      "src": "assets/crests/TA.svg",
      "kind": "plate",
      "alt": "坦噶尼喀標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "KE": {
      "src": "assets/crests/KE.svg",
      "kind": "plate",
      "alt": "東開賽標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "SA": {
      "src": "assets/crests/SA.svg",
      "kind": "plate",
      "alt": "桑庫魯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "LO": {
      "src": "assets/crests/LO.svg",
      "kind": "plate",
      "alt": "洛馬米標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "KC": {
      "src": "assets/crests/KC.svg",
      "kind": "plate",
      "alt": "中開賽標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "KS": {
      "src": "assets/crests/KS.svg",
      "kind": "plate",
      "alt": "開賽標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文簡稱代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    }
  },
  "intro": "本圖畫 2015 年改制後的 26 省（含金夏沙省／市），對齊 INS Annuaire statistique 2020 Tableau 28 的 2019 年推估人口與面積。INS／BCC 全國帳戶沒有可再散布的省級 GDP／GVA，故經濟色階為無資料；不把舊 11 省數字拆到 26 省，也不按人口分攤全國 GDP。港口用 BCC Bulletin 2025-02 轉載的 SCTP 2024 年 Matadi、Boma、Kinshasa 公噸。",
  "yearNote": "人口／面積：INS Annuaire 2020 Tableau 28（2019 推估，1984 普查基）。全國名目 GDP：BCC Bulletin 2025-02 的 2024（p）。港口：同刊 SCTP 2024。世界圖 WDI 2025 約 910 億美元只寫摘要。",
  "credits": "邊界 geoBoundaries COD ADM1（OSM／ODbL，boundaryYear 2017，已簡化，非地籍）。地形 Natural Earth SR_50M。鐵公路 Natural Earth 10m。",
  "limitations": [
    "行政層級：2015 年起 26 省（金夏沙為省／市）。舊 11 省建制不再用來攤數字。若日後帳戶改以其他層級編製，需另開一版。",
    "INS／BCC 只刊全國帳戶，未見可再散布的 26 省 GDP／GVA；經濟模式已改名「經濟（地區 GDP 待補）」，色階無資料。不把全國 PIB 按人口分攤。世界圖 WDI 2025 約 910 億美元只寫摘要，不作色階。",
    "人口為 1984 普查基推估（Annuaire 自述 faute de mieux）；尚未有完整可再散布的新普查省表。2019 省加總＝全國欄 98,370 千人，差額 0。",
    "面積：省表加總 2,345,000 km²，與 Tableau 28 全國欄 2,345,410 km² 差 410 km²，差額只寫摘要，不攤省。不是地籍。",
    "產業與農糧無省級官方可再散布表；產業／農糧模式色階無資料。全國礦產或作物數若只見全國欄，只寫摘要。",
    "港口：Matadi、Boma（中剛果）、Kinshasa 河港 2024 年公噸入色階；無已列港的省記 0。Banana 未入 BCC 年合計欄，不編造。點位為公開約位。三港加總等於刊載合計，差額 0。",
    "機場旅客量待補；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。只畫高速／主幹。不畫地鐵／輕軌。可選圖層預設關閉。",
    "26 省未取得可清楚再利用授權的官方省徽，故用淺色字母板。國旗為剛果民主共和國國旗（幾何重繪）。",
    "鄰國（剛果共和國、安哥拉含卡賓達走廊、中非、南蘇丹、烏干達、盧安達、蒲隆地、坦尚尼亞、尚比亞）是示意陸地，不可選、不入統計，不是主權判斷。勿與剛果共和國（COG）混淆。",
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
      "colorView": "cassava",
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
