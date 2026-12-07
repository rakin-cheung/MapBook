/* 出處一覽。每條都應能追溯到機關、表號或檔名、年份與網址。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = {
  "items": [
    {
      "id": "kenmin-gdp",
      "agency": "內閣府經濟社會綜合研究所",
      "title": "縣民經濟計算 總括表 1. 縣內總生產（生產側、名目）令和5年度",
      "year": "2023年度",
      "unit": "百萬日圓",
      "href": "https://www.esri.cao.go.jp/jp/sna/data/data_list/kenmin/files/contents/main_2023.html",
      "note": "2008SNA、平成27年基準。全縣計是47都道府縣官方表加總，與國民經濟計算之全國GDP不是同一套帳戶。"
    },
    {
      "id": "kenmin-income",
      "agency": "內閣府經濟社會綜合研究所",
      "title": "縣民經濟計算 1人當縣民所得 令和5年度",
      "year": "2023年度",
      "unit": "千日圓",
      "href": "https://www.esri.cao.go.jp/jp/sna/data/data_list/kenmin/files/contents/main_2023.html"
    },
    {
      "id": "kenmin-industry",
      "agency": "內閣府經濟社會綜合研究所",
      "title": "縣民經濟計算 主要系列 經濟活動別 令和5年度",
      "year": "2023年度",
      "href": "https://www.esri.cao.go.jp/jp/sna/data/data_list/kenmin/files/contents/main_2023.html",
      "note": "行業占比以經濟活動別小計為100%，不是縣內總生產。礦業·製造＝礦業＋製造業。"
    },
    {
      "id": "juuki-pop",
      "agency": "總務省自治行政局",
      "title": "住民基本台帳人口 令和8年1月1日",
      "year": "2026-01-01",
      "unit": "人",
      "file": "001083787.xlsx",
      "note": "總計＝日本人＋外國人。"
    },
    {
      "id": "gsi-area",
      "agency": "國土地理院",
      "title": "令和8年全國都道府縣市區町村別面積調",
      "year": "2026-07-01",
      "unit": "km²",
      "note": "全國 377,973.68 km²，含本圖未畫出的北方領土、竹島與東京都遠隔諸島。北海道官方面積含北方領土，島根官方面積含竹島。"
    },
    {
      "id": "rice-r7",
      "agency": "農林水產省",
      "title": "作物統計 令和7年產水稻（主食用、生產者篩上米）",
      "year": "2025",
      "unit": "公噸",
      "note": "全國用官方全國欄 7,181,000 公噸；縣加總 7,181,417 公噸為四捨五入差。新篩不可與舊 1.70 mm 口徑直接比較。"
    },
    {
      "id": "food-ssr",
      "agency": "農林水產省大臣官房政策課食料安全保障室",
      "title": "令和6年度食料自給率",
      "year": "2024年度（概算）",
      "href": "https://www.maff.go.jp/j/press/kanbo/anpo/251010.html",
      "note": "卡路里基準 38%、生產額基準 64%、攝取熱量基準 46%。"
    },
    {
      "id": "mext-univ",
      "agency": "文部科學省",
      "title": "令和8年度學校基本調查 速報 大學校數",
      "year": "2026",
      "unit": "所",
      "note": "大學 816 所（國立85、公立104、私立627）。此表不含短期大學。"
    },
    {
      "id": "ports-r6",
      "agency": "國土交通省",
      "title": "令和6年港灣統計 第3表（1）噸數總數表（甲種）",
      "year": "2024",
      "unit": "公噸（一般＋自航）",
      "file": "001974129.xlsx",
      "note": "顯示規則：全部國際戰略／國際據點港，以及其他年合計 ≥ 1,000 萬公噸的甲種港。"
    },
    {
      "id": "airports-r7",
      "agency": "國土交通省",
      "title": "令和7年空港管理狀況調書",
      "year": "2025",
      "unit": "乘降客（人）",
      "href": "https://www.mlit.go.jp/koku/15_bf_000185.html",
      "note": "曆年合計。國際／國內依該年是否有國際線乘降客。"
    },
    {
      "id": "gsi-geom",
      "agency": "國土地理院",
      "title": "地球地圖日本 第2.1版 行政界（2015-01-01）",
      "year": "2015",
      "license": "見國土地理院地球地圖使用條款",
      "note": "市區町村界溶解為47都道府縣；已排除北方領土、竹島與東京都遠隔諸島幾何。"
    },
    {
      "id": "gsi-trans",
      "agency": "國土地理院",
      "title": "地球地圖日本 第2.2版 交通（港點、空港點、道路）",
      "year": "2016",
      "note": "喜入港另用國土地理院地名檢索 2026-12-03（130.5506, 31.3781）。空港座標不是 AIP 參考點。一般國道取 rtt=14。"
    },
    {
      "id": "mlit-n02",
      "agency": "國土交通省",
      "title": "國土數值資訊 鐵路 N02-25",
      "year": "2025",
      "note": "新幹線＝N02_002=1；另含 JR 在來線與第三部門普通鐵路。不畫地鐵、路面電車、單軌、新交通與公營／民營通勤鐵。"
    },
    {
      "id": "mlit-n06",
      "agency": "國土交通省",
      "title": "國土數值資訊 高速公路 N06-25",
      "year": "2025",
      "note": "僅營業中路線（N06_003=9999）。"
    },
    {
      "id": "election-51",
      "agency": "總務省",
      "title": "第51回眾議院議員總選舉 比例區得票",
      "year": "2026-02-08",
      "href": "https://www.soumu.go.jp/senkyo/senkyo_s/data/shugiin51/index.html",
      "note": "分母為官方合計（全國 57,259,957）。小選舉區席次本圖不採用。"
    },
    {
      "id": "relief",
      "agency": "Natural Earth",
      "title": "50m Shaded Relief（SR_50M）",
      "license": "public domain",
      "href": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
      "note": "已裁到本圖投影窗，並遮去窗內非日本陸地。"
    },
    {
      "id": "terrain",
      "agency": "AWS Terrain Tiles（Mapzen terrarium）",
      "title": "地形鑲嵌 zoom 8",
      "year": "2026-12-03",
      "href": "https://github.com/tilezen/joerd/blob/master/docs/use-service.md",
      "note": "平滑外框不是精確等高線。富士山官方標高 3,776 m，不以 DEM 峰值代替。"
    },
    {
      "id": "flag",
      "agency": "Wikimedia Commons",
      "title": "Flag of Japan.svg（日之丸）",
      "license": "Public domain",
      "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Japan.svg",
      "note": "不用天皇菊花紋或桐紋充當國徽。"
    },
    {
      "id": "sna-2024",
      "agency": "內閣府經濟社會綜合研究所",
      "title": "國民經濟計算 2024年度年次推計（2020年基準、2008SNA）名目 GDP（支出側）及國際比較",
      "year": "2024 曆年／2024 年度",
      "unit": "10億日圓；官方美元為 10億美元",
      "href": "https://www.esri.cao.go.jp/jp/sna/data/data_list/kakuhou/files/2024/2024_kaku_top.html",
      "note": "曆年名目 GDP（支出側）634,226 十億日圓（Excel 2024fcm1n_jp.xlsx）。官方國際比較（2025-12-23）曆年 4,186.9 十億美元、1人當 33,785 美元，註明匯率 151.5 日圓／美元。2024 年度第一次年次推計 642,414.7 十億日圓（2024ffm1n_jp.xlsx）。與縣民經濟計算不是同一套帳戶；美元不另換算。"
    },
    {
      "id": "trade-2025",
      "agency": "財務省",
      "title": "貿易統計 令和7年分（曆年）確定 輸出入額",
      "year": "2025",
      "unit": "百萬日圓（出口 FOB、進口 CIF）",
      "href": "https://www.customs.go.jp/toukei/shinbun/trade-st/2025/2025_117.pdf",
      "note": "2026-11-12 公布。出口 110,400,129、進口 113,574,273、差引 −3,174,144（百萬日圓）。該確定稿沒有同一稿的官方美元總額，不另換算。"
    },
    {
      "id": "farmland-r8",
      "agency": "農林水產省統計部",
      "title": "耕地及作付面積統計 令和8年7月15日現在（農地に関する統計）",
      "year": "2026-07-15",
      "unit": "ha",
      "href": "https://www.maff.go.jp/j/tokei/sihyo/data/10.html",
      "note": "全國耕地面積 421.0 萬ha（田 228.4、畑 192.6）。都道府縣別本版待補，不按人口分攤。"
    },
    {
      "id": "lfs-2025",
      "agency": "總務省統計局",
      "title": "勞動力調查 基本集計 2025年年平均（完全失業率）",
      "year": "2025",
      "unit": "%",
      "href": "https://www.stat.go.jp/data/roudou/sokuhou/nen/ft/",
      "note": "2026-01-30 公布。完全失業率 2.5%，完全失業者 176 萬人。對象為 15 歲以上。官方基本集計為全國與 11 地域，沒有 47 都道府縣年平均，不按人口分攤。另有 2025 年度平均 2.6%，本圖主列用曆年年平均。"
    },
    {
      "id": "tfr-2025",
      "agency": "厚生勞動省",
      "title": "令和7年人口動態統計確定數 第5表 合計特殊出生率",
      "year": "2025",
      "unit": "人",
      "href": "https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/kakutei25/",
      "note": "全國 1.14（過去最低；前一年 1.15）。47 都道府縣見第5表（07_hyoR07.xlsx）。"
    },
    {
      "id": "fdma-hakusho-r7",
      "agency": "消防廳",
      "title": "令和7年版消防白書 資料1-5-2 令和6年自然災害等都道府縣別被害狀況",
      "year": "2024（2025-04-01 現在）",
      "href": "https://www.fdma.go.jp/publication/hakusho/r7/items/r7_shiryou.pdf",
      "note": "全國死亡 627（其中災害相關 342）、行方不明 6、負傷 2,074，被害總額 1,973,766,239 千日圓。含暴風、豪雨、地震、津波等官方定義的自然災害。與氣象廳各次地震被害一覽口徑、截止日不同。"
    },
    {
      "id": "jma-hypocenters",
      "agency": "氣象廳",
      "title": "主要被害地震的官方震源與被害一覽",
      "year": "2011、2016、2024（被害截止日見各頁）",
      "href": "https://www.data.jma.go.jp/eqev/data/higai/higai1996-new.html",
      "note": "本圖標點僅用已核對度分的震源：2011-03-11 東北（專頁）、2024-01-01 能登本震（CMT 詳頁中的震源表，非矩心）、2016-04-14／16 熊本前震與本震（專頁）。不把尚未取得官方位經的事件標上地圖。"
    },
    {
      "id": "herp-longterm",
      "agency": "地震調查研究推進本部",
      "title": "海溝型地震及主要活斷層帶的長期評價",
      "year": "評價持續更新，本圖只引用框架、未入圖",
      "href": "https://www.jishin.go.jp/evaluation/long_term_evaluation/",
      "note": "官方長期評價涵蓋南海海槽、日本海溝等海溝型震源區，以及主要活斷層帶。本版未匯入其向量或確率地圖，故不手繪「地震帶」。"
    }
  ]
};
