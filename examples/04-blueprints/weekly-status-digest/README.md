# 📊 Blueprint: weekly status digest

A short leadership update every Monday, written for you whether or not you remember to ask.

| Setting | Value |
|---|---|
| **Run in the cloud** | On |
| **Trigger** | Schedule → Weekly, Monday, morning (UTC-anchored) |
| **Type** | Personal |
| **Tools** | List PRs · Search PRs · List issues · Search issues (read-only) |
| **AI credit limit** | Low (see [`ai-credit-limits`](../../03-machines/ai-credit-limits/)) |

## Prompt

```text
Summarize activity in this repository from the past 7 days: PRs merged, PRs waiting
on review for more than 2 days, new issues by label, and anything labeled "blocked".
Write it as a short leadership update with a "Needs attention" section at the top.
Keep it under 200 words. Don't change any issues or pull requests.
```

## Try it

1. Create the automation on your [demo repo](../../00-demo-kit/) and choose **Create and run**.
2. Open the run and read the digest.
3. Turn it into a document: in a chat, ask *"Turn this digest into a one-page Word doc with Wins, Risks, and Asks"* (see [canvases](../../05-control-room/canvases/)).

## Variations

- **Portfolio:** Run one digest per repository and combine the results, or use an appropriately authorized MCP server. Built-in GitHub tools are scoped to the automation's repository; listing other repositories in the prompt does not grant access.
- **Teams-ready:** "…formatted to paste into a Microsoft Teams chat."
