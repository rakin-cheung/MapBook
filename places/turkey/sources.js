/* 出處清單。每個數字都要對得上這裡的機關、表名、年份與連結。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-ne-admin1",
    "agency": "Natural Earth",
    "title": "10m Admin 1 – States, Provinces（土耳其 81 省）",
    "year": "下載日 2026-12-07",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/",
    "license": "public domain",
    "covers": "adm0_a3=TUR；已簡化。不是官方行政界。",
    "fields": []
  },
  {
    "id": "pop-tuik-adnks-2024",
    "agency": "TurkStat",
    "title": "ADNKS 省人口 2024／Türkiye in Statistics 2024",
    "year": "2024-12-31",
    "dataYear": 2024,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.tuik.gov.tr/",
    "license": "TurkStat terms",
    "covers": "81 省人口；全國 85,664,944。",
    "fields": [
      "pop",
      "density"
    ]
  },
  {
    "id": "gdp-tuik-il-2024",
    "agency": "TurkStat",
    "title": "İl Bazında Gayrisafi Yurt İçi Hasıla, 2024",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025-12",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://data.tuik.gov.tr/Bulten/Index?p=Gross-Domestic-Product-by-Provinces-2024-53930",
    "license": "TurkStat terms",
    "covers": "81 省當期價 GDP（百萬里拉）；全國 44,587,225。",
    "fields": [
      "grdp",
      "gdpPerCapita"
    ]
  },
  {
    "id": "ports-turklim-2024",
    "agency": "TÜRKLİM／UAB",
    "title": "Top 10 Port Authority cargo 2024；全國港口 531.7 Mt",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.turklim.org/en/sector-statistics/",
    "license": "協會／政府公開統計",
    "covers": "本圖 10 港務局噸數；全國總噸見交通部新聞，不攤。",
    "fields": [
      "portsCargo"
    ]
  },
  {
    "id": "airports-ourairports",
    "agency": "OurAirports",
    "title": "Airport coordinates",
    "year": "下載日 2026-12-07",
    "dataYear": 2024,
    "published": "2024",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://ourairports.com/",
    "license": "OurAirports terms",
    "covers": "主要國際機場座標；旅客量待補。",
    "fields": []
  },
  {
    "id": "roads-ne",
    "agency": "Natural Earth",
    "title": "10m Roads／Railroads",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/",
    "license": "public domain",
    "covers": "幹道與鐵路示意線。",
    "fields": []
  },
  {
    "id": "context-ne-land",
    "agency": "Natural Earth",
    "title": "10m Land",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/",
    "license": "public domain",
    "covers": "相連陸地示意。",
    "fields": []
  },
  {
    "id": "relief-ne",
    "agency": "Natural Earth",
    "title": "50m Shaded Relief SR_50M",
    "year": "下載日 2026-12-07",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "license": "public domain",
    "covers": "陰影底圖。",
    "fields": []
  },
  {
    "id": "flag-tr",
    "agency": "Wikimedia Commons／flag-icons",
    "title": "Flag of Turkey",
    "year": "2026-12-07",
    "dataYear": 2024,
    "published": "2024",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Turkey.svg",
    "license": "Public domain",
    "covers": "全國摘要旗幟。",
    "fields": []
  }
];
