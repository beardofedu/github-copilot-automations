# 04 · Blueprints: copy-and-paste automations

Each blueprint is a complete automation recipe: settings, a least-privilege tool list, and a prompt you can paste. Create them with **Automations → Create automation → Create manually** (see [`03-machines`](../03-machines/)), or paste the prompt into **Create with Copilot**.

| Blueprint | For | Trigger | Writes? |
|---|---|---|---|
| [`weekly-status-digest/`](weekly-status-digest/) | PM · Manager | Weekly schedule | No (read-only) |
| [`new-issue-triage/`](new-issue-triage/) | PO · Dev | Issue opened | Labels and a comment on the triggering issue |
| [`review-comment-radar/`](review-comment-radar/) | Dev | Weekday schedule | No (read-only) |
| [`release-notes-drafter/`](release-notes-drafter/) | PM | Weekly schedule | Opens a PR |

All four work against the [demo repo](../00-demo-kit/). Replace `my-org/my-repo` when you use them on a real repo.

## More ideas by role

| Role | Idea | Trigger |
|---|---|---|
| PM / PO | Flag issues with no acceptance criteria ([example](../03-machines/event-triggered-automation/)) | Issue opened |
| Manager | "Stuck work" report ([example](../03-machines/scheduled-automation/)) | Weekly |
| Director | Portfolio roll-up from separate per-repo reports, or with an appropriately authorized MCP server | Weekly |
| Developer | Reproduce reported bugs ([example](../06-mega-factory/automation-group/)) | Issue labeled `bug` |
| Developer | Attach screenshots of UI changes | PR ready for review |
| Tech lead | Investigate failed CI runs | Workflow run failed |
