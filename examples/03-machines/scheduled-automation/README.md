# ⏱ Scheduled automation (create manually)

**Builds:** a weekly "stuck work" report. **Who:** managers and tech leads.

## Steps

1. Click **Automations → Create automation → Create manually**.
2. **Name:** `Stuck work report`
3. Turn on **Run in the cloud** so it runs while your laptop is closed. Leave it off for a local automation.
4. **Trigger:** Schedule → **Weekly**, Monday, early morning. Cloud schedules are anchored in **UTC**, so convert from your local time.
5. **Type** (cloud): **Personal**, since it's a report for you.
6. **Tools** (cloud): Read only: **List PRs**, **Search PRs**, **List issues**, **Search issues**.
7. **Prompt:**

   ```text
   Create a "stuck work" report for this repository:
   - Open pull requests with no review activity in the last 3 days (author, age, title)
   - Issues labeled "blocked" or with no update in 14+ days
   - Anything assigned to someone who hasn't commented in 7+ days
   Put a 3-bullet "Needs attention" summary at the top. Keep it under 250 words.
   Don't change any issues or pull requests.
   ```

8. Optionally, set an **AI credit limit** (see [`ai-credit-limits`](../ai-credit-limits/)).
9. Open the dropdown next to **Create** and click **Create and run** to test it now.

## Check it

- **Automations** shows the name, schedule, repository, and **last run status**.
- Open the run to read the session log and the report.

## Variations

| Change | Result |
|---|---|
| Cadence → daily | A daily stand-up prep |
| Run one report per repository | Inputs for a portfolio roll-up |
| Add **Create issue** to the tools | It files the report as an issue each week |

Built-in GitHub tools are scoped to the automation's repository; a prompt filter alone
cannot grant cross-repository access. Combine the separate reports yourself, or use an
appropriately authorized MCP server and review its access before configuring a roll-up.
