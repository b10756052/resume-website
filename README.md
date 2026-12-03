# resume-website

蘇志傑 Jay Su 的個人履歷與作品集網站。

以實際專案呈現前端工程能力，涵蓋架構設計、效能優化、測試策略與自動化部署；每項成果都附優化前後的數字與量測方式，以具體成果與技術實作展現解決問題的能力。

**網站：<https://b10756052.github.io/resume-website/>**

![網站首頁](docs/images/home.png)

## 技術重點

- **Angular 22 SSG**：使用 Static Site Generation，在建置時預先產生首頁、案例研究頁與 404 頁的 HTML，讓頁面內容與 SEO、社群分享的 Meta 標籤能直接出現在初始 HTML 中。
- **Signals 與 Zoneless**：使用 Signals 管理畫面狀態，搭配 OnPush 與 Zoneless 變更偵測機制，明確控制畫面更新時機。
- **CI/CD 自動化部署**：使用 GitHub Actions 執行 Lint、Test 與 Build，檢查全部通過後才部署至 GitHub Pages。
- **AI Agent 開發工作流**：以 Spec、Ticket、TDD 與 Code Review 建立開發流程，並將規範整理成可重複使用的 Agent 工作指引。

## 案例研究

| 案例 | 展示內容 |
| --- | --- |
| 行事曆效能優化 | 大量事件渲染、效能瓶頸分析與優化前後的實際量測 |
| Azure Pipelines 自動化 | 共用套件發版流程、版本檢查與 Hotfix 自動化 |
| AI Agent 開發工作流 | 調查、規格、核准、實作、審查、交付六道關卡，含人工核准與雙 Agent 審查 |

## 工程文件

| 想了解的內容 | 對應檔案 |
| --- | --- |
| 設計系統與架構決策 | `DESIGN.md`、`docs/adr/` |
| 程式碼規範與 Agent 工作流程 | `CLAUDE.md`、`CODING_STANDARDS.md`、`docs/agents/` |
| CI/CD 自動化設定 | `.github/workflows/` |

## 專案內容說明

工作案例以可公開的職責與成果重新整理；涉及內部細節的流程與程式碼，均使用通用名稱及重新撰寫的示意範例呈現。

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
