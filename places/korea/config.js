/* 地方設定：名稱、範圍、投影、說明。換地方時改這份。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "korea",
  "catalog": {
    "group": "east-asia",
    "order": 20,
    "name": "韓國",
    "sub": "大韓民國",
    "desc": "港口、原材料、城市產業與交通，附進口依賴、糧食、天災、山脈等議題。",
    "tags": [
      "人口",
      "經濟 GRDP",
      "產業",
      "農糧與資源",
      "物流與港口",
      "山地範圍"
    ]
  },
  "parent": { "page": "world", "id": "KOR", "label": "世界地圖" },
  "title": "韓國港口、原材料與城市產業",
  "name": {
    "zhHant": "大韓民國",
    "native": "대한민국",
    "en": "Republic of Korea"
  },
  "lang": "zh-Hant",
  "projection": {
    "type": "equirectangular",
    "standardParallel": 36,
    "lonMin": 124.55,
    "lonMax": 132.05,
    "latMin": 32.95,
    "latMax": 39.70,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 124.09999999996964,
    "lonMax": 132.46666666663546,
    "latMin": 32.50000000000575,
    "latMax": 39.033333333338426,
    "opacity": 0.55,
    "source": "Natural Earth, 50m Shaded Relief (SR_50M)",
    "license": "public domain",
    "url": "https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "emblem",
    "alt": "大韓民國國徽",
    "source": "Wikimedia Commons；行政安全部（MOIS）官方國徽",
    "license": "Public domain (PD-South Korea-exempt)",
    "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_South_Korea.svg",
    "downloaded": "2026-12-02"
  },
  "regionEmblems": {
    "11": {
      "src": "assets/crests/11.svg",
      "kind": "emblem",
      "alt": "首爾特別市徽",
      "source": "Wikimedia Commons；首爾特別市官方市徽（1996 年 10 月 28 日起）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Logo_of_Seoul,_South_Korea.svg",
      "downloaded": "2026-12-02"
    },
    "21": {
      "src": "assets/crests/21.svg",
      "kind": "emblem",
      "alt": "釜山廣域市徽",
      "source": "Wikimedia Commons；釜山廣域市官方市徽（2023 年起，依市象徵物管理條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Symbol_of_Busan_(2023%E2%80%93).svg",
      "downloaded": "2026-12-02"
    },
    "22": {
      "src": "assets/crests/22.svg",
      "kind": "emblem",
      "alt": "大邱廣域市徽",
      "source": "Wikimedia Commons；大邱廣域市官方市徽（依市旗等相關條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Symbol_of_Daegu.svg",
      "downloaded": "2026-12-02"
    },
    "23": {
      "src": "assets/crests/23.svg",
      "kind": "emblem",
      "alt": "仁川廣域市徽",
      "source": "Wikimedia Commons；仁川廣域市官方市徽（依象徵物管理條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Incheon.svg",
      "downloaded": "2026-12-02"
    },
    "24": {
      "src": "assets/crests/24.svg",
      "kind": "emblem",
      "alt": "光州廣域市徽",
      "source": "Wikimedia Commons；光州廣域市官方市徽（依象徵物管理條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Gwangju.svg",
      "downloaded": "2026-12-02"
    },
    "25": {
      "src": "assets/crests/25.svg",
      "kind": "emblem",
      "alt": "大田廣域市徽",
      "source": "Wikimedia Commons；大田廣域市官方市徽（依象徵物管理條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Daejeon.svg",
      "downloaded": "2026-12-02"
    },
    "26": {
      "src": "assets/crests/26.svg",
      "kind": "emblem",
      "alt": "蔚山廣域市徽",
      "source": "Wikimedia Commons；蔚山廣域市官方市徽（依象徵物管理條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Ulsan.svg",
      "downloaded": "2026-12-02"
    },
    "29": {
      "src": "assets/crests/29.svg",
      "kind": "emblem",
      "alt": "世宗特別自治市徽",
      "source": "Wikimedia Commons；世宗特別自治市官方市徽（依象徵物制定及管理條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Seal_of_Sejong_City,_South_Korea.svg",
      "downloaded": "2026-12-02"
    },
    "31": {
      "src": "assets/crests/31.svg",
      "kind": "emblem",
      "alt": "京畿道道徽",
      "source": "Wikimedia Commons；京畿道官方道徽（2021 年象徵物管理條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Gyeonggi_Province_(2021).svg",
      "downloaded": "2026-12-02"
    },
    "32": {
      "src": "assets/crests/32.svg",
      "kind": "emblem",
      "alt": "江原特別自治道道徽",
      "source": "Wikimedia Commons；江原特別自治道官方道徽（2023 年）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Gangwon_State.svg",
      "downloaded": "2026-12-02"
    },
    "33": {
      "src": "assets/crests/33.svg",
      "kind": "emblem",
      "alt": "忠清北道道徽",
      "source": "Wikimedia Commons；忠清北道官方道徽（2023 年象徵物管理條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_North_Chungcheong_Province.svg",
      "downloaded": "2026-12-02"
    },
    "34": {
      "src": "assets/crests/34.svg",
      "kind": "emblem",
      "alt": "忠清南道道徽",
      "source": "Wikimedia Commons；忠清南道官方道徽（依象徵物管理條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_South_Chungcheong_Province.svg",
      "downloaded": "2026-12-02"
    },
    "35": {
      "src": "assets/crests/35.svg",
      "kind": "emblem",
      "alt": "全北特別自治道道徽",
      "source": "Wikimedia Commons；全北特別自治道官方道徽",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Jeonbuk_State.svg",
      "downloaded": "2026-12-02"
    },
    "36": {
      "src": "assets/crests/36.svg",
      "kind": "emblem",
      "alt": "全羅南道道徽",
      "source": "Wikimedia Commons；全羅南道官方道徽（依象徵物管理條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_South_Jeolla_Province.svg",
      "downloaded": "2026-12-02"
    },
    "37": {
      "src": "assets/crests/37.svg",
      "kind": "emblem",
      "alt": "慶尚北道道徽",
      "source": "Wikimedia Commons；慶尚北道官方道徽（依象徵物管理條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_North_Gyeongsang_Province.svg",
      "downloaded": "2026-12-02"
    },
    "38": {
      "src": "assets/crests/38.png",
      "kind": "emblem",
      "alt": "慶尚南道道徽",
      "source": "Wikimedia Commons；慶尚南道官方網站公布的道徽",
      "license": "CC0 1.0",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_South_Gyeongsang_Province.png",
      "downloaded": "2026-12-02"
    },
    "39": {
      "src": "assets/crests/39.svg",
      "kind": "emblem",
      "alt": "濟州特別自治道道徽",
      "source": "Wikimedia Commons；濟州特別自治道官方道徽（依形象象徵物管理及運營條例）",
      "license": "Public domain (PD-KoreaGov / Copyright Act Article 24-2)",
      "href": "https://commons.wikimedia.org/wiki/File:Emblem_of_Jeju_Province.svg",
      "downloaded": "2026-12-02"
    }
  },
  "layers": [
    {
      "id": "ports",
      "label": "港口",
      "on": false,
      "btnIcon": "btn-layer-ports"
    },
    {
      "id": "materials",
      "label": "原材料產區",
      "on": false,
      "btnIcon": "btn-layer-materials"
    },
    {
      "id": "industry",
      "label": "城市產業結構",
      "on": true,
      "btnIcon": "btn-layer-industry"
    },
    {
      "id": "airports",
      "label": "機場",
      "on": false
    },
    {
      "id": "railways",
      "label": "鐵路",
      "on": false
    },
    {
      "id": "roads",
      "label": "公路",
      "on": false
    },
    { "id": "contours", "label": "山地範圍", "type": "lines", "source": "contours", "clipToLand": true,
      "legend": "山地範圍：250／500／750／1,000 m 多層平滑外框（不是精確等高線）",
      "style": { "color": "#2a1608", "width": 2, "opacity": 0.95, "halo": "#f3e6c8",
                 "majorEvery": 1000, "majorWidth": 3,
                 "fill": true, "fillFrom": "#d4b07a", "fillTo": "#3a1e08",
                 "fillOpacityMin": 0.30, "fillOpacityMax": 0.66,
                 "fillLegend": "高程帶：平地不著色；山谷較淺、山體越高越深（平滑示意）" } }
  ],
  "modes": [
    {
      "id": "people",
      "label": "人口",
      "colorView": "pop",
      "layers": []
    },
    {
      "id": "economy",
      "label": "經濟",
      "colorView": "grdp",
      "layers": []
    },
    {
      "id": "industry",
      "label": "產業",
      "colorView": "mfg",
      "layers": [
        "industry"
      ],
      "lineOpacity": 0.42
    },
    {
      "id": "resources",
      "label": "農糧與資源",
      "colorView": "overview",
      "layers": [
        "materials"
      ],
      "lineOpacity": 0.28
    },
    {
      "id": "logistics",
      "label": "物流與港口",
      "colorView": "portsCargo",
      "layers": [
        "ports",
        "railways",
        "roads"
      ]
    }
  ],
  "yearNote": "2024 年（糧食自給為 2024 糧穀年度暫定；能源進口依賴度 2023；原油來源國 2024；人口 2024.12.31；總統選舉 2025；韓國銀行名目 GDP 2024 確定／2025 暫定；關稅廳商品貿易與國際收支 2025；年間失業率 2025；合計生育率 2025 確定；耕地面積 2025；一般大學與專科大學學校數 2026）",
  "lineLabels": {
    "hsr": "高鐵"
  },
  "lineLegend": {
    "hsr": "高鐵（京釜／湖南／水西平澤）",
    "national": "國道（全景較細）"
  },
  "portTiers": [
    {
      "min": 100000,
      "label": "門戶港（年貨運 ≥ 1 億 R/T）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 25000,
      "label": "區域港（≥ 2,500 萬 R/T）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "地方港",
      "tone": "local",
      "scale": 0.86
    }
  ],
  "intro": [
    "韓國的重工業城，幾乎都貼著進口原料港。蔚山、忠南、忠北、慶南、慶北的礦業·製造比重最高；對應的是蔚山港、大山港、平澤·唐津港、光陽港與浦項港。釜山港則是全國貨櫃與轉運中心。",
    "國內真正量大的原料，不是鐵礦或石油。石灰石主要在江原與忠北；無煙煤和少量鐵礦都在江原；稻米在全南、忠南、全北；漁業以全南為主。鐵礦、原油、煤炭則幾乎全靠進口。"
  ],
  "takeaway": {
    "lead": "不要誤讀的一點",
    "text": "地圖上的國內產區，養不活整條鋼鐵或石化產業鏈。2024 年金屬礦進口依賴度 99.2%，鐵礦國內產 38.7 萬公噸、進口 6,949 萬公噸；煤礦 99.5%。2023 年能源進口依賴度 93.9%，原油國內生產欄為「無」。"
  },
  "notes": [
    "產業占比以總附加價值（基本價格、名目）為 100%，不是市場價格 GRDP。礦業·製造是合併項，全國礦業佔 GDP 的比重極低。",
    "稻米是精白米，碾白率 92.9%。漁業是不含遠洋的國內產量，其餘未單列市道合計 1.6 萬噸。",
    "本圖沒有可比較的「分港鐵礦或原油吞吐量」細表，因此不把進口量畫成從某個港進來的精確流量。",
    "產業專長色階用的是礦業·製造調查中分類出貨額（10 名以上事業體，2024 年）。半導體、造船的市道細分類出貨額未公開，圖上不估算。",
    "港口貨運色階是本圖已列主要貿易港的加總，不是官方市道合計；平澤·唐津不拆到單一市道。",
    "機場只列國土交通部《第6次機場開發綜合計劃》（2021–2025）當時已營運的 15 座民航機場：國際 8、國內 7。分類依該計劃的官方指定，不是依某一週有沒有國際航班自行猜測。",
    "鐵路與公路幾何來自 OpenStreetMap（ODbL），已簡化。高鐵只畫官方高速線（京釜、湖南、水西平澤高速線及其具名連接線）；地鐵、觀光軌道、產業專用線與未具名側線不畫。公路只畫高速公路與國道，不畫地方道路與匝道。",
    "預設以「產業與比重」模式只開礦業·製造色階與各市道主導產業標記；物流模式開港口與鐵公路；資源模式開原材料產區。機場、鐵路、公路等可在附加圖層手動打開。",
    "本圖沒有可信的定期航線或空運航路幾何，因此不畫航線。",
    "議題中的進口依賴、糧食自給、天災損失、人口密度與選舉得票皆標了年份與口徑；分類規則寫在各題說明裡。",
    "全國名目 GDP、貿易、失業率、合計生育率與耕地面積已補進全國摘要；一般大學、專科大學學校數、耕地面積與合計生育率有 17 市道官方表（皆含世宗）。市道年間失業率待補。大學只計官方學校數，不做檔次分類。"
  ],
  "limitations": [
    "港口、GRDP、礦產、稻米、漁業用 2024 年數字。GRDP 與漁業是暫定數。能源進口依賴度與原油生產欄來自 KEEI《2024 能源統計年報》，數據截至 2023 年暫定，比其他圖層少一年。",
    "行政區界是 2018 年統計廳市道界，已簡化。軍伍郡 2023 年劃入大邱，地圖邊界仍畫在慶北；2024 年稻米統計已改記入大邱。全羅北道已改名全北特別自治道，範圍相同。獨島因面積過小，簡化後可能不顯示。",
    "港口座標來自 UN/LOCODE，精度到分，不是碼頭座標。平澤·唐津是一個合併貿易港，點位取唐津條目。",
    "這是可換地方的試作框架，不是官方網站或常駐公開平台。",
    "產業專長取自 KOSIS DT_1FS1104（2026-03-03 大容量檔）。市道只到中分類；C261、C311 等細分類僅有全國數字。部分市道出貨額保密。",
    "漁業市道表沒有主要魚種分列；出口是全國水產食品口徑，沒有查到可靠的市道別出口量或額。",
    "機場座標來自 OurAirports（2026-12-01 下載），不是機場參考點的官方 AIP 坐標。鬱陵、黑山、白翎等建設中機場尚未開航，不入圖。軍用專用場不當作民航機場。",
    "除仁川外，本圖未轉載韓國機場公社分空港全年旅客量，不估算缺漏數字。仁川 2024 年旅客數字來自仁川國際空港公社 2025-01-16 報道。",
    "高速公路幾何來自 2026-05-31 的 OSM Overpass（highway=motorway，韓國國界範圍）。國道來自 HOTOSM／HDX 2026-11-03 匯出的 highway=trunk（韓國 OSM 慣例對應國道）；該匯出沒有編號欄，名稱多為沿線道路名。線位已簡化約 80–150 公尺，雙向車道在圖上可能仍略有平行殘線。",
    "鐵路線位來自同一套 HOTOSM／HDX 2026-11-03 匯出。具名線若在站區或交會處被拆成多段，圖上仍用同一套樣式銜接，但不是官方線路線位檔。準高速（如京江線部分）按官方區分不算高速線，畫在普通幹線。",
    "本圖沒有取得可信的定期航線或空運航路幾何，因此不畫航線，也不把機場連成路線。",
    "人口與面積取行政安全部《2025年地方自治團體行政區域及人口現況》（2024.12.31）。人口密度與每人稻米產量由本圖以公式計算，不是冊中現成欄。面積因四捨五入，市道合計與全國總計可能有微小差異。",
    "糧食自給率取農林畜產食品部《2025 統計年報》2024 糧穀年度暫定值；稻米自給率使用前一年產量，與本圖 2024 年稻米產量調查（2024 年產）不是同一批穀物，不可直接相除。",
    "近 10 年災害損失取《2024 災害年報》市道合計的 2024 年換算價格。地圖上的天災類型是閱讀分類，不是官方風險區劃。颱風登陸點只標有官方記述的位置，不畫未經核對的路徑幾何。",
    "政治版圖的陣營分類以 2025 年第21屆總統選舉市道得票率為準，並附 2024 年國會地域區席次。地域感情只引用可追溯的官方或學術調查，不把網路傳說當成結論。",
    "未取得官方分港原油或鐵礦卸貨量表，也未取得市道別出口依存度公開表，這兩項不估算。平均海拔與未公布的市道森林率待補。山脊線為示意，不是測繪精度。",
    "韓國銀行 2025 年名目 GDP（2,676.7 兆韓元、18,820 億美元）與 1 人當 GNI 仍為暫定（2026-06-09）。與本圖既有 2024 年地區所得 GRDP（暫定，全國 2,560,811 十億韓元）不是同一套帳戶，不互相換算或代兌。",
    "商品貿易取關稅廳通關確定值；財貨與服務的國際收支取韓國銀行 2026-11-05 刊布的 2025 年暫定值。兩套口徑不同。國際收支本表未分列服務輸出入總額，該項待補，不估算。既有水產食品出口不是全國貿易總額。",
    "2025 年年間失業率 2.8% 為經濟活動人口調查年平均。本報市道表只有 2025 年 12 月單月，市道年間失業率待補。",
    "大學、專科大學學校數取 KESS 時計列 2026 年（上半期基準日 4 月 1 日）。一般大學自 2018 年起含 5 所分校；專科大學不含分校與校園。大學院學校數含大學附設大學院，不與大學數合併。",
    "2025 年耕地面積調查：市道加總與全國因四捨五入相差 3 ha，以官方全國欄與各市道耕地欄為準。不是平原佔比，也不收錄耕地「最低標準」。",
    "「山地範圍」為 250／500／750／1,000 m 四層平滑外框，圈帶之間疊加深淺色。高程取自 AWS Terrain Tiles（Mapzen terrarium，zoom 8；底層含 NASA SRTM、NOAA ETOPO1 等，2026-12-02 下載），平均重採樣到 0.02° 格網、高斯平滑約 2.7 km，各層丟掉過短的小圈後再平滑轉角。刻意平滑，不是精確等高線。平滑後本圖陸域沒有可畫的 1,250 m 以上外框（漢拏山、智異山等在 1,000 m 層仍保留一圈）。小型孤立山頭與局部山谷不會出現；精確地形看陰影底圖。",
    "半島向北的相連陸地是示意用地：來源為 Natural Earth 10m Land 5.1.1（2022-05-09，公有領域），裁到略大於本圖圖幅的範圍後扣除韓國行政區。淡色、不可選、不著色，沒有北韓或中國的人口、GDP、產業或港口數字，也不是鄰國政區圖。海岸取自該全球陸地面，與本圖市道界在邊界上可能有微小出入。圖幅北邊約到北緯 39.70°，只為看出向北是陸地而不是海。"
  ],
  "credits": [
    "邊界：統計廳 2018 年市道，已簡化",
    "港口：UN/LOCODE",
    "山地範圍線：AWS Terrain Tiles（Mapzen terrarium；底層含 NASA SRTM、NOAA ETOPO1 等，2026-12-02 下載），250 m 間距、四層平滑外框與疊色",
    "相連陸地示意：Natural Earth 10m Land 5.1.1（2022-05-09，公有領域）；已扣除本圖行政區，不是北韓政區圖，也沒有鄰國統計"
  ],
  "extraLabels": [
    {
      "lon": 130.86,
      "lat": 37.5,
      "dy": 16,
      "text": "鬱陵島",
      "fill": "#6a6256",
      "fontSize": 9,
      "anchor": "middle"
    }
  ]
};
