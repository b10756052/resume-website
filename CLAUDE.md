# resume-website

寫或審查程式碼前，先讀 `CODING_STANDARDS.md`。

## Agent skills

### Issue tracker

Issues 與 spec 以 local markdown 存放在 `.scratch/`（已列入 .gitignore，不進 git）。See `docs/agents/issue-tracker.md`.

### Triage labels

五個 triage 角色採中英對照字串，例如 `needs-triage(待評估)`。See `docs/agents/triage-labels.md`.

### Domain docs

Single-context：根目錄 `GLOSSARY.md` + `docs/adr/`。See `docs/agents/domain.md`.

### Ticket 實作流程

- 每張 ticket 在全新的 session 跑 `/implement <ticket 路徑>`，只讀這張 ticket 需要的檔案。
- `/implement` 只能由使用者輸入，agent 呼叫不到。由其他 session 派發 ticket 時，brief 要寫出它的流程：先用 `tdd` skill 在路由層級切點（`src/testing/open-route.ts`）做紅綠循環，再依下一條做 code-review（2026-11-29 retro）。
- 紅綠循環只跑單檔：`npx ng test --watch=false --include=<spec 路徑>`（約 8 秒）；全部測試留到收尾再跑。
- `/implement` 收尾做一次 code-review。交付後依使用者回饋改了手寫程式，改完用選項問答問使用者要不要再審，由使用者決定（2026-11-30 ticket 17 retro：審完後又大改，提交的版本沒審過；每輪都自動重審會拖慢調整）。
- code-review 依手寫變更量決定做法：以 `git diff --stat` 的新增行數計，只算 `.ts`、`.html`，不算 `.spec.ts`、`.scss` 與 CLI 產生的樣板（測試與樣式已有 lint 把關）。這條優先於 skill 內建的流程（2026-11-29 決定，ticket 05 retro 調整）：
  - 300 行以內：由執行的 session 自己對照 `CODING_STANDARDS.md` 和 ticket 審查一次，結果分成「規範」和「需求」兩段回報。
  - 超過 300 行：照 code-review skill 開兩個平行 sub-agent。
- 派 sub-agent 一律指定 `model: sonnet`，包括探索、走讀，以及 code-review skill 開的審查 sub-agent，以節省成本；ticket 實作的 session 本身不在此限（2026-11-29 決定）。
- 定期維護（2026-11-29 決定）：兩個指令都只能由使用者輸入，session 收尾時提醒使用者即可。
  - 每張 ticket 收尾時，提醒使用者在同一個 session 跑 `/mattpocock-skills:retro`。
  - 每完成 3～5 張 ticket（約在 05、08、11 完成後），提醒使用者跑 `/mattpocock-skills:improve-codebase-architecture`。

## UI 設計 skills

已安裝且保留：

| Skill | 範圍 | 用途 |
| --- | --- | --- |
| `huashu-design` | 全域（`~/.claude/skills/`） | 三方向門：先出方向卡與初稿給使用者選；只用於原型，不用於正式網站實作 |
| `impeccable` | 全域 plugin | 設計 hook（每次 Edit／Write UI 檔都會掃描）、`audit`、`polish`、`critique` 等指令；也有自己的出方向流程（`init`、new-work） |
| `frontend-design` | 全域 plugin | 動工前規劃配色、字體、版面，避開 AI 預設外觀 |
| `web-design-guidelines` | 全域 | 依 Web Interface Guidelines 審查 UI |
| `angular-developer`、`angular-new-app` | 全域 | Angular 實作與建立專案 |

### 衝突處理規則

- **開始任何會產出新視覺設計、或改變畫面風格的工作前，先用選項式問答詢問使用者由哪個 skill 主導。** 每個選項都要說明：
  - 優點與缺點
  - 預期效果：大概會產出什麼風格，會寫出哪些檔案，流程要多久、多耗 token
  - 和其他設計 skill 的衝突，以及會怎麼處理
  不自行決定，也不同時讓兩個 skill 決定方向。
- `huashu-design`、`impeccable`、`frontend-design` 都會自己決定設計方向；同一階段只能有一個主導。
- **先看草圖再選方向**：不論由哪個 skill 主導，每個候選方向都先做成首屏草圖（真實內容）並截圖，使用者看過後才選要做成完整版的方向，不只憑文字方向卡決定（2026-11-28 決定）。每一版草圖交付前，照 `docs/agents/sketch-critique.md` 做讀者自評，附上結構提案。草圖變體用 `npm run shots -- --css <檔>` 注入樣式，不改原始碼；還沒有頁面可注入的新畫面，草圖寫成 HTML 放 `.scratch/<ticket>/sketches/`，用 `file://` 網址截圖（`dist/` 會被 `ng build` 清掉，ticket 21 retro）；改到紙上也印的區塊（抬頭、工作經歷、作品、技能、證照與學歷）時，草圖附一張 `--print` 列印版，紙上要不要跟由使用者決定（2026-12-02 ticket 20 retro）。
- **截圖與列印**：先 `npx ng build`，再在背景跑 `npm run serve:dist -- [port]` 提供 build 產物，不開 dev server（Remote Control 遠端操作時 `preview_start` 會卡住）。截圖用 `npm run shots`，列印 PDF 用 `npm run print-pdf`，用法見各腳本開頭註解。交付畫面前，用 `npm run ink` 在截圖上量關鍵的頂端對齊與相鄰間距，數字寫進回報；對齊以截圖像素為準（ticket 20 retro：canvas 估中文字高誤差約 10px）。用完把這次開的伺服器關掉。
- **設計文件的唯一依據是 `DESIGN.md`。** 原型階段照 `huashu-design` 寫 `direction-approved.md`、`polish-log.md`；使用者選定方向後，整理成根目錄的 `DESIGN.md`（可用 `/impeccable document`），之後實作只看 `DESIGN.md`。spec 的「視覺方向」段只寫「以 DESIGN.md 為準」，huashu 的檔案隨原型保存當紀錄。改設計時同步更新 `DESIGN.md`。
- **Angular 實作階段**：用 `frontend-design` 加 `angular-developer`，依 `DESIGN.md` 落地。`frontend-design` 只負責落地品質，不重新選方向；Impeccable hook 在旁即時掃描；上線前跑 `/impeccable audit`，再跑 `/impeccable polish`；`web-design-guidelines` 選用。
- Impeccable hook 回報的問題：真的有問題就修；確定是誤判才用最窄範圍的 ignore，並在回覆中說明；不確定就保留並說明原因。
