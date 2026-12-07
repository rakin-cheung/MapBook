/* 出處。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-gb-adm1",
    "agency": "geoBoundaries",
    "title": "BLR ADM1（6 州＋明斯克市）",
    "year": "2023-12",
    "dataYear": 2005,
    "published": "2023-12-12",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.geoboundaries.org/",
    "license": "CC BY 3.0",
    "note": "不是 Belstat／政府地籍界。id＝ISO 3166-2。已簡化。",
    "fields": []
  },
  {
    "id": "pop-2025",
    "agency": "Belstat",
    "title": "Population of the Republic of Belarus by regions as of 1 January 2025",
    "year": "2025",
    "dataYear": 2025,
    "published": "2025-03",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.belstat.gov.by/en/ofitsialnaya-statistika/ssrd-mvf_2/natsionalnaya-stranitsa-svodnyh-dannyh/population/population-of-the-republic-of-belarus-by-regions-as-of-january-1-2020/index.php",
    "license": "Belstat official statistics",
    "note": "本機無法下載原 PDF／頁面；數字取自官方英語表可核對摘錄。全國 9,109,280；七單位加總差額 0。",
    "fields": [
      "pop"
    ]
  },
  {
    "id": "area-2025",
    "agency": "Belstat",
    "title": "Площадь земель по территории（dataportal 10999000009）",
    "year": "2025",
    "dataYear": 2025,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://dataportal.belstat.gov.by/osids/indicator-info/10999000009",
    "license": "Belstat",
    "note": "單位千公頃；本圖×10＝km²。明斯克市 35 千公頃＝350 km²。本機 dataportal 逾時，取自可核對搜尋摘錄。",
    "fields": [
      "areaKm2"
    ]
  },
  {
    "id": "grp-2024",
    "agency": "Belstat",
    "title": "Валовой региональный продукт в текущих ценах（dataportal 10202100048）／2024",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://dataportal.belstat.gov.by/osids/indicator-info/10202100048",
    "license": "Belstat",
    "note": "當期市價。本機逾時。五州數字與 dataportal 摘錄一致；格羅德諾與明斯克市取自 Wikipedia Economy of Belarus 轉載 Belstat 表；七區加總＝全國 255,124 百萬 BYN。未用 WDI 美元色階。",
    "fields": [
      "grdp",
      "gdpPerCapita"
    ]
  },
  {
    "id": "cereal-2024-national",
    "agency": "Belstat／BELTA",
    "title": "2024 年穀物及豆類全國產量",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025-01",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://belta.by/society/view/posevnaja-ploschad-i-valovoj-sbor-selhozkultur-belstat-ob-itogah-rastenievodstva-v-2024-godu-690485-2025/",
    "license": "Belstat via BELTA",
    "note": "全國約 830 萬公噸；明斯克州約 230 萬公噸見新聞。完整分州表未入本版→各區 cereal＝null。",
    "fields": [
      "cereal"
    ]
  },
  {
    "id": "ne-land-roads-rail",
    "agency": "Natural Earth",
    "title": "10m Land／Roads／Railroads；50m Shaded Relief",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/",
    "license": "public domain",
    "note": "相連陸地與鐵公路示意；陰影底圖已裁投影窗。",
    "fields": []
  },
  {
    "id": "airports-oa",
    "agency": "OurAirports",
    "title": "Airport coordinates（BY）",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://ourairports.com/",
    "license": "OurAirports terms",
    "note": "不是 AIP；旅客量待補。",
    "fields": []
  },
  {
    "id": "flag-by",
    "agency": "flag-icons",
    "title": "by.svg 國旗",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026-12-07",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://github.com/lipis/flag-icons",
    "license": "MIT",
    "note": "州／市用字母板。",
    "fields": []
  }
];
