# Triage Labels

The skills speak in terms of five canonical triage roles. This file maps those roles to the actual label strings used in this repo's issue tracker.

本 repo 使用 local markdown tracker，標籤字串寫在每張 ticket 檔案的 `Status:` 行，採中英對照格式。

| Label in mattpocock/skills | Label in our tracker            | Meaning                                  |
| -------------------------- | ------------------------------- | ---------------------------------------- |
| `needs-triage`             | `needs-triage(待評估)`          | Maintainer needs to evaluate this issue  |
| `needs-info`               | `needs-info(待補資訊)`          | Waiting on reporter for more information |
| `ready-for-agent`          | `ready-for-agent(可交給 Agent)` | Fully specified, ready for an AFK agent  |
| `ready-for-human`          | `ready-for-human(需人工處理)`   | Requires human implementation            |
| `wontfix`                  | `wontfix(不處理)`               | Will not be actioned                     |

When a skill mentions a role (e.g. "apply the AFK-ready triage label"), use the corresponding label string from this table.

完成的 ticket 寫 `Status: resolved`：它不是 triage 角色，不加中文對照；`Blocked by` 依它判斷解除阻擋（見 `issue-tracker.md`）。

Edit the "Label in our tracker" column to match whatever vocabulary you actually use.
