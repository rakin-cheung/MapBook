# 地圖標記與工具列圖示

`icons/cut/` 的 15 張切圖，以及 `sprite-sheet.png`、`sprite-sheet.svg`、`cut-guide.md`，來自全域設計師 2026-12-01 的韓國地圖 HUD 圖示大圖（4×4、每格 256 px，格心錨點）。地圖標記是實心色塊加一圈 `#efe8dc` 細邊；工具列按鈕是同一套幾何的淺色板加深色嵌片，適合深色面板。

對應：

- 標記：`port` → `marker-port.png`，`limestone` → `marker-limestone.png`，`coal` → `marker-anthracite.png`，`iron` → `marker-iron.png`，`rice` → `marker-rice.png`，`fish` → `marker-fish.png`
- 按鈕：`btn-layer-ports` / `materials` / `industry`，`btn-view-overview` / `rice` / `fish`，`btn-reset-view` / `help` / `sources`
- 第 (3,3) 格是對位十字，不是圖示，未採用
- 石灰石、無煙煤、鐵礦等色階視圖沒有專用按鈕切圖，介面上只用文字，不另外自繪

引擎在 `js/icons.js` 以 `imageSrc` 指向切圖，整格縮放（含細邊），不要只縮填色。地圖標記建議 16–24 px，按鈕 24–32 px。沒有切圖時才回退 `symbols.svg` 線稿。

設計師註：此次對比是在海色與深色面板上測的，淺色陸地上的對比未測。
