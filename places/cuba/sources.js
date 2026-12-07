/* sources */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = {
  "updated": "2026-12-07",
  "items": [
    {
      "id": "pop-area",
      "label": "人口與面積",
      "org": "ONEI",
      "title": "Anuario Demográfico de Cuba 2024（表 1.2／1.6；有效人口與面積）",
      "year": 2024,
      "url": "http://www.onei.gob.cu/sites/default/files/publicaciones/2025-07/00-anuario-demografico-2024.pdf",
      "note": "Wayback 存檔抽取。自 2021 年起為 población efectiva。15 省＋青年島。"
    },
    {
      "id": "gdp-nat",
      "label": "全國 PIB",
      "org": "ONEI",
      "title": "Cuentas Nacionales／Anuario Estadístico de Cuba 2024 — PIB a precios corrientes 633,442.0 MMP",
      "year": 2024,
      "url": "https://www.onei.gob.cu/cuentas-nacionales-0",
      "note": "無省級表。世界圖 WDI CUB GDP 年份 2020，不作色階。"
    },
    {
      "id": "agri",
      "label": "甘蔗（全國）",
      "org": "ONEI／AZCUBA",
      "title": "AEC 2024 農業章表 9.5 — zafra 2022/2023 全國 5.7 MMt",
      "year": "2022/2023",
      "url": "https://www.onei.gob.cu/anuario-estadistico-de-cuba-2024",
      "note": "無完整 16 單位同年可再散布省表。"
    },
    {
      "id": "ports",
      "label": "海運貨運（全國）",
      "org": "ONEI／MITRANS",
      "title": "AEC 2024 運輸章表 13.10 — 10,046.9 千公噸（2024）",
      "year": 2024,
      "url": "https://www.onei.gob.cu/anuario-estadistico-de-cuba-2024",
      "note": "無分港公噸可再散布表；省記 0，全國作殘差。"
    },
    {
      "id": "boundaries",
      "label": "省界",
      "org": "geoBoundaries",
      "title": "CUB ADM1（ODBL／OSM）",
      "year": 2017,
      "url": "https://www.geoboundaries.org/",
      "note": "不是官方地籍。"
    },
    {
      "id": "ne",
      "label": "陰影／鄰境／鐵公路",
      "org": "Natural Earth",
      "title": "SR_50M；10m Admin 0；10m roads／railroads",
      "year": 2022,
      "url": "https://www.naturalearthdata.com/",
      "license": "public domain"
    },
    {
      "id": "airports",
      "label": "機場座標",
      "org": "OurAirports",
      "title": "Scheduled large／medium airports in CU",
      "year": 2026,
      "url": "https://ourairports.com/",
      "note": "不是 AIP；旅客量待補。"
    }
  ]
};
