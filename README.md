# resume-website

個人履歷網站。

## 資料夾結構

| 路徑 | 說明 | 版控 |
| --- | --- | --- |
| `notes/content/` | 去識別化的履歷素材草稿（含待確認項），網站文案的參考來源 | 私有 repo `resume-notes` |
| `notes/private/` | 原始資料：AI 個人知識庫、原始筆記、講稿、自評表，含內部系統等敏感資訊 | 私有 repo `resume-notes` |
| `.scratch/` | Agent skills 的 spec 與 tickets | ❌ 只留在本機 |
| `GLOSSARY.md`、`CLAUDE.md`、`docs/` | 用語定義與 Agent 開發流程設定 | ✅ 本 repo |

`notes/` 本身是一個獨立的 git repo，被本 repo 的 `.gitignore` 忽略。兩邊各自 commit、各自 push，本 repo 公開時不會帶出任何草稿或其歷史。

更新內容的流程：先在 `notes/private/` 記錄原始資料，依 `notes/content/README.md` 的去識別化規則整理成草稿；要公開的部分（網站文案、案例研究等）精修後，再複製到本 repo。
