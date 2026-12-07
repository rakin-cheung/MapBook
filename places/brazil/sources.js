/* 出處清單。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "ne-admin1-bra",
    "agency": "Natural Earth",
    "title": "Admin 1 – States, Provinces (10m)",
    "year": "2022-05-09",
    "dataYear": 2022,
    "published": "2022-05-09",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/",
    "license": "public domain",
    "covers": "adm0_a3=BRA 的 26 州＋聯邦區。id 為 ISO 3166-2 郵政縮寫。已簡化約 0.025°。不是 IBGE 官方行政界。",
    "fields": []
  },
  {
    "id": "pop-ibge-tcu-2024",
    "agency": "IBGE",
    "title": "Estimativas da população residente（送交 TCU，2024-07-01）",
    "year": "2024-07-01",
    "dataYear": 2024,
    "published": "2024-12-30",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://ftp.ibge.gov.br/Estimativas_de_Populacao/Estimativas_2024/",
    "license": "IBGE 公開統計（使用時標示出處）",
    "covers": "2024 年 7 月 1 日。全國 Brasil 欄 212,583,750；27 UF 加總等於全國。",
    "fields": [
      "pop"
    ]
  },
  {
    "id": "area-sidra-4714-2022",
    "agency": "IBGE／SIDRA",
    "title": "表 4714 變數 6318 單位面積",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "census-5y",
    "href": "https://sidra.ibge.gov.br/tabela/4714",
    "license": "IBGE 公開統計",
    "covers": "2022 年普查單位面積（km²）。全國 8,510,417.771。密度＝人口÷此面積（本圖計算）。",
    "fields": [
      "areaKm2",
      "density"
    ]
  },
  {
    "id": "gdp-scr-2024",
    "agency": "IBGE",
    "title": "Sistema de Contas Regionais (SCR) 2024 — 各 UF 人均 PIB 與全國",
    "year": "2024",
    "dataYear": 2024,
    "published": "2026-11-13",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/48614-pib-cresceu-em-25-das-27-unidades-da-federacao-em-2024",
    "license": "IBGE 公開統計",
    "covers": "SCR 2024 新聞稿公布各 UF 與全國人均 PIB（R$）。本圖 GDP（百萬雷亞爾）＝人均×2024-07-01 人口。參與比重表可對照；不按人口占比分攤全國 GDP。Conta da Produção 細表本環境 ftp 下載失敗。",
    "fields": [
      "grdp",
      "gdpPerCapita"
    ]
  },
  {
    "id": "va-sidra-5938-2021",
    "agency": "IBGE／SIDRA",
    "title": "表 5938 市政 PIB 系列 — UF 層 2021 年附加價值",
    "year": "2021",
    "dataYear": 2021,
    "published": "2023",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://sidra.ibge.gov.br/tabela/5938",
    "license": "IBGE 公開統計",
    "covers": "v513 農林牧、v517 工業（廣義）、v6575 服務（不含公共行政）、v525 公共行政；比重＝／v498。2022–2023 UF 層細分在 SIDRA 為「...」。",
    "fields": [
      "agri",
      "mfg",
      "svc",
      "gov"
    ]
  },
  {
    "id": "ports-antaq-2024",
    "agency": "ANTAQ／PortosRio／Portos do Paraná",
    "title": "2024 年主要港貨運量（公開數字）",
    "year": "2024",
    "dataYear": 2024,
    "published": "2025",
    "accessed": "2026-12-07",
    "cadence": "yearly",
    "href": "https://www.gov.br/antaq/pt-br/central-de-conteudos/noticias/2025/recorde-nos-portos-setor-aquaviario-movimenta-mais-de-1-32-bi-de-toneladas-em-2024",
    "license": "政府公開資訊",
    "covers": "已列：Ponta da Madeira 175.98、Santos 138.69、Paranaguá 66.769、Itaguaí 60.7、Rio de Janeiro 15.5、Salvador 6.6（Mt）。全國水運 1,320 Mt；公共港 474.38 Mt。",
    "fields": [
      "portsCargo"
    ]
  },
  {
    "id": "airports-ourairports",
    "agency": "OurAirports",
    "title": "OurAirports airport database（巴西主要場座標）",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://ourairports.com/",
    "license": "public domain（資料庫聲明）",
    "covers": "主要國際機場座標；旅客量待補。",
    "fields": []
  },
  {
    "id": "ne-roads-rails",
    "agency": "Natural Earth",
    "title": "10m Roads / Railroads",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/",
    "license": "public domain",
    "covers": "公路只留主要幹道；鐵路 scalerank≤6。已簡化，非官方測線。",
    "fields": []
  },
  {
    "id": "ne-land-relief",
    "agency": "Natural Earth",
    "title": "10m Land + 50m Shaded Relief",
    "year": "2022",
    "dataYear": 2022,
    "published": "2022",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://www.naturalearthdata.com/",
    "license": "public domain",
    "covers": "contextLand 與陰影底圖。",
    "fields": []
  },
  {
    "id": "flag-brazil",
    "agency": "Wikimedia Commons",
    "title": "Flag of Brazil.svg",
    "year": "2026",
    "dataYear": 2026,
    "published": "2026",
    "accessed": "2026-12-07",
    "cadence": "irregular",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Brazil.svg",
    "license": "Public domain",
    "covers": "全國摘要國旗。",
    "fields": []
  }
];
