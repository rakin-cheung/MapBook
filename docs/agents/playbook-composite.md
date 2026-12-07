# Playbook：合併頁（例：「把韓國和台灣按真實位置放在一起，也能單獨看」）

目標：一個頁面同時載入兩個以上的地方包，各自畫在真實經緯位置上，而且可以只顯示其中一個。**地方包本身一個字都不改**；差別只在頁面和一份合併設定。

目前狀態：引擎還不支援。第 5 節是要加的引擎功能，動手前要先跟用戶說明並徵得同意（`AGENTS.md` 規矩 3）。在引擎支援之前，不要用以下做法湊合：

- 在同一頁連續載入兩個地方包的腳本。後載入的 `window.MapKitPlace.config` 等鍵會覆蓋前一個，畫面會只剩一國，或資料錯配。
- 把兩國的 `geometry`、`indicators` 手工合併成第三個地方包。資料會有兩份，以後一邊更新，另一邊就過時。
- 為了畫面緊湊而平移、縮放某一國（例如把臺灣往北移）。位置必須是真實經緯。需要插圖框時另議，並在圖上標明「位置示意」。

## 1. 命名與檔案

依 [`contracts.md`](contracts.md)〈頁面與命名〉：

```
places/east-asia/composite.js   ← 合併設定（只有這一份是新資料）
places/east-asia/index.html     ← 合併頁（其他地圖的資料用 ../<id>/ 載入）
js/catalog.js                   ← 加一筆，再跑 node tools/build-catalog.js
```

合併頁的資料夾裡只放 `composite.js`、可選的合併底圖（`assets/relief.png`）和說明。不要把各國資料複製進來。

## 2. 頁面寫法：每個地方包載完就收起來

每載完一個地方包，就把 `window.MapKitPlace` 收進 `window.MapKitPlaces.<id>`，再清空，讓下一個地方包從空物件開始。這樣地方包檔案不必改，`metrics.js` 在載入當下讀到的也是自己那一國的資料。

```html
<script>window.MapKitPlaces = {}; window.MapKitPlace = {};</script>

<!-- korea：腳本清單和順序照抄 places/korea/index.html -->
<script src="places/korea/config.js"></script>
… （同 places/korea/index.html，到 issues.js 為止）
<script>MapKitPlaces.korea = window.MapKitPlace; window.MapKitPlace = {};</script>

<!-- taiwan：腳本清單和順序照抄 places/taiwan/index.html -->
<script src="places/taiwan/config.js"></script>
…
<script>MapKitPlaces.taiwan = window.MapKitPlace; window.MapKitPlace = {};</script>

<script src="places/east-asia/composite.js"></script>
<script src="js/icons.js"></script>
<script src="js/skins.js"></script>
<script src="js/map-kit.js"></script>
<script>MapKit.bootComposite("app");</script>
```

規矩：

- 每個地方包的腳本清單，直接照該地方自己的頁面（`places/korea/index.html`、`places/taiwan/index.html`）抄，順序不變。地方頁面新增腳本時，合併頁也要跟著加。
- 收起來用的 id 必須等於地方 id（資料夾名稱）。

## 3. `composite.js` 欄位

```js
window.MapKitComposite = {
  id: "east-asia",
  title: "韓國與臺灣",
  places: ["korea", "taiwan"],            // 繪製順序；也是「顯示」按鈕的順序
  show: ["korea", "taiwan"],              // 開頁時顯示哪些
  projection: {                            // 各地方包 projection 範圍的聯集，再四邊各加 3–5%
    type: "equirectangular", standardParallel: 30,
    lonMin: 117.5, lonMax: 132.5, latMin: 21.2, latMax: 39.2,
    pad: [36, 28, 36, 48], innerWidth: 700
  },
  relief: null,                            // 可選：一張涵蓋整個聯集的底圖；沒有就用各地方包自己的 relief
  modes: [
    { id: "people", label: "人口", scale: "joint",
      colorView: { korea: "pop", taiwan: "pop" } },
    { id: "economy", label: "經濟規模／地區收入", scale: "perPlace",
      colorView: { korea: "grdp", taiwan: "income" } }
  ],
  background: null,                        // 可選：鄰國背景地方包 id（只畫灰色陸地，見第 4 節）
  limitations: ["…"]
};
```

- `projection`：取各地方包 `projection` 的經緯聯集（不是 `relief` 範圍），`standardParallel` 取聯集的中間緯度。韓國 32.95–38.75°N 與臺灣 21.68–26.60°N 的聯集約 21.7–38.8°N，中間緯度約 30°。聯集不可跨越 180° 經線。
- `modes[].colorView`：每個地方各自指向自己 `metrics.items` 裡的 id。某地方沒有對應指標時省略那一國，那一國就畫成無資料陸地，圖例寫明「臺灣：無此指標」。
- `modes[].scale`：
  - `perPlace`（預設）：每個地方各自分級、各自出圖例，排名也只在自己國內排。
  - `joint`：所有地方合在一起分級、共用一個圖例，排名跨國排。**只有在單位、定義、年份都相同時才可以用**，例如人口、面積、人口密度（同為人／km²，年份差一年以內，並在圖例寫明各國年份）。
  - 金額類（GRDP、所得、出貨額）幣別不同，一律 `perPlace`。不要自己用匯率換算成同一幣別再 `joint`；只有兩國機關都公布官方美元或 PPP 區域數列時才可以討論，而且要先問用戶。

## 4. 合併頁要有的行為

這是給改引擎時的驗收規格，也是用戶測試時的對照表。

| 行為 | 規格 |
|---|---|
| 真實位置 | 所有點、線、面、底圖都用各自的經緯畫在同一個投影上，不平移、不縮放 |
| 顯示切換 | 左側「顯示」區：每個地方一顆鈕，外加「全部」。關掉一國就把它的區域、點位、線圖層、底圖、標籤全部隱藏 |
| 單獨顯示 | 只開一國時，視圖縮放到該地方包自己的 `projection` 範圍；切回「全部」時回到聯集全景 |
| 網址 | `?show=korea`、`?show=korea,taiwan`；選取區域用 `?sel=korea:11`，跨國對照用 `?sel=korea:11&cmp=taiwan:63000`（單一地方頁的網址同步已實作，見 `contracts.md`〈驗收〉） |
| 兩區對照 | 單一地方頁已有（`fillComparePanel`）。合併頁要允許 A、B 屬於不同地方包：每列用各自地方包的指標與格式；名次各在自己國內排。倍數與百分點差只在該模式 `scale: "joint"` 時才算，`perPlace`（幣別、口徑不同）只並列數字，不算倍數 |
| 排行榜 | `type: "ranking"` 已有。`joint` 模式可跨國排一張榜；`perPlace` 模式每國一張榜，不混排 |
| id 不衝突 | 引擎內部一律用 `<地方id>:<區域id>` 當鍵（例如 `korea:11`、`taiwan:63000`）。地方包裡的 id 不改 |
| 檔案卡 | 點區域時，右側用該區域所屬地方包的 `metrics.panel.region`；全國摘要改成每國一張分頁 |
| 議題 | 議題屬於各自的地方包。進入某國議題時自動「單獨顯示」該國，離開議題時恢復原本的顯示狀態 |
| 圖層 | 圖層按鈕取各地方包 `config.layers` 的聯集（同 id 合成一顆鈕，例如兩國的 `ports` 一起開關）；某國沒有該圖層就跳過 |
| 主題色 | 用合併頁自己的 `theme`（沒有就用第一個地方的）；各地方包的類別色維持原樣 |
| 鄰國 | 引擎只畫地方包列出的區域。中國、日本等鄰國不會出現，海面會很空。需要時另做一個 `background` 地方包（Natural Earth admin-0，所有值 `null`），只畫灰色陸地與國名，標「背景，無資料」 |

## 5. 引擎要加的東西（需同意，先備份 `js/map-kit.js`）

- `MapKit.bootComposite(rootId)`：讀 `window.MapKitComposite` 和 `window.MapKitPlaces`，為每個地方建立各自的 regions、metrics 分級和檔案卡，再交給同一個 SVG 繪製。
- 現有的 `place()` 只回傳單一地方。改成「目前作用中的地方」或「依區域 id 前綴查地方」，`MapKit.boot()` 的單一地方頁面行為必須完全不變。
- `state.show`：顯示中的地方清單，接上圖層、標籤避讓、hover、點選與縮放。
- `tools/check-place.js` 要能檢查合併頁：每個收起來的地方包各跑一次現有檢查，再檢查 `composite.js`（`places` 都存在、`colorView` 指到的指標都存在、`joint` 模式的單位一致、`projection` 涵蓋所有地方）。

回歸測試（交給用戶）：`places/korea/index.html`、`places/taiwan/index.html`、`places/demo-fantasy/index.html` 的外觀和行為都不變。

## 6. 驗收

照 `AGENTS.md` 的完成定義，另外對照第 4 節的表逐項看。回報時列出：

- 每個模式在各國分別用了哪個指標、`scale` 是哪一種，以及為什麼可以或不可以 `joint`。
- 哪些國家在哪些模式是「無此指標」。
- 是否有背景鄰國，來源與授權。
