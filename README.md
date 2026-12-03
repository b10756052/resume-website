# resume-website

蘇志傑 Jay Su 的個人履歷與作品集網站。

以實際專案呈現前端工程能力，涵蓋架構設計、效能優化、測試策略與自動化部署；每項成果都附優化前後的數字與量測方式，以具體成果與技術實作展現解決問題的能力。

**網站：<https://b10756052.github.io/resume-website/>**

![網站首頁](docs/images/home.png)

## 技術重點

- **Angular 22 SSG**：建置時預先產生各頁面的 HTML，包含 SEO 與社群分享所需的 Meta 標籤。
- **Signals 與 Zoneless**：使用 OnPush 與 Signals 管理畫面狀態，降低不必要的變更偵測。
- **CI/CD 自動化部署**：透過 GitHub Actions 自動執行 Lint、Test 與 Build，全部通過後才部署至 GitHub Pages。
- **AI Agent 開發工作流**：以 Spec、Ticket、TDD 與 Code Review 串接開發流程，規則寫在 `CLAUDE.md`。

## 從哪裡看起

| 想了解的內容 | 對應檔案 |
| --- | --- |
| 行事曆效能優化與前後對照 Demo | `src/app/case-studies/calendar-performance/` |
| Azure Pipelines 共用套件發版與 Hotfix 自動化 | `src/app/case-studies/release-pipeline/` |
| AI Agent 前端開發流程 | `src/app/case-studies/agent-workflow/` |
| 設計系統與架構決策 | `DESIGN.md`、`docs/adr/` |
| AI Agent 實作規範 | `CLAUDE.md`、`CODING_STANDARDS.md`、`docs/agents/` |
| CI/CD 自動化部署 | `.github/workflows/` |

## 專案內容說明

網站文案由私有素材草稿整理並經過去識別化處理，不包含公司內部系統、套件或專案名稱。

## 本機開發

環境需求：Node.js 22.22.3 以上

```bash
# 安裝依賴
npm install
# 啟動開發伺服器（http://localhost:4200/）
npm start
# 執行測試
npm test -- --watch=false
# 執行程式碼檢查
npm run lint
# 建置正式版本（輸出到 dist/resume-website/browser/）
npm run build
```

## 維護文件

部署設定、畫面截圖腳本與社群分享圖的維護方式，請參考 [docs/maintenance.md](docs/maintenance.md)。
