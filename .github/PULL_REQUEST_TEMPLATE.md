## 摘要

<!-- 這個 PR 改什麼？為什麼？ -->

## 資料與授權

- [ ] 新增／修改的數字有來源、年份與口徑
- [ ] 第三方素材／數據的授權已核對並保留 attribution
- [ ] 沒有提交秘密、API key、個人資料或臨時檔
- [ ] 地名／邊界表述保持中性；高敏感爭議沒有主權斷語

## 驗證

- [ ] `node tools/check-place.js <id>` 通過（或已逐條說明 WARN）
- [ ] 如改了目錄條目：已跑 `node tools/build-catalog.js`
- [ ] 如影響世界地圖：`node tools/check-place.js world` 通過
- [ ] 已在瀏覽器切換相關模式／議題，Console 沒有紅色錯誤

## 其他

<!-- 截圖、限制、待補事項、Reviewer 應注意的地方 -->
