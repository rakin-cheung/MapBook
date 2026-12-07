/* 出處清單。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-ne-admin1",
    "agency": "Natural Earth",
    "title": "10m Admin 1 States and Provinces（羅馬尼亞 42 縣／市）",
    "year": "2022-05-09",
    "dataYear": 2022,
    "published": "2022-05-09",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/",
    "license": "public domain",
    "covers": "adm0_a3=ROU 的 42 個單位。id 為 NUTS-3（RO111…RO424）。已簡化約 0.01°。不是 ANCPI 官方行政界。",
    "fields": []
  },
  {
    "id": "pop-eurostat-2025",
    "agency": "Eurostat",
    "title": "demo_r_pjanaggr3 Population on 1 January by broad age group, sex and NUTS 3 region",
    "year": "2025-01-01",
    "dataYear": 2025,
    "published": "2026",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_pjanaggr3/",
    "license": "Eurostat reuse (Commission Decision 2011/833/EU)",
    "covers": "通常居住人口；部分單位標記 e（估計）。",
    "fields": [
      "pop",
      "density"
    ]
  },
  {
    "id": "area-eurostat-2015",
    "agency": "Eurostat",
    "title": "demo_r_d3area Area by NUTS 3 region",
    "year": "2015",
    "dataYear": 2015,
    "published": "2020",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://ec.europa.eu/eurostat/databrowser/view/demo_r_d3area/",
    "license": "Eurostat reuse",
    "covers": "總面積 KM2 TOTAL；表列至 2015。",
    "fields": [
      "areaKm2",
      "density"
    ]
  },
  {
    "id": "gdp-eurostat-2024",
    "agency": "Eurostat / INS",
    "title": "nama_10r_3gdp GDP at current market prices by NUTS 3 region",
    "year": "2024",
    "dataYear": 2024,
    "published": "2026-02",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://ec.europa.eu/eurostat/databrowser/view/nama_10r_3gdp/",
    "license": "Eurostat reuse",
    "covers": "2024 初步（p），百萬列伊（MIO_NAC）。含 ROZZZ Extra-Regio。",
    "fields": [
      "grdp",
      "gdpPerCapita"
    ]
  },
  {
    "id": "gva-eurostat-2024",
    "agency": "Eurostat",
    "title": "nama_10r_3gva Gross value added by NUTS 3 regions",
    "year": "2024",
    "dataYear": 2024,
    "published": "2026",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://ec.europa.eu/eurostat/databrowser/view/nama_10r_3gva/",
    "license": "Eurostat reuse",
    "covers": "CP_MNAC。工業色階用 B-E；2024 年 C 製造業缺列。",
    "fields": [
      "mfg",
      "agri",
      "cons",
      "svc",
      "svcPublic"
    ]
  },
  {
    "id": "cereal-ins-2024",
    "agency": "INS（TEMPO AGR109A）／România în date 轉載",
    "title": "Producția agricolă vegetală… cereale boabe by county",
    "year": "2024",
    "dataYear": 2024,
    "published": "2026-06-29",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "http://statistici.insse.ro/tempoins/index.jsp?page=tempo3&ind=AGR109A",
    "license": "INS 公開統計；CSV 轉載註明 source_id=ins-tempo",
    "covers": "穀物籽粒公噸。CSV https://roindate.ro/data/cereals-production.csv",
    "fields": [
      "cereal"
    ]
  },
  {
    "id": "ports-eurostat-2024",
    "agency": "Eurostat",
    "title": "mar_go_aa Gross weight of goods handled in all ports",
    "year": "2024",
    "dataYear": 2024,
    "published": "2026",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://ec.europa.eu/eurostat/databrowser/view/mar_go_aa/",
    "license": "Eurostat reuse",
    "covers": "千公噸×1000。主港含 Constanța、Galați、Brăila、Mangalia、Medgidia、Basarabi；Tulcea 2024 無列值。",
    "fields": [
      "portsCargo"
    ]
  },
  {
    "id": "airports-oa",
    "agency": "OurAirports",
    "title": "Airport coordinates",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://ourairports.com/",
    "license": "Public domain",
    "covers": "座標；分場旅客量待補。",
    "fields": []
  },
  {
    "id": "roads-rails-ne",
    "agency": "Natural Earth",
    "title": "10m Roads / Railroads",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/",
    "license": "public domain",
    "covers": "已裁剪簡化，不是官方測線。",
    "fields": []
  },
  {
    "id": "flag-ro",
    "agency": "Wikimedia Commons",
    "title": "Flag of Romania.svg",
    "year": "2026-12-07",
    "dataYear": 2026,
    "published": "2026-12-07",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Romania.svg",
    "license": "Public domain",
    "covers": "國旗。",
    "fields": []
  }
];
