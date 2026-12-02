# Issue tracker: Local Markdown

> `.scratch/` 已列入 `.gitignore`，不會進 git，也沒有雲端備份。

Issues and specs for this repo live as markdown files in `.scratch/`.

## Conventions

- One feature per directory: `.scratch/<feature-slug>/`
- The spec is `.scratch/<feature-slug>/spec.md`
- Implementation issues are one file per ticket at `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01`, never a single combined tickets file
- Triage state is recorded as a `Status:` line near the top of each issue file (see `triage-labels.md` for the role strings)
- Comments and conversation history append to the bottom of the file under a `## Comments` heading
- 使用者改了驗收條件時，直接改寫 `## Acceptance criteria` 裡的那一條（附日期），原因寫進備註：驗收條件要一直是最新的，審查 agent 拿它對照 diff（2026-11-30 ticket 17 retro）。

## When a skill says "publish to the issue tracker"

Create a new file under `.scratch/<feature-slug>/` (creating the directory if needed).

## When a skill says "fetch the relevant ticket"

Read the file at the referenced path. The user will normally pass the path or the issue number directly.
