/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "argentina",
  "catalog": {
    "group": "south-america",
    "order": 20,
    "name": "阿根廷",
    "sub": "23 省＋CABA",
    "desc": "國家包：23 省與布宜諾斯艾利斯自治市。人口、CEPAL 省級 VAB、產業附加價值比重與主要港口；真實經緯入圖。馬爾維納斯／福克蘭為示意鄰地。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ],
    "at": [
      -64.0,
      -34.0
    ]
  },
  "parent": {
    "page": "world",
    "id": "ARG",
    "label": "世界地圖"
  },
  "title": "阿根廷人口、省級經濟與港口",
  "name": {
    "zhHant": "阿根廷",
    "native": "Argentina",
    "en": "Argentina"
  },
  "lang": "zh-Hant",
  "outPad": 1.8,
  "projection": {
    "type": "equirectangular",
    "standardParallel": -38.0,
    "lonMin": -73.6,
    "lonMax": -53.4,
    "latMin": -55.25,
    "latMax": -21.6,
    "pad": [
      28,
      24,
      28,
      36
    ],
    "innerWidth": 980
  },
  "summaryLabel": "全國摘要（本圖 23 省＋CABA）",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": -73.6,
    "lonMax": -53.4,
    "latMin": -55.25,
    "latMax": -21.6,
    "opacity": 0.55,
    "source": "Natural Earth 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "note": "已裁到本圖投影窗。窗內鄰國與馬爾維納斯／福克蘭地貌是底圖，不是把其畫進本圖行政範圍。"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "阿根廷國旗",
    "source": "Wikimedia Commons File:Flag of Argentina.svg。2026-12-07 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Argentina.svg",
    "downloaded": "2026-12-07"
  },
  "regionEmblems": {
    "C": {
      "src": "assets/crests/C.svg",
      "kind": "plate",
      "alt": "布宜諾斯艾利斯自治市標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "B": {
      "src": "assets/crests/B.svg",
      "kind": "plate",
      "alt": "布宜諾斯艾利斯省標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "K": {
      "src": "assets/crests/K.svg",
      "kind": "plate",
      "alt": "卡塔馬卡標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "H": {
      "src": "assets/crests/H.svg",
      "kind": "plate",
      "alt": "查科標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "U": {
      "src": "assets/crests/U.svg",
      "kind": "plate",
      "alt": "丘布特標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "X": {
      "src": "assets/crests/X.svg",
      "kind": "plate",
      "alt": "科爾多瓦標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "W": {
      "src": "assets/crests/W.svg",
      "kind": "plate",
      "alt": "科連特斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "E": {
      "src": "assets/crests/E.svg",
      "kind": "plate",
      "alt": "恩特雷里奧斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "P": {
      "src": "assets/crests/P.svg",
      "kind": "plate",
      "alt": "福莫薩標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "Y": {
      "src": "assets/crests/Y.svg",
      "kind": "plate",
      "alt": "胡胡伊標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "L": {
      "src": "assets/crests/L.svg",
      "kind": "plate",
      "alt": "拉潘帕標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "F": {
      "src": "assets/crests/F.svg",
      "kind": "plate",
      "alt": "拉里奧哈標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "M": {
      "src": "assets/crests/M.svg",
      "kind": "plate",
      "alt": "門多薩標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "N": {
      "src": "assets/crests/N.svg",
      "kind": "plate",
      "alt": "米西奧內斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "Q": {
      "src": "assets/crests/Q.svg",
      "kind": "plate",
      "alt": "內烏肯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "R": {
      "src": "assets/crests/R.svg",
      "kind": "plate",
      "alt": "里奧內格羅標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "A": {
      "src": "assets/crests/A.svg",
      "kind": "plate",
      "alt": "薩爾塔標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "J": {
      "src": "assets/crests/J.svg",
      "kind": "plate",
      "alt": "聖胡安標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "D": {
      "src": "assets/crests/D.svg",
      "kind": "plate",
      "alt": "聖路易斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "Z": {
      "src": "assets/crests/Z.svg",
      "kind": "plate",
      "alt": "聖克魯斯標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "S": {
      "src": "assets/crests/S.svg",
      "kind": "plate",
      "alt": "聖菲標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "G": {
      "src": "assets/crests/G.svg",
      "kind": "plate",
      "alt": "聖地亞哥－德爾埃斯特羅標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "T": {
      "src": "assets/crests/T.svg",
      "kind": "plate",
      "alt": "圖庫曼標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
      "license": "本圖製作",
      "downloaded": "2026-12-07"
    },
    "V": {
      "src": "assets/crests/V.svg",
      "kind": "plate",
      "alt": "火地島標誌（字母板）",
      "source": "本圖在未取得可再散布的官方省／市紋章時，以淺色方板加中文區名首字代替。不是盾牌，也不是自繪假紋章。",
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
  "yearNote": "人口：INDEC 2024-07-01。面積：IGN 官方面積（火地島僅 Isla Grande）。省級 VAB／產業：CEPAL 2024（2）初步、2004 年固定價。港口：SSPYMM 非貨櫃 2024。機場旅客量本版待補。",
  "lineLabels": {},
  "lineLegend": {
    "main": "鐵路示意（Natural Earth 10m Railroads，scalerank≤6）",
    "expressway": "高速公路／主要幹道（Natural Earth 10m Roads）",
    "national": "其他已保留幹道"
  },
  "portTiers": [
    {
      "min": 50000000,
      "label": "河港群／大門港（年合計 ≥ 5,000 萬公噸）",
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
      "label": "其他已列港",
      "tone": "local"
    }
  ],
  "intro": [
    "本圖畫阿根廷（Argentina）23 個省與布宜諾斯艾利斯自治市（CABA）。CABA 不併入布省。",
    "火地島以真實經緯入圖；阿根廷南極區與其他南大西洋島嶼主張不入圖。圖框內若見馬爾維納斯／福克蘭，僅作不可選示意陸地。",
    "經濟規模集中在布省、CABA、科爾多瓦與聖菲；穀物與油籽出海可見於巴伊亞布蘭卡與格蘭羅薩里奧河港群。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "經濟色階是 CEPAL 2024（2）初步的 2004 年固定價 VAB，不是各省自編 PBG 當期價，也不是用人口占比分攤全國 GDP。CEPAL「No distribuido」殘差只寫在摘要。港口色階是非貨櫃公噸；貨櫃 TEU 另表、本版未混入。"
  },
  "notes": [
    "經濟色階是 2024 年固定價（2004＝100）省／市 VAB（百萬披索）。人均＝VAB÷2024-07-01 人口。",
    "產業比重來自同套 2024 VAB；「工業」含採礦、製造、公用事業與營造。",
    "農糧色階目前用農林漁占 VAB 比重。分省穀物公噸產量本版待補。",
    "人口用 2024-07-01；面積用 IGN（火地島僅 Isla Grande）。"
  ],
  "limitations": [
    "邊界為 Natural Earth 10m admin-1，不是 IGN 官方行政界。",
    "相連陸地（contextLand）是 Natural Earth 10m 陸地扣除本圖 24 單位後的示意。智利、烏拉圭、巴西、巴拉圭、玻利維亞與圖框內馬爾維納斯／福克蘭（世界圖區 FLK）不可選、不著色、不計入阿根廷統計；漸隱沿投影框（bandDeg 1.0°）。",
    "不把馬爾維納斯／福克蘭、南極主張或其他南大西洋島嶼畫成可選區，也不把任何全國殘差攤進 24 單位。CEPAL「No distribuido」僅見摘要。",
    "火地島面積用 IGN 註明的 Isla Grande 20,698 km²，不是含南極與南大西洋島嶼的 910,324 km²。",
    "港口僅列非貨櫃口徑的主要港點；全國非貨櫃合計大於已列港點時差額未攤。座標為公開約位，不是官方碼頭座標。貨櫃 TEU 本版未入色階。",
    "機場旅客量待補官方分場年報；座標為 OurAirports，不是 AIP。",
    "鐵公路幾何來自 Natural Earth（公有領域），已簡化，不是官方測線。無地鐵／輕鐵。",
    "24 單位未取得可清楚再利用授權的官方紋章，故用淺色字母板。國旗為阿根廷國旗。",
    "本版未另做「山地範圍」平滑外框；高低可看陰影底圖。分省穀物產量、失業率與生育率本版待補。"
  ],
  "credits": [
    "邊界：Natural Earth 10m Admin 1（公有領域；非官方行政界）",
    "人口：INDEC 管轄區推估 2024-07-01",
    "面積：IGN 官方面積（火地島 Isla Grande）",
    "省級 VAB／產業：CEPAL base 2004 更新至 2024（2）初步",
    "港口：SSPYMM 非貨櫃貨運 2024",
    "機場座標：OurAirports；旅客量待補",
    "鐵路／公路：Natural Earth 10m（公有領域）",
    "相連陸地：Natural Earth 10m Land；地形陰影：Natural Earth SR_50M",
    "國旗：Flag of Argentina（Wikimedia Commons／公有領域）"
  ]
};
