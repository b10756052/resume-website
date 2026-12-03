# 維護說明

## 部署

網站是純靜態檔案（`angular.json` 的 `outputMode: "static"`），部署到 GitHub Pages 的專案頁 `https://b10756052.github.io/resume-website/`。

- **部署流程**：`.github/workflows/deploy-pages.yml` 依序安裝依賴、lint、測試、建置，任一步失敗就不部署。push 到 master 就會部署，也可以在 Actions 頁手動觸發；repo 的 Settings → Pages 的 Source 設成 GitHub Actions。PR 由 `ci.yml` 做同樣的檢查，只檢查、不部署。
- **base href**：設定在 `angular.json` 的 `configurations.production.baseHref`，目前是 `/resume-website/`。改成使用者站（`<帳號>.github.io`）或自訂網域時改成 `/`；repo 改名時改成 `/<新 repo 名稱>/`。
- **網址改了**：`site-content.ts` 的 `siteUrl` 要跟著改，列印版抬頭的網址與連結預覽的 og:url、og:image 才會對。
- **404 頁**：`npm run build` 結束後，`postbuild`（`scripts/copy-404.mjs`）把預先產生的 `404/index.html` 複製成根目錄的 `404.html`，GitHub Pages 遇到不存在的網址會回傳它。

## 連結預覽

- 每個路由的 description 與 OG／Twitter 標籤由 `src/app/share-preview-title-strategy.ts` 依路由設定寫入。
- 分享圖 `public/og-image.png` 由 `scripts/og-image.html` 截圖產生。成果數字、姓名或職稱改了要重產，做法寫在該檔開頭。
- favicon 是 `public/favicon.svg`，`favicon.ico` 是給不支援 SVG favicon 的瀏覽器的備援。

## 畫面驗證腳本

截圖與列印都用 build 產物，不用開發伺服器。先 `npx ng build`，再在背景跑 `npm run serve:dist`。詳細用法寫在各腳本開頭的註解。

| 指令 | 用途 |
| --- | --- |
| `npm run serve:dist -- [port]` | 在本機提供 build 產物（預設 4400），網址對上 base href `/resume-website/` |
| `npm run shots -- <網址> [資料夾]` | 用無頭 Chrome 截桌機 1280 與手機 375 的首屏；可只截某個元素、先點擊、注入 CSS 做草圖變體、截列印版 |
| `npm run print-pdf -- <網址> <輸出.pdf>` | 印成 A4 PDF 並回報頁數（列印版最多 2 頁） |

## Lint

`npm run lint` 依序跑 ESLint（`.ts`、`.html`，含 template 無障礙規則）、Stylelint（`.scss`，顏色只能用 `src/styles.scss` 的 token）、Prettier（格式），全部通過才算過。規則在 `eslint.config.js`、`.stylelintrc.json`、`.prettierrc`。
