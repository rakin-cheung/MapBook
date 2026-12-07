/* 出處清單。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-ne-admin1",
    "agency": "Natural Earth",
    "title": "10m Admin 1 States and Provinces（智利 16 大區）",
    "year": "2022-05-09",
    "dataYear": 2022,
    "published": "2022-05-09",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/",
    "license": "public domain",
    "covers": "adm0_a3=CHL 的 16 個單位；含瓦爾帕萊索海外島嶼面。id 為 ISO 3166-2:CL。已簡化約 0.03°。不是官方地籍界。南極主張面不在此層。",
    "fields": []
  },
  {
    "id": "pop-censo-2024",
    "agency": "INE",
    "title": "Censo de Población y Vivienda 2024（常住人口，分區）",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "census-10y",
    "href": "https://censo2024.ine.gob.cl/",
    "license": "INE 公開統計",
    "covers": "16 大區已普查常住人口；全國 18,480,432。基準約 2024-04-16。",
    "fields": [
      "pop"
    ]
  },
  {
    "id": "area-bcn",
    "agency": "Biblioteca del Congreso Nacional / 常見官方區表",
    "title": "Superficie regional (km²)",
    "year": "2018+",
    "dataYear": 2018,
    "published": "2018",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.bcn.cl/",
    "license": "公開",
    "covers": "16 大區面積。麥哲倫用不含南極主張的數值。全國本圖欄＝16 區加總。",
    "fields": [
      "areaKm2"
    ]
  },
  {
    "id": "pib-bc-2024",
    "agency": "Banco Central de Chile（ODEPA 轉載）",
    "title": "PIB anual por región, volumen encadenado, referencia 2018",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://si3.bcentral.cl/Siete/ES/Siete/Cuadro/CAP_ESTADIST_REGIONAL/MN_REGIONAL1/CCNN2018_PIB_REGIONAL/637920126972421106",
    "license": "Banco Central 公開",
    "covers": "16 區＋Subtotal regionalizado＋Extrarregional＋PIB。鏈接體積。Extrarregional 不攤區。",
    "fields": [
      "grdp",
      "gdpPerCapita"
    ]
  },
  {
    "id": "agri-share-2024",
    "agency": "ODEPA／Banco Central",
    "title": "PIB regional y PIB Silvoagropecuario（參與度，當期價）",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.odepa.gob.cl/",
    "license": "ODEPA／BC 公開",
    "covers": "農林牧漁占各區 GDP 比重（當期價）。註明鏈接序列不可加總。",
    "fields": [
      "agriShare"
    ]
  },
  {
    "id": "wheat-odepa-2023-24",
    "agency": "ODEPA／INE",
    "title": "Boletín de Cereales — trigo panadero y candeal regional 2023/24",
    "year": "2023/24",
    "dataYear": 2024,
    "published": "2024-09",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.odepa.gob.cl/wp-content/uploads/2024/09/BCereales082024.pdf",
    "license": "ODEPA 公開",
    "covers": "分區麵包小麥與硬質小麥公噸；Otras 不攤區。",
    "fields": [
      "wheat"
    ]
  },
  {
    "id": "ports-directemar-2024",
    "agency": "DIRECTEMAR",
    "title": "Boletín Estadístico Marítimo Edición 2025 — Tonelaje por puertos 2024（表 2.10）",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025-06",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.directemar.cl/directemar/site/docs/20250626/20250626151340/bem2025_baja.pdf",
    "license": "DIRECTEMAR 公開",
    "covers": "全國合計 147,135,834 t。已列港入圖；Otros／南極相關殘差只寫摘要。",
    "fields": [
      "portsCargo"
    ]
  },
  {
    "id": "airports-ourairports",
    "agency": "OurAirports",
    "title": "Airport coordinates (CL major)",
    "year": "2026-12-07",
    "dataYear": null,
    "published": "2026-12-07",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://ourairports.com/",
    "license": "OurAirports 條款",
    "covers": "主要機場座標；旅客量待補。",
    "fields": []
  },
  {
    "id": "roads-ne",
    "agency": "Natural Earth",
    "title": "10m Roads / Railroads",
    "year": "2022",
    "dataYear": null,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/",
    "license": "public domain",
    "covers": "幹道與鐵路示意。",
    "fields": []
  },
  {
    "id": "relief-ne",
    "agency": "Natural Earth",
    "title": "SR_50M Shaded Relief",
    "year": "2015",
    "dataYear": null,
    "published": "2015",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "license": "public domain",
    "covers": "陰影底圖，已裁到投影窗。",
    "fields": []
  }
];
