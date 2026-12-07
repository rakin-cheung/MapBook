/* 出處清單。每個數字都要對得上這裡的機關、表名、年份與連結。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-ne-admin1",
    "agency": "Natural Earth",
    "title": "10m Admin 1 States and Provinces（印度邦／直轄區）",
    "year": "2022-05-09",
    "dataYear": 2022,
    "published": "2022-05-09",
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/",
    "license": "public domain",
    "covers": "36 個邦／中央直轄區。id＝ISO 3166-2 去掉 IN-。查謨－克什米爾／拉達克幾何只對應印度官方帳戶可編列範圍。已簡化約 0.012°。",
    "fields": []
  },
  {
    "id": "lgd-states",
    "agency": "Local Government Directory（印度政府）",
    "title": "States／UTs 現行名單",
    "year": "2026",
    "dataYear": 2026,
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://lgdirectory.gov.in/",
    "covers": "28 邦＋8 中央直轄區（含查謨－克什米爾 UT、拉達克 UT、合併後的達德拉－納加爾哈維利和達曼－第烏）。",
    "fields": []
  },
  {
    "id": "pop-mohfw-2024",
    "agency": "MoHFW／NCRB 轉載",
    "title": "Population Projections 2011–2036；NCRB 2024 附錄州／區推估人口",
    "year": "2024",
    "dataYear": 2024,
    "published": "2020-07",
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://www.ncrb.mha.gov.in/uploads/files/12Population2024.pdf",
    "covers": "36 邦／區 2024 年推估人口（原單位十萬人）。",
    "fields": [
      "pop",
      "density"
    ]
  },
  {
    "id": "gsdp-rbi-t21",
    "agency": "RBI／NSO",
    "title": "Handbook of Statistics on Indian States 2024-25 Table 21：GSDP（Current Prices）",
    "year": "2023-24",
    "dataYear": 2023,
    "published": "2025-12-11",
    "accessed": "2026-12-06",
    "cadence": "yearly",
    "href": "https://www.rbi.org.in/Scripts/PublicationsView.aspx?id=23470",
    "covers": "各邦／區 GSDP（₹ lakh，當期價）。本圖改以 ₹ crore 著色。古吉拉特等「—」為無資料。",
    "fields": [
      "grdp"
    ]
  },
  {
    "id": "pcnsdp-rbi-t19",
    "agency": "RBI／NSO",
    "title": "Handbook Table 19：Per Capita NSDP（Current Prices）",
    "year": "2023-24",
    "dataYear": 2023,
    "published": "2025-12-11",
    "accessed": "2026-12-06",
    "cadence": "yearly",
    "href": "https://www.rbi.org.in/Scripts/PublicationsView.aspx?id=23468",
    "covers": "人均淨邦內生產（₹）。",
    "fields": [
      "gdpPerCapita"
    ]
  },
  {
    "id": "nsva-nso",
    "agency": "NSO（RBI 轉載）",
    "title": "Net State Value Added by Economic Activity（Current Prices）",
    "year": "2023-24",
    "dataYear": 2023,
    "published": "2025-08-29",
    "accessed": "2026-12-06",
    "cadence": "yearly",
    "href": "https://rbi.org.in/SCRIPTS/PublicationsView.aspx?id=23181",
    "covers": "部門 NSVA；本圖據此算工業／農業／營造／服務／公共行政比重。",
    "fields": [
      "mfg",
      "agri",
      "cons",
      "svc",
      "svcPublic"
    ]
  },
  {
    "id": "ports-mopsw-202324",
    "agency": "MoPSW",
    "title": "Cargo handled at Major Ports March 2024（2023-24 進階估計）",
    "year": "2023-24",
    "dataYear": 2023,
    "published": "2024-04",
    "accessed": "2026-12-06",
    "cadence": "yearly",
    "href": "https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Major%20Ports%20March%202024.pdf",
    "covers": "12 主要港貨運公噸。全國合計 817,978,668 公噸。",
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
    "covers": "裁到本圖；只保留 Major Highway。",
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
    "covers": "裁到本圖；scalerank≤4。未另拆高鐵。",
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
    "covers": "contextLand：鄰近陸地示意。",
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
    "id": "flag-in",
    "agency": "Wikimedia Commons",
    "title": "Flag of India.svg",
    "year": "公有領域",
    "dataYear": 2026,
    "accessed": "2026-12-06",
    "cadence": "static",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_India.svg",
    "license": "Public domain",
    "covers": "全國摘要國旗。",
    "fields": []
  },
  {
    "id": "area-official",
    "agency": "Survey of India／政府公開表",
    "title": "邦／區通行官方面積",
    "year": "地理參照約 2024",
    "dataYear": 2024,
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://knowindia.india.gov.in/",
    "covers": "36 邦／區 km²。全國為加總。",
    "fields": [
      "areaKm2"
    ]
  }
];
