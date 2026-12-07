/* 出處。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = {
  "items": [
    {
      "id": "statuz-pop-2025-07",
      "agency": "Stat.uz（烏茲別克國家統計委員會）",
      "title": "Permanent population by region / 常住人口（按地區）",
      "site": "stat.uz",
      "date": "2025-07-01",
      "href": "https://stat.uz/en/press-center/news-of-committee/62565-hududlar-kesimida-doimiy-aholi-soni-pp-3",
      "covers": [
        "pop"
      ],
      "dataYear": 2025,
      "published": 2025,
      "accessed": "2026-12-07",
      "cadence": "quarterly",
      "fields": [
        "pop"
      ],
      "quality": "official",
      "note": "2025-07-01；全國 37,859.7 千人。"
    },
    {
      "id": "statuz-grp-2024",
      "agency": "Stat.uz",
      "title": "Production of Gross Regional Product of the Republic of Uzbekistan for 2024 (preliminary)",
      "site": "stat.uz",
      "date": "2024",
      "href": "https://stat.uz/images/uploads/reliz2024/VRP_pressreliz2024yen.pdf",
      "covers": [
        "grdp",
        "gdpPerCapita",
        "indShare",
        "agriShare"
      ],
      "dataYear": 2024,
      "published": 2025,
      "accessed": "2026-12-07",
      "cadence": "yearly",
      "fields": [
        "grdp",
        "gdpPerCapita",
        "indShare",
        "agriShare"
      ],
      "quality": "official",
      "note": "初步；含未觀測／影子經濟調整口徑。產業比重取自各區結構說明。官方 PDF 直連偶發 403，數字與結構並與公開轉載核對。"
    },
    {
      "id": "statuz-gdp-2024",
      "agency": "Stat.uz",
      "title": "Production of GDP of the Republic of Uzbekistan for 2024 (preliminary)",
      "site": "stat.uz",
      "date": "2024",
      "href": "https://stat.uz/img/02_-vvp_press-reliz-2024_rus_p74252.pdf",
      "covers": [
        "grdp"
      ],
      "dataYear": 2024,
      "published": 2025,
      "accessed": "2026-12-07",
      "cadence": "yearly",
      "fields": [
        "grdp"
      ],
      "quality": "official",
      "note": "全國 GDP 1,454,573.9 十億蘇姆；與 14 區 GRP 加總之差為未按地區分配等殘差。"
    },
    {
      "id": "siat-area",
      "agency": "Stat.uz / SIAT",
      "title": "Yer maydoni to‘g‘risida ma’lumot（土地面積）",
      "site": "siat.stat.uz",
      "date": "2026-01-01",
      "href": "https://siat.stat.uz/data/2834/",
      "covers": [
        "areaKm2",
        "density"
      ],
      "dataYear": 2026,
      "published": 2026,
      "accessed": "2026-12-07",
      "cadence": "yearly",
      "fields": [
        "areaKm2"
      ],
      "quality": "official",
      "note": "單位千 km²；本圖×1000。取 2026 年初欄。"
    },
    {
      "id": "siat-cotton-2024",
      "agency": "Stat.uz / SIAT",
      "title": "Barcha toifadagi xo‘jaliklarda yetishtirilgan paxta xom-ashyosi",
      "site": "siat.stat.uz",
      "date": "2024",
      "href": "https://siat.stat.uz/data/2389/",
      "covers": [
        "cotton"
      ],
      "dataYear": 2024,
      "published": 2025,
      "accessed": "2026-12-07",
      "cadence": "yearly",
      "fields": [
        "cotton"
      ],
      "quality": "official",
      "note": "千公噸→公噸；塔什干市 0。"
    },
    {
      "id": "siat-wheat-2024",
      "agency": "Stat.uz / SIAT",
      "title": "Barcha toifaladagi xo‘jaliklarda yetishtirilgan bug‘doy",
      "site": "siat.stat.uz",
      "date": "2024",
      "href": "https://api.siat.stat.uz/media/uploads/sdmx/sdmx_data_1458.pdf",
      "covers": [
        "wheat"
      ],
      "dataYear": 2024,
      "published": 2025,
      "accessed": "2026-12-07",
      "cadence": "yearly",
      "fields": [
        "wheat"
      ],
      "quality": "official"
    },
    {
      "id": "ne-admin1",
      "agency": "Natural Earth",
      "title": "Admin 1 – States, Provinces 1:10m",
      "site": "naturalearthdata.com",
      "date": "v5",
      "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/",
      "covers": [
        "geometry"
      ],
      "dataYear": 2022,
      "published": 2022,
      "accessed": "2026-12-07",
      "cadence": "irregular",
      "fields": [],
      "quality": "estimate",
      "license": "public domain",
      "note": "不是官方地籍；塔什干市（UZ-TK）與塔什干州（UZ-TO）分開。"
    },
    {
      "id": "airports-oa",
      "agency": "OurAirports",
      "title": "Airport coordinates",
      "site": "ourairports.com",
      "date": "2026-12-07",
      "href": "https://ourairports.com/",
      "covers": [
        "airports"
      ],
      "dataYear": null,
      "published": null,
      "accessed": "2026-12-07",
      "cadence": "irregular",
      "fields": [],
      "quality": "estimate"
    },
    {
      "id": "ne-transport-relief",
      "agency": "Natural Earth",
      "title": "10m Roads / Railroads / Land；50m Shaded Relief",
      "site": "naturalearthdata.com",
      "date": "v5",
      "href": "https://www.naturalearthdata.com/",
      "covers": [
        "roads",
        "railways",
        "contextLand",
        "relief"
      ],
      "dataYear": 2022,
      "published": 2022,
      "accessed": "2026-12-07",
      "cadence": "static",
      "fields": [],
      "quality": "estimate",
      "license": "public domain"
    }
  ]
};
