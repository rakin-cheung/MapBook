/* 出處清單。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "abs-ste-2026",
    "agency": "Australian Bureau of Statistics",
    "title": "ASGS Edition 4 – States and Territories (STE) digital boundaries 2026",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026-07-22",
    "accessed": "2026-12-07",
    "cadence": "census-5y",
    "href": "https://www.abs.gov.au/statistics/standards/australian-statistical-geography-standard-asgs/edition-4-july-2026-june-2031/access-and-downloads/digital-boundary-files",
    "license": "CC BY 4.0",
    "covers": "STE_CODE26 1–8（6 州＋NT＋ACT）。排除 code 9 Other Territories（含 Jervis Bay、Christmas、Cocos、Norfolk）。面積欄 AREASQKM26。已簡化約 0.01–0.015°。",
    "fields": [
      "areaKm2"
    ]
  },
  {
    "id": "pop-abs-3101-2025-06",
    "agency": "Australian Bureau of Statistics",
    "title": "National, state and territory population, June 2025",
    "year": "2025-06-30",
    "dataYear": 2025,
    "published": "2025-12-18",
    "accessed": "2026-12-07",
    "cadence": "quarterly",
    "href": "https://www.abs.gov.au/statistics/people/population/national-state-and-territory-population/jun-2025",
    "license": "CC BY 4.0",
    "covers": "ERP at 30 June 2025。州／領地取千人列×1000；全國 27,614,411 含 Other Territories。",
    "fields": [
      "pop",
      "density"
    ]
  },
  {
    "id": "gsp-abs-5220-2025-26",
    "agency": "Australian Bureau of Statistics",
    "title": "Australian National Accounts: State Accounts, 2025-26 – Table 1 GSP current prices",
    "year": "2025-26",
    "dataYear": 2025,
    "published": "2026-11-18",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.abs.gov.au/statistics/economy/national-accounts/australian-national-accounts-state-accounts/2025-26-financial-year",
    "api": "https://www.abs.gov.au/statistics/economy/national-accounts/australian-national-accounts-state-accounts/2025-26-financial-year/5220001_Annual_Gross_State_Product_All_States.xlsx",
    "license": "CC BY 4.0",
    "covers": "Gross state product: Current prices，$ Millions。8 區加總＝Australia。人均 GSP 本圖用 2025-06-30 ERP 計算。",
    "fields": [
      "grdp",
      "gdpPerCapita"
    ]
  },
  {
    "id": "ind-abs-5220-2025-26",
    "agency": "Australian Bureau of Statistics",
    "title": "State Accounts Tables 2–9 Industry GVA current prices, 2025-26",
    "year": "2025-26",
    "dataYear": 2025,
    "published": "2026-11-18",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.abs.gov.au/statistics/economy/national-accounts/australian-national-accounts-state-accounts/2025-26-financial-year",
    "license": "CC BY 4.0",
    "covers": "Industry gross value added: Current prices。比重＝部門／Total all industries。",
    "fields": [
      "agri",
      "mining",
      "mfg",
      "cons",
      "gov",
      "svc"
    ]
  },
  {
    "id": "ports-bitre-asf-2023-24",
    "agency": "BITRE",
    "title": "Australian Sea Freight 2023–24, Table 1.4 international sea freight by port",
    "year": "2023-24",
    "dataYear": 2023,
    "published": "2025-08",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.bitre.gov.au/resource/maritime/australian-sea-freight-2023-24",
    "license": "依澳洲政府開放資料／BITRE 條款",
    "covers": "國際海運貨重（Mt）。本圖已列 8 港；全國所有港口合計 1,558.2 Mt。不是港埠總吞吐量。",
    "fields": [
      "portsCargo"
    ]
  },
  {
    "id": "airports-ourairports",
    "agency": "OurAirports",
    "title": "OurAirports airport database（澳洲主要場座標）",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://ourairports.com/",
    "license": "public domain（資料庫聲明）",
    "covers": "座標；旅客量本版待補。",
    "fields": []
  },
  {
    "id": "ne-roads-rails",
    "agency": "Natural Earth",
    "title": "10m Roads / Railroads",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/",
    "license": "public domain",
    "covers": "公路僅 Major Highway／Beltway；鐵路 scalerank≤6；已裁到本圖行政區。",
    "fields": []
  },
  {
    "id": "ne-land-relief",
    "agency": "Natural Earth",
    "title": "10m Land；50m Shaded Relief (SR_50M)",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/",
    "license": "public domain",
    "covers": "contextLand 與陰影底圖。",
    "fields": []
  },
  {
    "id": "flag-australia",
    "agency": "Wikimedia Commons",
    "title": "Flag of Australia (converted)",
    "year": "1901",
    "dataYear": 1901,
    "published": "1901",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Australia_(converted).svg",
    "license": "Public domain",
    "covers": "全國摘要國旗。",
    "fields": []
  }
];
