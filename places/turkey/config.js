/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "turkey",
  "catalog": {
    "group": "europe",
    "order": 55,
    "name": "土耳其",
    "sub": "81 省（含歐洲土耳其與安納托利亞）",
    "desc": "國家包：81 個省（iller）。人口、TurkStat 省級 GDP、人均，以及主要港務局貨運。目錄放歐洲組，但範圍是全國，不是只畫歐洲土耳其。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      35.0,
      39.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "TUR",
    "label": "世界地圖"
  },
  "title": "土耳其人口、省級經濟與港口",
  "name": {
    "zhHant": "土耳其",
    "native": "Türkiye",
    "en": "Turkey"
  },
  "lang": "zh-Hant",
  "outPad": 1.8,
  "projection": {
    "type": "equirectangular",
    "standardParallel": 39.0,
    "lonMin": 25.0,
    "lonMax": 45.2,
    "latMin": 35.5,
    "latMax": 42.6,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要（81 省）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 25.0,
    "lonMax": 45.2,
    "latMin": 35.5,
    "latMax": 42.6,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國地貌是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "土耳其國旗",
    "source": "Wikimedia Commons File:Flag of Turkey.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Turkey.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "01": {
      "src": "assets/crests/01.svg",
      "kind": "plate",
      "alt": "阿達納標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "02": {
      "src": "assets/crests/02.svg",
      "kind": "plate",
      "alt": "阿德亞曼標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "03": {
      "src": "assets/crests/03.svg",
      "kind": "plate",
      "alt": "阿菲永卡拉希薩爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "04": {
      "src": "assets/crests/04.svg",
      "kind": "plate",
      "alt": "阿勒標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "05": {
      "src": "assets/crests/05.svg",
      "kind": "plate",
      "alt": "阿馬西亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "06": {
      "src": "assets/crests/06.svg",
      "kind": "plate",
      "alt": "安卡拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "07": {
      "src": "assets/crests/07.svg",
      "kind": "plate",
      "alt": "安塔利亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "08": {
      "src": "assets/crests/08.svg",
      "kind": "plate",
      "alt": "阿爾特溫標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "09": {
      "src": "assets/crests/09.svg",
      "kind": "plate",
      "alt": "艾登標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "10": {
      "src": "assets/crests/10.svg",
      "kind": "plate",
      "alt": "巴勒克埃西爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "11": {
      "src": "assets/crests/11.svg",
      "kind": "plate",
      "alt": "比萊吉克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "12": {
      "src": "assets/crests/12.svg",
      "kind": "plate",
      "alt": "賓格爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "13": {
      "src": "assets/crests/13.svg",
      "kind": "plate",
      "alt": "比特利斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "14": {
      "src": "assets/crests/14.svg",
      "kind": "plate",
      "alt": "博盧標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "15": {
      "src": "assets/crests/15.svg",
      "kind": "plate",
      "alt": "布爾杜爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "16": {
      "src": "assets/crests/16.svg",
      "kind": "plate",
      "alt": "布爾薩標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "17": {
      "src": "assets/crests/17.svg",
      "kind": "plate",
      "alt": "恰納卡萊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "18": {
      "src": "assets/crests/18.svg",
      "kind": "plate",
      "alt": "昌克勒標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "19": {
      "src": "assets/crests/19.svg",
      "kind": "plate",
      "alt": "喬魯姆標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "20": {
      "src": "assets/crests/20.svg",
      "kind": "plate",
      "alt": "代尼茲利標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "21": {
      "src": "assets/crests/21.svg",
      "kind": "plate",
      "alt": "迪亞巴克爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "22": {
      "src": "assets/crests/22.svg",
      "kind": "plate",
      "alt": "埃迪爾內標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "23": {
      "src": "assets/crests/23.svg",
      "kind": "plate",
      "alt": "埃拉澤標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "24": {
      "src": "assets/crests/24.svg",
      "kind": "plate",
      "alt": "埃爾津詹標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "25": {
      "src": "assets/crests/25.svg",
      "kind": "plate",
      "alt": "埃爾祖魯姆標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "26": {
      "src": "assets/crests/26.svg",
      "kind": "plate",
      "alt": "埃斯基謝希爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "27": {
      "src": "assets/crests/27.svg",
      "kind": "plate",
      "alt": "加濟安泰普標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "28": {
      "src": "assets/crests/28.svg",
      "kind": "plate",
      "alt": "吉雷松標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "29": {
      "src": "assets/crests/29.svg",
      "kind": "plate",
      "alt": "居米什哈內標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "30": {
      "src": "assets/crests/30.svg",
      "kind": "plate",
      "alt": "哈卡里標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "31": {
      "src": "assets/crests/31.svg",
      "kind": "plate",
      "alt": "哈塔伊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "32": {
      "src": "assets/crests/32.svg",
      "kind": "plate",
      "alt": "伊斯帕爾塔標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "33": {
      "src": "assets/crests/33.svg",
      "kind": "plate",
      "alt": "梅爾辛標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "34": {
      "src": "assets/crests/34.svg",
      "kind": "plate",
      "alt": "伊斯坦堡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "35": {
      "src": "assets/crests/35.svg",
      "kind": "plate",
      "alt": "伊茲密爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "36": {
      "src": "assets/crests/36.svg",
      "kind": "plate",
      "alt": "卡爾斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "37": {
      "src": "assets/crests/37.svg",
      "kind": "plate",
      "alt": "卡斯塔莫努標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "38": {
      "src": "assets/crests/38.svg",
      "kind": "plate",
      "alt": "開塞利標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "39": {
      "src": "assets/crests/39.svg",
      "kind": "plate",
      "alt": "克爾克拉雷利標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "40": {
      "src": "assets/crests/40.svg",
      "kind": "plate",
      "alt": "克爾謝希爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "41": {
      "src": "assets/crests/41.svg",
      "kind": "plate",
      "alt": "科賈埃利標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "42": {
      "src": "assets/crests/42.svg",
      "kind": "plate",
      "alt": "科尼亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "43": {
      "src": "assets/crests/43.svg",
      "kind": "plate",
      "alt": "屈塔希亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "44": {
      "src": "assets/crests/44.svg",
      "kind": "plate",
      "alt": "馬拉蒂亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "45": {
      "src": "assets/crests/45.svg",
      "kind": "plate",
      "alt": "馬尼薩標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "46": {
      "src": "assets/crests/46.svg",
      "kind": "plate",
      "alt": "卡赫拉曼馬拉什標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "47": {
      "src": "assets/crests/47.svg",
      "kind": "plate",
      "alt": "馬爾丁標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "48": {
      "src": "assets/crests/48.svg",
      "kind": "plate",
      "alt": "穆拉標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "49": {
      "src": "assets/crests/49.svg",
      "kind": "plate",
      "alt": "穆什標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "50": {
      "src": "assets/crests/50.svg",
      "kind": "plate",
      "alt": "內夫謝希爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "51": {
      "src": "assets/crests/51.svg",
      "kind": "plate",
      "alt": "尼代標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "52": {
      "src": "assets/crests/52.svg",
      "kind": "plate",
      "alt": "奧爾杜標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "53": {
      "src": "assets/crests/53.svg",
      "kind": "plate",
      "alt": "里澤標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "54": {
      "src": "assets/crests/54.svg",
      "kind": "plate",
      "alt": "薩卡里亞標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "55": {
      "src": "assets/crests/55.svg",
      "kind": "plate",
      "alt": "薩姆松標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "56": {
      "src": "assets/crests/56.svg",
      "kind": "plate",
      "alt": "錫爾特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "57": {
      "src": "assets/crests/57.svg",
      "kind": "plate",
      "alt": "錫諾普標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "58": {
      "src": "assets/crests/58.svg",
      "kind": "plate",
      "alt": "錫瓦斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "59": {
      "src": "assets/crests/59.svg",
      "kind": "plate",
      "alt": "泰基爾達標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "60": {
      "src": "assets/crests/60.svg",
      "kind": "plate",
      "alt": "托卡特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "61": {
      "src": "assets/crests/61.svg",
      "kind": "plate",
      "alt": "特拉布宗標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "62": {
      "src": "assets/crests/62.svg",
      "kind": "plate",
      "alt": "通傑利標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "63": {
      "src": "assets/crests/63.svg",
      "kind": "plate",
      "alt": "尚勒烏爾法標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "64": {
      "src": "assets/crests/64.svg",
      "kind": "plate",
      "alt": "烏沙克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "65": {
      "src": "assets/crests/65.svg",
      "kind": "plate",
      "alt": "凡城標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "66": {
      "src": "assets/crests/66.svg",
      "kind": "plate",
      "alt": "約茲加特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "67": {
      "src": "assets/crests/67.svg",
      "kind": "plate",
      "alt": "宗古爾達克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "68": {
      "src": "assets/crests/68.svg",
      "kind": "plate",
      "alt": "阿克薩賴標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "69": {
      "src": "assets/crests/69.svg",
      "kind": "plate",
      "alt": "巴伊布爾特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "70": {
      "src": "assets/crests/70.svg",
      "kind": "plate",
      "alt": "卡拉曼標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "71": {
      "src": "assets/crests/71.svg",
      "kind": "plate",
      "alt": "克勒克卡萊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "72": {
      "src": "assets/crests/72.svg",
      "kind": "plate",
      "alt": "巴特曼標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "73": {
      "src": "assets/crests/73.svg",
      "kind": "plate",
      "alt": "舍爾納克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "74": {
      "src": "assets/crests/74.svg",
      "kind": "plate",
      "alt": "巴爾騰標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "75": {
      "src": "assets/crests/75.svg",
      "kind": "plate",
      "alt": "阿爾達漢標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "76": {
      "src": "assets/crests/76.svg",
      "kind": "plate",
      "alt": "伊格德爾標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "77": {
      "src": "assets/crests/77.svg",
      "kind": "plate",
      "alt": "亞洛瓦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "78": {
      "src": "assets/crests/78.svg",
      "kind": "plate",
      "alt": "卡拉比克標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "79": {
      "src": "assets/crests/79.svg",
      "kind": "plate",
      "alt": "基利斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "80": {
      "src": "assets/crests/80.svg",
      "kind": "plate",
      "alt": "奧斯曼尼耶標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "81": {
      "src": "assets/crests/81.svg",
      "kind": "plate",
      "alt": "迪茲傑標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省徽時，以淺色方板加中文省名首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "人口：TurkStat ADNKS 2024 年底。省級 GDP：TurkStat 2024 當期價。港口：TÜRKLİM／交通部 2024。省級產業比重本版待補機讀表。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 40000000,
      "label": "大型港務局（≥40 Mt）",
      "tone": "gateway"
    },
    {
      "min": 1,
      "label": "已列港務局",
      "tone": "local"
    },
    {
      "min": 0,
      "label": "無已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫土耳其共和國現行 81 省，含歐洲土耳其（東色雷斯）與安納托利亞；開頭＝投影窗適配，無嵌套小圖、無陸橋。",
    "目錄放在「歐洲」組，但範圍是全國，不是只畫歐洲部分。",
    "經濟規模最大的是伊斯坦堡、安卡拉、伊茲密爾；主要港務局分布在馬爾馬拉、愛琴與地中海沿岸。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "省級 GDP 來自 TurkStat 官方列，不是用人口占比去分攤全國 GDP。全國港口 531.7 Mt 只寫在摘要；產業色階因省級 A10 比重表未入機而為無資料，不是估計。"
  },
  "notes": [
    "經濟色階是 2024 年當期價省 GDP（百萬里拉）。人均為本圖用官方 GDP÷ADNKS 人口算出。",
    "產業與農糧色階目前為無資料（斜線）：TurkStat 公報有部門結構，本版未匯入省級機讀比重。全國摘要另列全國結構約數。",
    "港口色階是本圖已列 10 個港務局貨運；全國 531.7 Mt 差額不攤。",
    "公路只畫 Natural Earth 的高速公路／主要幹道；鐵路為 NE 示意線。不畫地鐵與輕軌。",
    "歐洲土耳其與安納托利亞維持真實經緯；靠 outPad 讓全境可讀。",
    "賽普勒斯／北賽普勒斯不是可選省；愛琴海島嶼歸屬爭議不畫成陸地主張。"
  ],
  "limitations": [
    "行政區界為 Natural Earth 10m Admin 1（adm0_a3=TUR，公有領域），已大幅簡化，不是官方行政界。id 為車牌／TurkStat 省代碼 01–81（對應 ISO 3166-2 TR-XX）。畫 81 省。",
    "目錄歸「歐洲」組，但本包涵蓋全境（歐洲土耳其＋安納托利亞），不是只畫歐洲土耳其。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖 81 省後的示意。希臘、保加利亞、喬治亞、亞美尼亞、伊朗、伊拉克、敘利亞、賽普勒斯等不可選、不著色、不計入土耳其統計；漸隱沿投影框（bandDeg 0.7°）。",
    "面積為幾何估算，不是 TurkStat 官方面積；密度為本圖計算。",
    "省級產業／農林漁占 GDP 比重本版未入機，色階為無資料；全國摘要產業比重為全國結構約數，不可與各省相加核對。",
    "港口為 TÜRKLİM 2024 Top 10 港務局噸數（與交通部全國 531.7 Mt 同一年）；其餘港務局未列。座標為公開約位。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。",
    "81 省未取得可清楚再利用授權的官方省徽，故用淺色字母板。國旗為土耳其國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分省穀物產量、失業率與生育率本版待補。",
    "國界線段依 Natural Earth，不是條約測繪；不把海域主張畫成陸地。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1 – States, Provinces（公有領域；非官方行政界）",
    "人口：TurkStat ADNKS 2024（《Türkiye in Statistics 2024》／衛生年報轉載表）",
    "省 GDP：TurkStat İl Bazında GSYH 2024（當期價）",
    "港口：TÜRKLİM 行業統計 2024；全國總噸見交通與基礎設施部新聞",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Turkey（Wikimedia Commons／公有領域）"
  ]
};
