/* 出處清單。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "cbs-pop-2-17",
    "agency": "CBS",
    "title": "Statistical Abstract of Israel 2024 – Table 2.17 Localities and Population by District",
    "year": 2023,
    "date": "2023-12-31",
    "published": "2024-12-30",
    "href": "https://www.cbs.gov.il/he/publications/doclib/2024/2.shnatonpopulation/st02_17.pdf",
    "license": "CBS open data terms",
    "covers": "分區總人口（含外國人）與「猶太與撒瑪利亞地區」以色列定居點列。",
    "fields": [
      "pop"
    ]
  },
  {
    "id": "cbs-area-1-1",
    "agency": "CBS",
    "title": "Statistical Abstract – Area of Districts, Sub-Districts… Table 1.1",
    "year": 2022,
    "published": "2023-09-13",
    "href": "https://www.cbs.gov.il/he/publications/doclib/2023/1.shnatongeography/st01_01.pdf",
    "license": "CBS open data terms",
    "covers": "6 區官方面積；全國陸地 21,643 km²、含湖泊 22,072 km²。",
    "fields": [
      "areaKm2"
    ]
  },
  {
    "id": "cbs-income-t8",
    "agency": "CBS",
    "title": "Income of Persons Aged 15 and Over – HES 2021, Table 8 Gross Income per Employee by District",
    "year": 2021,
    "published": "2024-01",
    "href": "https://www.cbs.gov.il/he/publications/DocLib/2024/persons_income21_1920/e_print.pdf",
    "license": "CBS open data terms",
    "covers": "居住區受雇者月毛收入平均／中位數。全國平均 10,928、中位數 8,135。",
    "fields": [
      "avgGrossIncome",
      "medGrossIncome"
    ]
  },
  {
    "id": "cbs-employer-demo-2024",
    "agency": "CBS",
    "title": "Employer demography – employee jobs and employers by geographic breakdown, 2024",
    "year": 2024,
    "published": "2026-01-07",
    "href": "https://govil.ai/datasets/%D7%9E%D7%A9%D7%A8%D7%95%D7%AA-%D7%A9%D7%9B%D7%99%D7%A8-%D7%95%D7%9E%D7%A2%D7%A1%D7%99%D7%A7%D7%99%D7%9D-%D7%9C%D7%A4%D7%99-%D7%9E%D7%97%D7%95%D7%96-%D7%95%D7%A2%D7%A0%D7%A3-%D7%9B%D7%9C%D7%9B%D7%9C%D7%99-employer-demography/",
    "license": "CBS open information license 2.1",
    "covers": "工作地受雇職位數（千）。全國 4,321.5；6 區＋猶太與撒瑪利亞。",
    "fields": [
      "employeeJobs"
    ],
    "note": "本版數字取自 CBS 新聞稿之開放資料再刊頁；原始 DocLib PDF 本版未下載成功。"
  },
  {
    "id": "cbs-na-2023",
    "agency": "CBS",
    "title": "Israel's National Accounts 2023",
    "year": 2023,
    "href": "https://www.cbs.gov.il/he/mediarelease/DocLib/2024/054/08_24_054b.pdf",
    "license": "CBS open data terms",
    "covers": "全國 GDP 人均 191.5 千謝克爾（當期價）；數量成長 2.0%。不編分區 GDP。",
    "fields": []
  },
  {
    "id": "cbs-territory-note",
    "agency": "CBS",
    "title": "Area Covered by the Statistical Data（explanatory notes）",
    "href": "https://www.cbs.gov.il/he/publications/doclib/2023/1900/note_e.pdf",
    "covers": "經濟領土定義：6 區＋猶太與撒瑪利亞以色列定居點。",
    "fields": []
  },
  {
    "id": "aspa-ports-2023",
    "agency": "ASPA（經 Port2Port／海法港報導轉引）",
    "title": "2023 port service metrics – cargo throughput Haifa / Ashdod / Eilat",
    "year": 2023,
    "href": "https://www.port2port.co.il/",
    "covers": "海法 22.110 Mt、阿什杜德 20.123 Mt、埃拉特 1.862 Mt。本版未取得 ASPA 原始 PDF。",
    "fields": [
      "portsCargo"
    ],
    "note": "轉引；非直接 PDF 轉錄。"
  },
  {
    "id": "wb-agr-2024",
    "agency": "World Bank WDI",
    "title": "NV.AGR.TOTL.ZS Agriculture value added (% of GDP)",
    "year": 2024,
    "href": "https://data.worldbank.org/indicator/NV.AGR.TOTL.ZS?locations=IL",
    "license": "CC BY 4.0",
    "covers": "全國農林漁约占 GDP 1.3%（僅摘要）。",
    "fields": []
  },
  {
    "id": "geoboundaries-adm1",
    "agency": "geoBoundaries",
    "title": "ISR ADM1",
    "year": 2006,
    "href": "https://www.geoboundaries.org/api/current/gbOpen/ISR/ADM1/",
    "license": "Public Domain",
    "covers": "6 區邊界幾何。",
    "fields": []
  },
  {
    "id": "ne-land-roads-rail-relief",
    "agency": "Natural Earth",
    "title": "10m Land / Roads / Railroads；50m SR_50M",
    "license": "public domain",
    "href": "https://www.naturalearthdata.com/",
    "covers": "contextLand、公路、鐵路、陰影底圖。",
    "fields": []
  },
  {
    "id": "ourairports",
    "agency": "OurAirports",
    "title": "Airports",
    "href": "https://ourairports.com/data/",
    "license": "OurAirports terms",
    "covers": "TLV／ETM／HFA 座標。",
    "fields": []
  },
  {
    "id": "flag-israel",
    "agency": "Wikimedia Commons",
    "title": "Flag of Israel.svg",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Israel.svg",
    "license": "Public domain",
    "downloaded": "2026-12-07",
    "covers": "國旗紋章。",
    "fields": []
  }
];
