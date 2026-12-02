# resume-website

個人履歷網站。

## 資料夾結構

| 路徑 | 說明 | 版控 |
| --- | --- | --- |
| `notes/` | 履歷素材與草稿 | 私有，不在本 repo |
| `.scratch/` | Agent skills 的 spec 與 tickets | 只留在本機 |
| `GLOSSARY.md`、`CLAUDE.md`、`docs/` | 用語定義與 Agent 開發流程設定 | 本 repo |
| `src/` | Angular 網站原始碼 | 本 repo |

網站文案從私有的素材草稿去識別化、精修後，才放進 `src/app/content/site-content.ts`。

## 開發

需要 Node 22.22.3 以上（Angular 22 的要求）。

| 指令 | 用途 |
| --- | --- |
| `npm install` | 安裝依賴 |
| `npm start` | 開發伺服器（`http://localhost:4200/`） |
| `npm test` | 執行測試（Vitest）；加 `-- --watch=false` 只跑一次 |
| `npm run build` | 建置並預先產生所有路由的靜態 HTML，輸出在 `dist/resume-website/browser/` |

## 部署

網站是純靜態檔案（`angular.json` 的 `outputMode: "static"`），部署到 GitHub Pages 的專案頁 `https://b10756052.github.io/resume-website/`。

- **base href**：設定在 `angular.json` 的 `configurations.production.baseHref`，目前是 `/resume-website/`。之後若改成使用者站（`<帳號>.github.io`）或自訂網域，把它改成 `/`；repo 改名時改成 `/<新 repo 名稱>/`。
- **部署流程**：`.github/workflows/deploy-pages.yml` 會依序安裝依賴、測試、建置，再部署到 GitHub Pages。push 到 master 就會部署，也可以在 Actions 頁手動觸發；repo 的 Settings → Pages 的 Source 設成 GitHub Actions。
