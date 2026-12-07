/* 出處清單。每個數字都要對得上這裡的機關、表名、年份與連結。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-ne-admin1",
    "agency": "Natural Earth",
    "title": "10m Admin 1 – States, Provinces（溶解為自治區）",
    "year": "下載日 2026-12-07",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/",
    "license": "public domain",
    "covers": "西班牙省界溶解成 17 自治區＋休達＋梅利利亞。不是官方行政界。已簡化約 0.01°。",
    "fields": []
  },
  {
    "id": "pop-ine-2025",
    "agency": "INE",
    "title": "Cifras de población / España en cifras（2025-01-01）",
    "year": "2025-01-01",
    "dataYear": 2025,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.ine.es/prodyser/espa_cifras/02_POBLACION.pdf",
    "license": "INE terms",
    "covers": "17 自治區＋休達、梅利利亞人口。全國 49,128,297。",
    "fields": [
      "pop",
      "density"
    ]
  },
  {
    "id": "cre-gdp-2024",
    "agency": "INE",
    "title": "Contabilidad Regional de España – PIB regional 2022–2024（當期價）",
    "year": "2024（avance）",
    "dataYear": 2024,
    "published": "2025-12-16",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.ine.es/dyngs/Prensa/CRE2024.pdf",
    "license": "INE terms",
    "covers": "各自治區／自治市 GDP（百萬歐元）。Territorio extrarregional 1,449 不攤。全國 1,594,330。",
    "fields": [
      "grdp"
    ]
  },
  {
    "id": "cre-pc-2024",
    "agency": "INE",
    "title": "Contabilidad Regional de España – PIB per cápita 2024",
    "year": "2024（avance）",
    "dataYear": 2024,
    "published": "2025-09-30",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.ine.es/dyngs/Prensa/avCRE2024.pdf",
    "license": "INE terms",
    "covers": "人均 GDP 官方欄（歐元）。全國 32,633。不是本圖用年底人口重算。",
    "fields": [
      "gdpPerCapita"
    ]
  },
  {
    "id": "cre-va-2024",
    "agency": "INE",
    "title": "CRE 表 76923：PIB 與 VAB 按部門（Estructura porcentual 2024(A)）",
    "year": "2024（avance）",
    "dataYear": 2024,
    "published": "2025-12",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.ine.es/jaxiPx/Tabla.htm?tpx=76923",
    "license": "INE terms",
    "covers": "農林漁、B_E 工業、營造、服務占附加價值比重（由表上占 GDP 結構換算）。",
    "fields": [
      "mfg",
      "agri",
      "cons",
      "svc"
    ]
  },
  {
    "id": "ports-oppe-2024",
    "agency": "Puertos del Estado",
    "title": "Informe de Gestión del Sistema Portuario de Titularidad Estatal 2024",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025-12",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.puertos.es/system/files/2026-01/INFORME%20DE%20GESTION%202024.pdf",
    "license": "Puertos del Estado",
    "covers": "全國國家級港 557.8 Mt；本圖已列阿爾赫西拉斯灣、巴倫西亞、巴塞隆納等十五港。",
    "fields": [
      "portsCargo"
    ]
  },
  {
    "id": "airports-ourairports",
    "agency": "OurAirports",
    "title": "airports.csv（座標）",
    "year": "下載日 2026-12-07",
    "dataYear": 2026,
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://ourairports.com/data/",
    "license": "OurAirports terms",
    "covers": "主要機場經緯度。旅客量待補。",
    "fields": []
  },
  {
    "id": "roads-ne",
    "agency": "Natural Earth",
    "title": "10m Roads",
    "year": "下載日 2026-12-07",
    "dataYear": 2022,
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/roads/",
    "license": "public domain",
    "covers": "裁到本圖行政區；只保留 expressway 或 Major Highway。",
    "fields": []
  },
  {
    "id": "rails-ne",
    "agency": "Natural Earth",
    "title": "10m Railroads",
    "year": "下載日 2026-12-07",
    "dataYear": 2017,
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/railroads/",
    "license": "public domain",
    "covers": "裁到本圖行政區；scalerank≤6。",
    "fields": []
  },
  {
    "id": "context-ne-land",
    "agency": "Natural Earth",
    "title": "10m Land（相連陸地）",
    "year": "下載日 2026-12-07",
    "dataYear": 2022,
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/",
    "license": "public domain",
    "covers": "投影窗內陸地扣除西班牙行政區後的示意鄰國陸地；直布羅陀、安道爾亦為示意、不可選。",
    "fields": []
  },
  {
    "id": "relief-ne",
    "agency": "Natural Earth",
    "title": "50m Shaded Relief (SR_50M)",
    "year": "下載日 2026-12-07",
    "dataYear": 2022,
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "license": "public domain",
    "covers": "裁到本圖投影窗的陰影底圖。",
    "fields": []
  },
  {
    "id": "flag-es",
    "agency": "Wikimedia Commons",
    "title": "Flag of Spain.svg",
    "year": "下載日 2026-12-07",
    "dataYear": 2026,
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Spain.svg",
    "license": "public domain",
    "covers": "全國摘要旁國旗。",
    "fields": []
  }
];
