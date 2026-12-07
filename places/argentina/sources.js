/* 出處清單。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-ne-admin1",
    "agency": "Natural Earth",
    "title": "10m Admin 1 States and Provinces（阿根廷 23 省＋CABA）",
    "year": "2022-05-09",
    "dataYear": 2022,
    "published": "2022-05-09",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/",
    "license": "public domain",
    "covers": "adm0_a3=ARG 的 24 個單位；CABA 與布省分開。id 為 ISO 3166-2:AR。已簡化約 0.02°。不是 IGN 官方地籍界。馬爾維納斯／福克蘭（FLK）不作為本包可選區。",
    "fields": []
  },
  {
    "id": "pop-indec-2024",
    "agency": "INDEC",
    "title": "Estimaciones y proyecciones de población… Jurisdicciones 2022–2040（2024-07-01）",
    "year": "2024-07-01",
    "dataYear": 2024,
    "published": "2025-10",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.indec.gob.ar/ftp/cuadros/publicaciones/proyecciones_jurisdicciones_2022_2040.pdf",
    "license": "INDEC 公開統計",
    "covers": "24 管轄區與全國 46,301,743。基準日 7 月 1 日。",
    "fields": [
      "pop"
    ]
  },
  {
    "id": "area-ign",
    "agency": "Instituto Geográfico Nacional (IGN)",
    "title": "División Política, Superficie y Población",
    "year": "2020",
    "dataYear": 2020,
    "published": "2020",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.ign.gob.ar/nuestrasActividades/Geografia/DatosArgentina/DivisionPolitica",
    "license": "IGN 公開",
    "covers": "23 省＋CABA 官方面積。火地島本圖用 Isla Grande 20,698 km²（IGN 註 6）；南極區與南大西洋島嶼不入圖。全國大陸面積 2,780,085 km²。",
    "fields": [
      "areaKm2"
    ]
  },
  {
    "id": "vab-cepal-2024",
    "agency": "CEPAL Oficina en Argentina／阿根廷經濟部",
    "title": "Desagregación provincial del valor agregado bruto de la Argentina, base 2004（更新至 2024）",
    "year": "2024（2）初步",
    "dataYear": 2024,
    "published": "2026-03",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.cepal.org/es/notas/cepal-actualiza-estimaciones-producto-bruto-geografico-pbg-argentina-2024",
    "license": "CEPAL 公開",
    "covers": "24 管轄區 2004 年固定價基本價格 VAB；加總＝已分配全國 VAB。「No distribuido」殘差另列，不攤入。非各省自編 PBG。產業比重同表 52 分支加總。",
    "fields": [
      "grdp",
      "gdpPerCapita",
      "agri",
      "mfg",
      "svc",
      "gov"
    ]
  },
  {
    "id": "ports-sspymm-nc-2024",
    "agency": "Ministerio de Economía／Puertos, Vías Navegables y Marina Mercante",
    "title": "Carga no contenerizada 2024",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.argentina.gob.ar/sites/default/files/carga_nc_2024_1.xlsx",
    "license": "阿根廷政府公開",
    "covers": "非貨櫃貨運公噸，按港／省。不含貨櫃與砂港。",
    "fields": [
      "portsCargo"
    ]
  },
  {
    "id": "airports-ourairports",
    "agency": "OurAirports",
    "title": "Airport coordinates (AR major)",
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
    "covers": "陰影底圖，已裁投影窗。",
    "fields": []
  },
  {
    "id": "flag-ar",
    "agency": "Wikimedia Commons",
    "title": "Flag of Argentina.svg",
    "year": "2026-12-07",
    "dataYear": null,
    "published": "2026-12-07",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Argentina.svg",
    "license": "Public domain",
    "covers": "國旗。",
    "fields": []
  }
];
