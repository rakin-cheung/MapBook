# Playbook：新建真實地方（例：「我想看看歐洲的」）

目標：產出 `places/<id>/`（頁面是裡面的 `index.html`）。打開後可以看到區域邊界、至少一個有出處的指標，以及標明待補的位置。格式見 [`contracts.md`](contracts.md)。

## 1. 先問清楚三件事

用戶通常只說了地名。以下三點一次問完（用選擇題），不要邊做邊猜：

- **區域層級**：例如歐洲可以用國家（約 45 個），或 NUTS-1／NUTS-2（約 90／240 個）。層級越細資料越難湊，建議先用國家。
- **範圍邊界**：哪些算在內？例如俄羅斯、土耳其、海外屬地、冰島。
- **想看什麼**：人口、經濟、能源、糧食、交通……先選 1–3 項當指標；議題之後再加。

用戶說「你決定」時就用建議值，並在回報時寫明你選了什麼。

## 2. 取得邊界

依授權由寬到嚴選來源，並寫進 `sources.js` 與 `config.credits`：

| 來源 | 適合 | 授權 |
|---|---|---|
| Natural Earth（admin-0 國家、admin-1 省州；10m／50m） | 國家級、省級 | 公共領域 |
| Eurostat GISCO（NUTS，1:20M 或 1:10M） | 歐盟統計區 | 需標示出處 |
| geoBoundaries（ADM0–ADM2） | 全球各國的行政區 | CC BY 4.0 |
| GADM | 細行政區 | **限非商業**，用前要告訴用戶 |

轉換成地方包格式（先 `--dry-run` 看頂點數，再正式寫入）：

```
node tools/geojson-to-place.js 下載的.geojson --as geometry --key geometry --id-field ISO_A2 --name-field NAME_ZH --bbox -25,34,45,72 --tolerance 0.02 --dry-run
node tools/geojson-to-place.js 下載的.geojson --as geometry --key geometry --id-field ISO_A2 --name-field NAME_ZH --bbox -25,34,45,72 --tolerance 0.02 --out places/europe/geometry.js
```

- `--bbox` 會丟掉框外的多邊形（例如法屬圭亞那），大陸本體不受影響。
- 頂點超過 4 萬時，加大 `--tolerance`（0.02 → 0.05）。
- `--id-field` 要選穩定、唯一的代碼（ISO、NUTS_ID），不要用名稱。
- 工具會印出 `indicators.regions` 骨架，貼進 `indicators.js` 後補上中文名。檢查標籤位置：狹長或彎曲的區域（挪威、克羅埃西亞）通常要手動移。

工具還做不到的事（合併區域、修拓撲），用 mapshaper（`npx mapshaper`）處理，再交給上面的工具。

## 3. 寫 config

把 `places/demo-fantasy/` 裡**除了 `geometry.js` 以外**的檔案複製到 `places/<id>/`（`geometry.js` 已經在第 2 步產生，不要被範本蓋掉）（範本的 `index.html` 一起複製過來，見 `contracts.md`〈頁面與命名〉），改 `<title>`、載入畫面的地名與資料檔清單。目錄條目寫在 `config.catalog`（`group` 填所在區域的組，例如 `east-asia`；沒有就在 `js/catalog.js` 的 `groups` 加一組 `{ id, world: "earth", label }`），再跑 `node tools/build-catalog.js`。接著修改 `config.js`：

- `projection`：範圍取 bbox；`standardParallel` 取中間緯度（歐洲約 52）。
- 刪掉虛構範本才有的東西：`graticule: false`、`theme.realm`、虛構的 `intro`／`credits`／`yearNote`。真實地方保留經緯網。
- 刪掉範本的 `contours.js`、`terrain.json`、`issues.js` 內容和對應的腳本行（議題之後再加）。
- 真素材盾徽：能找到官方國旗、國徽、市徽／道徽，或授權清楚的旗幟與標誌時，寫進 `emblem` 與 `regionEmblems`，圖放 `assets/crests/`。規則見手冊「盾徽」。找不到就先留空，引擎會用字母盾。

## 4. 放資料

要齊哪些主題、分幾步補，見 [`handbook-real-place-data.md`](handbook-real-place-data.md)（暫定）。寫入欄位與出處的做法照 [`playbook-data.md`](playbook-data.md)。常用的來源：

| 主題 | 來源 |
|---|---|
| 人口、GDP、產業 | Eurostat、World Bank WDI、各國統計局 |
| 糧食、農業 | FAOSTAT |
| 能源、進口依賴 | Eurostat energy、IEA（部分需付費）、UN Comtrade |
| 港口 | Eurostat maritime（貨運量）、UN/LOCODE（座標） |
| 機場 | OurAirports（座標、IATA）、Eurostat avia（旅客） |
| 鐵路、公路 | OpenStreetMap（Geofabrik 或 HOTOSM 匯出），簡化後用 `geojson-to-place.js --as lines` |
| 地鐵、輕鐵（城市包） | 若該城有市區軌道：地鐵與輕鐵放進同一 `metro` 層、同一個圖層按鈕（例如「地鐵／輕鐵」），不要拆成兩個鈕。視覺上可用線型／粗細分辨。來源優先官方可再使用的線位；否則與重鐵一致用 OSM（`railway=subway`、`railway=light_rail`），並與已入 `railways` 的 `railway=rail` 去重。分類以可核對的來源標籤為準。 |

所有數值都要標年份；取不到的寫 `null`。不同國家的口徑若不一致（年份不同、定義不同），寫進指標的 `legend`。

## 5. 底圖（可選）

陰影地形可以讓地圖立體。Natural Earth 的 `SR_50M`（公共領域）是 EPSG:4326，可以直接裁切：

```
gdal_translate -projwin <lonMin> <latMax> <lonMax> <latMin> -of PNG SR_50M.tif places/<id>/assets/relief.png
```

`config.relief` 的四個邊界要填裁切後的**實際**範圍（`gdalinfo` 可查），否則底圖會錯位。沒有 GDAL 時跳過這一步，並告訴用戶。

## 6. 驗收

照 `AGENTS.md` 的完成定義做。另外對照地圖確認：

- [ ] 海岸線和國界的形狀正確，沒有因為簡化而出現破洞或尖刺。
- [ ] 每個區域都有顏色，或顯示斜線（無資料）；沒有區域因為 id 對不上而消失。
- [ ] 回報時列出每個指標的出處和年份，以及所有待補項。
