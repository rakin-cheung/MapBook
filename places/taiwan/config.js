/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "taiwan",
  "catalog": {
    "group": "east-asia",
    "order": 30,
    "name": "臺灣",
    "sub": "本島、澎湖、金門、馬祖",
    "desc": "人口、就業結構、農糧、港口與交通，附天災、山脈、政治版圖等議題。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口",
      "山地範圍"
    ]
  },
  "parent": { "page": "world", "id": "TWN", "label": "世界地圖" },
  "title": "臺灣 22 縣市：人口、產業、農糧、港口、交通與地形議題",
  "name": {
    "zhHant": "臺灣（22 縣市）",
    "en": "Taiwan (22 counties and cities)"
  },
  "lang": "zh-Hant",
  "projection": {
    "type": "equirectangular",
    "standardParallel": 24.1,
    "lonMin": 117.95,
    "lonMax": 122.31,
    "latMin": 21.68,
    "latMax": 26.60,
    "pad": [36, 28, 36, 48],
    "innerWidth": 700
  },
  "summaryLabel": "22 縣市摘要",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 117.95,
    "lonMax": 122.31,
    "latMin": 21.68,
    "latMax": 26.60,
    "opacity": 0.55,
    "source": "Natural Earth, 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "emblem",
    "alt": "中華民國國徽",
    "source": "Wikimedia Commons；中華民國國徽（依法制定之公文，非著作權標的）",
    "license": "Public domain (PD-Shape / PD-ROC-exempt)",
    "href": "https://commons.wikimedia.org/wiki/File:National_Emblem_of_the_Republic_of_China.svg",
    "downloaded": "2026-12-02"
  },
  "regionEmblems": {
    "65000": {
      "src": "assets/crests/65000.svg",
      "kind": "emblem",
      "alt": "新北市市徽",
      "source": "Wikimedia Commons；新北市政府官方市徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:New_Taipei_City_seal.svg",
      "downloaded": "2026-12-02"
    },
    "63000": {
      "src": "assets/crests/63000.svg",
      "kind": "emblem",
      "alt": "臺北市市徽",
      "source": "Wikimedia Commons；臺北市市徽（2010 年 9 月 20 日啟用，依市徽市旗設置自治條例）",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Taipei_City.svg",
      "downloaded": "2026-12-02"
    },
    "68000": {
      "src": "assets/crests/68000.svg",
      "kind": "emblem",
      "alt": "桃園市市徽",
      "source": "Wikimedia Commons；桃園市政府官方市徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Taoyuan_City.svg",
      "downloaded": "2026-12-02"
    },
    "66000": {
      "src": "assets/crests/66000.svg",
      "kind": "emblem",
      "alt": "臺中市市徽",
      "source": "Wikimedia Commons；臺中市官方市徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Seal_of_Taichung.svg",
      "downloaded": "2026-12-02"
    },
    "67000": {
      "src": "assets/crests/67000.svg",
      "kind": "emblem",
      "alt": "臺南市市徽",
      "source": "Wikimedia Commons；臺南市政府官方市徽（依市徽市旗制式及使用要點）",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Tainan_City_Government_Logo.svg",
      "downloaded": "2026-12-02"
    },
    "64000": {
      "src": "assets/crests/64000.svg",
      "kind": "emblem",
      "alt": "高雄市市徽",
      "source": "Wikimedia Commons；高雄市政府官方市徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Kaohsiung_City.svg",
      "downloaded": "2026-12-02"
    },
    "10002": {
      "src": "assets/crests/10002.svg",
      "kind": "emblem",
      "alt": "宜蘭縣縣徽",
      "source": "Wikimedia Commons；宜蘭縣政府官方縣徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Seal_of_Yilan_County.svg",
      "downloaded": "2026-12-02"
    },
    "10004": {
      "src": "assets/crests/10004.svg",
      "kind": "emblem",
      "alt": "新竹縣縣徽",
      "source": "Wikimedia Commons；新竹縣政府官方縣徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Hsinchu_County_Emblem.svg",
      "downloaded": "2026-12-02"
    },
    "10005": {
      "src": "assets/crests/10005.svg",
      "kind": "emblem",
      "alt": "苗栗縣縣徽",
      "source": "Wikimedia Commons；苗栗縣政府官方縣徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Miaoli_County.svg",
      "downloaded": "2026-12-02"
    },
    "10007": {
      "src": "assets/crests/10007.svg",
      "kind": "emblem",
      "alt": "彰化縣縣徽",
      "source": "Wikimedia Commons；彰化縣政府官方縣徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Changhua_County.svg",
      "downloaded": "2026-12-02"
    },
    "10009": {
      "src": "assets/crests/10009.svg",
      "kind": "emblem",
      "alt": "雲林縣縣徽",
      "source": "Wikimedia Commons；雲林縣政府官方縣徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Yunlin_County.svg",
      "downloaded": "2026-12-02"
    },
    "10010": {
      "src": "assets/crests/10010.svg",
      "kind": "emblem",
      "alt": "嘉義縣縣徽",
      "source": "Wikimedia Commons；嘉義縣政府官方縣徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Chiayi_County.svg",
      "downloaded": "2026-12-02"
    },
    "10013": {
      "src": "assets/crests/10013.svg",
      "kind": "emblem",
      "alt": "屏東縣縣徽",
      "source": "Wikimedia Commons；屏東縣政府官方縣徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Pingtung_County.svg",
      "downloaded": "2026-12-02"
    },
    "10014": {
      "src": "assets/crests/10014.svg",
      "kind": "emblem",
      "alt": "臺東縣縣徽",
      "source": "Wikimedia Commons；臺東縣政府 2023 年 9 月啟用的官方形象識別／縣徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Taitung_County_(2023).svg",
      "downloaded": "2026-12-02"
    },
    "10015": {
      "src": "assets/crests/10015.svg",
      "kind": "emblem",
      "alt": "花蓮縣縣徽",
      "source": "Wikimedia Commons；花蓮縣政府官方縣徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Hualien_County.svg",
      "downloaded": "2026-12-02"
    },
    "10016": {
      "src": "assets/crests/10016.svg",
      "kind": "emblem",
      "alt": "澎湖縣縣徽",
      "source": "Wikimedia Commons；澎湖縣政府官方縣徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Seal_of_Penghu_County.svg",
      "downloaded": "2026-12-02"
    },
    "10017": {
      "src": "assets/crests/10017.svg",
      "kind": "emblem",
      "alt": "基隆市市徽",
      "source": "Wikimedia Commons；依基隆市政府官方市徽重繪（繪者 Bigmorr）",
      "license": "CC BY-SA 3.0",
      "href": "https://commons.wikimedia.org/wiki/File:Seal_of_Keelung.svg",
      "downloaded": "2026-12-02"
    },
    "10018": {
      "src": "assets/crests/10018.svg",
      "kind": "emblem",
      "alt": "新竹市市徽",
      "source": "Wikimedia Commons；新竹市政府官方市徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Hsinchu_City.svg",
      "downloaded": "2026-12-02"
    },
    "10020": {
      "src": "assets/crests/10020.svg",
      "kind": "flag",
      "alt": "嘉義市市旗",
      "source": "Wikimedia Commons；嘉義市政府官方市旗（市徽在 Commons 僅標 GWOIA，該授權不含機關標誌，故改用可再利用的市旗）",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Flag_of_Chiayi_City.svg",
      "downloaded": "2026-12-02"
    },
    "09020": {
      "src": "assets/crests/09020.svg",
      "kind": "emblem",
      "alt": "金門縣縣徽",
      "source": "Wikimedia Commons；金門縣政府官方縣徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Kinmen_County.svg",
      "downloaded": "2026-12-02"
    },
    "09007": {
      "src": "assets/crests/09007.svg",
      "kind": "emblem",
      "alt": "連江縣縣徽",
      "source": "Wikimedia Commons；連江縣政府官方縣徽",
      "license": "Public domain (PD-ROC-exempt)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Lienchiang_County.svg",
      "downloaded": "2026-12-02"
    }
  },
  "layers": [
    { "id": "ports", "label": "港口", "on": false, "btnIcon": "btn-layer-ports" },
    { "id": "airports", "label": "機場", "on": false },
    { "id": "railways", "label": "鐵路", "on": false },
    { "id": "roads", "label": "公路", "on": false },
    { "id": "contours", "label": "山地範圍", "type": "lines", "source": "contours", "clipToLand": true,
      "legend": "山地範圍：每 500 m 一層，500–3,000 m 多層平滑外框（不是精確等高線）",
      "style": { "color": "#2a1608", "width": 2, "opacity": 0.95, "halo": "#f3e6c8",
                 "majorEvery": 1000, "majorWidth": 3,
                 "fill": true, "fillFrom": "#d4b07a", "fillTo": "#3a1e08",
                 "fillOpacityMin": 0.30, "fillOpacityMax": 0.66,
                 "fillLegend": "高程帶：平地不著色；山谷較淺、山體越高越深（平滑示意）" } }
  ],
  "modes": [
    { "id": "people", "label": "人口", "colorView": "pop", "layers": [] },
    { "id": "economy", "label": "經濟", "colorView": "income", "layers": [] },
    { "id": "industry", "label": "產業", "colorView": "empInd", "layers": [] },
    { "id": "resources", "label": "農糧與資源", "colorView": "rice", "layers": [] },
    { "id": "logistics", "label": "物流與港口", "colorView": "portsCargo", "layers": ["ports", "airports", "railways", "roads"] }
  ],
  "lineLabels": {
    "hsr": "高鐵"
  },
  "lineLegend": {
    "hsr": "高鐵",
    "main": "臺鐵幹線",
    "branch": "支線／森林鐵路",
    "expressway": "國道（國1–國10 等）",
    "national": "快速公路（台61 等）"
  },
  "portTiers": [
    { "min": 50000000, "label": "門戶港（年吞吐量 ≥ 5,000 萬公噸）", "tone": "gateway", "scale": 1.12 },
    { "min": 10000000, "label": "區域港（≥ 1,000 萬公噸）", "tone": "regional" },
    { "min": 0, "label": "地方港", "tone": "local", "scale": 0.86 }
  ],
  "yearNote": "人口與面積 2025.12.31；就業者行業與失業率 2025 年；稻米、糧食自給率與農耕土地 2025 年；港口貨運與貨櫃 2025 年；機場旅客 2025 年；鐵公路圖資 2026-11（高鐵線位至 2024-04-17）；能源進口 2025 年；天然災害統計 2015–2025 年；總統選舉 2024-01-13；大專校院 114 學年度；總和生育率 2025 年；全國 GDP 與貿易為 115-11-27 修正的 2025 年數；山地範圍線為 AWS Terrain Tiles（2026-12-02 下載）；陰影地形為 Natural Earth SR_50M",
  "intro": [
    "本圖畫現行戶政與統計資料所涵蓋的 22 縣市：臺灣本島、澎湖、金門與馬祖。金門、烏坵與馬祖會讓地圖東西向拉寬，這是預期的；引擎沒有插圖功能，本圖不做 inset。",
    "基本資料是有出處的縣市戶籍人口與密度、主要國際商港貨物吞吐量與貨櫃量、就業者行業結構，以及稻米產區。主計總處不編製縣市別 GDP，因此經濟層用的是就業者行業，不是產值比重。第二步補上民用機場與鐵公路圖層。",
    "第三步補上與韓國地方包對等的議題：進口依賴、糧食自給、天災風險、山脈與發展、政治版圖；以及由真實 DEM 產出的山地範圍線，和 Natural Earth 陰影地形底圖。脊線若只是示意，圖上會寫明。",
    "接著補上 22 縣市大專校院數、農耕土地面積、失業率與總和生育率，以及全國名目 GDP 與貿易。縣市經濟層仍是就業者行業結構，不是縣市 GDP。"
  ],
  "notes": [
    "人口是戶籍登記人口，不是實際經常居住人口。在外地讀書或工作而未遷籍的人，仍計入戶籍地。",
    "人口密度取自年刊表十已公布的整數，口徑是 2025 年底戶籍人口 ÷ 各縣市土地面積。全國密度的分母含東沙、南沙面積，這兩處沒有單獨的戶籍人口列。",
    "就業者行業來自主計總處 2025 年人力資源調查，範圍是「臺灣地區」，不含金門縣與連江縣。人數以千人計，四捨五入後三級人數加總可能與總計相差 1 千人；地圖上的占比用年報已公布的百分比，不回頭用捨入後人數重算。",
    "這不是縣市 GDP 或附加價值結構。主計總處公開說明並未編製縣市別 GDP，本圖不估算。",
    "稻米產量是農業統計年報的糙米（含陸稻），一、二期作合計，單位公噸；與稻穀、精白米不是同一口徑，不可直接和韓國精白米數字或他國稻穀數字相比。澎湖、基隆、金門、連江在總計表為「—」，本圖記為產量為零。",
    "港口只列臺灣港務公司統計的 7 座國際商港。貨量是 2025 年各月貨物吞吐量加總（進口、出口與國內貨物合計，公噸）；貨櫃是同公司「貨櫃裝卸量」2025 年各月總計加總（TEU）。麥寮等工業專用港沒有納入這兩份可比數列，不在圖上估列。花蓮港 2025 年貨櫃量為官方 0 TEU，不是缺資料。",
    "機場只列民用航空局 2025 年全年營運量統計中有紀錄的 16 座民航機場。國際／國內依交通部觀光署所列四座國際機場（桃園、松山、高雄、臺中）分類；其餘為國內機場。屏東、新竹、恆春在同表全年為「—」，不入圖。旅客人數是官方「合計」人次（含過境），沒有估算。",
    "鐵路：高鐵與臺鐵幹線分開畫；支線含集集、內灣、六家、平溪、深澳、沙崙，以及舊山線、臨港線與阿里山林業鐵路。公路：圖層「國道」是官方路號以「國」開頭的國道，「快速公路」是 ROADCLASS1 為 1E 的路線（台61 等）。一般省道未入圖，路號不編造。線位是圖資中線，不是時刻表或交通量。",
    "糧食自給率來自農業部《114 年農業統計年報》糧食平衡表，分「以價格計算」與「以熱量計算」兩種口徑；稻米兩表相同。每人糙米產量是已核對產量除以戶籍人口，不是自給率，不回推縣市自給率。",
    "進口能源依存度、進口石油／天然氣依存度、能源進口率與原油來源國占比，取自經濟部能源署《能源統計手冊》民國 114 年。能源進口率與進口能源依存度是不同指標。沒有官方分港原油卸貨量，不估算。",
    "森林率＝年報林地面積（公頃）÷各縣市官方面積（km²）。全國林地 2,232,268 公頃，22 縣市加總少 1 公頃，全國仍用全國欄。",
    "天然災害傷亡取自消防署統計表較新的工作表（含 2025，並修正 2024）。同一檔總表的 2024 年數字不同，本圖在議題中註明。縣市財產損失與縣市長年死亡待補。震央只用中央氣象署已公布座標。沒有官方颱風路徑就不畫。",
    "政治版圖只用中選會 2024 年 1 月 13 日第 16 任總統選舉縣市得票率；分類規則（領先者與差距）寫在議題裡，不是中選會的官方分區。",
    "「山地範圍」為 500／1,000／1,500／2,000／2,500／3,000 m 六層平滑外框，圈帶之間疊加深淺色。高程取自 AWS Terrain Tiles（Mapzen terrarium，zoom 8，約 600 m／像素；底層含 NASA SRTM、NOAA ETOPO1 等，2026-12-02 下載），平均重採樣到 0.01° 格網，高斯平滑約 1.7 km，各層丟掉過短的小圈後再平滑轉角。刻意平滑，不是精確等高線。平滑後沒有可畫的 3,500 m 外框。陰影地形是 Natural Earth SR_50M（公共領域），裁切範圍與本圖投影窗相同，顯示時立方重採樣至 0.01°，不是更高解析的原始資料。",
    "大專校院數取自教育部 114 學年度縣市表，依校本部所在地，含大學、獨立學院與專科學校，不含宗教研修學院、空中大學及進修學校。全國 139 所；連江縣官方校數為 0，不是缺資料。",
    "全國名目 GDP、人均 GDP 與商品及服務貿易，取自主計總處 115 年 11 月 27 日發布的 114 年修正數；美元是官方折合，不是本圖自行代兌。商品及服務（國民所得統計）與海關商品進出口不是同一口徑，不把兩者差額當作服務貿易。主計總處仍不編製縣市別 GDP。",
    "失業率是人力資源調查 2025 年年平均，範圍是「臺灣地區」，不含金門縣與連江縣，這兩縣不套用全國或臺灣地區失業率。",
    "總和生育率是內政部戶政司 2025 年縣市表，按發生日期統計。官方總計欄為 695（千分位年齡別生育率加總），本圖改寫為 0.695 人，22 縣市（含金門、連江）都有官方數字。",
    "農耕土地是農業部《114 年農業統計年報》的定義：不論種植與否，可栽培作物之耕地，含耕作地與長期休閒地，不是林地。全國 775,201 公頃；22 縣市加總少 1 公頃，全國仍用全國欄。連江縣年報為「—」，記為無資料，不是零。"
  ],
  "limitations": [
    "地圖範圍含金門（含烏坵）與馬祖，經度跨度約 4.3°，本島在圖上會顯得偏小，這是預期現象。引擎沒有插圖功能，未做 inset。",
    "邊界取自國土測繪中心 COUNTY_MOI_1140318（TWD97 經緯度，2025-03-18）。已刪除宜蘭縣圖資中的釣魚臺列嶼，以及高雄市圖資中的東沙群島與南沙群島（含太平島）。這兩處在戶政年刊另列面積、由高雄市代管，但不在本圖「本島、澎湖、金門、馬祖」的畫圖範圍，若保留會把視窗拉到南海。彭佳嶼、花瓶嶼、棉花嶼（基隆市）、綠島、蘭嶼、小琉球與烏坵仍保留。鐵公路圖層同樣裁切在 117.8–123.0°E、21.5–26.8°N，沒有把範圍拉到東沙、南沙。",
    "座標系統是 TWD97(2020)。縣市界是地理座標；鐵公路原檔是 TM2 121 分帶（EPSG:3826），已轉成經緯度。與 WGS84 在本圖比例尺下相差通常不到 1 公尺，未另做大地基準轉換。縣市界簡化容差 0.002 度（約 200 公尺），鐵公路線位同樣 0.002 度。極小礁嶼可能在簡化後消失。",
    "陰影地形底圖來自 Natural Earth SR_50M（公共領域），已裁切到本圖投影窗 117.95–122.31°E、21.68–26.60°N。金門、馬祖附近會看到對岸地形，那是陰影底圖的實際地貌，不是把對岸畫進本圖 22 縣市行政範圍。原始解析約 0.033°，顯示用立方重採樣至 0.01°。",
    "主計總處不編製縣市別 GDP；經濟層沒有縣市產值或細產業附加價值份額，不估算。金門、連江不在人力資源調查「臺灣地區」樣本範圍，行業結構為無資料。",
    "稻米縣市稻穀產量加總與全國總計相差 1 公噸、收穫面積加總相差 1 公頃，是年報刊印四捨五入，全國總計仍用年報全國欄。糙米縣市加總與全國一致。",
    "高雄港代表座標取第一港口；第二港口另有官方座標，本圖不另標第二點。港口座標是港務公司公布的代表座標，不是個別碼頭。",
    "全國土地面積 36,197.3371 km² 含東沙 2.3800 km² 與南沙 0.5045 km²；22 縣市面積合計 36,194.4526 km²。",
    "機場座標來自 OurAirports，不是 AIP 機場參考點。部分國內機場可飛國際包機，本圖仍依觀光署四座國際機場名單分類。",
    "未具名鐵路線段、五堵貨場、高鐵車輛基地線、捷運與輕軌未入圖。一般省道未入圖，故澎湖、金門、馬祖沒有公路線。同號國道或快速公路的匝道、雙向車道在簡化後可能留下平行殘線。圖資線位不代表當日是否通車（例如部分森林鐵路線）。",
    "山地範圍線刻意平滑過，局部山谷和孤立小山不會出現；精確地形看陰影底圖。高程不是臺灣官方 20 m DEM，與內政部公布的高峰高程不是同一套測量。線已裁切在 22 縣市陸域，對岸山地不入圖。",
    "中央山脈脊線是示意連線，不是實測山脊或登山路線。縣市平均海拔與可標示出處的官方高峰座標待補。",
    "天災圖層沒有縣市財產損失或長年死亡表；類型是閱讀分類，不是官方風險區。同一消防署檔案的總表與較新工作表在 2024 年傷亡不一致，本圖採用含 2025 年的較新表。",
    "糧食與能源數字都是全國官方值。縣市自給率、縣市進口依存度、分港原油卸貨量待補，不回推、不估算。",
    "2024 年總統選舉分類是本圖依官方得票率自訂的領先差距規則，不是中選會的政治分區。",
    "金門、連江不在人力資源調查「臺灣地區」範圍，失業率為無資料，不套用全國數字。連江縣農耕土地在年報為「—」，為無資料。",
    "農耕土地縣市加總較全國欄少 1 公頃，是年報刊印四捨五入，全國總計仍用年報全國欄。",
    "全國 GDP 與貿易採用 115 年 11 月 27 日修正數；若之後再修，以主計總處最新表為準。"
  ],
  "credits": [
    "邊界：內政部國土測繪中心《直轄市、縣市界線（TWD97經緯度）》COUNTY_MOI_1140318，政府資料開放授權條款第 1 版；已簡化，並扣除釣魚臺列嶼、東沙與南沙",
    "人口、土地面積與密度：內政部《中華民國人口統計年刊》民國 114 年（2025 年底）表九、表十",
    "港口貨運：臺灣港務公司開放資料「臺灣地區國際商港貨物吞吐量」，2025 年各月加總",
    "港口貨櫃：臺灣港務公司開放資料「臺灣地區國際商港貨櫃裝卸量」，2025 年各月總計加總（TEU）",
    "港口座標：臺灣港務公司「港口資訊」各港代表座標",
    "就業者行業：行政院主計總處《114 年人力資源調查統計》表 33",
    "稻米：農業部《114 年農業統計年報》稻米（總計），資料來源農糧署",
    "機場營運量：交通部民用航空局「民航運輸各機場營運量－按機場分」表3，114 年 1–12 月（FileAtt id=39664）",
    "國際機場名單：交通部觀光署「國際航線」頁（查閱 2026-12-01）",
    "機場座標：OurAirports airports.csv（2026-12-01 下載）",
    "高鐵線位：內政部國土測繪中心《高速鐵路》HSRAIL_1130417，政府資料開放授權條款第 1 版",
    "臺鐵與阿里山林業鐵路線位：國土測繪圖資 e 商城《臺灣鐵路 1151110》，政府資料開放授權條款第 1 版",
    "國道與快速公路中線：內政部國土測繪中心《國道及省道（含快速公路以上等級）道路中線》1151110，政府資料開放授權條款第 1 版",
    "陰影地形：Natural Earth 50m Shaded Relief（SR_50M），公共領域；已裁切到本圖投影窗，顯示用立方重採樣",
    "山地範圍線：AWS Terrain Tiles（Mapzen terrarium；底層含 NASA SRTM、NOAA ETOPO1 等，2026-12-02 下載），500 m 間距、六層平滑外框與疊色",
    "林地面積：農業部《114 年農業統計年報》林地面積與蓄積，林業及自然保育署",
    "糧食自給率：農業部《114 年農業統計年報》第 8 章糧食平衡表，統計處",
    "能源進口與原油來源：經濟部能源署《能源統計手冊》民國 114 年",
    "天然災害傷亡：內政部消防署《臺灣地區天然災害損失統計表（47 年至 114 年 12 月）》，檔案 1150607",
    "災害地震震央：中央氣象署地震測報中心災害性地震列表與 2024-04-03 第 019 號",
    "第 16 任總統副總統選舉縣市得票：中央選舉委員會選舉資料庫，投票日 2024-01-13",
    "大專校院數：教育部統計處《114 學年度各縣市大專校院概況統計》，依校本部所在地",
    "全國名目 GDP、人均 GDP、商品及服務貿易與海關商品貿易：行政院主計總處 115 年 11 月 27 日國民所得統計修正數",
    "失業率：行政院主計總處《114 年人力資源調查統計》表 2、表 26（臺灣地區年平均）",
    "總和生育率：內政部戶政司《各縣市人口粗出生率、育齡婦女一般生育率、年齡別生育率及總生育率》民國 114 年，按發生日期",
    "農耕土地面積：農業部《114 年農業統計年報》農耕土地面積，資料來源農糧署"
  ]
};
