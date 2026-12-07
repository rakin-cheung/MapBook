/* 來源清單。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.sources = {
  "items": [
    {
      "title": "2024年地區所得（暫定）",
      "site": "國家數據處",
      "date": "2025-12-23",
      "href": "https://mods.go.kr/board.es?act=view&bid=243&list_no=442567&mid=a10301130300",
      "covers": "市道 GRDP 與五部門產業占比"
    },
    {
      "title": "市道別經濟活動別地區內總生產 DT_1C91",
      "site": "KOSIS",
      "href": "https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1C91",
      "covers": "同一套地區所得表號"
    },
    {
      "title": "港灣別貨運量現況",
      "site": "麗水地方海洋水產廳",
      "href": "https://yeosu.mof.go.kr/ko/page.do?menuIdx=3842",
      "covers": "2024 年各港貨運量（千R/T）"
    },
    {
      "title": "全國港灣貨運量",
      "site": "e-나라지표",
      "href": "https://www.index.go.kr/unity/potal/main/EachDtlPageDetail.do?idx_cd=1265",
      "covers": "2024 年全國貿易港 1,585,647 千R/T"
    },
    {
      "title": "2024年全國港灣貨櫃 3,173 萬TEU",
      "site": "海洋水產部",
      "date": "2025-01-23",
      "href": "https://www.mof.go.kr/doc/ko/selectDoc.do?bbsSeq=10&docSeq=60146",
      "covers": "釜山、仁川、光陽貨櫃量"
    },
    {
      "title": "2025 礦業·礦產物統計年報",
      "site": "KIGAM",
      "href": "https://www.kigam.re.kr/gallery.es?bid=0026&list_no=5533&mid=a30203000000",
      "covers": "2024 年礦產產量、進口與依賴度"
    },
    {
      "title": "2024年稻米產量調查結果",
      "site": "國家數據處 / 政策簡報",
      "href": "https://www.korea.kr/archive/expDocView.do?docId=41146",
      "covers": "2024 年市道稻米產量"
    },
    {
      "title": "2024年漁業生產動向調查結果（暫定）",
      "site": "國家數據處",
      "covers": "不含遠洋的國內漁業產量；統計表「市·道別生產動向」含近海、海面養殖、內水面分項（噸、百萬韓元）。摘要未刊市道別魚種。",
      "date": "2025-02-21",
      "href": "https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1EW0004",
      "hrefNote": "KOSIS 漁業生產動向調查相關表；報道本身為國家數據處 2025-02-21《2024년 어업생산동향조사 결과(잠정)》。"
    },
    {
      "title": "2024 能源統計年報",
      "site": "KEEI",
      "href": "https://kesis.keei.re.kr/board.es?act=view&bid=0014&list_no=2433&mid=a10301020000",
      "covers": "2023 年能源進口依賴度與原油供需"
    },
    {
      "title": "UN/LOCODE（韓國）",
      "site": "UNECE",
      "href": "https://service.unece.org/trade/locode/kr.htm",
      "covers": "港口經緯（度分）"
    },
    {
      "title": "2018 年市道行政區 GeoJSON",
      "site": "southkorea-maps / 統計廳",
      "href": "https://github.com/southkorea/southkorea-maps",
      "covers": "區域界線，已簡化"
    },
    {
      "title": "50m Shaded Relief (SR_50M)",
      "site": "Natural Earth",
      "href": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/",
      "covers": "淡陰影地形底圖，公共領域，已裁切對齊投影"
    },
    {
      "title": "AWS Terrain Tiles（Mapzen terrarium 高程圖磚）",
      "site": "Amazon Web Services Open Data／Mapzen；底層含 SRTM（NASA）、ETOPO1（NOAA）等公開 DEM",
      "date": "2026-12-02 下載",
      "href": "https://registry.opendata.aws/terrain-tiles/",
      "covers": "「山地範圍」多層外框與疊色（places/korea/contours.js）。zoom 8 圖磚（約 600 m／像素），平均重採樣到 0.02° 格網，高斯平滑約 2.7 km，取 250／500／750／1,000 m（間距 250 m）並丟掉過短小圈。刻意平滑，只表示高低，不是精確等高線。授權與出處標示見 https://github.com/tilezen/joerd/blob/master/docs/attribution.md 。"
    },
    {
      "title": "2024년 수산식품 수출 실적 30억 불 돌파",
      "site": "海洋水產部",
      "date": "2025-01-16",
      "href": "https://www.mof.go.kr/doc/ko/selectDoc.do?bbsSeq=10&docSeq=60031&menuSeq=971",
      "covers": "2024 年全國水產食品出口 30.3 億美元；紫菜（金）9.97 億美元、鮪魚 5.89 億美元。這是全國出口，不是市道出口。"
    },
    {
      "title": "시도/산업분류별 출하액,생산액,부가가치 및 주요생산비(10명 이상)",
      "site": "KOSIS / 國家數據處 礦業·製造調查",
      "tableId": "DT_1FS1104",
      "year": 2024,
      "date": "2026-03-03",
      "href": "https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1FS1104",
      "covers": "2024 年從業員 10 名以上事業體，市道×中分類出貨額、生產額、附加價值與事業體數。細分類（半導體 C261、船舶及遊艇建造 C311 等）僅有全國合計。"
    },
    {
      "title": "제6차 공항개발 종합계획 (2021～2025년)",
      "site": "國土交通部",
      "date": "2021-09",
      "href": "https://www.airportal.go.kr/file/htmlOpen/upload/library/%EC%A0%9C6%EC%B0%A8_%EA%B3%B5%ED%95%AD%EA%B0%9C%EB%B0%9C_%EC%A2%85%ED%95%A9%EA%B3%84%ED%9A%8D%20%282021-2025%29_202511141310291763093429170.pdf",
      "covers": "當時全國營運中民航機場 15 座：國際 8（仁川、金浦、金海、濟州、大邱、清州、務安、襄陽）、國內 7（光州、蔚山、麗水、浦項、群山、泗川、原州）；並區分民間與民軍兼用"
    },
    {
      "title": "OurAirports airports.csv",
      "site": "OurAirports",
      "date": "2026-12-01",
      "href": "https://davidmegginson.github.io/ourairports-data/airports.csv",
      "covers": "15 座民航機場的經緯與 IATA／ICAO"
    },
    {
      "title": "인천공항, 2024년 국제선 여객실적 역대 최다기록 달성",
      "site": "仁川國際空港公社",
      "date": "2025-01-16",
      "href": "https://www.airport.kr/bbs/co_ko/84/138531/artclView.do",
      "covers": "2024 年仁川總旅客 71,156,947 人（含國內線），國際線 70,669,246 人。其餘機場全年旅客量本圖未轉載。"
    },
    {
      "title": "OpenStreetMap 韓國高速公路",
      "site": "OpenStreetMap / Overpass API",
      "date": "2026-05-31",
      "href": "https://www.openstreetmap.org/",
      "covers": "highway=motorway，範圍為 ISO3166-1=KR。授權 ODbL。已簡化後用於高速公路層。"
    },
    {
      "title": "Railways of South Korea (hotosm_kor_railways)",
      "site": "HOTOSM / HDX，源資料為 OpenStreetMap",
      "date": "2026-11-03",
      "href": "https://data.humdata.org/dataset/hotosm_kor_railways",
      "covers": "具名 railway=rail 線位。授權 ODbL。高鐵依官方高速線名稱分類。"
    },
    {
      "title": "Roads of South Korea (hotosm_kor_roads)",
      "site": "HOTOSM / HDX，源資料為 OpenStreetMap",
      "date": "2026-11-03",
      "href": "https://data.humdata.org/dataset/hotosm_kor_roads",
      "covers": "highway=trunk 作為國道（韓國 OSM 慣例）。該匯出沒有 ref／network 欄。授權 ODbL。"
    },
    {
      "title": "2025 農林畜產食品統計年報：2024 糧穀年度全體糧穀供需實績（暫定）",
      "site": "農林畜產食品部 糧穀政策官室",
      "date": "2025-12-23",
      "href": "https://www.mafra.go.kr/bbs/home/789/576211/artclView.do",
      "covers": "2024 糧穀年度（2023-11-01～2024-10-31，暫定）糧食自給率 47.9%、含飼料穀物自給率 21.6%；食糧自給度：稻米 96.0%、小麥 1.5%、玉米 4.3%、大豆 37.4%。穀物自給度：小麥 0.8%、玉米 0.8%、大豆 10.8%，稻米欄為「—」。2023 年確定值亦載於同一年報。"
    },
    {
      "title": "2025年地方自治團體行政區域及人口現況（2024.12.31.基準）",
      "site": "行政安全部",
      "date": "2025-07-08",
      "href": "https://www.mois.go.kr/frt/bbs/type001/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000055&nttId=118777",
      "covers": "2024.12.31 住民登錄人口與行政區域面積。全國 51,217,221 人、100,503 km²。用於人口密度與每人稻米產量分母。"
    },
    {
      "title": "2024年災害年報（自然災害）",
      "site": "行政安全部",
      "date": "2025-12-26",
      "href": "https://www.mois.go.kr/frt/bbs/type001/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000014&nttId=122722",
      "covers": "表 4-2.2 近 10 年（2015–2024）市道別財產被害（가為 2024 年換算價）；表 4-2.11 近 10 年全國人命被害；表 34／46 為 2024 年市道財產被害與死亡·失蹤（含中暑）。"
    },
    {
      "title": "9.12 地震（慶州）",
      "site": "氣象廳 天氣누리",
      "href": "https://www.weather.go.kr/w/earthquake/archive/major-eqk/912.do",
      "covers": "2016-09-12 20:32:54 KST 本震，慶北慶州市南南西 8.7 km（35.7610°N, 129.1878°E，震源深度約 15 km），規模 5.8，最大震度 Ⅵ。氣象廳開始地震通報業務（1978）以來最大規模。"
    },
    {
      "title": "浦項地震",
      "site": "氣象廳 天氣누리",
      "href": "https://www.weather.go.kr/w/earthquake/archive/major-eqk/pohang.do",
      "covers": "2017-11-15 14:29:31 KST 本震，慶北浦項市北區北方 8 km（36.11°N, 129.37°E，震源深度約 7 km），規模 5.4，最大震度 Ⅵ。"
    },
    {
      "title": "第21屆總統選舉 開票進行情況（市道）",
      "site": "中央選舉管理委員會 選舉統計系統",
      "date": "2025-06-03",
      "href": "http://info.nec.go.kr/electioninfo/electionInfo_report.xhtml?electionId=0020250603&requestURI=%2Felectioninfo%2F0020250603%2Fvc%2Fvccp09.jsp&secondMenuId=VCCP09&statementId=VCCP09_%231&cityCode=0&electionCode=1",
      "covers": "2025-06-03 第21屆總統選舉市道別有效票得票數與得票率（小數第三位捨去）。全國：李在明 49.42%，金文洙 41.15%，李俊錫 8.34%。"
    },
    {
      "title": "第22屆國會議員選舉總覽",
      "site": "中央選舉管理委員會",
      "date": "2024-12-06",
      "href": "https://nec.go.kr/site/nec/ex/bbs/View.do?bcIdx=264681&cbIdx=1129",
      "covers": "2024-04-10 第22屆國會選舉。本圖市道地域區席次及全國比例代表得票率引自該總覽與選舉統計系統。"
    },
    {
      "title": "2024年國內石油供需統計",
      "site": "韓國石油公社 PetroNet",
      "date": "2025-06-27",
      "href": "https://www.petronet.co.kr/",
      "hrefNote": "公社於 2025-06-27 確定並在 PetroNet 公布。國家別進口量亦見公共數據門戶「韓國石油公社_國內原油進口_國家別」。占比數字與聯合新聞 2025-06-27、이데일리 2025-06-29 對該公布的轉述一致（沙烏地 32.2%、美國 16.4%、阿聯 13.7%、伊拉克 9.4%、科威特 7.8%；中東 71.5%、美洲 21.6%；進口 10.3 億桶）。",
      "covers": "2024 年原油進口來源國與地區占比。"
    },
    {
      "title": "韓國石油公社_國內原油進口_國家別_20241231",
      "site": "公共數據門戶 / 韓國石油公社",
      "date": "2025-08-04",
      "href": "https://www.data.go.kr/data/15054606/fileData.do",
      "covers": "國家別原油進口量與金額的官方檔案資料（至 2024-12-31）。"
    },
    {
      "title": "山林面積與林木蓄積",
      "site": "e-나라지표 / 森林廳《山林基本統計》",
      "href": "https://www.index.go.kr/unity/potal/main/EachDtlPageDetail.do?idx_cd=1300",
      "covers": "2020 年末全國山林比率 62.7%；江原 81.2%、慶北 70.1%、蔚山 64%、首爾 25.3%。國土面積依國土交通部《地籍統計年報》2021。"
    },
    {
      "title": "2020年對歧視的國民認識調查",
      "site": "國家人權委員會（Realmeter 執行）",
      "date": "2020-06-24",
      "href": "https://www.humanrights.go.kr/base/board/read?boardManagementNo=17&boardNo=7605612&menuNo=115",
      "covers": "官方委託的歧視認識調查，問卷含「歧視事由」等項目。本圖只用它說明「出身地區」屬於可被官方調查列入的歧視範疇，不從二手報道轉引未經核對的百分比。"
    },
    {
      "title": "大學 市道別 學校數（1980–2026）／專科大學 市道別 學校數（1979–2026）",
      "site": "韓國教育開發院 教育統計服務（KESS）《教育統計年報》時計列",
      "date": "2026-09-03",
      "href": "https://kess.kedi.re.kr/kessTheme/timeStats?itemCode=03&menuId=m_02_03_02",
      "hrefNote": "時計列打包檔「06 시계열 일반대학(1965-2026).zip」「05 시계열 전문대학(1979-2026).zip」由同一頁下載；檔內工作表為「學校數_市道別」。基準日依教育統計上半期調查為每年 4 月 1 日。",
      "covers": "2026 年一般大學全國 188 所（國立 33、公立 1、私立 154），17 市道加總相符，世宗 2 所。專科大學全國 126 所（國立 1、公立 3、私立 122），世宗 1 所。不含大學院學校數（大學院大學與大學附設大學院合計，不可與大學數合併）。"
    },
    {
      "title": "2024年國民帳戶（確定）及2025年國民帳戶（暫定）",
      "site": "韓國銀行",
      "date": "2026-06-09",
      "href": "https://www.bok.or.kr/portal/bbs/B0000501/view.do?menuNo=201264&nttId=10098382",
      "covers": "名目 GDP：2024 年確定 2,564,204.2 十億韓元、官方美元 18,799 億美元；2025 年暫定 2,676,674.8 十億韓元、18,820 億美元。1 人當 GNI：2024 年 50,272 千韓元／36,857 美元；2025 年暫定 52,570 千韓元／36,963 美元。美元數列為韓國銀行公布，非本圖代兌。與統計廳地區所得 GRDP 不是同一套帳戶。"
    },
    {
      "title": "2025年12月月間進出口現況〔確定值〕",
      "site": "關稅廳",
      "date": "2026-01-15",
      "href": "https://www.customs.go.kr/kcs/na/ntt/selectNttInfo.do?bbsId=1362&mi=2891&nttSn=10153743&nttSnUrl=43fb60832c401f08c74cbb688a890352",
      "covers": "通關基準商品貿易確定值（百萬美元）：2025 年出口 709,407、進口 631,751、貿易收支 77,656。表內 2024 年比較欄為出口 683,609、進口 631,767、收支 51,842。"
    },
    {
      "title": "2026年9月國際收支（暫定）",
      "site": "韓國銀行",
      "date": "2026-11-05",
      "href": "https://www.bok.or.kr/portal/bbs/B0000501/view.do?menuNo=201264&nttId=11066294",
      "covers": "國際收支官方美元（百萬美元）。2025 年暫定：經常收支 123,053.8，商品出口 718,942.5、進口 580,869.3，商品收支 138,073.2，服務收支 −34,519.4。2024 年：經常收支 99,973.5，商品出口 703,974.8、進口 593,064.8，服務收支 −29,428.4。本表未分列服務輸出入總額。"
    },
    {
      "title": "2025年12月及年間雇用動向",
      "site": "國家數據處 經濟活動人口調查",
      "date": "2026-01-14",
      "href": "https://mods.go.kr/board.es?act=view&bid=210&list_no=443017&mid=a10301010000",
      "covers": "2025 年年間失業率 2.8%（與 2024 年相同）。失業者 83.0 萬人，經濟活動人口 2,959.89 萬人。失業率＝失業者÷經濟活動人口×100，15 歲以上。附件統計表的市道表為 2025 年 12 月單月，市道年間失業率本圖待補。"
    },
    {
      "title": "2025年出生統計",
      "site": "國家數據處 人口動向調查",
      "date": "2026-08-26",
      "href": "https://www.mods.go.kr/board.es?act=view&bid=204&list_no=446625&mid=a10301010000",
      "covers": "2025 年合計生育率確定值全國 0.80 人（2024 年 0.75 人）。表 23 含 17 市道（含世宗 1.06、全南 1.09、首爾 0.63）。"
    },
    {
      "title": "2025年耕地面積調查結果",
      "site": "國家數據處 農業面積調查",
      "date": "2026-02-27",
      "href": "https://mods.go.kr/board.es?act=view&bid=229&list_no=443769&mid=a10301080800",
      "covers": "2025 年全國耕地 1,499,911 ha（水稻田 755,952、旱田 743,959）。統計表「2. 市道別耕地面積」含 17 市道（含世宗 6,737 ha）。市道加總與全國因四捨五入相差 3 ha。"
    },
    {
      "title": "全國國徽與 17 市道官方市徽／道徽",
      "site": "Wikimedia Commons（轉載韓國中央與地方自治團體官方象徵）",
      "date": "2026-12-02 下載",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_South_Korea.svg",
      "covers": "本圖右側盾徽改用本地圖檔，見 places/korea/assets/crests/。全國摘要用大韓民國國徽（File:Emblem of South Korea.svg，來源行政安全部，授權 Public domain／PD-South Korea-exempt）。17 市道皆有現用官方徽：首爾、釜山（2023 年起）、大邱、仁川、光州、大田、蔚山、世宗、京畿（2021 年條例）、江原特別自治道、忠北（2023 年條例）、忠南、全北特別自治道、全南、慶北、慶南、濟州。除慶南為 PNG 且標 CC0 1.0 外，其餘為 SVG，授權為 Public domain（PD-KoreaGov，著作權法 第24條之2，使用時須標明出處）。逐檔 Commons 網址、授權與下載日見該目錄 ATTRIBUTION.md。本圖不為沙烏地、美國、阿聯、伊拉克、科威特等原材料來源國另補盾徽。"
    },
    {
      "title": "Natural Earth 10m Land, version 5.1.1",
      "site": "Natural Earth",
      "date": "2022-05-09",
      "href": "https://www.naturalearthdata.com/downloads/10m-physical-vectors/",
      "covers": "半島向北相連陸地的示意多邊形（公有領域）。裁到略大於本圖圖幅的範圍後扣除韓國行政區；不可選、不著色，沒有北韓或中國的統計數字。本圖 2026-12-02 下載並裁切。"
    }
  ]
};
