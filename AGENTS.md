# map-kit：給 AI 助手的工作指南

這是一個零依賴的分層地圖引擎（純 HTML + SVG，瀏覽器直接打開）。引擎是 `js/map-kit.js`，**一張地圖＝一個資料夾** `places/<id>/`：頁面 `index.html`、資料檔、素材、目錄條目全都在裡面。換地方、畫小說世界、補圖層，幾乎都只是在寫地圖資料夾，不必改引擎。

## 專案結構

```
Map-Kit/
├─ index.html            地圖目錄（唯一放在根目錄的頁面；不載入任何地圖資料）
├─ AGENTS.md  README.md
├─ places/               ← 所有地圖。一張地圖一個資料夾，資料夾名就是 id
│   └─ <id>/
│       ├─ index.html    這張地圖的頁面（載入同資料夾的資料與 ../../js 的引擎）
│       ├─ config.js     設定；"catalog" 是它在目錄裡的條目（分組、名稱、介紹）
│       ├─ geometry.js  indicators.js  metrics.js  sources.js …   資料
│       └─ assets/       這張地圖自己的圖檔（地形底圖、盾徽），路徑相對於 index.html
├─ js/                   共用程式：引擎 map-kit.js、圖示 icons.js、風格 skins.js、載入畫面 boot.js、
│                        目錄頁 atlas-home.js、全站目錄設定 catalog.js、產生的 catalog-data.js
├─ css/                  共用樣式：map-kit.css、skins.css、atlas-home.css
├─ icons/                引擎用的圖示切圖（js/icons.js 會引用）
├─ tools/                產生與檢查的工具（Node／Python），共用函式在 tools/lib/
├─ docs/agents/          給 AI 的 playbook 與資料合約
└─ _archive/             不在網站上的東西：backups/<日期>/ 改檔前的備份；removed/<id>-<日期>/ 移走的地圖
```

規則：**不要在根目錄放新檔。** 新地圖放 `places/<id>/`；備份放 `_archive/backups/<日期>/`；臨時檔放系統暫存資料夾。

## 新增、刪除、還原一張地圖

| 要做 | 怎麼做 |
|---|---|
| 新增 | 複製 `places/demo-fantasy/` 成 `places/<id>/`，改資料與 `config.js`（`id`、`catalog`、載入畫面的地名）。然後跑 `node tools/build-catalog.js` 和 `node tools/check-place.js <id>` |
| 刪除 | `node tools/remove-map.js <id>` 先預覽，確定後加 `--yes`。資料夾會移到 `_archive/removed/<id>-<日期>/`，上層地圖的「進入」連結和目錄會自動拿掉 |
| 還原 | `node tools/remove-map.js --restore <id>` |
| 看可還原的 | `node tools/remove-map.js --list` |
| 不顯示但保留 | `config.catalog.hidden: true`，再跑 `node tools/build-catalog.js` |

全站的世界與分組（現實世界、每本小說一個虛構世界；東亞、東南亞…）在 `js/catalog.js`。每張地圖的條目在自己的 `config.js` 的 `"catalog"`，所以刪掉資料夾就等於從目錄拿掉。

## 先分流：用戶要的是哪一種

| 用戶說法（例） | 做什麼 | 讀這份 |
|---|---|---|
| 「我想看看歐洲的」「做一張日本的」 | 新建真實地方 | [`docs/agents/playbook-real-place.md`](docs/agents/playbook-real-place.md) |
| 「把《XX》小說的地圖畫出來」「做個異世界」 | 新建虛構地方（一本小說一個虛構世界） | [`docs/agents/playbook-fictional.md`](docs/agents/playbook-fictional.md) |
| 「補山脈成等高線」「加河流」「加地形底圖」「畫商路」 | 加線圖層或底圖 | [`docs/agents/playbook-layers.md`](docs/agents/playbook-layers.md) |
| 「補資料」「加一個指標」「加議題」「改檔案卡」「港口分級」 | 改現有地圖的資料 | [`docs/agents/playbook-data.md`](docs/agents/playbook-data.md) |
| 「真實地方要齊哪些資料」「後續補什麼」「模式裡沒有 GDP 排名」 | 基本資料、必備模式與補全清單 | [`docs/agents/handbook-real-place-data.md`](docs/agents/handbook-real-place-data.md) |
| 「把韓國和台灣放在一起」「東亞合併圖」 | 合併頁（多個地方同框，可單獨顯示） | [`docs/agents/playbook-composite.md`](docs/agents/playbook-composite.md) |
| 「世界地圖加一國」「新地方接上世界地圖」「世界地圖數字更新」「虛構世界做總地圖」 | 世界總地圖或上層地圖（飛行鏡頭、底部圖層列、匯出圖片） | [`docs/agents/playbook-world.md`](docs/agents/playbook-world.md) |
| 「刪掉某張地圖」「先不要顯示」「還原」 | 移走、隱藏、還原 | 上面〈新增、刪除、還原一張地圖〉 |
| 「拖動縮放卡頓」「線層太慢」「公路一打開就卡」 | 線層效能（已實作互動中烘焙；剩餘卡頓與下一步） | [`docs/agents/issue-line-layer-perf.md`](docs/agents/issue-line-layer-perf.md) |

每個 playbook 都會引用 [`docs/agents/contracts.md`](docs/agents/contracts.md)：每個資料檔的欄位合約、引擎限制、驗收方法。動手前先讀一遍。

一個請求如果同時屬於多種（例如「做歐洲地圖，順便加等高線」），先完成地圖，再做圖層。真實地方要齊到哪、後續補什麼，見 [`docs/agents/handbook-real-place-data.md`](docs/agents/handbook-real-place-data.md)（暫定，依韓國與台灣兩次實作）。

## 三條規矩

1. **數字要有出處。** 真實地方的每個數字都要在 `sources.js` 或 `config.limitations` 寫明來源與年份。查不到的值寫 `null`，地圖會畫成「無資料」斜線紋；文字則寫「待補」。虛構世界的數字一律標「虛構」；小說沒寫明、由你推測的設定標「推測」。
2. **新東西開新資料夾，名稱一律對齊。** 新地圖是 `places/<id>/`，`config.id` 等於資料夾名，頁面是裡面的 `index.html`。命名細節見 `contracts.md`〈頁面與命名〉。不覆蓋既有地圖。要修改既有檔案時用編輯工具做小幅修改；要整檔覆寫時，先把原檔備份到 `_archive/backups/<日期>/`。刪地圖用 `tools/remove-map.js`，不要直接刪資料夾。
3. **引擎只在 playbook 明確要求時才改。** 需要引擎沒有的功能時，先跟用戶說明缺口和做法，得到同意後再動 `js/map-kit.js`。

## 完成的定義（每個任務都要做到）

- [ ] 地圖在 `places/<id>/index.html`，`config.id` 等於資料夾名；`config.catalog` 寫好，`node tools/build-catalog.js` 跑過；頁面有載入畫面 `#mk-boot`。
- [ ] 真實地方：接上世界地圖（`playbook-world.md`〈真實地方接上世界地圖〉），`node tools/check-place.js world` 也要「通過」。
- [ ] `node tools/check-place.js <id>` 顯示「通過」（全部地圖：`node tools/check-place.js --all`）。逐條看過 WARN，確定每一條都是刻意的。
- [ ] 新寫或更新的出處補上 `id`、`dataYear`、`published`、`cadence`（`contracts.md`〈出處欄位〉），`node tools/check-fresh.js <id>` 不再列為「無法判斷」。
- [ ] 真實地方：`config.modes` 齊了手冊〈必備模式〉列的模式（含經濟規模或地區收入）；做不到的寫進 `config.limitations`。
- [ ] 有等高線時，符合 `playbook-layers.md`〈等高線品質標準〉。
- [ ] 在瀏覽器打開頁面：每個模式、每個議題都切換過一次，主控台（Console）沒有紅色錯誤。
- [ ] 截圖給用戶看。
- [ ] 回報時列出：做了什麼、哪些是待補或推測、出處清單、怎麼打開這個頁面。

驗收的具體做法（本機伺服器、瀏覽器快取、網址參數）在 `contracts.md` 的〈驗收〉一節。

## 檔案地圖

- `js/map-kit.js`：引擎。地圖之間的連結（上層 `parent`、`regions[].place`、返回目錄）由引擎依專案結構自動組出 `places/<id>/index.html`。`js/icons.js`：圖示。`css/map-kit.css`：樣式。
- 右側檔案卡：數值畫成卡片（大數字＋小單位）、占比畫成細長條、排名畫成橫條、港口／機場／所在地區畫成可點的標籤；標籤裡的年份與括號（暫定、口徑）自動縮成小字。`type: "note"`、港口／機場附註與出處收進該段標題旁的「i」，點開才顯示；缺值顯示「—」，原因放在滑過提示。
- 排行榜、兩區對照、網址同步：全國摘要第一塊是 `type: "ranking"` 排行榜；地區檔案卡有「⇄ 對比」可並排兩區；畫面狀態即時寫回網址（參數見 `contracts.md`〈驗收〉）。
- `index.html`：地圖目錄，每個世界一張地圖（現實世界是世界底圖；每本小說一張海圖）。版面與動效 `js/atlas-home.js` + `css/atlas-home.css`；世界與分組 `js/catalog.js`（手寫）；條目、輪廓與數字 `js/catalog-data.js`（`node tools/build-catalog.js` 掃描 `places/` 產生）。畫面風格和地圖共用 localStorage `mapkit.skin`。
- 載入畫面：每個地圖頁 `<body>` 開頭的 `#mk-boot` + `../../js/boot.js`（跟著畫面風格），引擎畫好後淡出；樣式在 `css/map-kit.css` 檔尾。
- `places/world/`：世界總地圖，是普通地圖，另外打開選填的 `ui`（飛行鏡頭、細工具列、底部圖層列、找地方、匯出圖片）。`config.js`、`metrics.js` 手寫；其餘由 `node tools/build-world.js <geojson>` 產生，不手改。哪些國家有詳細地圖，是掃描各地圖 `config.parent` 指向 `world` 得到的。臺灣數字直接讀臺灣地圖。虛構世界的總地圖照同一套做（`playbook-world.md`〈做一個虛構世界的總地圖〉）。
- `places/korea/`：完整的真實地方範例（含指標、議題、鐵公路）。韓國與香港另有 `contextLand.js`：行政區外側的示意陸地（不可選、不著色）。合約見 `contracts.md` 的 `contextLand`。
- `places/taiwan/`：第二個真實地方。台灣是島，不要為「相連陸地」去畫與大陸相接。
- 韓國與臺灣的 `contours.js` 都是「山地範圍」：多層平滑外框加圈帶疊色，只讓讀者看出高低，不是精確等高線。用 `python tools/fetch-terrain-tiles.py` 下載高程圖磚（存到 `%TEMP%\mk_dem`），再用 `python tools/smooth-relief-outline.py <id> <高度列表> <格距> <平滑格數> <最短長度或各層列表> <輸出>` 產生；兩國參數寫在各自 `contours.js` 檔頭。
- 真實地方的基本模式：人口、經濟、產業、農糧與資源、物流與港口。
- `places/demo-fantasy/`：**最小可運行範本**（虛構，含類別指標、議題、合成等高線）。新地圖從複製這個資料夾開始。
- 歷年數列 `history.js`（選填）：指標寫 `history: true` 就有時間軸、小折線、「變化」著色。目前只有世界地圖有。可信度用 `quality`（暫定、推估；虛構世界用原文、推測、虛構），不是 `status`。合約見 `contracts.md`〈歷年數列〉〈可信度〉。

工具（`tools/`）：

| 工具 | 做什麼 |
|---|---|
| `check-place.js <id>`／`--all` | 合約檢查（只讀） |
| `build-catalog.js` | 掃描 `places/`，重建目錄資料與 `index.html` 的 `<noscript>` 連結 |
| `remove-map.js <id> [--yes]`／`--restore <id>`／`--list` | 移走、還原地圖（不真的刪檔） |
| `check-fresh.js [id…]` | 哪些出處「該有新數據了」（只讀、離線） |
| `build-world.js <geojson>` | 重建世界地圖資料（要上網抓世界銀行數字） |
| `bench-interaction.js <id>` | 互動效能量測（無頭 Edge／Chrome，只讀）；改引擎繪圖或互動後前後比較 |
| `geojson-to-place.js`、`make-contours.js`、`thin-contours.js` | 邊界與線資料轉換、合成等高線、精簡等高線 |

- `README.md`：給人看的說明，裡面有 `metrics.js`、`issues.js`、`config.js` 選填欄位的完整欄位表。
- `docs/agents/issue-line-layer-perf.md`：線層拖動／縮放卡頓的原因與量測。不要另換引擎。
