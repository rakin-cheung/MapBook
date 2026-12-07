/* 出處。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = {
  "items": [
    {
      "id": "rgph2021",
      "title": "RGPH 2021 — Recensement de la population ivoirienne（data.gouv.ci）",
      "agency": "ANStat（原 INS）",
      "year": "2021",
      "url": "https://data.gouv.ci/datasets/recensement-de-la-population-ivoirienne",
      "license": "Licence Ouverte / Open Licence",
      "note": "以 DISTRICT 加總 HOMME＋FEMME；全國 29,389,150，14 區差額 0。阿必尚與亞穆蘇克羅為自治區，分開列。"
    },
    {
      "id": "area-georef",
      "title": "Census 2021 district area（geo-ref.net 整理）",
      "agency": "geo-ref.net（引用普查結構）",
      "year": "2021",
      "url": "https://www.geo-ref.net/pdf/ivorycoast.pdf",
      "license": "引用整理（非地籍）",
      "note": "14 區面積加總 321653 km²；ANStat 開放資料全國面積欄 322,467 km²，差額 814 km² 只寫摘要。open-data「人口面積」混列區／地區，區列加總不一致，故不用該表區面積色階。"
    },
    {
      "id": "anstat-cna",
      "title": "Comptes nationaux annuels définitifs 2023／provisoires 2024",
      "agency": "ANStat / DCN",
      "year": "2023–2024",
      "url": "https://www.economie-ivoirienne.ci/comptes-nationaux-annuels",
      "license": "official publication",
      "note": "全國當期價：2023 確定 48,999 十億西非法郎；2024 暫定 52,821。無已再散布的 14 區 GDP／GVA；本圖不估算、不按人口分攤。世界圖 WDI 2025 約 998 億美元只寫摘要。"
    },
    {
      "id": "ccc-cacao-2023",
      "title": "Répartition de la production de cacao par région administrative（tonnes）",
      "agency": "Conseil Café-Cacao（經 data.gouv.ci／農業年鑑）",
      "year": "2023",
      "url": "https://data.gouv.ci/datasets/repartition-de-la-production-de-cafe-et-cacao-par-region-administrative-en-tonnes",
      "license": "other-open / official",
      "note": "官方地區（région）表加總至 14 區；CSV 合計 1,822,442 公噸（年鑑刊 1,822,441）。未列地區的區記 0。"
    },
    {
      "id": "ports-2024",
      "title": "Statistiques portuaires PAA／PASP 2024",
      "agency": "Ministère des Transports；Port Autonome d'Abidjan；Port Autonome de San-Pédro",
      "year": "2024",
      "url": "https://www.economie-ivoirienne.ci/activites-sectorielles/transport-maritime.html",
      "license": "official publication",
      "note": "阿必尚 40,102,908 公噸；聖佩德羅 7,401,713 公噸；合計 47,504,621。"
    },
    {
      "id": "geoboundaries",
      "title": "geoBoundaries CIV ADM1（14 districts）",
      "agency": "geoBoundaries／World Bank／OCHA",
      "year": "2016（boundaryYear；檔案 2023-12-12）",
      "url": "https://www.geoboundaries.org/",
      "license": "CC BY 4.0",
      "note": "對齊 2011 年起 14 區（含兩自治區）。已簡化，非地籍。"
    },
    {
      "id": "ne-transport",
      "title": "Natural Earth 10m Roads／Railroads／Admin 0／SR_50M",
      "agency": "Natural Earth",
      "year": "—",
      "url": "https://www.naturalearthdata.com/",
      "license": "public domain",
      "note": "鐵公路與陰影底圖、鄰國示意陸地。"
    },
    {
      "id": "ourairports",
      "title": "OurAirports",
      "agency": "OurAirports",
      "year": "下載日 2026-12-07",
      "url": "https://ourairports.com/",
      "license": "OurAirports terms",
      "note": "機場座標；旅客量待補。"
    }
  ]
};
