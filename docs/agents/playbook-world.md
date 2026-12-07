# Playbook：世界地圖與上層地圖（`places/world/`）

世界地圖是整個專案的起點。讀者先看到全世界，點國家看數字，有詳細地圖的國家再飛進去。

它是**一個普通的地方包**（`places/world/`），用同一個引擎 `js/map-kit.js` 畫。和其他地方包的差別只有幾個選填設定（第 3 節）。沒寫這些設定的頁面，行為和以前一樣。

虛構世界的「總地圖」也用同一套做法（第 6 節）。

## 1. 檔案

| 檔案 | 內容 | 誰改 |
|---|---|---|
| `places/world/index.html` | 標準引擎頁：先載地方包，再載 `js/icons.js`、`js/skins.js`、`js/map-kit.js`，最後 `MapKit.boot("app")` | 手改 |
| `places/world/config.js` | 投影、模式、圖層、`ui`、限制說明 | 手改 |
| `places/world/metrics.js` | 指標、類別、檔案卡、排行榜 | 手改 |
| `places/world/geometry.js` | 國界（經緯度） | **只由** `tools/build-world.js` 產生 |
| `places/world/indicators.js` | 每國一列：數字（各帶年份）、首都、分區、`place` | 同上 |
| `places/world/capitals.js`、`detail.js` | 點圖層資料（首都、有詳細地圖的國家） | 同上 |
| `places/world/history.js` | 2010–2025 歷年數列（時間軸、小折線、變化） | 同上 |
| `places/world/sources.js` | 出處 | 同上 |
| `tools/build-world.js` | 下載世界銀行數字、整理國界、寫上面五個檔 | 手改 |

## 2. 資料

- 國界：Natural Earth 1:110m Admin 0 – Countries（公有領域）。不畫南極洲。香港、新加坡在 1:110m 沒有面，`SMALL` 畫成小圓，並在限制說明寫明「不是邊界」。
- 數字：World Bank WDI API（CC BY 4.0）。每國取最近一年有值的資料（`mrnev=1`），年份逐國存。人口密度＝人口 ÷ 面積。

  | 模式 | 著色指標 | 卡片另列 |
  |---|---|---|
  | 人口、經濟規模、人均所得、人口密度 | `SP.POP.TOTL`、`NY.GDP.MKTP.CD`、`NY.GDP.PCAP.CD`、人口 ÷ `AG.SRF.TOTL.K2` | 面積 |
  | 產業 | 工業占 GDP `NV.IND.TOTL.ZS` | 製造業占 GDP `NV.IND.MANF.ZS` |
  | 農糧與資源 | 農林漁占 GDP `NV.AGR.TOTL.ZS` | 耕地占陸地 `AG.LND.ARBL.ZS`、自然資源租金占 GDP `NY.GDP.TOTL.RT.ZS` |
  | 物流與港口 | 港口貨櫃吞吐量 `IS.SHP.GOOD.TU` | 物流績效指數 `LP.LPI.OVRL.XQ`（調查，約每 2–5 年一次） |

- 歷年：同一批指標抓 2010–2025 每年一格，寫進 `history.js`；`national` 是 WLD（全世界）。臺灣沒有歷年數列。
- 世界銀行沒有臺灣的產業、農糧、物流指標；臺灣地方包的是就業人口占比，口徑不同，所以畫成無資料。
- 世界銀行沒有臺灣：`build-world.js` 直接讀 `places/taiwan/indicators.js`，不另抄一份。臺灣地方包更新後，重建世界地圖即可。
- 查不到的寫 `null`，地圖畫成斜線「無資料」。
- 投影：`equirectangular`，標準緯線 35°，緯度 -58° 到 84°。

更新數字：

```
node tools/check-fresh.js world
curl -L -o %TEMP%\ne110.geojson https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson
node tools/build-world.js %TEMP%\ne110.geojson
node tools/check-place.js world
```

`check-fresh.js` 先說「該更新了」才需要重建。重建會重抓最新值和歷年數列，舊年份若被世界銀行修正，也會一起更新。

## 3. 引擎的地圖集設定（全部選填）

| 設定 | 位置 | 作用 |
|---|---|---|
| `ui.camera: "fly"` | config | 飛行鏡頭：點一下只選取，再點同一區才飛過去；遠距離分段升空、平移、俯衝 |
| `ui.rail` | config | 右側細圖示工具列（找地方、回全圖、匯出、複製連結） |
| `ui.layerBar` | config | 底部一排圖層按鈕 |
| `ui.search` | config | 找地方（`/` 鍵）；選中後直接飛過去 |
| `ui.exportImage` | config | 匯出 PNG（2 倍、寬至少 1400 px，含標題、圖例、出處），檔名 `<id>-<colorView>.png` |
| `ui.fitClear` | config | 全圖畫面避開側欄與底部工具列 |
| `maxZoom` | config | 最大放大倍數（預設沿用引擎值；世界地圖用 40） |
| `theme.labelScale` | config | 區域名稱字級倍數 |
| `parent: {page, id, label}` | 子地圖 config | 頂部出現返回按鈕，換頁回 `places/<page>/index.html` 並停在區域 `id` |
| `regions[].place` | 上層 indicators | 這一區有詳細地圖；卡片出現「進入」，換頁到 `places/<place>/index.html` |
| `regions[].placeHref`、`placeLabel` | 同上 | 改連結網址、按鈕文字（選填） |

新圖層類型（`config.layers[]`）：

| `type` | 欄位 | 說明 |
|---|---|---|
| `"points"` | `source`、`style{shape: circle\|star\|diamond\|square, color, ring, edge, size, label, labelMinZoom, fontSize, labelSort}`、`minZoom`、`legend` | 資料在 `MapKitPlace.<source>.items`，每筆要 `lon`、`lat`；有 `region` 時點它等於點那一區 |
| `"graticule"` | `color`；間距在 `config.graticule.step` | 經緯網 |
| `"labels"` | `color` | 區域名稱開關 |

檔案卡區塊另有 `note {field}`（顯示一段文字）與 `kv` 的 `rows: [{label, field}]`。

## 4. 互動規格

| 操作 | 行為 |
|---|---|
| 點地圖上的區域 | 選取、亮起，右側出卡片。**鏡頭不動** |
| 再點同一區 | 飛過去 |
| 點排行榜一列 | 只在地圖上亮起；同一列再點才選取並飛過去 |
| 找地方 | 直接飛過去 |
| 卡片「進入詳細地圖」 | 飛近 → 變暗 → 換頁；子地圖淡入 |
| 子地圖頂部返回按鈕 | 變暗 → 換頁；上層地圖從那一區升空 |
| 方向鍵／WASD、Q／E、`+`／`-` | 平移、升降、縮放 |
| `0` | 回全圖 |
| `/`、Enter | 找地方、進入 |
| 時間軸（有歷年數列的模式） | 拖動看某一年；▶ 一年一年播放；「最新」回到各國最新的值；「數值／變化」切換地圖著色 |
| 網址 | 畫面狀態寫回網址（參數見 `contracts.md`〈驗收〉，另有 `year=`、`chg=1`），可直接分享 |

換頁時用 `sessionStorage` 的 `mapkit.nav` 交接起點與動畫。系統「減少動態」時直接跳到。

## 5. 效能規矩

- 移動中不要在地圖元素上用 CSS `filter`。區域超過 80 個（`HEAVY_REGIONS`）時，移動中加 `.is-moving`，關掉浮雕、海岸光暈與標籤。
- 飛行鏡頭的滾輪縮放只改 `transform`，停下才重畫。
- 版面量測（`fitClearBox`）依視窗大小快取，不在動畫中量。
- 改引擎繪圖後跑 `node tools/bench-interaction.js korea world`，前後比較。

## 6. 做一個虛構世界的總地圖

1. 照 `playbook-fictional.md` 做子地圖（例如 `places/<child>/`）。
2. 新建上層地方包 `places/<world-id>/`：複製 `places/world/index.html` 進去，資料檔換成自己的。
3. `config.js` 從 `places/world/config.js` 複製，改 `id`、`title`、`projection`、`modes`、`limitations`，保留 `ui`。
4. `indicators.js` 每個區域一列；有子地圖的區域加 `"place": "<child>"`。數字一律標「虛構」或「推測」。
5. 子地圖 `config.js` 加 `"parent": { "page": "<world-id>", "id": "<區域 id>", "label": "<上層名稱>" }`。
6. 想標首都或據點：加 `type: "points"` 圖層，資料寫在 `places/<world-id>/<source>.js`。
7. 進目錄：這個虛構世界在 `js/catalog.js` 的 `worlds` 加一個 `kind: "fiction"`、`groups` 加組；每張地圖的 `config.catalog.group` 填那一組；跑 `node tools/build-catalog.js`。總地圖的 `config.parent` 可以寫 `{ "page": "index", "label": "地圖目錄" }`，頂部就有返回目錄的按鈕。

## 7. 真實地方接上世界地圖

1. `places/<id>/config.js` 加 `"parent": { "page": "world", "id": "<ISO3>", "label": "世界地圖" }`。`tools/build-world.js` 會掃描所有地圖的 `parent`，自動把這一國標成「有詳細地圖」，不用手寫清單。
2. 1:110m 沒有面的小地方，在 `build-world.js` 的 `SMALL` 加一個圓（名稱、經緯度、半徑）。
3. 重建（第 2 節指令）。刪地圖時不用重建：`node tools/remove-map.js <id> --yes` 會直接拿掉世界地圖上的連結。
4. 世界銀行沒有這個地方時，比照臺灣：在 `build-world.js` 讀那個地方包的 `indicators.js`，並在 `config.limitations` 寫明口徑。
5. 寫 `config.catalog`（`group` 填現實世界裡所在區域的組），跑 `node tools/build-catalog.js`。目錄會自動把它標在那個國家上，世界地圖卡片的「詳細地圖」數也會跟著變。

## 8. 驗收

- `node tools/check-place.js world` 和每個子地圖頁都「通過」。它會交叉檢查：`parent.page` 的頁面存在、`parent.id` 在上層的區域裡、上層那一區有指回來的 `place`，以及每個 `place` 頁有 `parent`。
- 打開 `places/world/index.html`：每個模式切一次；點一國（只亮不飛）、再點（飛）；排行榜點兩下；找地方；切底部圖層；匯出圖片；進入一張詳細地圖再按返回，回來時停在那一國。主控台沒有紅色錯誤。

## 9. 還沒做

- 同一頁直接展開國家地圖（不換頁）：要引擎的 `bootComposite`（[`playbook-composite.md`](playbook-composite.md)）。
- 換日線：引擎不處理跨 ±180° 的區域。
- 實質（扣物價）GDP 與購買力平價：目前只有名目美元。
- 地方包的歷年數列：韓國 KOSIS、日本 e-Stat 的 API 要金鑰，尚未接；其他地方包的出處還沒補 `cadence`、`published`（`node tools/check-fresh.js` 會列出）。
