# Playbook：加地形與線圖層（例：「補一下山脈成等高線」）

目標：在既有地方包加上一個可開關的圖層，**不改引擎**。格式見 [`contracts.md`](contracts.md) 的〈config〉。

## 1. 先決定用哪種做法

| 用戶要的 | 做法 | 改引擎？ |
|---|---|---|
| 看得出山在哪、地形立體感 | `config.relief` 陰影地形底圖 | 否 |
| 用一條山脊線講一件事（例如「山脈隔開兩地」） | 議題的 `overlay.lines`（`kind: "ridge"`） | 否 |
| 等高線 | `type: "lines"` 圖層＋線資料 | 否 |
| 河流、國界、古道、商路、航線、戰線 | `type: "lines"` 圖層＋線資料 | 否 |
| 可單獨開關的新點圖層、面圖層（例如湖泊填色） | 引擎沒有這種圖層 | **是**，先徵得同意（見第 5 步） |

城市包若要補地鐵與輕鐵：用內建圖層 id `metro`（資料 `places/<id>/metro.js`），**同一個按鈕**控制兩種線；不要做成「地鐵」「輕鐵」兩個開關。重鐵仍走既有 `railways`。這不是通用 `type: "lines"` 層（那一層不易用兩種線型，且 `clipToLand` 會切掉過海隧道）。

「補山脈成等高線」→ 用等高線，但如果用戶只是想「看得出山」，先建議陰影底圖，因為它最省事、最清楚。問一句再做。

用戶嫌等高線「太花」（圈太多、線一直轉彎）時，改用「山地範圍」：用同一張平滑後的高程格網，畫少數幾層平滑外框，並在圈帶之間疊加深淺色，看起來仍像等高線帶，但不是精確等高線。做法是 `tools/fetch-terrain-tiles.py` 加 `tools/smooth-relief-outline.py`（只需 Python + numpy + Pillow，不需 GDAL）。高度層數對齊〈等高線品質標準〉的間距（臺灣 500 m、韓國 250 m）；平滑後若某層沒有可畫的圈，就不要編造，在圖例與限制裡寫明。圖層名稱寫「山地範圍」，圖例寫明間距與「平滑示意，不是精確等高線」。樣式用細實線加 `halo`，`style.fill: true` 開啟圈帶疊色（`fillColor`、`fillBlend: "multiply"`、`fillOpacityMin`／`fillOpacityMax`），`majorEvery` 取間距的 2–4 倍以加粗主線，不加數字標籤。韓國與臺灣目前就是這個做法。

## 2. 真實地方：從 DEM 做等高線

1. 下載高程資料（DEM），範圍要涵蓋 `projection`：
   - 全球、海陸兼顧：ETOPO 2022（NOAA，公共領域）或 GEBCO（需標示出處）。
   - 陸地、細節較多：SRTM 或 Copernicus DEM GLO-90（需標示出處）。國家級地圖用 90 m 甚至 1 km 解析度就夠了。
2. 先決定格距和等高距（見下方〈等高線品質標準〉的表），寫進筆記，最後要寫進檔頭。
3. 降解析度時**用平均重採樣**（`-r average`），不要用預設的最近鄰。最近鄰會留下像素鋸齒，等高線會變成大量碎圈：
   ```
   gdalwarp -te <lonMin> <latMin> <lonMax> <latMax> -tr <格距> <格距> -r average dem.tif dem_crop.tif
   ```
   範圍用 `projection` 的四邊，不要用比它小的陸地範圍，否則邊緣的線會被切斷。
4. 用固定高度產生等高線，第一條是一個等高距，**不產生 0 m 線**（0 m 線和海岸線重疊，還會把海面雜訊畫成碎線）：
   ```
   gdal_contour -a elev -fl 500 1000 1500 2000 2500 3000 3500 dem_crop.tif contours_raw.geojson
   ```
5. 刪掉碎線。長度單位是度，門檻是「格距 × 10」（格距 0.01° 時為 0.1°，約 10 km 周長）：
   ```
   ogr2ogr -dialect sqlite -sql "SELECT * FROM contours_raw WHERE ST_Length(geometry) >= 0.1" contours.geojson contours_raw.geojson
   ```
6. 轉成地方包格式。`--tolerance` 取格距的一半；**不要加 `--bbox`**（它會把線切成碎段，裁切交給圖層的 `clipToLand`）。先 dry-run：
   ```
   node tools/geojson-to-place.js contours.geojson --as lines --key contours --value-field elev --tolerance 0.005 --dry-run
   node tools/geojson-to-place.js contours.geojson --as lines --key contours --value-field elev --tolerance 0.005 --out places/<id>/contours.js
   ```
7. 對照〈等高線品質標準〉逐項檢查。不合格就回到第 2 步調整格距或等高距重跑，不要手改 `contours.js`。
8. 在 `contours.js` 檔頭寫下：DEM 名稱與版本、格距、重採樣方式、等高距、碎線門檻、簡化容差、線數與頂點數。在 `sources.js` 加上 DEM 的出處與授權。接到地方包上（見第 4 步）。

沒有 GDAL 時，先告訴用戶要安裝 GDAL（例如 `conda install gdal`，或 OSGeo4W），或改用陰影底圖。不要用其他方式手工描線或用合成高度場（`make-contours.js`）代替真實 DEM。

### 等高線品質標準（真實與虛構都適用）

這份標準來自臺灣第一版等高線的問題。那一版（`places/taiwan/contours.js`，2026-12-02 量測）用 250 m 等高距畫出 15 個高度，共 1,251 條線、34,879 個頂點；其中 533 條只有 1–2 個不同的點（畫出來是點或尖刺），802 條總長不到 0.03°（約 3 km）。地圖上看起來是滿山的碎圈和雜點，看不出山脈走向。

**格距與等高距**：目標是全國圖上約 6–9 個高度。

| 地方 | 最高點 | 地圖寬度 | 格距 | 等高距 | 加粗線（`majorEvery`） |
|---|---|---|---|---|---|
| 規則 | H | W 度 | 約 W ÷ 400，取 0.005 / 0.01 / 0.02 | H ÷ 8，取 100 / 200 / 250 / 500 / 1000 | 等高距 × 2–4 |
| 臺灣本島 | 3,952 m | 約 4.4° | 0.01° | 500 m | 1,000 m |
| 韓國 | 1,947 m（漢拏山） | 約 7.5° | 0.02° | 250 m | 1,000 m |

低矮的離島（例如金門、澎湖）可能一條線都沒有，這是正確的，在圖例或限制裡說明即可，不要為了它們調小等高距。

**合格門檻**（用戶測試時對照）：

- [ ] 沒有 0 m 線；每條線的 `value` 都是等高距的整數倍。
- [ ] 沒有少於 4 個不同點的線；沒有總長低於「格距 × 10」的線。
- [ ] 國家級地圖：線數 600 條以內、頂點 25,000 個以內、檔案 400 KB 以內。
- [ ] 相鄰高度的線不交叉。交叉代表簡化容差太大，把 `--tolerance` 降到格距的一半以下。
- [ ] 全景（縮放 1 倍）能看出主要山脈的走向；放大到 3 倍時線條平滑，沒有鋸齒或像素階梯。
- [ ] 圖例寫的等高距和加粗線，與資料實際值一致。

**樣式**：等高線在陸地色階上要看得見但不搶色，用深棕 `#5a3d22`、`width` 0.6–0.8、`opacity` 0.4–0.6、`halo: "#f3e6c8"`；`labelMinZoom` 至少 2.4，避免全景時數字擠成一團。等高線預設關閉（不放進任何模式的 `layers`），讓讀者需要時再開；高低的第一眼仍由陰影底圖負責。

### 已經太密的等高線：就地精簡

既有 `contours.js` 太花（像臺灣第一版 1,251 條）但沒有 DEM 可重做時，用 `tools/thin-contours.js` 就地篩選，只留主要高度並刪碎段：

```
node tools/thin-contours.js places/<id>/contours.js --keep 1000,2000,3000 --min-len 0.08 --out places/<id>/contours.js --force
```

先備份原檔到 `_archive/backups/<日期>/`。`--keep` 只留這些公尺數的線，`--min-len` 丟掉總長（度）太短的碎段。臺灣用這個方式從 1,251 條降到 51 條（6 千頂點、120 KB）。這是權宜的「看得出主脊」版本，不等於從 DEM 重做的乾淨版本。沒有 node 時，同樣的篩選邏輯用任何語言讀 `MapKitPlace.contours.items` 都能做。

## 3. 虛構世界：合成等高線

虛構世界沒有 DEM，可以用山脊和山峰的設定合成高度場，再算出等高線。範本 `places/demo-fantasy/terrain.json` 就是例子：

1. 寫 `places/<id>/terrain.json`：
   - `bounds` 等於 `projection` 的範圍。
   - `ridges`：山脈的走向線、高度、半寬。可以直接沿用議題裡 `ridge` 的座標，兩者才會對齊。
   - `peaks`：單獨的山峰。
   - `interval`：等高距。
   - `cell`：格距；0.05–0.08 度通常夠用。
2. 先預覽再寫入：
   ```
   node tools/make-contours.js places/<id>/terrain.json --dry-run
   node tools/make-contours.js places/<id>/terrain.json --out places/<id>/contours.js
   ```
3. 圖層的 `legend` 一定要寫「虛構地形」。產生的檔頭已經註明是合成資料。

想調整形狀時，改 `terrain.json` 再重跑，不要手改 `contours.js`。重跑時檔案已經存在，工具會拒絕寫入：先備份舊檔，再加 `--force`。

## 4. 接上地方包（所有線圖層都一樣）

1. 在頁面的 `<script>` 中加上線資料檔，放在 `metrics.js` 之前。
2. 在 `config.layers` 加圖層，`source` 是資料鍵名：
   ```js
   { "id": "contours", "label": "等高線", "type": "lines", "source": "contours", "clipToLand": true,
     "legend": "等高線（每 500 m）",
     "style": { "color": "#5a3d22", "width": 0.7, "opacity": 0.55, "majorEvery": 1500, "majorWidth": 1.4,
                "labelField": "value", "labelSuffix": " m", "labelMinZoom": 1.6 } }
   ```
   各類線的建議樣式：
   - 等高線：`clipToLand: true`，深棕，細，加 `halo: "#f3e6c8"`，`majorEvery` 取間距的 3–5 倍。
   - 河流：`color: "#3f6f8f"`，`width: 1`，不裁切。
   - 古道、商路：`dash: "5 4"`，`labelField: "name"`。
   - 國界、戰線：深紅，`dash: "2 3"`。
3. 想讓圖層出現在某個模式或議題，就把 id 加進該模式或議題的 `layers`。
4. 驗收：照 `AGENTS.md` 的完成定義做。另外確認：
   - [ ] 線條和底圖、邊界對得上，沒有偏移（偏移通常代表經緯度順序寫反了）。
   - [ ] 區域顏色很深時線條仍然看得見；看不見就加 `halo` 或調 `opacity`。
   - [ ] 放大到 `labelMinZoom` 以上時，標籤會出現。

## 5. 需要新的圖層類型時（改引擎）

先跟用戶說明缺口，同意後再改 `js/map-kit.js`，並先備份。通用線圖層就是照這個模式加進來的，可以搜尋 `lineLayers` 找到所有接點：

- 讀設定：`lineLayers`、`lineItems()`。
- 繪製：`renderMap()` 裡有兩段 `lineLayers.forEach`，前一段在陸地外框之前畫線，後一段在議題標籤之前放標籤。
- 圖例：`renderLegend()` 裡的 `lineLayers.forEach`。
- 開關：圖層按鈕與 `state.layers` 是通用的，新圖層只要 id 在 `config.layers` 就能開關。
- 檢查：`tools/check-place.js` 的圖層檢查要同步加上新類型。
