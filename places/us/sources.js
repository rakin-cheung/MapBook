/* 出處清單。每個數字都要對得上這裡的機關、表名、年份與連結。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-census-cb2024",
    "agency": "U.S. Census Bureau",
    "title": "Cartographic Boundary Files — States 1:5,000,000 (cb_2024_us_state_5m)",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025",
    "accessed": "2026-12-06",
    "cadence": "yearly",
    "href": "https://www.census.gov/geographies/mapping-files/time-series/geo/cartographic-boundary.html",
    "license": "U.S. Government work（公有領域慣例）",
    "covers": "50 州＋DC。面積用 ALAND+AWATER。阿拉斯加已去掉跨日界線東半球碎片。不含海外領土。",
    "fields": [
      "areaKm2"
    ]
  },
  {
    "id": "pop-census-2024",
    "agency": "U.S. Census Bureau",
    "title": "State Population Totals and Components of Change: 2020–2024（NST-EST2024-ALLDATA）",
    "year": "2024",
    "dataYear": 2024,
    "published": "2024-12",
    "accessed": "2026-12-06",
    "cadence": "yearly",
    "href": "https://www.census.gov/data/tables/time-series/demo/popest/2020s-state-total.html",
    "license": "U.S. Government work",
    "covers": "各州與 DC 居民人口估計。United States 列不含波多黎各。",
    "fields": [
      "pop",
      "density"
    ]
  },
  {
    "id": "gdp-bea-sagdp2-2024",
    "agency": "U.S. Bureau of Economic Analysis",
    "title": "SAGDP2 Gross Domestic Product by State（current dollars）",
    "year": "2024",
    "dataYear": 2024,
    "published": "2026-09",
    "accessed": "2026-12-06",
    "cadence": "yearly",
    "href": "https://www.bea.gov/data/gdp/gdp-state",
    "license": "U.S. Government work",
    "covers": "各州／DC GDP（百萬當期美元）與產業列。全國合計含海外活動。",
    "fields": [
      "grdp",
      "gdpPerCapita",
      "mfg",
      "agri",
      "cons",
      "svc",
      "gov"
    ]
  },
  {
    "id": "ports-bts-usace-2023",
    "agency": "U.S. DOT Bureau of Transportation Statistics（依據 USACE WCSC）",
    "title": "Port Performance Freight Statistics: 2026 Annual Report — Table 5 Top 25 U.S. Ports by Total Tonnage, 2023",
    "year": "2023",
    "dataYear": 2023,
    "published": "2026-01",
    "accessed": "2026-12-06",
    "cadence": "yearly",
    "href": "https://rosap.ntl.bts.gov/view/dot/88517",
    "license": "U.S. Government work",
    "covers": "Top25 港短噸。區域貨量＝州內已列港加總。",
    "fields": [
      "portsCargo"
    ]
  },
  {
    "id": "airports-ourairports",
    "agency": "OurAirports",
    "title": "airports.csv（座標）",
    "year": "下載日 2026-12-06",
    "dataYear": 2026,
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://ourairports.com/data/",
    "license": "OurAirports terms",
    "covers": "主要民航機場經緯度。旅客量官方分場年報本版待補。",
    "fields": []
  },
  {
    "id": "roads-ne",
    "agency": "Natural Earth",
    "title": "10m Roads",
    "year": "2021-03",
    "dataYear": 2021,
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-roads/",
    "license": "public domain",
    "covers": "裁到本圖；保留 Major Highway／expressway。",
    "fields": []
  },
  {
    "id": "rail-ne",
    "agency": "Natural Earth",
    "title": "10m Railroads",
    "year": "2017-08",
    "dataYear": 2017,
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-railroads/",
    "license": "public domain",
    "covers": "裁到本圖。未另拆高速鐵路。",
    "fields": []
  },
  {
    "id": "land-ne",
    "agency": "Natural Earth",
    "title": "10m Land",
    "year": "2022-05-09",
    "dataYear": 2022,
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/",
    "license": "public domain",
    "covers": "contextLand：鄰近陸地示意（加拿大、墨西哥等）。",
    "fields": []
  },
  {
    "id": "relief-ne",
    "agency": "Natural Earth",
    "title": "50m Shaded Relief (SR_50M)",
    "year": "2012",
    "dataYear": 2012,
    "accessed": "2026-12-06",
    "cadence": "static",
    "href": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "license": "public domain",
    "covers": "陰影地形底圖，已裁到投影窗。",
    "fields": []
  },
  {
    "id": "flag-us",
    "agency": "Wikimedia Commons",
    "title": "Flag of the United States.svg",
    "year": "公有領域",
    "dataYear": 2026,
    "accessed": "2026-12-06",
    "cadence": "static",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_the_United_States.svg",
    "license": "Public domain（國旗）",
    "covers": "全國摘要國旗。",
    "fields": []
  }
];
