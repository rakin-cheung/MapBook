/* 議題：以問題為主的讀圖視角。分類規則與數字年份、口徑寫在各題 status／sources；
   查不到的項目標「待補」，不編造。不套用韓國「地理歧視」敘事。 */
(function (P) {
  "use strict";
  var regions = (P.indicators && P.indicators.regions) || [];
  var food = (P.indicators && P.indicators.foodSupply) || {};
  var pop = (P.indicators && P.indicators.population) || {};

  var PARTY = {
    ldp: { id: "ldp", label: "自民黨居首", color: "#3d6cad" },
    centrist: { id: "centrist", label: "中道改革連合居首", color: "#4aa3c8" },
    ishin: { id: "ishin", label: "維新居首", color: "#d4a017" },
    dpp: { id: "dpp", label: "國民民主居首", color: "#d07a2a" },
    sanseito: { id: "sanseito", label: "參政黨居首", color: "#7a4ea0" },
    jcp: { id: "jcp", label: "共產黨居首", color: "#b03a3a" },
    reiwa: { id: "reiwa", label: "令和新選組居首", color: "#c44b8a" },
    mirai: { id: "mirai", label: "チームみらい居首", color: "#3a9a7a" }
  };

  function riceClass(kg) {
    if (kg == null) return "na";
    if (kg < 20) return "urban";
    if (kg < 58) return "below";
    if (kg < 120) return "above";
    return "granary";
  }
  function densClass(d) {
    if (d == null) return "na";
    if (d >= 1000) return "crowded";
    if (d >= 200) return "urban";
    if (d >= 50) return "mid";
    return "sparse";
  }
  function mfgClass(r) {
    if (r.mfg == null) return "na";
    if (r.mfg >= 25) return "heavy";
    if (r.mfg >= 15) return "mid";
    return "service";
  }

  var riceValues = {}, densValues = {}, mfgValues = {}, partyValues = {}, partyNotes = {};
  var riceNotes = {}, densNotes = {}, mfgNotes = {};
  var hazardValues = {}, hazardNotes = {};
  function yenFromThousand(n) {
    if (n == null) return "—";
    if (n >= 1000000000) return (n / 1000000000).toFixed(2) + " 兆日圓";
    if (n >= 100000) return (n / 100000).toFixed(1) + " 億日圓";
    return Math.round(n).toLocaleString("zh-Hant") + " 千日圓";
  }
  function deathClass(n) {
    if (n == null) return "na";
    if (n >= 100) return "high";
    if (n >= 10) return "mid";
    if (n >= 1) return "few";
    return "none";
  }
  var hazardExtra = {
    "17": "2024-01-01 能登半島地震本震的氣象廳官方震源在此縣半島一帶（見圖上標點）。2024 年全國死亡 627 人中，石川占 578 人，被害總額約 1.59 兆日圓，占全國八成以上。這是該年官方年表，不是長年風險區劃。",
    "16": "與石川相鄰。2024 年死亡 3 人、被害總額約 507 億日圓，與能登半島地震同一年。",
    "15": "2024 年死亡 10 人，為該年全國第二。2004 年新潟縣中越地震見氣象廳被害地震一覽，本版尚未取得可引用的官方位經，故不標點。",
    "43": "2016-04-14 前震與 2016-04-16 本震的氣象廳官方震源在此縣（見圖上標點）。2026-07-28 令和8年熊本地震（氣象廳專頁記載 M7.1、最大震度 7）本版尚未取得可引用的官方位經，故不另標點。",
    "03": "2011 年東北地方太平洋沖地震的氣象廳官方震源在此縣東方海域（見圖上標點）。該次全國傷亡見氣象廳被害一覽，本圖不把全國數字分到各縣。",
    "04": "2011 年東北地方太平洋沖地震的氣象廳官方震源在宮城縣東方海域附近（見圖上標點）。該次全國傷亡見氣象廳被害一覽，本圖不把全國數字分到各縣。",
    "07": "2011 年東北地方太平洋沖地震的氣象廳官方震源在福島縣東方、宮城縣近海（見圖上標點）。該次全國傷亡見氣象廳被害一覽，本圖不把全國數字分到各縣。",
    "01": "2024 年死亡 8 人。2018-09-06 北海道膽振東部地震見氣象廳專頁與被害一覽，本版尚未取得可引用的官方位經，故不標點。",
    "06": "2024 年死亡 4 人，被害總額約 858 億日圓。消防白書年表含地震、豪雨等各類自然災害，不能自動讀成單一地震損失。"
  };
  regions.forEach(function (r) {
    riceValues[r.id] = riceClass(r.riceKgPerCapita);
    densValues[r.id] = densClass(r.density);
    mfgValues[r.id] = mfgClass(r);
    partyValues[r.id] = r.prLeader || "ldp";
    riceNotes[r.id] = (r.name + " 令和7年產主食用篩上米 " +
      (r.rice != null ? Math.round(r.rice).toLocaleString("zh-Hant") + " 公噸" : "—") +
      "，約 " + (r.riceKgPerCapita != null ? r.riceKgPerCapita.toFixed(1) : "—") + " kg/人。");
    densNotes[r.id] = r.name + " 人口密度 " + (r.density != null ? r.density.toFixed(1) : "—") + " 人/km²。";
    mfgNotes[r.id] = r.name + " 礦業·製造占經濟活動別小計 " + (r.mfg != null ? r.mfg.toFixed(1) : "—") + "%。";
    var lead = PARTY[r.prLeader];
    partyNotes[r.id] = r.name + " 比例區得票居首：" + (lead ? lead.label.replace("居首", "") : r.prLeader) +
      "（" + (r.prLeaderMarginPp != null ? r.prLeaderMarginPp.toFixed(1) : "—") + " 個百分點領先第二名）。自民 " +
      (r.prLdpPct != null ? r.prLdpPct.toFixed(1) : "—") + "%，中道改革連合 " +
      (r.prCentristPct != null ? r.prCentristPct.toFixed(1) : "—") + "%，維新 " +
      (r.prIshinPct != null ? r.prIshinPct.toFixed(1) : "—") + "%。";
    hazardValues[r.id] = deathClass(r.hazardDeaths2024);
    hazardNotes[r.id] = r.name + " 2024 年自然災害死亡 " +
      (r.hazardDeaths2024 != null ? r.hazardDeaths2024.toLocaleString("zh-Hant") : "—") +
      " 人，被害總額 " + yenFromThousand(r.hazardLoss2024ThousandYen) +
      "（消防廳《令和7年版消防白書》資料1-5-2，2025-04-01 現在）。" +
      (hazardExtra[r.id] ? " " + hazardExtra[r.id] : "");
  });

  P.issues = {
    label: "議題",
    items: [
      {
        id: "imports", label: "靠進口嗎", glyph: "輸", color: "#1d4a68", layers: ["ports"],
        question: "日本的糧食與產業有多依賴進口？",
        status: "全國食料自給率已核對（2024 年度概算）。能源自給率、分港原油／礦砂卸貨量與縣級出口依存度待補，不估算。",
        lead: "就全國糧食而言，答案是肯定的。農林水產省公布的 2024 年度卡路里基準食料自給率是 38%（概算，與前年度持平）。縣級圖上的工業比重只說明哪些縣的製造份額較高，不能當成各縣的進口依賴度。",
        points: [
          "2024 年度食料自給率：卡路里基準 38%、生產額基準 64%、攝取熱量基準 46%（農林水產省 2025-10-10 公布，概算）。",
          "這是全國指標。本圖沒有用人口或產量去反推都道府縣別自給率。",
          "色階是 2023 年度礦業·製造占經濟活動別小計的讀圖分級（≥25%／15–25%／<15%），用來對照臨海工業縣與港口帶，不是官方「進口依賴度」分級。",
          "待補：資源能源廳綜合能源統計的能源自給率或化石能源依賴度；官方分港原油／鐵礦卸貨量；縣級出口依存度。不把全國進口量畫成從某港進來的精確航線。"
        ],
        sections: [
          { type: "kv", title: "已核對的全國數字", rows: [
            ["食料自給率（卡路里基準，2024 年度概算）", (food.calorieSsr != null ? food.calorieSsr + "%" : "—")],
            ["生產額基準／攝取熱量基準", (food.valueSsr != null ? food.valueSsr + "%／" + food.intakeSsr + "%" : "—")]
          ]},
          { type: "kv", title: "仍待補", rows: [
            ["能源自給率或化石能源依賴度", "待補（未取得可入圖的官方確報表）"],
            ["各港原油／鐵礦卸貨量", "待補"],
            ["都道府縣出口依存度", "待補（不反推）"]
          ]}
        ],
        metric: {
          id: "issue-imports",
          label: "礦業·製造比重分級",
          categories: [
            { id: "heavy", label: "礦業·製造 ≥ 25%", color: "#8a4b1e" },
            { id: "mid", label: "15–25%", color: "#c48a58" },
            { id: "service", label: "低於 15%", color: "#e6d6c4" }
          ],
          values: mfgValues
        },
        regionNotes: mfgNotes,
        sources: [
          { agency: "農林水產省大臣官房政策課食料安全保障室", title: "令和6年度食料自給率", date: "2025-10-10", href: "https://www.maff.go.jp/j/press/kanbo/anpo/251010.html" },
          { agency: "內閣府經濟社會綜合研究所", title: "縣民經濟計算 令和5年度 經濟活動別", href: "https://www.esri.cao.go.jp/jp/sna/data/data_list/kenmin/files/contents/main_2023.html" }
        ]
      },
      {
        id: "food", label: "糧食從哪來", glyph: "米", color: "#2d6a3e", layers: [],
        question: "主食用米產在哪裡？全國糧食能自給多少？",
        status: "全國自給率與都道府縣稻米產量已核對。縣級自給率不反推。",
        lead: "全國 2024 年度卡路里基準食料自給率是 38%（概算）。主食用米的產地明顯偏東北、北陸與九州，不在東京、大阪這些最大消費地。圖上的每人產量是讀圖分級，不是官方縣級自給率。",
        points: [
          "令和7年產主食用生產者篩上米，官方全國欄是 7,181,000 公噸。都道府縣加總為 7,181,417 公噸，差在四捨五入；本圖全國用官方全國欄。",
          "新篩約 1.80–1.90 mm，不可與舊 1.70 mm 篩口徑直接比較。",
          "讀圖分級依每人篩上米產量（官方產量 ÷ 2026-01-01 住民基本台帳人口）：低於 20 kg、20–58 kg、58–120 kg、120 kg 以上。58 kg 約等於官方全國產量除以全國人口。",
          "待補：官方都道府縣別食料自給率（農林水產省另有前年度參考試算，本版未轉載）。"
        ],
        sections: [
          { type: "kv", title: "全國", rows: [
            ["食料自給率（卡路里，2024 年度概算）", (food.calorieSsr != null ? food.calorieSsr + "%" : "—")],
            ["令和7年產主食用篩上米（官方全國欄）", "7,181,000 公噸"]
          ]}
        ],
        metric: {
          id: "issue-food",
          label: "每人稻米產量分級",
          categories: [
            { id: "urban", label: "低於 20 kg/人", color: "#efe8d8" },
            { id: "below", label: "20–58 kg/人", color: "#c5e0c8" },
            { id: "above", label: "58–120 kg/人", color: "#6fbf9a" },
            { id: "granary", label: "120 kg/人以上", color: "#046649" }
          ],
          values: riceValues
        },
        regionNotes: riceNotes,
        sources: [
          { agency: "農林水產省", title: "作物統計 令和7年產水稻（主食用米）", href: "https://www.e-stat.go.jp/" },
          { agency: "農林水產省", title: "令和6年度食料自給率", date: "2025-10-10", href: "https://www.maff.go.jp/j/press/kanbo/anpo/251010.html" }
        ]
      },
      {
        id: "hazard", label: "天災風險", glyph: "災", color: "#8a2a1a", layers: [],
        question: "天災風險在哪裡？地震帶能畫出來嗎？",
        status: "2024 年都道府縣別傷亡與被害總額已依消防白書補上；東北、能登、2016 熊本的氣象廳官方震源已標在圖上。沒有把海溝型震源區或全國活斷層畫成「地震帶」，因為本版沒有匯入可引用的官方向量檔，不手繪皮帶。不發明淹沒範圍或颱風路徑。",
        lead: "若只看 2024 年官方年表，全國自然災害死亡 627 人（其中災害相關死亡 342 人），石川一縣就占 578 人，與能登半島地震同一年，不能當成長年風險區劃。日本列島位在板塊交界，地震調查研究推進本部的海溝型地震長期評價涵蓋南海海槽、日本海溝等，內陸則另有主要活斷層帶評價；本圖只引用這項官方評價框架，不把評價圖描成多邊形。圖上的點是氣象廳已核對度分的官方震源：2011 年東北地方太平洋沖地震（Mw 9.0）在東北東方海域，2024 年能登半島地震（M 7.6）在石川，2016 年熊本地震前震與本震（M 6.5、M 7.3）在熊本。",
        points: [
          "消防廳《令和7年版消防白書》資料1-5-2（2024-01-01 至 12-31，2025-04-01 現在）：全國死亡 627 人（其中災害相關死亡 342 人）、行方不明 6 人、負傷 2,074 人（重傷 575、輕傷 1,499），被害總額 1,973,766,239 千日圓（約 1.97 兆日圓）。石川死亡 578 人（其中災害相關 334 人）、行方不明 2 人，被害總額 1,588,691,615 千日圓。著色是這份官方年表的死亡人數分級，不是官方地震帶或風險區劃。",
          "氣象廳 2011-03-11 14:46 東北地方太平洋沖地震：震源 北緯38度06.2分、東經142度51.6分（38.1033°N、142.8600°E），深度 24 km，Mw 9.0，最大震度 7。同廳被害一覽截至 2026-03-01：死亡 19,787、行方不明 2,549、負傷 6,254（部分含餘震、未完全分離）。",
          "氣象廳 2024-01-01 16:10:22.5 令和6年能登半島地震本震：震源（非 CMT 矩心）北緯37度29.7分、東經137度16.2分（37.4950°N、137.2700°E），深度 16 km，M 7.6。同廳被害一覽截至 2026-03-31：死亡 720、行方不明 2、負傷 1,407。這與消防白書 2024 曆年（截至 2025-04-01）的口徑、截止日不同，不可直接對調。",
          "氣象廳 2016 年熊本地震：2016-04-14 21:26 前震，北緯32度44.5分、東經130度48.5分（32.7417°N、130.8083°E），深度 11 km，M 6.5；2016-04-16 01:25 本震，北緯32度45.2分、東經130度45.7分（32.7533°N、130.7617°E），深度 12 km，M 7.3。同廳被害一覽截至 2019-04-12：死亡 273、負傷 2,809（含災害相關死亡）。",
          "2018-09-06 北海道膽振東部地震、2026-07-28 令和8年熊本地震、1995 年阪神淡路與 2004 年新潟縣中越等，見氣象廳專頁或「主要被害地震」一覽，本版尚未取得可引用的官方位經，故只在說明裡提到，不標點。沒有匯入地震調查研究推進本部／防災科研 J-SHIS 或國土地理院全國活斷層的官方向量，因此不畫「地震帶」。也沒有官方颱風路徑檔或洪水實況範圍，不手繪路徑或用 DEM 推淹沒。"
        ],
        sections: [
          { type: "kv", title: "2024 年自然災害（消防白書，2025-04-01 現在）", rows: [
            ["死亡／其中災害相關／行方不明", "627 人／342 人／6 人"],
            ["負傷（重傷／輕傷）", "2,074 人（575／1,499）"],
            ["被害總額", "約 1.97 兆日圓"],
            ["石川（該年最高）", "死亡 578 人，被害總額約 1.59 兆日圓"]
          ]},
          { type: "note", text: "地圖著色是 2024 年官方年表的死亡人數，不是長年累計，也不是地震調查研究推進本部的震源區或活斷層圖。氣象廳各次地震的被害數字與消防白書曆年統計截止日、定義不同，不要混用。" }
        ],
        metric: {
          id: "issue-hazard",
          label: "2024 年自然災害死亡人數（官方年表，不是風險區劃）",
          categories: [
            { id: "none", label: "0 人", color: "#f3ead8" },
            { id: "few", label: "1–9 人", color: "#e0c4a8" },
            { id: "mid", label: "10–99 人", color: "#d08060" },
            { id: "high", label: "100 人以上（石川）", color: "#6a1010" }
          ],
          values: hazardValues
        },
        regionNotes: hazardNotes,
        overlay: {
          points: [
            { kind: "quake", label: "東北 2011", lon: 142.8600, lat: 38.1033, note: "2011-03-11 14:46，氣象廳震源 北緯38度06.2分、東經142度51.6分（38.1033°N、142.8600°E），深度 24 km，Mw 9.0，最大震度 7。同廳被害一覽截至 2026-03-01：死亡 19,787、行方不明 2,549、負傷 6,254。" },
            { kind: "quake", label: "能登 2024", lon: 137.2700, lat: 37.4950, note: "2024-01-01 16:10:22.5，氣象廳震源（非 CMT 矩心）北緯37度29.7分、東經137度16.2分（37.4950°N、137.2700°E），深度 16 km，M 7.6。同廳被害一覽截至 2026-03-31：死亡 720、行方不明 2、負傷 1,407。與消防白書 2024 曆年口徑、截止日不同。" },
            { kind: "quake", label: "熊本前震 2016", lon: 130.8083, lat: 32.7417, note: "2016-04-14 21:26，氣象廳震源 北緯32度44.5分、東經130度48.5分（32.7417°N、130.8083°E），深度 11 km，M 6.5。" },
            { kind: "quake", label: "熊本本震 2016", lon: 130.7617, lat: 32.7533, note: "2016-04-16 01:25，氣象廳震源 北緯32度45.2分、東經130度45.7分（32.7533°N、130.7617°E），深度 12 km，M 7.3。同廳被害一覽截至 2019-04-12：死亡 273、負傷 2,809（含災害相關死亡）。" }
          ],
          pointLegend: { quake: "氣象廳官方震源（已核對度分）" }
        },
        links: [{ issue: "terrain", why: "山地範圍與人口疏密另見「山區與人口」；本題不自動打開等高外框" }],
        sources: [
          "消防廳《令和7年版消防白書》資料編，資料1-5-2（2024 年 1 月 1 日至 12 月 31 日自然災害等都道府縣別被害，2025-04-01 現在），https://www.fdma.go.jp/publication/hakusho/r7/items/r7_shiryou.pdf",
          "氣象廳：2011 年東北地方太平洋沖地震專頁 https://www.data.jma.go.jp/eqev/data/2011_03_11_tohoku/；令和6年能登半島地震本震震源（CMT 詳頁中的震源表，非矩心）https://www.data.jma.go.jp/eqev/data/mech/cmt/fig/cmt20240101161022.html；2016 年熊本地震專頁 https://www.data.jma.go.jp/eqev/data/2016_04_14_kumamoto/；平成8年以降被害地震一覽 https://www.data.jma.go.jp/eqev/data/higai/higai1996-new.html",
          "地震調查研究推進本部 海溝型地震的長期評價（南海海槽、日本海溝等）https://www.jishin.go.jp/evaluation/seismic_hazard_map/ 與長期評價總覽 https://www.jishin.go.jp/evaluation/long_term_evaluation/ ；本圖只引用官方評價框架，未匯入其向量圖層。",
          "未畫：官方全國活斷層／海溝型震源區向量、颱風路徑、洪水實況範圍。2018 年膽振、2026 年熊本等事件見氣象廳專頁，因本版未取得官方位經而不標點。"
        ]
      },
      {
        id: "terrain", label: "山區與人口", glyph: "密", color: "#5a4030", layers: ["contours"],
        question: "人是擠在平原，還是也住在山縣？",
        status: "人口密度與面積已核對。分類是讀圖用，不是官方都市／山村法定分級。",
        lead: "東京、神奈川、大阪、埼玉的人口密度遠高於東北、山陰與四國南部。北海道官方面積含本圖未畫出的北方領土，密度會被拉低，讀圖時要記得這一點。",
        points: [
          "分級：≥1,000、200–1,000、50–200、低於 50 人/km²。用的是 2026-01-01 人口 ÷ 2026-07-01 官方面積。",
          "首都圈四都縣（東京、神奈川、埼玉、千葉）占全國住民基本台帳人口 " + (pop.capitalPopShare != null ? pop.capitalPopShare.toFixed(1) : "—") + "%。",
          "打開山地範圍，可以看出中部山岳與人口稀疏帶大致重合，但這不是因果證明。"
        ],
        metric: {
          id: "issue-terrain",
          label: "人口密度分級",
          categories: [
            { id: "crowded", label: "≥ 1,000 人/km²", color: "#4f381c" },
            { id: "urban", label: "200–1,000 人/km²", color: "#8f7048" },
            { id: "mid", label: "50–200 人/km²", color: "#c4a878" },
            { id: "sparse", label: "低於 50 人/km²", color: "#f3ead8" }
          ],
          values: densValues
        },
        regionNotes: densNotes,
        sources: [
          { agency: "總務省自治行政局", title: "住民基本台帳人口 2026-01-01" },
          { agency: "國土地理院", title: "令和8年全國都道府縣市區町村別面積（2026-07-01）" }
        ]
      },
      {
        id: "politics", label: "政治版圖", glyph: "票", color: "#3d6cad", layers: [],
        question: "第51回眾議院選舉，各縣比例區是誰居首？",
        status: "比例區得票已依總務省官方合計核對。小選舉區席次待補，不在本圖使用。",
        lead: "這是 2026 年 2 月 8 日第51回眾議院議員總選舉的比例區得票。多數都道府縣由自民黨得票居首；大阪府由維新居首。這是官方得票結果，不是地域歧視敘事。",
        points: [
          "分母是各都道府縣比例區的官方合計。全國官方合計 57,259,957 票。未在該區塊選票上出現的政黨記 0，不是缺資料。",
          "色階只標比例區得票第一名，不表示取得該縣全部席次。比例區席次是按區塊分配，不是按縣。",
          "小選舉區當選席次本版不採用（資料解析與比例區結果明顯不符，待補正確官方席次表）。",
          "團隊未來（チームみらい）等政黨在部分都會區比例區有得票，但本圖著色只看各縣第一名。"
        ],
        sections: [
          { type: "note", text: "本圖不解釋「誰應該當選」，只呈現官方比例區得票誰居首。" }
        ],
        metric: {
          id: "issue-politics",
          label: "比例區得票居首",
          categories: [
            PARTY.ldp, PARTY.centrist, PARTY.ishin, PARTY.dpp,
            PARTY.sanseito, PARTY.jcp, PARTY.reiwa, PARTY.mirai
          ],
          values: partyValues
        },
        regionNotes: partyNotes,
        sources: [
          { agency: "總務省", title: "第51回眾議院議員總選舉 比例區得票", date: "2026-02-08", href: "https://www.soumu.go.jp/senkyo/senkyo_s/data/shugiin51/index.html" }
        ]
      }
    ]
  };
})(window.MapKitPlace = window.MapKitPlace || {});
