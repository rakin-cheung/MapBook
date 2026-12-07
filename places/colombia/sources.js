/* 出處清單。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-ne-admin1",
    "agency": "Natural Earth",
    "title": "10m Admin 1 States and Provinces（哥倫比亞 32 省＋波哥大）",
    "year": "2022-05-09",
    "dataYear": 2022,
    "published": "2022-05-09",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/",
    "license": "public domain",
    "covers": "adm0_a3=COL 的 33 個單位；波哥大與昆迪納馬卡分開。id 為 DIVIPOLA。已簡化約 0.025°。不是 IGAC 官方地籍界。略過 NE 雜項面 CO-X01~。",
    "fields": []
  },
  {
    "id": "pop-dane-hdx-2024",
    "agency": "DANE／HDX COD",
    "title": "col_admpop_adm1_2024（DANE 人口推估）",
    "year": "2024",
    "dataYear": 2024,
    "published": "2024",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://data.humdata.org/dataset/cod-ps-col",
    "license": "HDX／DANE 公開統計轉載",
    "covers": "33 單位與全國 52,691,440。源註 DANE proyecciones de población。",
    "fields": [
      "pop"
    ]
  },
  {
    "id": "area-ref-mgn",
    "agency": "公開參考（常見 MGN／IGAC 量級）",
    "title": "各省／首都區參考面積",
    "year": "2021",
    "dataYear": 2021,
    "published": "2021",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://en.wikipedia.org/wiki/List_of_Colombian_departments_by_area",
    "license": "二次整理；非地籍官方面積",
    "covers": "33 單位參考面積。本圖密度用此面積計算。全國為加總。",
    "fields": [
      "areaKm2"
    ]
  },
  {
    "id": "pib-dane-2024pr",
    "agency": "DANE",
    "title": "Producto Interno Bruto por Departamento 2024 preliminar（anex-PIBDep-TotalDep）",
    "year": "2024pr",
    "dataYear": 2024,
    "published": "2025-05-30",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.dane.gov.co/index.php/estadisticas-por-tema/cuentas-nacionales/cuentas-nacionales-departamentales",
    "license": "DANE 公開統計",
    "covers": "33 單位當期價 PIB（十億披索）與人均（披索）。全國 1,706,447。初步數。",
    "fields": [
      "grdp",
      "gdpPerCapita"
    ]
  },
  {
    "id": "va-dane-2024pr",
    "agency": "DANE",
    "title": "Valor agregado por actividades económicas por departamento 2024pr（12 類）",
    "year": "2024pr",
    "dataYear": 2024,
    "published": "2025-05-30",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.dane.gov.co/index.php/estadisticas-por-tema/cuentas-nacionales/cuentas-nacionales-departamentales",
    "license": "DANE 公開統計",
    "covers": "分省 12 類 CIIU 附加價值；比重相對該省 VAB。工業色階用 B+C+D+E+F。",
    "fields": [
      "agri",
      "mfg",
      "mfgC",
      "svc",
      "gov"
    ]
  },
  {
    "id": "rice-eva-2024",
    "agency": "UPRA／datos.gov.co",
    "title": "Evaluaciones Agropecuarias Municipales – EVA 2024（水稻）",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.datos.gov.co/Agricultura-y-Desarrollo-Rural/Evaluaciones-Agropecuarias-Municipales-EVA-2019-20/uejq-wxrr",
    "license": "開放資料",
    "covers": "市鎮水稻產量加總至省。全國刊載約 3,703,317 t（EVA 終評）。",
    "fields": [
      "rice"
    ]
  },
  {
    "id": "ports-supertransporte-2024",
    "agency": "Superintendencia de Transporte",
    "title": "Boletín Estadístico Tráfico Portuario en Colombia 2024",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025-03",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.supertransporte.gov.co/index.php/superintendencia-delegada-de-puertos/estadisticas-trafico-portuario-en-colombia/",
    "license": "SuperTransporte 公開統計",
    "covers": "港口區公噸（暫定）。全國約 180.57 Mt。馬格達萊納河其餘不攤省。",
    "fields": [
      "portsCargo"
    ]
  },
  {
    "id": "airports-ourairports",
    "agency": "OurAirports",
    "title": "Airports (Colombia)",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026-12-07",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://ourairports.com/countries/CO/",
    "license": "OurAirports 開放資料",
    "covers": "主要民航機場座標。旅客量待補。",
    "fields": []
  },
  {
    "id": "roads-ne",
    "agency": "Natural Earth",
    "title": "10m Roads / Railroads",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/",
    "license": "public domain",
    "covers": "高速公路／幹道與鐵路示意，已裁切簡化。",
    "fields": []
  },
  {
    "id": "context-ne-land",
    "agency": "Natural Earth",
    "title": "10m Land",
    "year": "2022-05-09",
    "dataYear": 2022,
    "published": "2022-05-09",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-physical-vectors/",
    "license": "public domain",
    "covers": "相連陸地示意。",
    "fields": []
  },
  {
    "id": "flag-commons",
    "agency": "Wikimedia Commons",
    "title": "Flag of Colombia.svg",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026-12-07",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Colombia.svg",
    "license": "Public domain",
    "covers": "國旗。各省用字母板。",
    "fields": []
  }
];
