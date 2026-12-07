/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "singapore",
  "catalog": {
    "group": "southeast-asia",
    "order": 50,
    "name": "新加坡",
    "sub": "55 個規劃區",
    "desc": "城市國家包：按市區重建局 Master Plan 2025 的 55 個規劃區畫分區。人口、全國經濟與貿易、產業、農糧與港口交通；北面隔柔佛海峽可見示意陸地。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口"
    ]
  },
  "parent": { "page": "world", "id": "SGP", "label": "世界地圖" },
  "title": "新加坡 55 個規劃區：人口、產業與港口",
  "name": {
    "zhHant": "新加坡（55 個規劃區）",
    "en": "Singapore (55 URA planning areas)"
  },
  "lang": "zh-Hant",
  "projection": {
    "type": "equirectangular",
    "standardParallel": 1.335,
    "lonMin": 103.52,
    "lonMax": 104.18,
    "latMin": 1.07,
    "latMax": 1.6,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全國摘要",
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "flag",
    "alt": "新加坡國旗",
    "source": "Wikimedia Commons File:Flag of Singapore.svg。該檔標為公有領域（由公共資訊構成、無原創作者權）。2026-12-04 下載。",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Singapore.svg",
    "downloaded": "2026-12-04"
  },
  "regionEmblems": {
    "AM": {
      "src": "assets/crests/AM.svg",
      "kind": "logo",
      "alt": "宏茂橋字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "BD": {
      "src": "assets/crests/BD.svg",
      "kind": "logo",
      "alt": "勿洛字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "BK": {
      "src": "assets/crests/BK.svg",
      "kind": "logo",
      "alt": "武吉巴督字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "BL": {
      "src": "assets/crests/BL.svg",
      "kind": "logo",
      "alt": "文禮字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "BM": {
      "src": "assets/crests/BM.svg",
      "kind": "logo",
      "alt": "紅山字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "BP": {
      "src": "assets/crests/BP.svg",
      "kind": "logo",
      "alt": "武吉班讓字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "BS": {
      "src": "assets/crests/BS.svg",
      "kind": "logo",
      "alt": "碧山字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "BT": {
      "src": "assets/crests/BT.svg",
      "kind": "logo",
      "alt": "武吉知馬字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "CB": {
      "src": "assets/crests/CB.svg",
      "kind": "logo",
      "alt": "樟宜灣字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "CC": {
      "src": "assets/crests/CC.svg",
      "kind": "logo",
      "alt": "中央集水區字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "CH": {
      "src": "assets/crests/CH.svg",
      "kind": "logo",
      "alt": "樟宜字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "CK": {
      "src": "assets/crests/CK.svg",
      "kind": "logo",
      "alt": "蔡厝港字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "CL": {
      "src": "assets/crests/CL.svg",
      "kind": "logo",
      "alt": "金文泰字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "DT": {
      "src": "assets/crests/DT.svg",
      "kind": "logo",
      "alt": "市中心字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "GL": {
      "src": "assets/crests/GL.svg",
      "kind": "logo",
      "alt": "芽籠字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "HG": {
      "src": "assets/crests/HG.svg",
      "kind": "logo",
      "alt": "後港字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "JE": {
      "src": "assets/crests/JE.svg",
      "kind": "logo",
      "alt": "裕廊東字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "JW": {
      "src": "assets/crests/JW.svg",
      "kind": "logo",
      "alt": "裕廊西字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "KL": {
      "src": "assets/crests/KL.svg",
      "kind": "logo",
      "alt": "加冷字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "LK": {
      "src": "assets/crests/LK.svg",
      "kind": "logo",
      "alt": "林厝港字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "MD": {
      "src": "assets/crests/MD.svg",
      "kind": "logo",
      "alt": "萬禮字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "ME": {
      "src": "assets/crests/ME.svg",
      "kind": "logo",
      "alt": "濱海東字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "MP": {
      "src": "assets/crests/MP.svg",
      "kind": "logo",
      "alt": "馬林百列字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "MS": {
      "src": "assets/crests/MS.svg",
      "kind": "logo",
      "alt": "濱海南字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "MU": {
      "src": "assets/crests/MU.svg",
      "kind": "logo",
      "alt": "博物館區字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "NE": {
      "src": "assets/crests/NE.svg",
      "kind": "logo",
      "alt": "東北諸島字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "NT": {
      "src": "assets/crests/NT.svg",
      "kind": "logo",
      "alt": "紐頓字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "NV": {
      "src": "assets/crests/NV.svg",
      "kind": "logo",
      "alt": "諾維娜字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "OR": {
      "src": "assets/crests/OR.svg",
      "kind": "logo",
      "alt": "烏節字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "OT": {
      "src": "assets/crests/OT.svg",
      "kind": "logo",
      "alt": "歐南字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "PG": {
      "src": "assets/crests/PG.svg",
      "kind": "logo",
      "alt": "榜鵝字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "PL": {
      "src": "assets/crests/PL.svg",
      "kind": "logo",
      "alt": "巴耶利峇字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "PN": {
      "src": "assets/crests/PN.svg",
      "kind": "logo",
      "alt": "先驅字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "PR": {
      "src": "assets/crests/PR.svg",
      "kind": "logo",
      "alt": "巴西立字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "QT": {
      "src": "assets/crests/QT.svg",
      "kind": "logo",
      "alt": "女皇鎮字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "RC": {
      "src": "assets/crests/RC.svg",
      "kind": "logo",
      "alt": "梧槽字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "RV": {
      "src": "assets/crests/RV.svg",
      "kind": "logo",
      "alt": "里峇峇利字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "SB": {
      "src": "assets/crests/SB.svg",
      "kind": "logo",
      "alt": "三巴旺字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "SE": {
      "src": "assets/crests/SE.svg",
      "kind": "logo",
      "alt": "盛港字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "SG": {
      "src": "assets/crests/SG.svg",
      "kind": "logo",
      "alt": "實龍崗字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "SI": {
      "src": "assets/crests/SI.svg",
      "kind": "logo",
      "alt": "南部諸島字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "SK": {
      "src": "assets/crests/SK.svg",
      "kind": "logo",
      "alt": "雙溪加株字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "SL": {
      "src": "assets/crests/SL.svg",
      "kind": "logo",
      "alt": "實里達字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "SM": {
      "src": "assets/crests/SM.svg",
      "kind": "logo",
      "alt": "新邦字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "SR": {
      "src": "assets/crests/SR.svg",
      "kind": "logo",
      "alt": "新加坡河字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "SV": {
      "src": "assets/crests/SV.svg",
      "kind": "logo",
      "alt": "海峽景字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "TH": {
      "src": "assets/crests/TH.svg",
      "kind": "logo",
      "alt": "登加字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "TM": {
      "src": "assets/crests/TM.svg",
      "kind": "logo",
      "alt": "淡濱尼字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "TN": {
      "src": "assets/crests/TN.svg",
      "kind": "logo",
      "alt": "東陵字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "TP": {
      "src": "assets/crests/TP.svg",
      "kind": "logo",
      "alt": "大巴窯字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "TS": {
      "src": "assets/crests/TS.svg",
      "kind": "logo",
      "alt": "大士字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "WC": {
      "src": "assets/crests/WC.svg",
      "kind": "logo",
      "alt": "西部集水區字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "WD": {
      "src": "assets/crests/WD.svg",
      "kind": "logo",
      "alt": "兀蘭字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "WI": {
      "src": "assets/crests/WI.svg",
      "kind": "logo",
      "alt": "西部諸島字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    },
    "YS": {
      "src": "assets/crests/YS.svg",
      "kind": "logo",
      "alt": "義順字標",
      "source": "本圖後備字標（淺底圓角矩形＋區名首字）。55 個規劃區沒有找到可清楚再利用授權的官方區徽。",
      "license": "本圖製作的後備字標"
    }
  },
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
      "id": "metro",
      "label": "地鐵／輕軌",
      "on": false
    },
    {
      "id": "roads",
      "label": "公路",
      "on": false
    }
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
      "id": "industry",
      "label": "產業",
      "colorView": "industryGroup",
      "layers": []
    },
    {
      "id": "resources",
      "label": "農糧與資源",
      "colorView": "agriProd",
      "layers": []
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
  "lineLabels": {
    "subway": "地鐵",
    "light_rail": "輕軌"
  },
  "lineLegend": {
    "hsr": "高速鐵路",
    "main": "重鐵（Master Plan 2025 鐵路層 RAIL_TYPE=RAILWAY，兀蘭一帶短段）",
    "branch": "支線",
    "expressway": "高速公路（土地管理局 National Map Line／Expressway）",
    "national": "主幹路（土地管理局 National Map Line／Major_Road）",
    "subway": "地鐵（市區重建局 Master Plan 2025 鐵路層，RAIL_TYPE=MRT）",
    "light_rail": "輕軌（同層 RAIL_TYPE=LRT。與地鐵同一開關）"
  },
  "portTiers": [
    {
      "min": 100000000,
      "label": "門戶港（年吞吐量 ≥ 1 億公噸；本圖為整個新加坡港）",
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
      "label": "地方港",
      "tone": "local",
      "scale": 0.86
    }
  ],
  "yearNote": "規劃區居住人口 2026 年年中（統計處，界線依 Master Plan 2025）；全國總人口與密度同刊；名目 GDP 與商品貿易 2025 年（統計處最新資料頁）；失業率 2025 年年平均（人力部勞動力調查，2026-11-26 更新）；合計生育率 2025 年（Population Trends, 2026）；港口貨物與貨櫃 2025 年（海事及港務管理局）。規劃區 GDP、所得、耕地、失業率、生育率若未入圖，見限制說明。全國糧食進口依賴與本地佔消費比率見食品局 2025 年刊；樟宜旅客見機場集團 2025 年曆年回顧。地鐵／輕軌為 Master Plan 2025 鐵路層。",
  "intro": [
    "本圖是城市國家包，不是縣市或道級國家包。行政與統計單元用市區重建局《Master Plan 2025》的 55 個規劃區（無海平面界，2025 年 12 月憲報），這是政府做規劃與公布地理分布統計時實際使用的單元，不是國會選區，也會隨總藍圖檢討調整。界線含西部諸島（裕廊島等）、南部諸島（聖淘沙等）與東北諸島（烏敏、德光等）。白礁不在此官方規劃區界檔內，本圖不另繪。",
    "圖幅北面隔柔佛海峽可見馬來西亞柔佛的示意陸地，南面若落入投影窗則可見印尼巴淡北岸。相連陸地不可選、不著色、沒有鄰國統計。",
    "全國數字是共和國總計；地區數字是 55 個規劃區的居住人口。統計處不編製規劃區 GDP，經濟模式的地區圖因此全部為無資料斜線，沒有用匯率或人口占比去分攤全國 GDP。"
  ],
  "notes": [
    "規劃區人口是 2026 年 6 月底居住人口（公民與永久居民），四捨五入至十位。官方表以「-」表示無或可忽略的區，本圖記為 0。全國居住人口用年報 4,231,500 人；地理表加總因四捨五入為 4,231,520 人。總人口 6,208,500 人含非居民 1,977,000 人，沒有按規劃區公布，不能把非居民按比例畫進各區。",
    "全國人口密度 8,332 人/km² 依年中全國陸地面積計算。本版沒有統計處或土地管理局公布的規劃區面積表；規劃區界是前瞻性指示範圍，不以多邊形面積冒充官方統計面積，故不畫分區密度。",
    "名目 GDP、商品貿易以新元計價，取自統計處最新資料頁的 2025 年全年數字。同一官方頁未給美元總額，本圖不另做匯率換算。2026 年只有季或月數字，全年尚未作為完整年報使用。",
    "失業率是人力部勞動力調查 2025 年年平均（整體 2.0%、居民 2.8%、公民 3.0%）。沒有 55 區官方失業率。合計生育率 2025 年為 0.87，只有全國數字。",
    "港口貨物與貨櫃都以整個新加坡港計，不把 614,335.12 千公噸或 44.66 百萬 TEU 分攤到各碼頭或規劃區。圖上港點是公開可核對的具名碼頭位置：優先取海事及港務管理局《Singapore Port Information 2026》（更新至 2026 年 5 月 1 日）公布座標；巴西班讓渡輪碼頭因該刊標題座標與區域渡輪碼頭重複，改用 OpenStreetMap 上該具名碼頭位置。這些不是本圖另取得的官方碼頭測量座標。",
    "產業著色是閱讀分類（官方中央區旗標＋居住人口規模），不是官方產業區劃或分區增加價值。農糧地區仍為無資料；全國層面食品局 2025 年數字是進口超過九成，本地約供應纖維消費 8%、蛋白質消費 25%。沒有全國耕地公頃總數。",
    "「地鐵／輕軌」取市區重建局 Master Plan 2025 鐵路層（MRT 與 LRT），是同一個圖層開關，預設關閉，也不放進任一模式的 layers，避免一進模式就被打開。重鐵層只有該檔標為 RAILWAY 的兀蘭短段。高速公路與主幹路取土地管理局 National Map Line，預設關閉。"
  ],
  "limitations": [
    "統計處不編製規劃區 GDP 或規劃區出口依存度，本圖不估算、不分攤全國 GDP 或貿易。也尚未取得規劃區家庭所得官方表，經濟模式的地區著色為無資料。",
    "沒有規劃區失業率、合計生育率或官方分區耕地面積／產量，相關全國數字只寫在檔案卡，不按人口分攤。",
    "食品局 2025 年公布進口超過九成糧食，以及本地纖維／蛋白質佔消費比率；2024 年刊另有蛋、蔬菜、海產分項佔比。全國耕地面積公頃總數與規劃區耕地、產量官方表仍未取得，不估算、不按人口分攤。",
    "樟宜 2025 年曆年旅客 69.98 百萬人次、飛機起降 374,000 架次、航空貨運 2.08 百萬公噸，取自樟宜機場集團官方回顧。實里達旅客人次該回顧未公布，不估算。軍用機場不畫。",
    "地鐵與輕軌已依市區重建局 Master Plan 2025 鐵路層入圖，預設關閉。該層沒有路線專名。重鐵僅有檔中標為 RAILWAY 的兀蘭一帶短段，不表示全國主線營運網。高速公路與主幹路取土地管理局 National Map Line 的 Expressway 與 Major_Road，不含匝道。該檔另有 Contour_250K（約 20 公尺間隔，最高標到 160），本版不畫，以免把低緩丘陵畫成山脈；也不用 DEM 發明水災範圍。官方山頂高程本版未另核。",
    "新加坡地勢低，最高點武吉知馬常見標高約 163–164 公尺，但本版尚未寫入可引用的官方峰高出處，故不標峰點，也不發明山地範圍。沒有用 DEM 推洪水淹沒範圍。",
    "未匯入地震帶或活斷層官方向量；新加坡亦不在本圖所引用的破壞性地震官方震源目錄裡。天災說明以官方可引用的全國敘述為限。",
    "白礁等未列入 Master Plan 2025 規劃區界檔的領土不畫入本圖行政區。",
    "規劃區沒有找到可再利用授權的官方區徽，使用後備字標，不用 AI 生成假紋章。",
    "柔佛與巴淡是 Natural Earth 10m Land 5.1.1（2022-05-09，公有領域）裁切後扣除本圖規劃區的示意陸地，不可選，沒有馬來西亞或印尼的統計。海岸與官方規劃區界在填海地段可能有出入。淡出帶不畫到本圖行政區上。"
  ],
  "credits": [
    "規劃區界：市區重建局《Master Plan 2025 Planning Area Boundary (No Sea)》，data.gov.sg 資料集 d_2cc750190544007400b2cfd5d7f53209，2025 年 12 月憲報；2026-12-04 下載。新加坡開放資料授權 1.0 版，須標示出處。",
    "居住人口與全國人口指標：統計處《Population Trends, 2026》及年中規劃區地理表（Master Plan 2025）",
    "名目與實質 GDP、人均 GDP／GNI：統計處國民經濟會計最新資料頁（2025 年全年）",
    "商品貿易：統計處商品貿易最新資料頁（2025 年全年）",
    "失業率：人力部勞動力調查，stats.mom.gov.sg，2026-11-26 更新（2025 年年平均）",
    "合計生育率：統計處《Population Trends, 2026》",
    "港口貨物：海事及港務管理局 data.gov.sg 年貨運量；貨櫃與船舶抵港：2026-01-13 新聞稿",
    "具名碼頭位置：海事及港務管理局《Singapore Port Information 2026》（更新至 2026-05-01）；巴西班讓渡輪碼頭為 OpenStreetMap 具名點。全港貨物不分攤到各點",
    "糧食進口依賴與本地佔消費比率：新加坡食品局 Singapore Food Statistics 2025 新聞稿（2026-05-08）及 2024 年刊",
    "樟宜旅客與航空貨運：樟宜機場集團 2025 年曆年回顧與新聞稿",
    "地鐵、輕軌與兀蘭一帶鐵路短段：市區重建局 Master Plan 2025 Rail Line Layer",
    "高速公路與主幹路：土地管理局 National Map Line（Expressway、Major_Road）",
    "機場座標：OurAirports（WSSS、WSSL）",
    "相連陸地示意：Natural Earth 10m Land 5.1.1（2022-05-09，公有領域）；已扣除本圖規劃區，不是柔佛或印尼政區圖",
    "國旗與區字標：見 sources.js。區字標為後備，不是官方區徽"
  ]
};
