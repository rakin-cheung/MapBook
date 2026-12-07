# Playbook：補資料、加指標、加議題

目標：在既有地方包上改資料，讓地圖能回答用戶的問題。完整欄位表在 `README.md`〈metrics.js〉〈issues.js〉；本文件只講做法。範例：數值型與類別型指標看 `places/demo-fantasy/metrics.js`，完整的真實地方看 `places/korea/metrics.js`。

## 補一個數值

1. 找到值放在哪裡：`indicators.js` 的區域欄位（指標用 `field` 讀取），或 `metrics.js` 指標的 `values`。
2. 填入數字，並在 `sources.js` 加一條出處（`title`、`site`、`date`、`href`、`covers`）。
3. 年份或口徑和其他值不同時，寫成 `{ v: 數字, extra: "2022 年" }`，或寫進指標的 `legend`。
4. 有官方說法但不公開的，寫 `{ status: "suppressed", why: "…" }`；確定是零的，寫 `{ status: "zero" }`。真的不知道，就維持 `null`。

## 加一個指標（地圖著色）

1. 在 `metrics.items` 加一項：
   - 數值型：`id`、`label`、`group`、`format`、`ramp`、`legend`、`year`，以及 `field` 或 `values`。
   - 類別型（勢力、氣候帶、方言區）：`categories: [{ id, label, color }]`，`values` 填類別 id。
2. 要讓它成為主畫面，在 `config.modes` 加一個模式，`colorView` 填這個 id；否則它會出現在「次要色階」。
3. 要在檔案卡顯示，就在 `panel.region` 的 `stats` 區塊加 `{ metric: "<id>" }`。要在滑過時顯示，就加進 `metrics.tooltip`。

數值型預設用自然斷點分 5 級。區域少於 8 個時，`classes` 設 3。

## 加一個議題（用地圖回答一個問題）

議題適合「為什麼」「哪裡最……」這類問題，例如進口依賴、糧食自給、天災、山脈對發展的影響、地域對立。結構從 `places/demo-fantasy/issues.js` 複製：

1. `question` 寫用戶的問題；`lead` 寫一句結論；`points` 寫 2–4 個要點。
2. `metric`：通常是類別型，把各區域分成 3–5 類，例如「依賴進口／自給／輸出」。
3. `regionNotes`：寫關鍵區域在這個議題裡的角色，點選區域時會顯示。
4. `overlay`：
   - `lines`：`ridge` 山脊、`path` 流向或路線、`divide` 分界。
   - `points`：`quake` 地震、`peak` 山峰、`pass` 關隘、`event` 事件、`storm` 颱風。
   - 座標要真實；虛構世界則要和地圖一致。
5. `status`：數據還沒補齊時寫「框架 · 數據待補」。
6. `sources`、`links`（連到相關議題的 id）、`layers`（進入議題時要打開的圖層，預設全關）。

政治、地域議題要寫歷史成因和現況，不要只寫標籤。對立雙方的說法都要列出，並寫明是誰的觀點。

## 港口、機場分級與用詞

- 港口分級：`config.portTiers: [{ min, label, tone: "gateway" | "regional" | "local", scale }]`，由大到小排列，最後一級的 `min` 寫 0。`label` 要寫出門檻和單位。
- 機場：`category: "international"` 會畫紅框，其餘畫灰框。
- 用詞：
  - `points.unit`：港口規模的單位。
  - `metrics.regionNoun`：區域的稱呼（州、省、領地）。
  - `config.summaryLabel`：全國摘要的標題。
  - `config.lineLabels`、`config.lineLegend`：鐵公路類型的名稱。
  - `config.yearNote`：頁尾的年份短語。

## 驗收

照 `AGENTS.md` 的完成定義做。另外確認：

- [ ] 新指標或議題的圖例數字合理（每級都有區域，沒有全部擠在同一級）。
- [ ] 回報時列出新增或修改的數字，以及各自的出處。
