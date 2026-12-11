# 🏷 Blueprint: new issue triage

Label and acknowledge every new issue within minutes, without giving the automation the power to close or assign anything.

| Setting | Value |
|---|---|
| **Run in the cloud** | On (event triggers are cloud-only) |
| **Trigger** | Issue opened |
| **When triggered, can change** | Only the triggering issue |
| **Can be triggered by** | Only people |
| **Require write access to trigger** | Your choice. Uncheck it to triage issues from outside contributors. |
| **Type** | Shared (acts as Copilot, visible to the team) |
| **Tools** | Read issue · List labels · Update issue or PR labels · Add PR or issue comment |
| **Do not grant** | Update issue state · Update assignees |

## Prompt

```text
When a new issue is opened, read it and:
(1) apply one area label from the existing labels,
(2) apply "needs-info" if reproduction steps or acceptance criteria are missing,
(3) post a short, friendly comment summarizing your understanding and listing any questions.
Do not close or assign issues.
```

## Try it

1. Create it on your [demo repo](../../00-demo-kit/). The setup script already created the `area:*` and `needs-info` labels.
2. Open the demo issues. Because you're testing your own automation instead of the Bug Intake Line, skip the script's check that the Bug Intake Line automations are enabled:

   ```bash
   SKIP_CHECK=1 ./seed-issues.sh YOUR-ORG/copilot-factory-demo
   ```

   If the Bug Intake Line automations are also enabled, both will triage the issues. Run `./enable-automations.sh YOUR-ORG/copilot-factory-demo --disable` first to compare results cleanly.
3. Compare the results with the expected outcomes in [`seed-issues/README.md`](../../00-demo-kit/seed-issues/).

## Take it further

Add a reproducer and a supervisor that learns from your label corrections. See the [automation group demo](../../06-mega-factory/automation-group/).
