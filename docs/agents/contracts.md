# 地圖資料合約、引擎限制、驗收

本文件是資料格式的唯一說明處；各 playbook 只引用它，不重抄。`metrics.js`、`issues.js` 的完整欄位表在 `README.md` 和 `places/korea/issues.js` 的檔頭註解。

## 頁面與命名

這一節是命名與存放位置的唯一規則。**一張地圖＝一個資料夾**：頁面、資料、素材、目錄條目都在 `places/<id>/` 裡，搬走或刪掉資料夾就等於搬走或刪掉整張地圖。

| 東西 | 規則 | 例 |
|---|---|---|
| 地圖 id | 小寫英文、數字、連字號（`^[a-z][a-z0-9-]*$`）。真實國家用英文通用名，不用 ISO 代碼、不用中文、不加年份或版本 | `korea`、`taiwan`、`japan`、`demo-fantasy` |
| 次國家地方 | `<國家>-<地方>` | `japan-kyushu`、`china-guangdong` |
| 合併頁 id | 用地區名；沒有合適地區名時用 `<id>-<id>` | `east-asia`、`korea-taiwan` |
| 資料夾 | `places/<id>/`，與 `config.id` 完全相同 | `places/taiwan/` |
| 頁面 | 資料夾裡的 `index.html`。連結一律寫到 `index.html`（`file://` 打開資料夾只會看到檔案清單） | `places/taiwan/index.html` |
| 素材 | 資料夾裡的 `assets/`，`config.js` 裡的路徑相對於頁面（`assets/relief.png`）。不寫 `basePath` | `places/taiwan/assets/crests/` |
| 目錄條目 | `config.js` 的 `"catalog"` | 見下 |
| 入口 | 根目錄的 `index.html` 是地圖目錄，**永遠不載入地方包**；它讀 `js/catalog.js`（世界與分組）和 `js/catalog-data.js`（`node tools/build-catalog.js` 掃描 `places/` 產生） | — |
| 世界總地圖 | 固定是 `places/world/`，普通地圖，加選填的 `ui`、`parent`、`place` 設定。規則見 [`playbook-world.md`](playbook-world.md) | — |
| 地圖之間的連結 | `config.parent.page` 與 `regions[].place` 只寫 id（目錄寫 `"index"`），引擎組出網址 | `"parent": { "page": "world", "id": "TWN" }` |
| `<title>` | `<地方中文名>：<主題>` | `臺灣 22 縣市：人口、產業…` |

`config.catalog`：

```js
"catalog": {
  "group": "east-asia",          // js/catalog.js 的 groups 之一；組決定它在哪個世界（現實世界，或某本小說的虛構世界）
  "order": 20,                   // 組內排序，小的在前
  "name": "臺灣", "sub": "本島、澎湖、金門、馬祖",
  "desc": "一兩句介紹", "tags": ["人口", "經濟"],
  "at": [121, 23.7],             // 選填：現實世界的位置 [經度, 緯度]；不寫時用世界地圖 place 指向這張圖的國家
  "hidden": false                // 選填：true 時保留資料夾，但目錄不列出
}
```

`js/catalog.js`（全站，手寫）：

- `worlds`：每個世界一個畫面，互不混在同一張圖上。現實世界只有一個（`kind: "real"`）；**一本小說或一個項目一個虛構世界**（`{ id, kind: "fiction", label: "《書名》", sub, lead }`）。目錄左上的世界切換會列出所有世界。
- `groups`：清單分組，`{ id, world, label }`，可以折疊。現實世界按地區分（東亞、東南亞、歐洲…）；虛構世界按書裡的地區或卷分。沒有地圖的組與世界不顯示。

規矩：

- 根目錄只放 `index.html`、`AGENTS.md`、`README.md` 和共用資料夾（`js/`、`css/`、`icons/`、`tools/`、`docs/`、`places/`、`_archive/`）。不要在根目錄放新頁面或臨時檔。
- 不另做 `<id>-v2`、`<id>_new`、`<id>-test` 資料夾。改版就改原資料夾，舊版備份到 `_archive/backups/<日期>/`。
- 新地圖做好後：寫好 `config.catalog`，跑 `node tools/build-catalog.js`（目錄條目、縮圖、區域數、模式數，以及 `index.html` 的 `<noscript>` 連結）。
- 刪地圖：`node tools/remove-map.js <id>`（預覽）→ 加 `--yes`。資料夾移到 `_archive/removed/<id>-<日期>/`，上層地圖指過來的 `place` 與目錄一起拿掉；`--restore <id>` 還原。子地圖的 `config.parent` 指向被刪的地圖時只會提醒，要自己改。
- 每個地圖頁的 `<body>` 開頭要有載入畫面（照 `places/demo-fantasy/index.html` 複製 `<div id="mk-boot">` 與 `../../js/boot.js` 兩行，改 `.mk-boot-title` 的地名）。引擎畫好第一幀後會把它淡出。
- 改 id（改資料夾名）時要同步改：`config.id`、其他地圖指向它的 `parent`／`place`，再跑 `node tools/build-catalog.js`。

## 載入順序

每張地圖一個頁面，從 `places/demo-fantasy/index.html` 複製，只改 `<title>`、載入畫面的地名與資料檔清單。資料檔與頁面在同一個資料夾，共用程式在 `../../js/`、樣式在 `../../css/`。順序固定：

```
config.js → geometry.js → （選）contextLand.js → indicators.js → （選）history.js → （points / airports / railways / metro / roads / 自訂線資料 / sources）→ metrics.js → issues.js → ../../js/icons.js → ../../js/skins.js → ../../js/map-kit.js → MapKit.boot("app")
```

`metrics.js` 和 `issues.js` 要在資料檔之後載入，因為它們會讀前面的資料。`contextLand.js` 若有，放在 `geometry.js` 之後、`indicators.js` 之前。

## 每個資料檔的寫法

每個資料檔都是 `.js`，不是 `.json`（這樣用 `file://` 也能直接打開）。開頭固定兩行，再把資料掛到一個鍵上：

```js
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.<鍵> = { ... };
```

座標一律寫 **`[經度, 緯度]`**（GeoJSON 順序）。點位則用 `lon`、`lat` 欄位。

| 鍵 | 必要 | 內容 |
|---|---|---|
| `config` | 是 | 見下方〈config〉 |
| `geometry` | 是 | GeoJSON FeatureCollection。每個 feature 都要有 `properties.id`（要跟 `indicators.regions[].id` 對得上）和 `properties.name`；幾何是 `Polygon` 或 `MultiPolygon`，環必須首尾相同 |
| `contextLand` | 選 | 本圖行政區外側的示意陸地（半島或城市與大陸相連時用）。`{ source, license, href, date, year, labels, features, fade?, bbox? }`。`features` 是 GeoJSON Feature，幾何為 `Polygon` 或 `MultiPolygon`。引擎畫成淡色陸地：不可選、不著色、不列入本圖區域或指標。最外緣沿投影圖幅四邊做等寬帶狀漸隱到透明（`fade: { bandDeg }`，帶寬單位是度；未寫時引擎依投影跨度給預設值）。邊中央的等透明度線與圖框平行；四角改為圓角矩形距離（四分之一圓，半徑預設等於帶寬），不再出現直角 L 形接縫。各邊一起消失，不會因離本圖行政區較遠而呈弧或讓一角提早淡出。相連陸地的填色、海岸線與海岸光暈／外輪廓使用同一套淡出（同一圖框、同一帶寬、同一函數），線與地面一起變淡、一起消失；不是把填色遮罩再外擴成另一道邊線遮罩。本圖行政區海岸與陸路邊界保持清楚。畫在淡出帶上的相連陸地標籤依同一函數降低不透明度。`labels` 為極簡標籤 `[{ text, lon, lat, fontSize? }]`，用繁體中文。陸地幾何必須有出處與年份，不手畫假海岸。不是鄰國政區，不要為那些地區編造統計。 |
| `indicators` | 是 | `{ year, regions: [{ id, name, lon, lat, …自訂數值 }] }`。**只有這裡列出的區域會畫成本圖可選行政區並參與指標**；`lon`、`lat` 是標籤位置。相連陸地走 `contextLand`，不要列進 `regions`。 |
| `points` | 選 | 港口：`{ year, unit, nationalTotal, items: [{ id, name, lon, lat, rt, region, labelAnchor, labelDx }] }`。`rt` 是規模數值，單位寫在 `unit` |
| `airports` | 選 | `{ items: [{ id, name, lon, lat, category: "international" \| "domestic", iata, icao, passengers, passengersYear, region }] }` |
| `railways` | 選 | `{ items: [{ id, kind: "hsr" \| "main" \| "branch", name, coords: [[lon,lat],…] }] }`。重鐵／高鐵用這一層。 |
| `metro` | 選 | 城市包的地鐵與輕鐵（同一圖層、同一個開關）。`{ items: [{ id, kind: "subway" \| "light_rail", name, coords: [[lon,lat],…] }] }`。視覺上可用線型／粗細分辨地鐵與輕鐵，但不可拆成兩個圖層按鈕。國家包沒有市區軌道就省略。 |
| `roads` | 選 | `{ items: [{ id, kind: "expressway" \| "national", name, coords }] }` |
| 自訂線資料 | 選 | 任意鍵名，例如 `contours`、`rivers`：`{ items: [{ coords, value?, name?, color? }] }`。配合 config 裡 `type: "lines"` 的圖層使用 |
| `sources` | 建議 | `{ items: [{ id, title, site, date, href, covers, dataYear, published, accessed, cadence, fields, api }] }`，固定欄位見〈出處欄位〉 |
| `history` | 選 | 歷年數列，見〈歷年數列〉 |
| `metrics` | 是 | 指標與檔案卡，欄位表見 README〈metrics.js〉 |
| `issues` | 選 | 議題，欄位表見 README〈issues.js〉與 `places/korea/issues.js` 檔頭 |

## config

最小可用的 config 就是 `places/demo-fantasy/config.js`。重點欄位：

- `projection`：`{ type: "equirectangular", standardParallel, lonMin, lonMax, latMin, latMax, pad: [36,28,36,48], innerWidth: 700 }`
  - `standardParallel` 取範圍的中間緯度，形狀才不會被壓扁或拉長。
  - 範圍比陸地四邊各多約 3–5%，標籤才有空間。
- `layers`：圖層按鈕清單。內建 id 有 `ports`、`airports`、`railways`、`metro`、`roads`、`industry`、`materials`；另外可用通用線圖層：
  ```js
  { id: "contours", label: "等高線", type: "lines", source: "contours", clipToLand: true, minZoom: 1,
    legend: "等高線（每 200 m）",
    style: { color: "#5a3d22", halo: "#f3e6c8", width: 0.7, dash: "4 3", opacity: 0.6,   // halo：淺色襯底，深色區域上也看得見
             majorEvery: 1000, majorWidth: 1.4,                       // value 是 majorEvery 倍數的線畫粗
             fill: true, fillFrom: "#d4b07a", fillTo: "#3a1e08",     // 閉合圈由低到高填淺→深；也可用單一 fillColor
             fillOpacityMin: 0.30, fillOpacityMax: 0.66, fillLegend: "高程帶：平地不著色，山體越高越深",
             labelField: "value", labelSuffix: " m", labelMinZoom: 1.6, labelColor: "#5a3d22" } }
  ```
  `source` 沒寫時就用 `id` 當鍵名。單條線可以用 `color` 覆寫顏色。
- `modes`：`[{ id, label, colorView: "<metrics id>", layers: [圖層 id] }]`
- `relief`：對齊的底圖 `{ src, lonMin, lonMax, latMin, latMax, opacity, source, license, url }`。圖檔必須是 EPSG:4326（經緯度直角），範圍要寫準。
- 外觀與用詞：`theme`、`graticule`、`summaryLabel`、`yearNote`、`portTiers`、`lineLabels`、`lineLegend`、`intro`、`credits`、`limitations`
- 地圖集（選填，世界地圖與虛構總地圖用）：`ui`、`maxZoom`、`theme.labelScale`、`parent`、`regions[].place`，以及 `type: "points"`、`"graticule"`、`"labels"` 圖層。欄位表見 [`playbook-world.md`](playbook-world.md)〈引擎的地圖集設定〉。沒寫就是原本的行為。
- 盾徽：`emblem` 是全國摘要用圖；`regionEmblems` 以區域 id 對應各區用圖。物件為 `{ src, kind, fit, alt, source, license, href, downloaded }`。`src` 相對地圖頁（也就是該地圖資料夾，例如 `assets/crests/11.svg`）。`kind` 為 `emblem`、`flag` 或 `logo`。圖放在淡色純色底上完整顯示，不裁進盾形。沒有 `src`、或圖檔載入失敗時，引擎在同一塊淺底上退回字母或 `icon`。真素材優先規則見 [`handbook-real-place-data.md`](handbook-real-place-data.md)。

## 出處欄位（sources.js）

舊欄位 `title`、`site`、`date`、`href`、`covers` 照用。下面的固定欄位讓 `tools/check-fresh.js` 判斷「該更新了沒」。有寫就要照格式，`check-place.js` 會擋錯；缺了不擋，由 `check-fresh.js` 列為「無法判斷」。

| 欄位 | 格式 | 意思 |
|---|---|---|
| `id` | 字串，包內不重複 | 給 `history` 的 `src`、指標的 `src` 引用 |
| `dataYear` | 數字 | 資料所屬年份（不是發布年） |
| `published` | `YYYY-MM-DD`（或 `YYYY-MM`、`YYYY`） | 機關發布日 |
| `accessed` | 同上 | 本圖查閱或下載日；沒有 `published` 時用它推算 |
| `cadence` | `monthly`／`quarterly`／`yearly`／`biennial`／`census-5y`／`census-10y`／`irregular`／`static` | 更新週期 |
| `fields` | 指標 id 陣列 | 這條出處供應哪些指標 |
| `api` | `https://` 網址 | 機器可讀的查詢網址（有才寫） |
| `from` | 地方包 id | 數字直接讀另一個地方包，更新跟著它（例如世界地圖的臺灣） |

規則：發布日（或查閱日）加更新週期，就是預計下次發布；今天超過了，`check-fresh.js` 列為「該更新了」。

## 可信度（quality）

指標可寫 `quality`（整個指標的預設），單一值可寫 `{ v, year, quality }`。卡片數字旁會出現小徽章；`official` 不顯示。

| 值 | 徽章 | 用在 |
|---|---|---|
| `official` | 不顯示 | 官方正式數字（預設） |
| `prelim` | 暫定 | 官方暫定、之後會修正 |
| `estimate` | 推估 | 推估值，不是實測 |
| `canon` | 原文 | 虛構世界：小說原文寫明，出處寫到卷、章 |
| `inferred` | 推測 | 虛構世界：由原文推出來，原文沒寫明 |
| `fiction` | 虛構 | 虛構世界：純創作 |

不要用 `status` 表示可信度：`status` 已經用在 `missing`／`zero`／`suppressed`。虛構地方在 config 寫 `"fictional": true`，`check-place.js` 會提醒沒寫 `quality` 的指標。

值帶 `year` 時，引擎會在比該指標最新年份舊的數字旁標年份；舊 `staleAfter` 年以上（預設 3）變淡，滑過提示「可能已有新數據」。

## 歷年數列（history.js，選填）

```js
window.MapKitPlace.history = {
  years: [2010, 2011, …, 2025],          // 共用年份；單一數列可用自己的 years
  nationalLabel: "全世界",                 // 摘要卡「○○趨勢」的名稱
  items: {
    pop: {
      values: { KOR: [49.55e6, …, null] }, // 長度等於 years；沒資料寫 null
      national: [ … ],                     // 選填：全國（或全世界）數列
      breaks: [{ year: 2020, note: "基準年改版" }], // 選填：口徑改變，折線在這裡斷開，變化不跨過去
      basis: "現價美元（名目）",           // 選填：口徑，時間軸與折線的提示會顯示
      src: "wdi"                           // 選填：sources.js 的 id
    }
  }
};
```

- 指標寫 `history: true`（鍵名等於指標 id）或 `history: "<鍵名>"` 才會接上。
- 指標的 `values` 仍是「各區最新的值」，是預設畫面；`history.js` 只管歷年。兩者要同一個來源，不要另抄。
- 新的一年只能加在後面，不覆蓋舊年份。
- `change: "pct"`（預設，年平均成長）或 `"diff"`（增減，配 `changeUnit`，例如「個百分點」）；`change: false` 關掉變化。
- 有 `history` 的指標，引擎會：各年共用一套顏色分級；底部出現時間軸（播放、拖動年份、最新、數值／變化）；卡片加小折線與變化；網址加 `year=`、`chg=1`。
- `config.timeline`（選填）：`{ span: 5, playMs: 1100, ui: true, divergingRamp: [5 色] }`。
- 摘要卡可加 `{ type: "trend", title, metrics: [ids] }`，畫 `national` 數列。

## 檔案大小預算

- 邊界頂點總數以 **4 萬以內**為目標（check-place 超過會警告），每份線資料也以 6 萬以內為目標。超過就加大簡化容差（`--tolerance`）。
- 座標保留 4 位小數就夠了（約 10 m）。

## 引擎限制（遇到時要先跟用戶說明）

- 只支援等距圓柱投影：
  - 不能跨越 180° 經線（例如完整的太平洋、俄羅斯遠東）。
  - 極區會嚴重變形，範圍盡量避開緯度 75° 以上。
- 本圖可選陸地＝`indicators.regions` 列出的區域。沒列出的國家或島嶼不會畫成可選行政區，也不會有指標。若只要在圖幅裡畫出相連或鄰近的真實陸地（避免半島或陸連城市看起來像島），用選填的 `contextLand`：淡色、不可選、不可著色、沒有本圖指標。不要把鄰國政區做成可點選分區，也不要為那些地區編造統計；海洋仍只畫在真正的海上。`contextLand` 會併入海岸線與紙紋，但不會進入 `land-clip`（等高線、陰影底圖仍只裁在本圖行政區上）。外緣沿投影圖幅做等寬帶狀漸隱（邊中央為直線、四角為四分之一圓），避免無邊框視窗露出矩形切邊或直角 L 形接縫，也不會因距行政區的距離場而畫出弧形等距線；相連陸地的邊線與填色共用同一淡出，本圖行政區界不漸隱。紙紋（程序化羊皮紙噪聲）是 `userSpaceOnUse` 的重複圖樣，鋪在可平移的大地圖範圍上並裁在陸地上，隨地圖拖動，不是一張只蓋住圖幅的正方形。
- 圖層類型只有上面列的內建點線，加通用 `lines`。點狀的自訂標記（例如城堡、戰場）目前放在議題的 `overlay.points`（`kind: "event" | "peak" | "pass" | "quake" | "storm"`）。如果需要一個可以單獨開關的點圖層，就屬於改引擎，要先徵得同意。
- 引擎一頁只讀一個 `window.MapKitPlace`。在同一頁連續載入兩個地方包，後載入的會覆蓋前一個，**不可以這樣做**。要把多個地方放在同一張圖，照 [`playbook-composite.md`](playbook-composite.md)；那需要改引擎，要先徵得同意。
- 頁面之間的切換靠 `index.html` 目錄與 `config.parent`（目錄 → 世界地圖 → 各地方），不在單一地方頁面裡做切換器。

## 驗收

1. 檢查合約：`node tools/check-place.js <id>`（全部：`--all`）。有 ERROR 就修到沒有；WARN 要逐條判斷。
2. 直接雙擊 `places/<id>/index.html` 就能打開（`file://`）。要用本機伺服器時：在專案根目錄執行 `python -m http.server 8765 --bind 127.0.0.1`，然後打開 `http://127.0.0.1:8765/places/<id>/index.html`。
3. 瀏覽器會快取舊檔。改過檔案後，先在頁面上對改過的檔案執行 `fetch("<路徑>", {cache: "reload"})`，再重新載入；或在網址後加 `?r=<任意數字>`。
4. 網址參數可以直接跳到某個狀態，方便截圖：
   - `?mode=<模式id>`、`?issue=<議題id>`、`?color=<指標id>`
   - `?sel=<區域或點位id>`、`?cmp=<第二個區域id>`（兩區對照，需同時有 `sel`）
   - `?on=<圖層id,…>`、`?off=<圖層id,…>`：在模式或議題預設圖層之上再開或關
   - `?rank=<指標id>`：全國摘要排行榜的分頁
   - `?at=<經度>,<緯度>,<縮放>`：畫面中心與縮放倍數（1 = 全圖）。舊的 `?focus=<id>&scale=<倍數>` 仍可用
   - `?brief=1`、`?src=1`：打開說明、來源視窗；`?skin=<皮膚id>`
   - 引擎會把目前狀態即時寫回網址（只改上面這些鍵，`hover`、`r` 等其他參數原樣保留），所以操作到想要的畫面後直接複製網址即可。
5. 每個模式、每個議題都點一次，確認主控台沒有錯誤，再截圖給用戶。
