/* 出處清單。每個數字都要對得上這裡的機關、表名、年份與連結。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-ne-admin1",
    "agency": "Natural Earth",
    "title": "10m Admin 1 – States, Provinces（阿聯酋 7 酋）",
    "year": "下載日 2026-12-07",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/",
    "license": "public domain",
    "covers": "ISO 3166-2:AE AZ/DU/SH/AJ/UQ/RK/FU。NE 另兩塊 Neutral Zone 不畫成酋長國。不是官方地籍界。",
    "fields": []
  },
  {
    "id": "pop-scad-2023",
    "agency": "SCAD",
    "title": "Abu Dhabi Census 2023 revised (R1) population",
    "year": "2023",
    "dataYear": 2023,
    "published": "2024",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://census.scad.gov.ae/home/population",
    "license": "SCAD terms",
    "covers": "阿布達比 3,847,585（三區合計）。",
    "fields": [
      "pop"
    ]
  },
  {
    "id": "pop-emirates-2023",
    "agency": "各酋長國統計中心／citypopulation 轉引",
    "title": "2023 emirate population estimates",
    "year": "2023-07-01",
    "dataYear": 2023,
    "published": "2024",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.citypopulation.de/en/uae/cities/",
    "license": "compilation; underlying emirate offices",
    "covers": "杜拜 3,655,000；沙迦 1,810,000；阿治曼 573,886；拉斯海瑪 400,000；富查伊拉 309,080。烏姆蓋萬 2023 缺列。",
    "fields": [
      "pop"
    ]
  },
  {
    "id": "pop-fcsa-nat",
    "agency": "FCSC",
    "title": "Unified UAE Numbers（全國人口）",
    "year": "2023–2024",
    "dataYear": 2024,
    "published": "2025-12",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://fcsc.gov.ae/wp-content/uploads/2025/12/UAE-Unified-Numbers-En.pdf",
    "license": "FCSC terms",
    "covers": "全國 2023≈10.68 百萬、2024＝11.29 百萬；陸域 71,023.6 km²。不分攤。",
    "fields": []
  },
  {
    "id": "gdp-scad-2023",
    "agency": "SCAD",
    "title": "Annual National Accounts 2023 estimates（阿布達比 GDP）",
    "year": "2023（preliminary）",
    "dataYear": 2023,
    "published": "2024",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.scad.gov.ae/",
    "license": "SCAD terms",
    "covers": "名目 GDP 1,100,103.65 百萬迪拉姆；含活動別（製造、農林漁、採礦）。",
    "fields": [
      "grdp",
      "mfg",
      "agri"
    ]
  },
  {
    "id": "gdp-dsc-2023",
    "agency": "Dubai Statistics Center",
    "title": "GDP at current prices 2023（杜拜）",
    "year": "2023",
    "dataYear": 2023,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.dubai.ae/dubai-fact-sheet",
    "license": "DSC / Dubai.ae terms",
    "covers": "2023 名目約 510.815 十億迪拉姆；2024 名目 540.677 十億（年增 5.8%）見 dubai.ae。",
    "fields": [
      "grdp"
    ]
  },
  {
    "id": "gdp-shj-2023",
    "agency": "DSCD Sharjah",
    "title": "Sharjah GDP 2023 preliminary",
    "year": "2023",
    "dataYear": 2023,
    "published": "2024-05",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.wam.ae/en/article/b3a4qpy-sharjahs-economy-demonstrates-robust-65-growth",
    "license": "WAM report of DSCD",
    "covers": "約 145.2 十億迪拉姆。",
    "fields": [
      "grdp"
    ]
  },
  {
    "id": "gdp-ajman-2023",
    "agency": "Ajman Statistics Centre",
    "title": "Ajman GDP 2023",
    "year": "2023",
    "dataYear": 2023,
    "published": "2024",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://scc.ajman.ae/en/node/2345",
    "license": "Ajman SC terms",
    "covers": "AED 36.27 billion（WAM／Enterprise 轉引）。",
    "fields": [
      "grdp"
    ]
  },
  {
    "id": "gdp-rak-2023",
    "agency": "RAK Center for Statistics & Studies",
    "title": "RAK GDP estimates 2020–2023",
    "year": "2023",
    "dataYear": 2023,
    "published": "2024",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://css.rak.ae/Documents/RAK%20GDP%20estimates_2020-2023_Summary%20Results.pdf",
    "license": "RAK CSS terms",
    "covers": "名目合計 44,199.7 百萬；製造 11,789.3；農林漁 2,112.8。",
    "fields": [
      "grdp",
      "mfg",
      "agri"
    ]
  },
  {
    "id": "gdp-fuj-2023",
    "agency": "Fujairah Statistics Center",
    "title": "Statistical Yearbook 2023（GDP）",
    "year": "2023",
    "dataYear": 2023,
    "published": "2024",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.argaam.com/ar/article/articledetail/id/1725643",
    "license": "FSC via Al Bayan/Argaam report",
    "covers": "GDP 27 十億迪拉姆（年鑑以十億公布）。",
    "fields": [
      "grdp"
    ]
  },
  {
    "id": "gdp-nat-fcsa",
    "agency": "FCSC / World Bank WDI",
    "title": "National GDP current AED",
    "year": "2023–2024",
    "dataYear": 2024,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://fcsc.gov.ae/wp-content/uploads/2025/12/UAE-Unified-Numbers-En.pdf",
    "license": "FCSC / WB CC BY 4.0",
    "covers": "2024 名目 2.028 兆迪拉姆（FCSC）；2023 名目約 1.919 兆（WB NY.GDP.MKTP.CN）。只寫摘要。",
    "fields": []
  },
  {
    "id": "ports-scad-2023",
    "agency": "SCAD / Abu Dhabi Ports",
    "title": "Key Transport Statistics 2024 Table 10 general cargo",
    "year": "2023",
    "dataYear": 2023,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://scad.gov.ae/",
    "license": "SCAD terms",
    "covers": "阿布達比港口群一般貨物 34,631,147 公噸（2023）。",
    "fields": [
      "portsCargo"
    ]
  },
  {
    "id": "ports-fuj-2023",
    "agency": "Port of Fujairah",
    "title": "Oil-product throughput 2023",
    "year": "2023",
    "dataYear": 2023,
    "published": "2024",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.spglobal.com/content/dam/spglobal/ci/en/documents/platts/en/our-methodology/price-assessments/MPGC-2024_Fujairah-DIGITAL-PAGES.pdf",
    "license": "port statement via S&P report",
    "covers": "約 95 Mt 油品吞吐量。",
    "fields": [
      "portsCargo"
    ]
  },
  {
    "id": "ports-jebel-teu",
    "agency": "DP World",
    "title": "Jebel Ali TEU 2023–2024",
    "year": "2023–2024",
    "dataYear": 2024,
    "published": "2025-02",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.dpworld.com/en/news/releases/uae/dp-world-records-highest-cargo-volumes-at-jebel-ali-port-since-2015",
    "license": "DP World release",
    "covers": "2024＝15.5M TEU（較 2023 增約 1M）。本版杜拜公噸色階仍為無資料。",
    "fields": []
  },
  {
    "id": "airports-oa",
    "agency": "OurAirports",
    "title": "Airports（座標）",
    "year": "下載日 2026-12-07",
    "dataYear": 2026,
    "published": "2026",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://ourairports.com/data/",
    "license": "OurAirports terms",
    "covers": "主要民航場座標；旅客量待補。",
    "fields": []
  },
  {
    "id": "roads-ne",
    "agency": "Natural Earth",
    "title": "10m Roads／Railroads",
    "year": "下載日 2026-12-07",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/",
    "license": "public domain",
    "covers": "高速公路／主要幹道與鐵路示意，已簡化並裁到本圖行政區。",
    "fields": []
  },
  {
    "id": "context-land-ne",
    "agency": "Natural Earth",
    "title": "10m Land（相連陸地）",
    "year": "下載日 2026-12-07",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/",
    "license": "public domain",
    "covers": "投影窗內沙烏地、阿曼（含 Musandam）等示意陸地。",
    "fields": []
  },
  {
    "id": "relief-ne",
    "agency": "Natural Earth",
    "title": "50m Shaded Relief SR_50M",
    "year": "下載日既有檔",
    "dataYear": 2022,
    "published": "2012",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "license": "public domain",
    "covers": "陰影地形底圖，裁到本圖投影窗。",
    "fields": []
  }
];
