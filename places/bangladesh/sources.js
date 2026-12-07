/* 出處清單。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = {
  "title": "出處",
  "items": [
    {
      "id": "bound-gb",
      "agency": "geoBoundaries",
      "title": "BGD ADM1",
      "year": "現行 ADM1（含邁門辛）",
      "dataYear": null,
      "href": "https://www.geoboundaries.org/",
      "license": "CC BY 4.0",
      "quality": "official",
      "covers": "8 個行政區界線；已簡化。不是官方地籍。",
      "fields": []
    },
    {
      "id": "pop-bbs",
      "agency": "BBS",
      "title": "Population and Housing Census 2022 / Statistical Pocketbook 2025 Table 2.3",
      "year": "2022",
      "dataYear": 2022,
      "published": "2026-06",
      "cadence": "census-10y",
      "href": "https://bbs.gov.bd/",
      "license": "BBS 出版",
      "quality": "official",
      "covers": "8 區調整後人口與全國欄。",
      "fields": [
        "pop",
        "areaKm2"
      ]
    },
    {
      "id": "hies-bbs",
      "agency": "BBS",
      "title": "Household Income and Expenditure Survey 2022 Final Report Table 4.5",
      "year": "2022",
      "dataYear": 2022,
      "published": "2023-12-14",
      "cadence": "irregular",
      "href": "https://bbs.gov.bd/",
      "license": "BBS 出版",
      "quality": "official",
      "covers": "8 區家戶月均名目收入與消費支出（塔卡）。",
      "fields": [
        "hhIncome",
        "hhConsumption"
      ]
    },
    {
      "id": "gdp-bbs",
      "agency": "BBS",
      "title": "National Accounts / Statistical Pocketbook 2025 Table 6.1",
      "year": "2024-25",
      "dataYear": 2025,
      "published": "2026-06",
      "cadence": "yearly",
      "href": "https://bbs.gov.bd/",
      "license": "BBS 出版",
      "quality": "official",
      "covers": "全國名目 GDP（僅摘要；不編分區 GDP）。",
      "fields": []
    },
    {
      "id": "rice-bbs",
      "agency": "BBS",
      "title": "Yearbook of Agricultural Statistics 2024（Aus／Aman／Boro TOTAL by Division）",
      "year": "2023-24",
      "dataYear": 2024,
      "published": "2025-06",
      "cadence": "yearly",
      "href": "https://bbs.gov.bd/",
      "license": "BBS 出版",
      "quality": "official",
      "covers": "8 區稻米產量（公噸）與全國 Total Rice。",
      "fields": [
        "rice"
      ]
    },
    {
      "id": "ports-bbs",
      "agency": "BBS / Chattogram & Mongla Port Authorities",
      "title": "Statistical Yearbook 2024 Table 7.43 Cargo Handled",
      "year": "2023-24",
      "dataYear": 2024,
      "published": "2025-06",
      "cadence": "yearly",
      "href": "https://bbs.gov.bd/",
      "license": "BBS 出版",
      "quality": "official",
      "covers": "吉大港、蒙格拉貨運（千公噸）。",
      "fields": [
        "portsCargo"
      ]
    },
    {
      "id": "air-oa",
      "agency": "OurAirports",
      "title": "Airport coordinates (BD)",
      "year": "下載日 2026-12-07",
      "dataYear": null,
      "href": "https://ourairports.com/",
      "license": "OurAirports 條款",
      "quality": "estimate",
      "covers": "主要機場座標；旅客量待補。",
      "fields": []
    },
    {
      "id": "roads-ne",
      "agency": "Natural Earth",
      "title": "10m Roads / Railroads / Land / SR_50M",
      "year": "公有領域",
      "dataYear": 2022,
      "href": "https://www.naturalearthdata.com/",
      "license": "public domain",
      "quality": "estimate",
      "covers": "公路、鐵路示意、相連陸地、陰影底圖。",
      "fields": []
    }
  ]
};
