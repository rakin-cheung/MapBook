/* 出處清單。每個數字都要對得上這裡的機關、表名、年份與連結。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-ne-admin1",
    "agency": "Natural Earth",
    "title": "10m Admin 1 States and Provinces（俄羅斯聯邦主體）",
    "year": "2022-05-09",
    "dataYear": 2022,
    "published": "2022-05-09",
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/",
    "license": "public domain",
    "covers": "adm0_a3=RUS 的聯邦主體，另含 NE 劃入 RUS 的克里米亞與塞瓦斯托波爾。已簡化；楚科奇西半球部分經度+360。不是官方行政界。",
    "fields": []
  },
  {
    "id": "pop-emiss-61751",
    "agency": "Rosstat / EMISS",
    "title": "Численность населения субъекта Российской Федерации（指標 61751）",
    "year": "2024",
    "dataYear": 2024,
    "published": "2024",
    "accessed": "2026-12-06",
    "cadence": "yearly",
    "href": "https://fedstat.ru/indicator/61751",
    "license": "官方統計（轉載請依 Rosstat 條款）",
    "covers": "2024-01-01 常住人口。全國用「未計入新主體」列。",
    "fields": [
      "pop"
    ]
  },
  {
    "id": "grp-emiss-61497",
    "agency": "Rosstat / EMISS",
    "title": "Валовой региональный продукт в основных ценах（指標 61497）",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025",
    "accessed": "2026-12-06",
    "cadence": "yearly",
    "href": "https://fedstat.ru/indicator/61497",
    "license": "官方統計（轉載請依 Rosstat 條款）",
    "covers": "2024 年當期價 GRP（千盧布→百萬盧布）與 OKVED-2 部門。全國用「未計入新主體」列。",
    "fields": [
      "grdp",
      "mfg",
      "agri",
      "cons",
      "svc"
    ]
  },
  {
    "id": "area-rosstat-yearbook",
    "agency": "Rosstat",
    "title": "主體領土面積（тыс. км²，年鑑口径）",
    "year": "2024",
    "dataYear": 2024,
    "published": "2024",
    "accessed": "2026-12-06",
    "cadence": "yearly",
    "href": "https://rosstat.gov.ru/",
    "license": "官方統計",
    "covers": "各聯邦主體面積；本圖換算為 km²。全國面積用本圖加總。",
    "fields": [
      "areaKm2"
    ]
  },
  {
    "id": "ports-approx",
    "agency": "公開港址／UN/LOCODE",
    "title": "主要海港約位",
    "year": "2026",
    "dataYear": null,
    "published": "2026-12-06",
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://unece.org/trade/cefact/unlocode-code-list-country-and-territory",
    "license": "公開約位",
    "covers": "港口座標；貨運公噸待補。",
    "fields": []
  },
  {
    "id": "airports-ourairports",
    "agency": "OurAirports",
    "title": "Airports（RU large_airport）",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026",
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://ourairports.com/",
    "license": "OurAirports 條款",
    "covers": "大型機場座標；旅客量待補。",
    "fields": []
  },
  {
    "id": "roads-ne",
    "agency": "Natural Earth",
    "title": "10m Roads / Railroads",
    "year": "2021",
    "dataYear": 2021,
    "published": "2021",
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/",
    "license": "public domain",
    "covers": "公路與鐵路示意線。",
    "fields": []
  },
  {
    "id": "land-ne",
    "agency": "Natural Earth",
    "title": "10m Land；50m Shaded Relief",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/",
    "license": "public domain",
    "covers": "相連陸地與陰影底圖。",
    "fields": []
  },
  {
    "id": "flag-russia",
    "agency": "Public domain",
    "title": "Flag of Russia",
    "year": "2026",
    "dataYear": null,
    "published": "2026-12-06",
    "accessed": "2026-12-06",
    "cadence": "irregular",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Russia.svg",
    "license": "Public domain",
    "covers": "國旗。",
    "fields": []
  }
];
