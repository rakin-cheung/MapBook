# 公開發布與部署指南

這份文件說明怎樣把 MapBook 安全地公開成網站。項目是純靜態網站，不需要後端伺服器。

## 公開前必讀

1. **Git 歷史會完整公開。** 把 repo 轉成 public 後，舊 commit、已刪除檔案、commit author email 都可能被看到。刪除目前工作區的檔案不會刪除歷史。
2. 目前歷史中的 commit author 使用過個人 Gmail。若不想公開，最乾淨做法不是直接轉 public，而是建立一個新的 public release repo，只放審核過的目前快照；原 repo 保持 private 作為工作 repo。改寫歷史或 force-push 屬破壞性操作，不要在未備份前做。
3. 先跑秘密掃描。快速正則掃描不代表安全；建議用 `gitleaks` 掃全歷史。
4. 公開網站上的所有 HTML/SVG/JS/資料都會被訪客下載。技術上不能防止複製；保障靠授權、署名要求、出處與維護紀錄。
5. `robots.txt` 只是給搜尋引擎的建議，不是存取控制。

## 本地產生公開成品

```bash
node tools/build-catalog.js
node tools/check-place.js world
node tools/build-site.js --site-url "https://你的正式域名"
```

未決定正式域名時可以先省略 `--site-url`；這樣不會產生 sitemap。不要長期用 preview URL 當 sitemap  canonical URL。

`tools/build-site.js` 會產生 `dist/`，白名單式複製：

- `index.html`
- `css/`、`js/`、`icons/`、`places/`
- `LICENSE`、`NOTICE.md`、`LICENSES/`
- `public/` 裡的 `about/`、`robots.txt`、`_headers`

不複製：

- `_archive/`、`docs/`、`tools/`、`.github/`
- `AGENTS.md`、handover、內部工作文件
- `places` 裡的 `.aux.xml`、`.wld`、`.broken-*` 等非執行檔

## GitHub Pages（較簡單）

Repo public 後可用 `.github/workflows/pages.yml` 自動部署。

1. GitHub repo → **Settings → Pages**
2. **Build and deployment / Source** 選 **GitHub Actions**
3. push 到 `main`，或手動跑 **Deploy static site to GitHub Pages**
4. 網址通常是：

```text
https://<owner>.github.io/MapBook/
```

 workflow 會自動：

- 檢查世界地圖：`node tools/check-place.js world`
- 重建目錄：`node tools/build-catalog.js`
- 產生 `dist/` 與 sitemap
- 用官方 Pages actions 部署

注意：GitHub Pages 網站本身是公開的。免費個人帳戶通常要求 repo 是 public 才能用 Pages；即使 repo 是 private，Pages 網站也不應視為私密。

## Cloudflare Pages（適合自訂域名／CDN）

Cloudflare Pages 支援 private 或 public repo。即使 repo public，也可以用它取得較好的 CDN、自訂域名與 `_headers` 支援。

1. Cloudflare Dashboard → **Workers & Pages**
2. **Create application → Pages → Import an existing Git repository**
3. 選 `MapBook`
4. 建議設定：
   - Production branch: `main`
   - Build command:

     ```bash
     node tools/build-catalog.js && node tools/build-site.js
     ```

   - Build output directory: `dist`
5. 第一次部署後記下正式 `*.pages.dev` 或自訂域名
6. 在 Pages 專案環境變數加入：

```text
SITE_URL=https://你的正式域名
```

然後重新部署，sitemap 才會使用正式 canonical URL。

Cloudflare 會讀取 `dist/_headers`，加入 CSP、nosniff、Referrer-Policy 等基本安全標頭。CSP 因為目前頁面仍有 inline script/style，所以仍含 `'unsafe-inline'`；日後若要收緊，需要先移除 inline 程式。

## 自訂域名

- 在域名註冊商開 WHOIS privacy。
- 用 Cloudflare DNS 時，在 Pages → Custom domains 加入域名，按指示建立 CNAME。
- HTTPS 應由托管方自動簽發；不要自己把證書私鑰放入 repo。
- 域名帳戶、GitHub、Cloudflare 都要開 2FA。

## 發布前檢查清單

- [ ] 工作區已整理並提交；沒有誤把臨時檔放入版本控制
- [ ] 已決定是否接受 commit author email 與完整歷史公開
- [ ] 全歷史秘密掃描通過
- [ ] `LICENSE`、`NOTICE.md`、about 頁內容已由作者確認
- [ ] 敏感地名／邊界用詞已按 `.github/CONTRIBUTING.md` 原則檢查
- [ ] `node tools/check-place.js world` 通過
- [ ] `node tools/build-site.js --site-url <正式網址>` 成功
- [ ] 本地用靜態伺服器預覽 `dist/`，主要頁面與來源視窗正常
- [ ] GitHub、Cloudflare、域名帳戶已開 2FA

## 私密預覽

公開網站不能用 robots.txt 或隱藏網址保護。若需要私密預覽，使用 Cloudflare Access、Basic Auth、或 hosting 平台提供的 access control；不要把未公開資料放上公開 Pages production。
