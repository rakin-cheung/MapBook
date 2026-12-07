/* 出處清單。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-ne-admin1",
    "agency": "Natural Earth",
    "title": "10m Admin 1 States and Provinces（秘魯；利馬省與利馬其餘省、卡亞俄分開）",
    "year": "2022-05-09",
    "dataYear": 2022,
    "published": "2022-05-09",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/",
    "license": "public domain",
    "covers": "adm0_a3=PER 的 26 個面；Lima Province→LIM-P、Lima Department→LIM-R、Callao→CAL。已簡化。不是官方地籍界。",
    "fields": []
  },
  {
    "id": "pop-inei-2025",
    "agency": "INEI",
    "title": "Población Total Proyectada al 30 de Junio…2018-2026",
    "year": "2025",
    "dataYear": 2025,
    "published": "2025-12-31",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.gob.pe/institucion/inei/informes-publicaciones/6894980-peru-poblacion-total-proyectada-al-30-de-junio-de-cada-ano-segun-departamento-provincia-y-distrito-2018-2026",
    "license": "INEI 公開統計",
    "covers": "2025-06-30；利馬都會＝150100；利馬其餘＝150000−150100；全國 34,350,244。",
    "fields": [
      "pop"
    ]
  },
  {
    "id": "area-inei-amb",
    "agency": "INEI",
    "title": "Anuario de Estadísticas Ambientales — Superficie territorial",
    "year": "2013",
    "dataYear": 2013,
    "published": "2013",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1140/cap01.pdf",
    "license": "INEI 公開統計",
    "covers": "部門總面積。利馬省（都會）2,664.67；利馬其餘＝34,801.59−該值；卡亞俄 146.98。",
    "fields": [
      "areaKm2"
    ]
  },
  {
    "id": "pbi-inei-2025e",
    "agency": "INEI",
    "title": "Perú: PBI por Departamentos 2007–2025（XLSM，2025E/）",
    "year": "2025E",
    "dataYear": 2025,
    "published": "2026-07",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.inei.gob.pe/media/MenuRecursivo/boletines/pbi_departamentos_2007_2025.xlsm",
    "license": "INEI 公開統計",
    "covers": "26 明細單位 VAB 與分活動；合計列 Lima 不入圖。稅項只在全國。",
    "fields": [
      "grdp",
      "gdpPerCapita",
      "mfg",
      "mfgC",
      "agri",
      "extr",
      "svc",
      "gov"
    ]
  },
  {
    "id": "rice-midagri-2023",
    "agency": "MIDAGRI",
    "title": "Anuario Producción Agrícola 2023 — Arroz cáscara",
    "year": "2023",
    "dataYear": 2023,
    "published": "2024",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.gob.pe/institucion/midagri/informes-publicaciones/2730325-compendio-anual-de-produccion-agricola",
    "license": "MIDAGRI 公開統計",
    "covers": "按 región；已分 Lima、Lima Metropolitana、Callao。無產為 0。",
    "fields": [
      "rice"
    ]
  },
  {
    "id": "ports-apn-2024",
    "agency": "APN",
    "title": "Resumen movimiento de carga — uso público — Anual 2024",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025-01",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.gob.pe/institucion/apn/informes-publicaciones/5425311-estadisticas-apn-2024-trafico-de-carga",
    "license": "APN 公開統計",
    "covers": "公用碼頭公噸。全國含私用約 127.8 Mt 差額不攤。",
    "fields": [
      "portsCargo"
    ]
  },
  {
    "id": "airports-oa",
    "agency": "OurAirports",
    "title": "Airports（PE scheduled）",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://ourairports.com/",
    "license": "OurAirports 開放資料",
    "covers": "座標；旅客量待補。",
    "fields": []
  },
  {
    "id": "roads-ne",
    "agency": "Natural Earth",
    "title": "10m Roads / Railroads",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022-05-09",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/",
    "license": "public domain",
    "covers": "主要公路與鐵路示意。",
    "fields": []
  },
  {
    "id": "relief-ne",
    "agency": "Natural Earth",
    "title": "SR_50M shaded relief",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "static",
    "href": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-cross-blend-hypso/",
    "license": "public domain",
    "covers": "本圖投影窗裁切。",
    "fields": []
  },
  {
    "id": "crest-flag",
    "agency": "flag-icons",
    "title": "秘魯國旗 SVG",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026-12-07",
    "accessed": "2026-12-07",
    "cadence": "static",
    "href": "https://github.com/lipis/flag-icons",
    "license": "公開旗幟整理",
    "covers": "assets/crests/PE.svg；區徽用字母板。",
    "fields": []
  }
];
