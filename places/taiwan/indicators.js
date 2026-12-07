/* 區域清單與基本資料。引擎只畫這裡列出的區域。lon／lat 是標籤位置（部分由形心微調到平原或縣治附近，避免落在山區或與鄰縣重疊）。
   人口、面積、密度：內政部《人口統計年刊》114 年底。密度用年刊表十已公布整數，不是本圖重算後再四捨五入。
   就業者：主計總處《114 年人力資源調查統計》表 33，單位千人；占比為年報公布百分比。金門、連江不在「臺灣地區」範圍，為 null。
   稻米：農業部《114 年農業統計年報》糙米／稻穀／收穫面積；「—」以 riceZero 標示為零。
   大專校院：教育部《114 學年度各縣市大專校院概況統計》，依校本部所在地；連江縣官方為 0。
   農耕土地：農業部《114 年農業統計年報》農耕土地面積；連江縣為「—」。
   失業率：主計總處《114 年人力資源調查統計》表 26 年平均；金門、連江不在臺灣地區範圍，為 null。
   總和生育率：內政部戶政司 114 年縣市表（按發生日期），官方千分位加總改寫為「人」。
   全國 GDP 與貿易：主計總處 115-11-27 國民所得統計修正數（名目 GDP 官方新臺幣與折合美元並列）。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.indicators = {
  "year": 2025,
  "population": { "year": 2025, "date": "2025-12-31", "basis": "戶籍登記人口" },
  "employment": {
    "year": 2025,
    "unit": "千人",
    "basis": "人力資源調查就業者之行業，臺灣地區年平均，不含金門縣與連江縣",
    "nationalTotal": 11626,
    "nationalAgri": 486,
    "nationalInd": 4047,
    "nationalSvc": 7093,
    "nationalMfg": 2987,
    "nationalAgriPct": 4.18,
    "nationalIndPct": 34.81,
    "nationalSvcPct": 61.01,
    "nationalMfgPct": 25.7
  },
  "rice": {
    "year": 2025,
    "unit": "公噸",
    "basis": "糙米（含陸稻），一期作與二期作合計；同期全國稻穀 1,566,884 公噸、收穫面積 233,748 公頃",
    "nationalBrown": 1245257,
    "nationalPaddy": 1566884,
    "nationalHarvestHa": 233748
  },

  "universities": {
    "year": 2025,
    "academicYear": "114",
    "unit": "所",
    "basis": "大專校院校數，依校本部所在地計入縣市；含大學、獨立學院與專科學校。全國 139 所＝大學 121、獨立學院 6、專科學校 12。不含宗教研修學院、空中大學及進修學校",
    "nationalTotal": 139,
    "universities": 121,
    "colleges": 6,
    "juniorColleges": 12
  },
  "farmland": {
    "year": 2025,
    "unit": "公頃",
    "basis": "農耕土地：不論種植與否，可栽培作物之耕地，含耕作地與長期休閒地。靜態資料以 114 年 12 月 31 日為準。連江縣年報為「—」。22 縣市加總較全國欄少 1 公頃，全國用全國欄",
    "nationalTotal": 775201,
    "cropland": 722315,
    "longFallow": 52886,
    "shareOfLandPct": 21.42
  },
  "unemployment": {
    "year": 2025,
    "unit": "%",
    "basis": "失業率年平均，人力資源調查，臺灣地區，不含金門縣與連江縣",
    "nationalRate": 3.35,
    "nationalMale": 3.37,
    "nationalFemale": 3.33
  },
  "fertility": {
    "year": 2025,
    "unit": "人",
    "basis": "育齡婦女總生育率，按發生日期統計。官方縣市表以千分位年齡別生育率加總（總計欄 695），本圖改寫為 0.695 人，不是自行推算",
    "nationalTfr": 0.695,
    "nationalTfrOfficial": 695
  },
  "gdp": {
    "year": 2025,
    "status": "r",
    "basis": "名目國內生產毛額（當期價格）及官方折合美元；115 年 11 月 27 日發布之修正數。主計總處不編製縣市別 GDP",
    "nominalTwdMillion": 28824931,
    "nominalUsdMillion": 924172,
    "perCapitaTwd": 1234490,
    "perCapitaUsd": 39580,
    "realGrowthPct": 8.94,
    "gniTwdMillion": 29672043,
    "gniUsdMillion": 951332,
    "perCapitaGniTwd": 1270769,
    "perCapitaGniUsd": 40743
  },
  "trade": {
    "year": 2025,
    "status": "r",
    "basis": "商品及服務輸出入為國民所得統計（名目）；海關商品進出口為財政部關務統計（出口 FOB、進口 CIF）。兩套不是同一口徑，不把差額當作服務貿易。金額為官方數列，未自行代兌",
    "gsExportTwdMillion": 21184481,
    "gsImportTwdMillion": 15666957,
    "gsExportUsdMillion": 681673,
    "gsImportUsdMillion": 503223,
    "gsSurplusUsdMillion": 178450,
    "customsExportUsdMillion": 639962,
    "customsImportUsdMillion": 485110,
    "customsSurplusUsdMillion": 154852
  },
  "householdIncome": {
    "year": 2025,
    "unit": "元",
    "basis": "家庭收支調查第2表，平均每戶可支配所得（中位數為主、平均數並列），單位新臺幣元。調查範圍為臺灣地區，不含金門縣與連江縣，故兩縣為無資料。縣市樣本有限，官方註明據以排名不具嚴謹統計意義，本圖僅作概覽。",
    "nationalMedian": 1017802,
    "nationalMean": 1210367,
    "median": {
      "65000": 1109492, "63000": 1364172, "68000": 1124001, "66000": 1028842, "67000": 890413, "64000": 975683,
      "10002": 925106, "10004": 1288660, "10005": 1013539, "10007": 739884, "10008": 796253, "10009": 818079,
      "10010": 678103, "10013": 847029, "10014": 656831, "10015": 718014, "10016": 869874,
      "10017": 830281, "10018": 1312743, "10020": 1011081
    },
    "mean": {
      "65000": 1263026, "63000": 1554620, "68000": 1281683, "66000": 1216050, "67000": 1044835, "64000": 1206020,
      "10002": 997168, "10004": 1569915, "10005": 1165539, "10007": 922379, "10008": 916281, "10009": 935705,
      "10010": 889260, "10013": 965466, "10014": 825085, "10015": 900801, "10016": 955205,
      "10017": 982179, "10018": 1604946, "10020": 1213702
    }
  },
  "national": {
    "pop": 23299132,
    "areaKm2": 36197.3371,
    "areaKm2Counties": 36194.4526,
    "density": 644,
    "dongshaKm2": 2.38,
    "nanshaKm2": 0.5045
  },
  "regions": [
    {"id": "65000", "name": "新北市", "lon": 121.46, "lat": 25.02, "pop": 4044831, "areaKm2": 2052.5667, "density": 1971, "empTot": 2076, "empAgri": 7, "empInd": 670, "empSvc": 1399, "empMfg": 488, "agriPct": 0.35, "indPct": 32.28, "svcPct": 67.37, "mfgPct": 23.51, "rice": 625, "paddy": 773, "riceHa": 137 , "univ": 20, "farmHa": 22356, "unemp": 3.4, "tfr": 0.580},
    {"id": "63000", "name": "臺北市", "lon": 121.53, "lat": 25.05, "pop": 2439507, "areaKm2": 271.7997, "density": 8975, "empTot": 1141, "empAgri": 2, "empInd": 207, "empSvc": 932, "empMfg": 134, "agriPct": 0.18, "indPct": 18.15, "svcPct": 81.67, "mfgPct": 11.74, "rice": 1400, "paddy": 1737, "riceHa": 429 , "univ": 24, "farmHa": 3233, "unemp": 3.4, "tfr": 0.795},
    {"id": "68000", "name": "桃園市", "lon": 121.2577, "lat": 24.9033, "pop": 2355106, "areaKm2": 1220.9540, "density": 1929, "empTot": 1200, "empAgri": 14, "empInd": 488, "empSvc": 699, "empMfg": 391, "agriPct": 1.17, "indPct": 40.63, "svcPct": 58.20, "mfgPct": 32.54, "rice": 64462, "paddy": 79276, "riceHa": 13716 , "univ": 12, "farmHa": 30196, "unemp": 3.3, "tfr": 0.795},
    {"id": "66000", "name": "臺中市", "lon": 120.67, "lat": 24.16, "pop": 2868465, "areaKm2": 2214.8968, "density": 1295, "empTot": 1463, "empAgri": 29, "empInd": 555, "empSvc": 880, "empMfg": 427, "agriPct": 1.97, "indPct": 37.89, "svcPct": 60.14, "mfgPct": 29.18, "rice": 107482, "paddy": 137487, "riceHa": 21850 , "univ": 17, "farmHa": 47400, "unemp": 3.4, "tfr": 0.625},
    {"id": "67000", "name": "臺南市", "lon": 120.3247, "lat": 23.1508, "pop": 1852477, "areaKm2": 2191.6531, "density": 845, "empTot": 963, "empAgri": 62, "empInd": 405, "empSvc": 496, "empMfg": 316, "agriPct": 6.49, "indPct": 42.04, "svcPct": 51.47, "mfgPct": 32.84, "rice": 100175, "paddy": 124183, "riceHa": 17903 , "univ": 13, "farmHa": 90043, "unemp": 3.4, "tfr": 0.605},
    {"id": "64000", "name": "高雄市", "lon": 120.37, "lat": 22.65, "pop": 2718545, "areaKm2": 2952.1226, "density": 921, "empTot": 1352, "empAgri": 35, "empInd": 501, "empSvc": 816, "empMfg": 363, "agriPct": 2.59, "indPct": 37.03, "svcPct": 60.38, "mfgPct": 26.85, "rice": 22751, "paddy": 29813, "riceHa": 4933 , "univ": 14, "farmHa": 46811, "unemp": 3.2, "tfr": 0.705},
    {"id": "10002", "name": "宜蘭縣", "lon": 121.6406, "lat": 24.5703, "pop": 449336, "areaKm2": 2143.6251, "density": 210, "empTot": 226, "empAgri": 8, "empInd": 66, "empSvc": 152, "empMfg": 36, "agriPct": 3.58, "indPct": 29.23, "svcPct": 67.19, "mfgPct": 16.06, "rice": 57239, "paddy": 73096, "riceHa": 11079 , "univ": 3, "farmHa": 25755, "unemp": 3.3, "tfr": 0.675},
    {"id": "10004", "name": "新竹縣", "lon": 121.1635, "lat": 24.6812, "pop": 597235, "areaKm2": 1427.5369, "density": 418, "empTot": 294, "empAgri": 8, "empInd": 153, "empSvc": 133, "empMfg": 129, "agriPct": 2.61, "indPct": 52.02, "svcPct": 45.36, "mfgPct": 44.05, "rice": 30812, "paddy": 38225, "riceHa": 7194 , "univ": 2, "farmHa": 27038, "unemp": 3.4, "tfr": 0.710},
    {"id": "10005", "name": "苗栗縣", "lon": 120.9222, "lat": 24.4839, "pop": 531172, "areaKm2": 1820.3149, "density": 292, "empTot": 267, "empAgri": 18, "empInd": 119, "empSvc": 129, "empMfg": 94, "agriPct": 6.84, "indPct": 44.69, "svcPct": 48.47, "mfgPct": 35.22, "rice": 52556, "paddy": 66821, "riceHa": 10566 , "univ": 3, "farmHa": 32845, "unemp": 3.3, "tfr": 0.710},
    {"id": "10007", "name": "彰化縣", "lon": 120.4687, "lat": 23.9647, "pop": 1210206, "areaKm2": 1074.3960, "density": 1126, "empTot": 605, "empAgri": 53, "empInd": 272, "empSvc": 279, "empMfg": 224, "agriPct": 8.84, "indPct": 45.05, "svcPct": 46.11, "mfgPct": 37.02, "rice": 248437, "paddy": 314153, "riceHa": 44275 , "univ": 3, "farmHa": 60829, "unemp": 3.3, "tfr": 0.845},
    {"id": "10008", "name": "南投縣", "lon": 120.982, "lat": 23.8427, "pop": 467881, "areaKm2": 4106.4360, "density": 114, "empTot": 237, "empAgri": 42, "empInd": 70, "empSvc": 126, "empMfg": 46, "agriPct": 17.57, "indPct": 29.45, "svcPct": 52.98, "mfgPct": 19.38, "rice": 23124, "paddy": 29258, "riceHa": 4127 , "univ": 2, "farmHa": 64915, "unemp": 3.3, "tfr": 0.705},
    {"id": "10009", "name": "雲林縣", "lon": 120.3792, "lat": 23.6901, "pop": 650989, "areaKm2": 1290.8326, "density": 504, "empTot": 331, "empAgri": 60, "empInd": 106, "empSvc": 165, "empMfg": 70, "agriPct": 18.26, "indPct": 31.95, "svcPct": 49.80, "mfgPct": 21.28, "rice": 210430, "paddy": 266868, "riceHa": 34772 , "univ": 2, "farmHa": 79380, "unemp": 3.4, "tfr": 1.140},
    {"id": "10010", "name": "嘉義縣", "lon": 120.58, "lat": 23.42, "pop": 473181, "areaKm2": 1903.6367, "density": 249, "empTot": 247, "empAgri": 54, "empInd": 81, "empSvc": 113, "empMfg": 57, "agriPct": 21.81, "indPct": 32.61, "svcPct": 45.58, "mfgPct": 23.12, "rice": 149982, "paddy": 184437, "riceHa": 25284 , "univ": 4, "farmHa": 73087, "unemp": 3.4, "tfr": 0.595},
    {"id": "10013", "name": "屏東縣", "lon": 120.55, "lat": 22.55, "pop": 782256, "areaKm2": 2775.6003, "density": 282, "empTot": 401, "empAgri": 56, "empInd": 121, "empSvc": 223, "empMfg": 65, "agriPct": 14.01, "indPct": 30.28, "svcPct": 55.72, "mfgPct": 16.35, "rice": 35900, "paddy": 44374, "riceHa": 6803 , "univ": 5, "farmHa": 70650, "unemp": 3.3, "tfr": 0.745},
    {"id": "10014", "name": "臺東縣", "lon": 121.15, "lat": 22.8, "pop": 208320, "areaKm2": 3515.2526, "density": 59, "empTot": 103, "empAgri": 19, "empInd": 20, "empSvc": 65, "empMfg": 5, "agriPct": 17.97, "indPct": 19.57, "svcPct": 62.46, "mfgPct": 4.55, "rice": 55489, "paddy": 69787, "riceHa": 12548 , "univ": 2, "farmHa": 47687, "unemp": 3.3, "tfr": 0.940},
    {"id": "10015", "name": "花蓮縣", "lon": 121.5, "lat": 23.85, "pop": 312807, "areaKm2": 4628.5714, "density": 68, "empTot": 152, "empAgri": 12, "empInd": 35, "empSvc": 105, "empMfg": 14, "agriPct": 7.84, "indPct": 22.74, "svcPct": 69.42, "mfgPct": 9.03, "rice": 72408, "paddy": 91829, "riceHa": 15782 , "univ": 2, "farmHa": 40703, "unemp": 3.2, "tfr": 0.755},
    {"id": "10016", "name": "澎湖縣", "lon": 119.5929, "lat": 23.5862, "pop": 106716, "areaKm2": 126.8641, "density": 841, "empTot": 47, "empAgri": 3, "empInd": 10, "empSvc": 33, "empMfg": 3, "agriPct": 7.05, "indPct": 21.89, "svcPct": 71.06, "mfgPct": 7.21, "rice": 0, "paddy": 0, "riceHa": 0, "riceZero": true , "univ": 1, "farmHa": 5525, "unemp": 3.4, "tfr": 0.795},
    {"id": "10017", "name": "基隆市", "lon": 121.7186, "lat": 25.1171, "pop": 359836, "areaKm2": 132.7589, "density": 2710, "empTot": 176, "empAgri": 1, "empInd": 45, "empSvc": 130, "empMfg": 26, "agriPct": 0.51, "indPct": 25.79, "svcPct": 73.70, "mfgPct": 14.80, "rice": 0, "paddy": 0, "riceHa": 0, "riceZero": true , "univ": 3, "farmHa": 739, "unemp": 3.5, "tfr": 0.465},
    {"id": "10018", "name": "新竹市", "lon": 120.9466, "lat": 24.7869, "pop": 455740, "areaKm2": 104.1526, "density": 4376, "empTot": 220, "empAgri": 1, "empInd": 92, "empSvc": 127, "empMfg": 77, "agriPct": 0.31, "indPct": 41.84, "svcPct": 57.85, "mfgPct": 34.94, "rice": 4658, "paddy": 5892, "riceHa": 1087 , "univ": 5, "farmHa": 2201, "unemp": 3.4, "tfr": 0.795},
    {"id": "10020", "name": "嘉義市", "lon": 120.4483, "lat": 23.4804, "pop": 261592, "areaKm2": 60.0256, "density": 4358, "empTot": 124, "empAgri": 2, "empInd": 31, "empSvc": 92, "empMfg": 21, "agriPct": 1.22, "indPct": 24.92, "svcPct": 73.86, "mfgPct": 16.94, "rice": 7327, "paddy": 8874, "riceHa": 1264 , "univ": 1, "farmHa": 1794, "unemp": 3.3, "tfr": 0.655},
    {"id": "09020", "name": "金門縣", "lon": 118.3804, "lat": 24.4574, "pop": 139313, "areaKm2": 151.6560, "density": 919, "empTot": null, "empAgri": null, "empInd": null, "empSvc": null, "empMfg": null, "agriPct": null, "indPct": null, "svcPct": null, "mfgPct": null, "rice": 0, "paddy": 0, "riceHa": 0, "riceZero": true , "univ": 1, "farmHa": 2013, "unemp": null, "tfr": 0.520},
    {"id": "09007", "name": "連江縣", "lon": 119.9339, "lat": 26.1557, "pop": 13621, "areaKm2": 28.8000, "density": 473, "empTot": null, "empAgri": null, "empInd": null, "empSvc": null, "empMfg": null, "agriPct": null, "indPct": null, "svcPct": null, "mfgPct": null, "rice": 0, "paddy": 0, "riceHa": 0, "riceZero": true , "univ": 0, "univZero": true, "farmHa": null, "farmMissing": true, "unemp": null, "tfr": 0.680}
  ]
};
