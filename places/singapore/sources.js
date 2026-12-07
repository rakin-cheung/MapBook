/* 出處一覽。每條都應能追溯到機關、表號或檔名、年份與網址。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = {
  "items": [
    {
      "id": "ura-mp25",
      "agency": "市區重建局",
      "title": "Master Plan 2025 Planning Area Boundary (No Sea)",
      "year": "2025-12（資料頁 Data from Dec 2025）",
      "href": "https://data.gov.sg/datasets/d_2cc750190544007400b2cfd5d7f53209/view",
      "license": "Singapore Open Data Licence version 1.0",
      "licenseHref": "https://data.gov.sg/open-data-licence",
      "note": "55 個規劃區，無海平面界。前瞻性指示範圍，未必與現況完全重合。2026-12-04 下載。"
    },
    {
      "id": "dos-pt2026",
      "agency": "統計處",
      "title": "Population Trends, 2026：2026 年年中總人口、居住人口與密度",
      "year": "2026-06",
      "href": "https://www.singstat.gov.sg/publication-resources/population-trends-2026",
      "note": "總人口 6,208,500；居住人口 4,231,500；公民 3,684,900；永久居民 546,600；非居民 1,977,000；密度 8,332 人/km²（依年中陸地面積）。"
    },
    {
      "id": "dos-pop-pa-2026",
      "agency": "統計處",
      "title": "Singapore Residents by Planning Area/Subzone, Single Year of Age and Sex, June 2026",
      "year": "2026-06",
      "href": "https://www.singstat.gov.sg/find-data/explore-data-themes/population/geographic-distribution/latest-news-data",
      "note": "規劃區依 Master Plan 2025。居住人口，四捨五入至十位。「-」為無或可忽略。資料自 2003 年起不含連續離開 12 個月或以上的居民。"
    },
    {
      "id": "dos-sna-2025",
      "agency": "統計處",
      "title": "國民經濟會計最新資料：2025 年名目與實質 GDP",
      "year": "2025",
      "href": "https://www.singstat.gov.sg/find-data/explore-data-themes/economy-prices/national-accounts/latest-news-data",
      "note": "當期市場價格 789,529.2 百萬新元（+3.1%）；2015 年連鎖 593,869.9 百萬新元（+5.0%）；人均 GDP 129,194 新元。同一頁未刊官方美元 GDP。"
    },
    {
      "id": "dos-trade-2025",
      "agency": "統計處",
      "title": "商品貿易最新資料：2025 年進出口",
      "year": "2025",
      "href": "https://www.singstat.gov.sg/find-data/explore-data-themes/trade-investment/merchandise-trade/latest-news-data",
      "note": "總貿易 1,397,706.7、出口 739,441.7、進口 658,265.0、差引 81,176.7（百萬新元）。同一頁未刊官方美元總額。"
    },
    {
      "id": "mom-lfs-2025",
      "agency": "人力部",
      "title": "勞動力調查：2025 年年平均失業率",
      "year": "2025",
      "href": "https://stats.mom.gov.sg/statistics/unemployment/",
      "note": "整體 2.0%、居民 2.8%、公民 3.0%。頁面 2026-11-26 更新。2026 年年平均尚未公布。"
    },
    {
      "id": "dos-tfr-2025",
      "agency": "統計處",
      "title": "Population Trends, 2026 合計生育率",
      "year": "2025",
      "href": "https://www.singstat.gov.sg/publication-resources/population-trends-2026",
      "note": "每名女子 0.87（2024 年 0.97）。2026 年該刊尚無此數列。"
    },
    {
      "id": "mpa-cargo-2025",
      "agency": "海事及港務管理局",
      "title": "Cargo Throughput Total, Annual Data（2025）",
      "year": "2025",
      "href": "https://data.gov.sg/datasets/d_8ab8d71a6bf44097889dd6a3b4258928/view",
      "note": "年貨運量 614,335.12（資料集單位與分項合計一致，為千公噸量級）。"
    },
    {
      "id": "mpa-teu-2025",
      "agency": "海事及港務管理局",
      "title": "2025 年港口表現新聞稿：貨櫃與船舶抵港",
      "year": "2025",
      "href": "https://www.mpa.gov.sg/media-centre/details/singapore-posts-record-port-performance-in-2025-and-develops-future-readiness-through-industry-collaborations-for-2026",
      "note": "2026-01-13 公布。貨櫃 44.66 百萬 TEU（+8.6%）；船舶抵港 3.22 十億總噸；燃油銷售 56.77 百萬公噸。"
    },
    {
      "id": "ourairports",
      "agency": "OurAirports",
      "title": "WSSS（樟宜）、WSSL（實里達）座標",
      "year": "下載 2026-12-04",
      "href": "https://davidmegginson.github.io/ourairports-data/airports.csv",
      "note": "不是 AIP 參考點的官方替代聲明。旅客與貨運見樟宜機場集團 2025 年曆年回顧。"
    },
    {
      "id": "ne-land",
      "agency": "Natural Earth",
      "title": "10m Land, version 5.1.1",
      "year": "2022-05-09",
      "href": "https://www.naturalearthdata.com/downloads/10m-physical-vectors/",
      "license": "public domain",
      "note": "相連／鄰近陸地示意；已扣除本圖規劃區。"
    },
    {
      "id": "ura-mp25-rail",
      "agency": "市區重建局",
      "title": "Master Plan 2025 Rail Line Layer",
      "year": "2025-12（檔內更新欄 2025-12-29）",
      "href": "https://data.gov.sg/datasets/d_1c6365f0cad13a77bd79bdbb499131bf/view",
      "license": "Singapore Open Data Licence version 1.0",
      "note": "RAIL_TYPE 為 MRT、LRT、RAILWAY。地鐵與輕軌同一開關。已簡化。沒有官方路線專名欄。"
    },
    {
      "id": "sla-national-map-line",
      "agency": "新加坡土地管理局",
      "title": "National Map Line",
      "year": "下載 2026-12-04",
      "href": "https://data.gov.sg/datasets/d_10480c0b59e65663dfae1028ff4aa8bb/view",
      "license": "Singapore Open Data Licence version 1.0",
      "note": "取 Expressway 與 Major_Road。不含匝道、等高線與國際邊界。已簡化並裁到主島與近岸範圍。"
    },
    {
      "id": "sfa-sgfs-2025",
      "agency": "新加坡食品局",
      "title": "Singapore Food Statistics 2025（新聞稿）",
      "year": "2025 年數據；2026-05-08 發布",
      "href": "https://www.sfa.gov.sg/news-publications/newsroom/singapore-food-statistics-2025",
      "note": "進口超過九成糧食；本地約供應纖維消費 8%、蛋白質消費 25%。沒有全國耕地公頃總數。"
    },
    {
      "id": "sfa-sgfs-2024",
      "agency": "新加坡食品局",
      "title": "Singapore Food Statistics 2024",
      "year": 2024,
      "href": "https://www.sfa.gov.sg/docs/default-source/publication/sg-food-statistics/singapore-food-statistics-2024.pdf",
      "note": "2024 年本地蛋、蔬菜、海產約佔消費 34%、3%、6%。與 2025 年纖維／蛋白質口徑不同。"
    },
    {
      "id": "cag-2025-yir",
      "agency": "樟宜機場集團",
      "title": "Changi Airport handled record traffic of close to 70 million passengers in 2025；2025 Year in Review",
      "year": 2025,
      "href": "https://www.changiairport.com/en/corporate/our-media-hub/newsroom/2026/2025-operating-indicators.html",
      "note": "曆年：旅客 69.98 百萬人次、飛機起降 374,000 架次、航空貨運 2.08 百萬公噸。未公布實里達旅客。"
    },
    {
      "id": "mpa-terminals",
      "agency": "海事及港務管理局",
      "title": "Port infrastructure: Terminals",
      "year": "頁面 2026-12-04 讀取",
      "href": "https://www.mpa.gov.sg/port-marine-ops/operations/port-infrastructure/terminals",
      "note": "具名貨櫃、大宗貨物、渡輪與郵輪碼頭名單。"
    },
    {
      "id": "mpa-spi-2026",
      "agency": "海事及港務管理局水道測量處",
      "title": "Singapore Port Information 2026",
      "year": "更新至 2026-05-01",
      "href": "https://file.go.gov.sg/spi2026may1.pdf",
      "note": "公布具名碼頭位置（度與小數分）。圖上港點用這些公開刊物座標，不是另取的官方碼頭測量圖，也不分攤全港貨物。"
    },
    {
      "id": "osm-ppft",
      "agency": "OpenStreetMap",
      "title": "Pasir Panjang Ferry Terminal（node 1860087733）",
      "year": "Nominatim 2026-12-04 查詢",
      "href": "https://www.openstreetmap.org/node/1860087733",
      "license": "ODbL，須標示 © OpenStreetMap contributors",
      "note": "SPI 43.3 節標題重複了區域渡輪碼頭座標，故此點改用公開地圖上的具名渡輪碼頭位置。"
    },
    {
      "id": "flag-sg",
      "agency": "Wikimedia Commons",
      "title": "Flag of Singapore.svg",
      "license": "Public domain",
      "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Singapore.svg",
      "note": "由公共資訊構成、無原創作者權。2026-12-04 下載。不用非正式紋章冒充國徽。"
    }
  ]
};
