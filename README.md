# MapBook（地圖冊）：零依賴分層互動地圖引擎（HTML + SVG）

純靜態前端的分層互動地圖集與地圖引擎（不依賴 MapLibre、Mapbox 或 Three.js），直接在瀏覽器打開 `index.html`（`file://` 或任何靜態伺服器）即可瀏覽與互動。

---

## 實機畫面

### 地圖目錄（`index.html`）
依「真實世界」與「虛構世界」分頁管理，點一下預覽統計摘要，再點一下飛入詳細地圖；底部可即時切換 7 種畫面風格（跨頁共用）。

![地圖目錄](docs/images/catalog.png)

### 世界總地圖（`places/world/`）
收錄全世界 178 個國家或地區的歷年指標（2010–2025）、排行榜、時間軸與「變化」色階；點擊有詳細地圖的國家（金色星號）可直接飛入該國頁面。

![世界總地圖](docs/images/world.png)

### 區域詳細地圖與議題視角（以 `places/taiwan/` 為例）
左側切換策略模式、議題視角與附加圖層（港口、機場、鐵路、公路、等高線／山地範圍）；右側提供全國摘要、排行榜與「⇄ 對比」兩區並排比較；網址會即時同步所有操作狀態。

![臺灣詳細地圖](docs/images/taiwan.png)

### 虛構世界範本：《進擊的巨人》帕拉迪島三重城牆（`places/demo-fantasy/`）
最小可運行範本，示範同心圓環多邊形、自訂線圖層與劇情議題（「845 年瑪利亞之牆陷落」突破口與撤退路線）。

| 控制勢力與城牆半徑 | 議題視角（845 年陷落） |
|---|---|
| ![帕拉迪島三重城牆](docs/images/aot-walls.png) | ![845 年陷落議題](docs/images/aot-issue.png) |

---

## 給 AI 助手怎麼用

本專案已內建完整的 AI 協作規範與檢查工具。要讓 AI 助手（Claude、Gemini、Cursor、Antigravity 等）幫你新增地圖、補資料或畫圖層時：

1. **先讓 AI 讀 [`AGENTS.md`](AGENTS.md)**（專案入口規範與完成定義）。
2. **依任務類型提供對應指令**，AI 會自動依照 `docs/agents/` 裡的 Playbook 與 [`contracts.md`](docs/agents/contracts.md) 執行：

| 你想做的事 | 對 AI 說（範例） | AI 會依循的文件 |
|---|---|---|
| 新建真實國家／地區地圖 | 「幫我新增一張冰島地圖，補齊人口、經濟與港口」 | [`playbook-real-place.md`](docs/agents/playbook-real-place.md)＋[`handbook-real-place-data.md`](docs/agents/handbook-real-place-data.md) |
| 新建小說／虛構世界地圖 | 「把《XX》的世界地圖畫出來，標出勢力與行軍路線」 | [`playbook-fictional.md`](docs/agents/playbook-fictional.md) |
| 補等高線、河流、商路或地形底圖 | 「幫這張地圖加上等高線與主要河流圖層」 | [`playbook-layers.md`](docs/agents/playbook-layers.md) |
| 補指標、改檔案卡、新增議題 | 「在這張地圖加一個能源結構指標與相關議題」 | [`playbook-data.md`](docs/agents/playbook-data.md) |
| 接到世界總圖或做虛構總地圖 | 「把剛做好的地圖接上世界地圖」 | [`playbook-world.md`](docs/agents/playbook-world.md) |
| 效能調校 | 「開啟公路圖層後拖曳卡頓，幫我量測並優化」 | [`issue-line-layer-perf.md`](docs/agents/issue-line-layer-perf.md) |

3. **強制驗收指令（交給 AI 後必跑）**：
   ```bash
   node tools/check-place.js <id>    # 驗證單張地圖是否符合合約（0 錯誤）
   node tools/build-catalog.js       # 重建全站目錄索引 js/catalog-data.js
   node tools/check-fresh.js <id>    # 檢查資料出處年份與更新週期
   ```

---

## 快速開始（本機瀏覽）

不需安裝任何前端依賴（若要執行 `tools/` 下的檢查與建置腳本，需有 **Node.js 22+**）：

```bash
# 方式一：直接用瀏覽器打開 index.html（file:// 可直接運行）

# 方式二：啟動本機靜態伺服器（建議，完整支援 URL 參數與字型/資源載入）
npx serve .
# 或 Python：
python -m http.server 8080
```

操作提示：
- **平移／縮放**：滑鼠拖曳、滾輪縮放；或使用鍵盤方向鍵 / `WASD` 平移、`Q` / `E` 縮放、`/` 快速找地方。
- **圖例互動**：滑過圖例分級可高亮對應區域，點擊可鎖定篩選。
- **兩區對比**：點選任一區域後，按檔案卡上的「⇄ 對比」再點另一區域，即可並排比較各項指標與排名。

---

## 專案結構

```text
MapBook/
├─ index.html            地圖目錄首頁（載入 js/catalog.js 與產生的 js/catalog-data.js）
├─ AGENTS.md             給 AI 助手的開發規範與驗收標準
├─ places/<id>/          一張地圖一個資料夾（config.js, geometry.js, indicators.js, metrics.js, issues.js, ...）
│   ├─ world/            世界總地圖（含歷年數列與飛行鏡頭）
│   └─ demo-fantasy/     最小可運行虛構範本（《進擊的巨人》帕拉迪島三重城牆）
├─ js/                   共用引擎（map-kit.js）、目錄（atlas-home.js, catalog.js）、風格（skins.js）、圖示（icons.js）
├─ css/                  共用樣式（map-kit.css, skins.css, atlas-home.css）
├─ icons/                圖標與切圖素材
├─ tools/                Node / Python 檢查與建置工具
├─ public/               公開網站專用檔（about/, robots.txt, _headers）
├─ docs/                 AI Playbook、資料合約與發布指南
└─ _archive/             本機備份與下架封存（不會被打包進公開網站）
```

### 常用工具（`tools/`）

| 指令 | 用途 |
|---|---|
| `node tools/check-place.js <id>` / `--all` | 檢查地圖資料欄位、座標與出處合約（只讀） |
| `node tools/build-catalog.js` | 掃描 `places/` 重建 `js/catalog-data.js` 與 `index.html` 連結 |
| `node tools/build-site.js [--site-url <URL>]` | 白名單打包公開靜態網站至 `dist/`（排除工具、文件與封存檔） |
| `node tools/remove-map.js <id> [--yes]` | 安全下架地圖至 `_archive/removed/`（支援 `--restore <id>` 還原） |
| `node tools/check-fresh.js [id...]` | 檢查各出處的年份與更新頻率是否過期 |
| `node tools/bench-interaction.js <id>` | 以無頭 Edge/Chrome 量測圖層拖曳與縮放幀率 |

---

## 免費架設公開網站

本專案已提供 `tools/build-site.js` 與 GitHub Actions Workflow，可直接部署至免費靜態託管平台（完整說明見 [`docs/publishing/README.md`](docs/publishing/README.md)）：

### 選項 A：Cloudflare Pages（推薦，支援 Private Repo）
不想公開原始碼或 Git 歷史時，直接將私人 repo 連結至 Cloudflare Pages：
- **Build command**：`node tools/build-catalog.js && node tools/build-site.js`
- **Build output directory**：`dist`
- 第一次部署取得網址後，於環境變數新增 `SITE_URL=https://你的正式域名` 並重新部署，即可產生正確的 sitemap 與安全標頭（`public/_headers`）。

### 選項 B：GitHub Pages（已內建自動化 Workflow）
專案已包含 [`.github/workflows/pages.yml`](.github/workflows/pages.yml)：
1. 若要避免舊 commit 暴露個人信箱，建議新建一個只含目前乾淨快照的 Public Repo（勿直接把含私人歷史的 repo 轉為 Public）。
2. 到 GitHub Repo 的 **Settings → Pages → Build and deployment / Source** 選擇 **GitHub Actions**。
3. 推送至 `main` 分支即自動執行驗證、建置 `dist/` 並上線。

---

## 授權、資料與敏感邊界

- **程式碼授權（MIT）**：[`LICENSE`](LICENSE) 僅涵蓋引擎、工具、頁面骨架與目錄架構，重用時請保留作者與出處聲明（見 [`NOTICE.md`](NOTICE.md)）。
- **地圖與數據內容**：`places/` 內的統計數據、邊界與虛構世界設定不由本專案授權；真實數據依原上游來源授權，虛構作品設定權利屬原權利人。
- **中立原則**：地圖地名與邊界僅作資料呈現，不代表政治或法律立場。爭議地區僅描述統計口徑或資料來源範圍（詳見 [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md)）。
- **問題回報**：資料勘誤或錯誤回報歡迎透過 GitHub Issues 提出；安全或隱私問題請依 [`.github/SECURITY.md`](.github/SECURITY.md) 私密回報。
