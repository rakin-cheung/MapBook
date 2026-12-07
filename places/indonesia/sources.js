/* 出處清單。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-rbi-38",
    "agency": "Badan Informasi Geospasial（BIG）；加工：indonesia-geojson-maps-38-province-514-cities",
    "title": "RBI 1:50k 縣市行政界溶解為 38 省 GeoJSON",
    "year": "2023 源檔；2022 巴布亞分省結構",
    "dataYear": 2023,
    "published": "2023-09-07",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://github.com/mikysetiawan/indonesia-geojson-maps-38-province-514-cities",
    "license": "原界 © BIG；加工檔 CC BY 4.0（須標示 BIG）",
    "covers": "38 省面。id 已對齊 BPS SIRUSA。已簡化約 0.02°。示意界，非法定地籍。",
    "fields": [
      "areaKm2"
    ]
  },
  {
    "id": "pop-dukcapil-2024-06",
    "agency": "Kemendagri Dukcapil",
    "title": "Jumlah Penduduk menurut Provinsi，Semester I 2024（2024-06-30）",
    "year": "2024-06-30",
    "dataYear": 2024,
    "published": "2024",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.kemendagri.go.id/",
    "license": "政府公開統計（使用時標示出處）",
    "covers": "38 省行政登記人口。全國用 38 省加總。不是 BPS 年中推估。",
    "fields": [
      "pop",
      "density"
    ],
    "note": "本圖經公開轉述表核對；若與最新 Dukcapil 微檔有差，以機關檔為準。"
  },
  {
    "id": "pdrb-bps-2024",
    "agency": "BPS-Statistics Indonesia（經 Databoks Katadata 轉述）",
    "title": "PDRB Atas Dasar Harga Berlaku menurut Provinsi，2024（miliar rupiah）",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025-02-06",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.bps.go.id/id/statistics-table/3/WkdVMWRYVnBkMnBvVEhKSVkyWXhNblZtTjJSbmR6MDkjMyMwMDAw/produk-domestik-regional-bruto-atas-dasar-harga-berlaku--menurut-provinsi--miliar-rupiah-.html?year=2024",
    "license": "BPS 公開統計（使用時標示出處）",
    "covers": "38 省當期價地區生產總值。人均為本圖用行政登記人口計算。",
    "fields": [
      "grdp",
      "gdpPerCapita"
    ],
    "note": "本任務直接抓取 BPS 頁／年刊 PDF 回 403；數字取自 Databoks 完整 38 省表並還原為十億盾。應視為經二次來源核對的官方數列，日後宜用 BPS 原表覆核。"
  },
  {
    "id": "wb-industry-teu-idn",
    "agency": "World Bank WDI",
    "title": "NV.AGR/IND/MANF/SRV.TOTL.ZS；IS.SHP.GOOD.TU（Indonesia）",
    "year": "2025／2024",
    "dataYear": 2025,
    "published": "2026-11-11",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://data.worldbank.org/country/indonesia",
    "api": "https://api.worldbank.org/v2/country/IDN/indicator/NV.AGR.TOTL.ZS?format=json&mrnev=1",
    "license": "CC BY 4.0",
    "covers": "僅全國產業占 GDP（農林漁／製造／服務）。貨櫃 TEU 寫在摘要，不掛 metrics 欄位。不可分攤到省。",
    "fields": [
      "agri",
      "mfg",
      "svc"
    ]
  },
  {
    "id": "airports-ourairports",
    "agency": "OurAirports",
    "title": "Airport coordinates (IATA)",
    "year": "下載日",
    "dataYear": 2026,
    "published": "2026-12-07",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://ourairports.com/",
    "license": "OurAirports terms（座標供製圖）",
    "covers": "已列主要民航機場座標。旅客量待補。"
  },
  {
    "id": "ports-locations",
    "agency": "公開港址／UN LOCODE 量級",
    "title": "主要海港約位",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026-12-07",
    "accessed": "2026-12-07",
    "cadence": "static",
    "href": "https://unece.org/trade/cefact/unlocode-code-list-country-and-territory",
    "license": "公開約位",
    "covers": "已列港位置。分港貨運噸待 BPS／交通部官方表。"
  },
  {
    "id": "ne-roads-rail-land",
    "agency": "Natural Earth",
    "title": "10m Roads／Railroads／Land；50m SR_50M",
    "year": "v5",
    "dataYear": 2022,
    "published": "2022-05-09",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/",
    "license": "public domain",
    "covers": "公路、鐵路示意；相連陸地；陰影底圖。"
  }
];
