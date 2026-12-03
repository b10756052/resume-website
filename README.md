# resume-website

蘇志傑 Jay Su 的履歷網站：每項成果都標出優化前後的數字，並交代怎麼量的。

**網站：<https://b10756052.github.io/resume-website/>**

![網站首頁](docs/images/home.png)

## 技術重點

- **Angular 22 SSG**：`outputMode: "static"`，主頁、三篇案例研究與 404 頁在建置時預先產生 HTML；連結預覽的 meta 標籤也寫在 HTML 裡。
- **Signals 與 zoneless**：standalone component 搭配 OnPush，畫面狀態用 `signal`／`computed`。
- **路由層級測試**：Vitest 透過 `src/testing/open-route.ts` 用真實路由設定開啟頁面、注入假內容，只檢查使用者看得到的畫面。
- **CI 與自動部署**：PR 跑 lint、測試和建置；push 到 master 時同樣檢查，全部通過才由 GitHub Actions 部署到 GitHub Pages。
- **AI Agent 工作流**：spec → ticket → TDD → code review，流程設定在 `CLAUDE.md` 與 `docs/agents/`。

## 資料夾結構

| 路徑 | 說明 | 版控 |
| --- | --- | --- |
| `src/` | Angular 網站原始碼 | 本 repo |
| `scripts/` | 建置與畫面驗證腳本：404 頁、截圖、列印 PDF、分享圖 | 本 repo |
| `DESIGN.md` | 設計系統：色彩、字體、版面與元件規格 | 本 repo |
| `CODING_STANDARDS.md` | 程式規範 | 本 repo |
| `GLOSSARY.md` | 領域用語定義 | 本 repo |
| `docs/adr/` | 架構決策紀錄 | 本 repo |
| `CLAUDE.md`、`docs/agents/` | AI Agent 開發流程設定 | 本 repo |
| `.github/workflows/` | CI 與部署到 GitHub Pages | 本 repo |
| `.scratch/` | Agent skills 的 spec 與 tickets | 只留在本機 |

網站文案從私有的素材草稿去識別化、精修後，才放進 `src/app/content/site-content.ts`。

## 開發

需要 Node 22.22.3 以上（Angular 22 的要求）。

| 指令 | 用途 |
| --- | --- |
| `npm install` | 安裝依賴 |
| `npm start` | 開發伺服器（`http://localhost:4200/`） |
| `npm test` | 執行測試（Vitest）；加 `-- --watch=false` 只跑一次 |
| `npm run build` | 建置並預先產生所有路由的靜態 HTML，輸出在 `dist/resume-website/browser/` |
| `npm run lint` | 依序跑 ESLint、Stylelint、Prettier，全部通過才算過 |

### Lint

| 工具 | 檢查範圍 | 重點 |
| --- | --- | --- |
| ESLint（`angular-eslint`、`typescript-eslint`） | `.ts`、`.html` | JS／TS 與 Angular 的建議規則；template 加上無障礙規則；selector 用 `app` 前綴。設定在 `eslint.config.js` |
| Stylelint（`stylelint-scss`） | `.scss` | 顏色只在 `src/styles.scss` 定義成 token，其他檔案不寫 hex、顏色名稱或 `rgb()` 等函式；巢狀最多 2 層；不用 `@import`；不用 `&-xxx` 拼 class 名稱。設定在 `.stylelintrc.json` |
| Prettier | `.ts`、`.html`、`.scss` | 只管格式：每行 100 字、單引號。設定在 `.prettierrc` |

### 畫面驗證腳本

截圖與列印都用 build 產物，不用開發伺服器。先 `npx ng build`，再在背景跑 `npm run serve:dist`。用法寫在各腳本開頭的註解。

| 指令 | 用途 |
| --- | --- |
| `npm run serve:dist -- [port]` | 在本機提供 build 產物（預設 4400），網址對上 base href `/resume-website/` |
| `npm run shots -- <網址> [資料夾]` | 用無頭 Chrome 截桌機 1280 與手機 375 的首屏；可只截某個元素、先點擊、注入 CSS 做草圖變體、截列印版 |
| `npm run print-pdf -- <網址> <輸出.pdf>` | 印成 A4 PDF 並回報頁數（列印版最多 2 頁） |

## 部署

網站是純靜態檔案（`angular.json` 的 `outputMode: "static"`），部署到 GitHub Pages 的專案頁 `https://b10756052.github.io/resume-website/`。

- **base href**：設定在 `angular.json` 的 `configurations.production.baseHref`，目前是 `/resume-website/`。之後若改成使用者站（`<帳號>.github.io`）或自訂網域，把它改成 `/`；repo 改名時改成 `/<新 repo 名稱>/`。
- **部署流程**：`.github/workflows/deploy-pages.yml` 會依序安裝依賴、lint、測試、建置，任一步失敗就不部署。push 到 master 就會部署，也可以在 Actions 頁手動觸發；repo 的 Settings → Pages 的 Source 設成 GitHub Actions。
- **404 頁**：`npm run build` 結束後，`postbuild`（`scripts/copy-404.mjs`）把預先產生的 `404/index.html` 複製成根目錄的 `404.html`，GitHub Pages 遇到不存在的網址會回傳它。
- **連結預覽**：每個路由的 description 與 OG／Twitter 標籤由 `src/app/share-preview-title-strategy.ts` 依路由設定寫入。分享圖 `public/og-image.png` 由 `scripts/og-image.html` 截圖產生，成果數字、姓名或職稱改了要重產（做法寫在該檔開頭）。改自訂網域時，`site-content.ts` 的 `siteUrl` 要跟著改，OG 的絕對網址才會對。
