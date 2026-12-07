/* 出處清單。每個數字都要對得上這裡的機關、表名、年份與連結。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = [
  {
    "id": "geom-dosm",
    "agency": "馬來西亞統計局（DOSM）",
    "title": "data-open 州界 GeoJSON（administrative_1_state.geojson）",
    "year": "公開檔",
    "href": "https://github.com/dosm-malaysia/data-open/tree/main/datasets/geodata",
    "license": "Department of Statistics Malaysia Open Data License（可複製、改編與商業使用，須遵守該授權限制，不得暗示官方背書）",
    "covers": "16 個州／聯邦直轄區行政區界。id 用 DOSM code_state／ISO 3166-2:MY（01–16）。已簡化約 0.002°。官方界檔沒有的海上礁嶼本圖不畫。",
    "date": "2026-12-04 下載"
  },
  {
    "id": "gdp-state-2025",
    "agency": "馬來西亞統計局（DOSM）",
    "title": "Gross Domestic Product (GDP) by State, 2025",
    "year": "2025（初步數 p；2024 為估計 e）",
    "href": "https://www.dosm.gov.my/site/downloadrelease?id=gross-domestic-product-gdp-by-state-2025&lang=English",
    "file": "https://www.dosm.gov.my/uploads/release-content/file_20260701133631.pdf",
    "date": "2026-07-01",
    "covers": "表 A7 不變價（2015 年價）州別 GDP、表 A18 2025 年經濟活動、表 A22 當期價、表 A23 人均 GDP（當期價）。遵循 SNA 2008。符號 a＝增加價值少於 500 萬令吉；p＝初步；e＝估計。第 17 項 Supra 不是州，全國總額含此項。",
    "note": "OpenDOSM gdp_state_real_supply.csv 可核對到小數，本圖金額用刊上的百萬令吉整數。"
  },
  {
    "id": "pop-state-2026",
    "agency": "馬來西亞統計局（DOSM）／OpenDOSM",
    "title": "Population Table: States",
    "year": "2026 年中估計",
    "href": "https://open.dosm.gov.my/data-catalogue/population_state",
    "file": "https://storage.dosm.gov.my/population/population_state.csv",
    "covers": "州別年中人口。普查年為調整後普查數，其餘為隊列要素法年中估計。資料以 YYYY-01-01 標年。"
  },
  {
    "id": "pop-my-2026",
    "agency": "馬來西亞統計局（DOSM）／OpenDOSM",
    "title": "Population Table: Malaysia",
    "year": "2026 年中估計",
    "href": "https://open.dosm.gov.my/data-catalogue/population_malaysia",
    "file": "https://storage.dosm.gov.my/population/population_malaysia.csv",
    "covers": "全國人口官方欄 34,389.4 千人（兩性、全體年齡與族裔合計）。"
  },
  {
    "id": "area-2025",
    "agency": "測量及測繪局（JUPEM）、沙巴土地測量局、砂拉越土地測量局；刊於 DOSM",
    "title": "Kompendium Perangkaan Alam Sekitar 2025 表 1.13 州與縣土地面積",
    "year": "2025",
    "href": "https://www.dosm.gov.my/uploads/release-content/file_20260330124122.pdf",
    "covers": "16 個州／直轄區土地面積（km²）。全國用 16 區官方數加總（刊上未另給總列）。"
  },
  {
    "id": "lfs-2025",
    "agency": "馬來西亞統計局（DOSM）／OpenDOSM",
    "title": "Annual Principal Labour Force Statistics by State & Sex；全國年報",
    "year": "2025",
    "href": "https://open.dosm.gov.my/data-catalogue/lfs_state_sex",
    "file": "https://storage.dosm.gov.my/labour/lfs_state_sex.csv",
    "covers": "州別年平均失業率（兩性）。全國見 https://storage.dosm.gov.my/labour/lfs_year.csv，2025 年 3.0%。"
  },
  {
    "id": "tfr-2025",
    "agency": "馬來西亞統計局（DOSM）／OpenDOSM",
    "title": "TFR and ASFR by State；全國 TFR and ASFR",
    "year": "2025",
    "href": "https://open.dosm.gov.my/data-catalogue/fertility_state",
    "file": "https://storage.dosm.gov.my/demography/fertility_state.csv",
    "covers": "州別與全國總和生育率（資料集為一位小數）。全國見 fertility.csv。"
  },
  {
    "id": "crops-2024",
    "agency": "農業及糧食安全部、農業局、馬來西亞統計局（OpenDOSM）",
    "title": "Crop Area and Production by State",
    "year": "2024",
    "href": "https://open.dosm.gov.my/data-catalogue/crops_state",
    "file": "https://storage.data.gov.my/agriculture/crops_state.csv",
    "covers": "稻米產量與種植面積。全國用 Malaysia 列。布城不在表內。此資料集的 industrial_crops 不是油棕（面積規模小得多）。油棕種植面積改用棕油局 2025 年 12 月州表，見來源 palm-area-2025。此表加總不能充當耕地存量。"
  },
  {
    "id": "sna-2025",
    "agency": "馬來西亞統計局（DOSM）／OpenDOSM",
    "title": "Annual Nominal GDP & GNI；Annual Real GDP & GNI",
    "year": "2025",
    "href": "https://open.dosm.gov.my/data-catalogue/gdp_gni_annual_nominal",
    "file": "https://storage.dosm.gov.my/gdp/gdp_gni_annual_nominal.csv",
    "covers": "國民帳戶名目與不變價 GDP／GNI 及人均。與州別 GDP 全國總額不是同一套。實質數列見 gdp_gni_annual_real.csv。"
  },
  {
    "id": "trade-2025",
    "agency": "馬來西亞統計局（DOSM）／OpenDOSM",
    "title": "Headline Monthly Trade in Goods",
    "year": "2025 曆年（12 個月加總）",
    "href": "https://open.dosm.gov.my/data-catalogue/trade_headline",
    "file": "https://storage.dosm.gov.my/trade/trade_headline.csv",
    "covers": "商品出口、進口、總貿易與順差。不含服務貿易。"
  },
  {
    "id": "mot-ports-2025",
    "agency": "馬來西亞交通部（MOT）；港口當局與海事部",
    "title": "Statistik Pengangkutan Malaysia 2025 表 3.2 各港貨運量（按種類）",
    "year": "2025",
    "href": "https://www.mot.gov.my/my/Statistik%20Tahunan%20Pengangkutan/STATISTIK%20PENGANGKUTAN%20MALAYSIA%202025.pdf",
    "covers": "15 列港口（含沙巴合計）之全年合計，單位千運費噸。全國總計 605,441 千運費噸；15 列加總 605,443，差 2 千運費噸為刊上進位。",
    "date": "年報檔標示 2026-08-19 製作"
  },
  {
    "id": "mot-airports-2025",
    "agency": "馬來西亞交通部（MOT）；MAHB、士乃機場公司",
    "title": "Statistik Pengangkutan Malaysia 2025 表 4.5 各機場旅客",
    "year": "2025",
    "href": "https://www.mot.gov.my/my/Statistik%20Tahunan%20Pengangkutan/STATISTIK%20PENGANGKUTAN%20MALAYSIA%202025.pdf",
    "covers": "各場總人次（含過境）。吉隆坡國際機場為第一、第二航站加總。"
  },
  {
    "id": "locode",
    "agency": "UNECE",
    "title": "UN/LOCODE（馬來西亞）",
    "year": "code-list 公開檔",
    "href": "https://unece.org/trade/cefact/unlocode-code-list-html",
    "covers": "港口座標優先用此。格式為度分（例如 0300N 10124E），精度約 1 分。部分港碼沒有座標。"
  },
  {
    "id": "ne-ports",
    "agency": "Natural Earth",
    "title": "10m Ports（公有領域）",
    "year": "Natural Earth 向量",
    "href": "https://www.naturalearthdata.com/",
    "covers": "UN/LOCODE 無座標時的備援點位（波德申、甘馬挽、美里、以及丹絨布魯阿斯改用「Malacca」約位）。不是官方碼頭樁。"
  },
  {
    "id": "ourairports",
    "agency": "OurAirports",
    "title": "airports.csv",
    "year": "2026-12-04 下載",
    "href": "https://davidmegginson.github.io/ourairports-data/airports.csv",
    "covers": "民航機場座標（不是 AIP 參考點）。"
  },
  {
    "id": "osm-transport",
    "agency": "OpenStreetMap 貢獻者",
    "title": "openstreetmap.fr 的 malaysia.osm.pbf",
    "year": "檔案標示 2026-12-03",
    "license": "ODbL",
    "href": "https://download.openstreetmap.fr/extracts/asia/malaysia.osm.pbf",
    "covers": "highway=motorway、highway=trunk、railway=rail。已裁到本圖行政區外擴約 0.025° 並簡化。不畫地鐵、輕軌與興建中鐵路。"
  },
  {
    "id": "ne-land",
    "agency": "Natural Earth",
    "title": "10m Land, version 5.1.1",
    "year": "2022-05-09",
    "license": "public domain",
    "href": "https://www.naturalearthdata.com/downloads/10m-physical-vectors/",
    "covers": "相連／鄰近陸地示意（泰國、新加坡、文萊、印尼加里曼丹與蘇門答臘）。已扣除本圖行政區。不是鄰國政區，沒有鄰國統計。"
  },
  {
    "id": "ne-relief",
    "agency": "Natural Earth",
    "title": "50m Shaded Relief (SR_50M)",
    "year": "Natural Earth 柵格",
    "license": "public domain",
    "href": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
    "covers": "已裁到本圖投影窗。窗內可見鄰國地貌，那是底圖，不是把鄰國畫進本圖行政範圍。"
  },
  {
    "id": "flag-my",
    "agency": "Wikimedia Commons",
    "title": "Flag of Malaysia.svg（Jalur Gemilang）",
    "year": "2026-12-04 下載",
    "license": "Public domain",
    "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Malaysia.svg",
    "covers": "全國摘要旁的國旗。16 個州／直轄區未取得可清楚再利用的官方州徽／州旗，使用淺色字母板，不是盾形，也不是自繪假紋章。"
  }  ,
  {
    "id": "palm-area-2025",
    "agency": "馬來西亞棕油局（MPOB）",
    "title": "Oil Palm Planted Area 2025（截至 2025 年 12 月）",
    "year": "2025 年 12 月",
    "href": "https://bepi.mpob.gov.my/images/area/2025/Area_summary2025.pdf",
    "covers": "州別油棕種植面積（公頃，成熟＋未成熟）。全國官方 5,700,050 公頃。沒有吉隆坡、納閩、布城列。數字已四捨五入至整數公頃；半島小計與 11 州加總差 1 公頃。",
    "date": "2026-12-04 下載"
  },
  {
    "id": "agrofood-2024",
    "agency": "農業及糧食安全部（KPKM）政策與策略規劃組；農業局、統計局等",
    "title": "Agrofood Statistics 2024",
    "year": "2024（2025 年 11 月出版）",
    "href": "https://storage.data.gov.my/agriculture/pub/agrofood_2024.pdf",
    "covers": "表 5.2 全國主要糧食自給率：2024 年稻米 52.9%。詞彙定義 SSR＝產量÷［（產量＋進口）－出口］×100，為數量口徑。表 9.1 半島農業用地 2024 年 5,442,812.2 公頃（農業局），不是全國耕地、也不含東馬。",
    "date": "2026-12-04 下載"
  },
  {
    "id": "schools-ipta-2024",
    "agency": "教育部；OpenDOSM",
    "title": "Public Education Institutions by District",
    "year": "2024（資料年標 2024-01-01）",
    "href": "https://open.dosm.gov.my/data-catalogue/schools_district",
    "file": "https://storage.data.gov.my/education/schools_district.csv",
    "covers": "公立大學（IPTA）州別校數，全國 20 所。師訓學院、理工學院、社區學院在該資料集只有全國數，不用來拆州。"
  },
  {
    "id": "mls-hei-2024",
    "agency": "統計局《My Local Stats Malaysia 2024》；高等教育部、教育部",
    "title": "表 6.25 全國大專校院數；表 6.34 私立大專州別與層級",
    "year": "2024",
    "href": "https://www.dosm.gov.my/uploads/release-content/file_20260327143842.pdf",
    "covers": "表 6.25：2024 年全國 556 所（師訓 27、公立大學 20、理工 36、社區學院 92、私立 381）。表 6.34：私立大專州別共 381 所（大學 64、外國大學分校 11、大學學院 36、學院 270）。",
    "date": "2026-12-04 下載"
  }
];
