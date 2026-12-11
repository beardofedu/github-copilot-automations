# 🔔 Event-triggered automation

**Builds:** an automation that asks for acceptance criteria when an issue is missing them. **Who:** PMs and POs. **Needs:** a cloud automation in a private or internal repo (your [demo repo](../../00-demo-kit/)).

## Steps

1. **Automations → Create automation → Create manually**, with **Run in the cloud** on.
2. **Name:** `Acceptance criteria check`
3. **Trigger:** **Issue opened**. Then set:

   | Option | Choose | Why |
   |---|---|---|
   | **When triggered, this automation can change** | **Only the triggering issue** | Limits writes to the issue that fired it |
   | **Can be triggered by** | **Only people** | Ignores issues created by Copilot or other automations |
   | **Require write access to trigger** | ✅ checked | Ignores drive-by issues from read-only users |

4. **Type:** **Shared**, so the team sees it and it acts as Copilot.
5. **Tools:** **Read issue**, **Update issue or PR labels**, **Add PR or issue comment**.
6. **Prompt:**

   ```text
   Read the new issue. If it is a feature request or change and it doesn't include
   clear acceptance criteria, add the "needs-info" label and post one friendly comment
   that proposes 3–5 draft acceptance criteria for the author to confirm or edit.
   If it already has acceptance criteria, do nothing. Never close or assign issues.
   ```

7. Click **Create**.

## Test it

```bash
gh issue create --repo YOUR-ORG/copilot-factory-demo \
  --title "Faster conveyors" --body "Make the belts faster please."
```

Within a few minutes you should see a `needs-info` label and a comment with draft criteria. Then open an issue that *does* have criteria (seed issue `03-train-station.md`) and confirm the automation does nothing.

## Other useful event triggers

| Trigger | Idea |
|---|---|
| PR ready for review | Attach screenshots of UI changes |
| Workflow run failed | Investigate the failure and comment with the likely cause |
| PR merged | Add an entry to the changelog draft |
| Issue labeled `bug` | Try to reproduce it (see the [automation group demo](../../06-mega-factory/automation-group/)) |
