# ⛽ AI credit limits

Cloud automations can cap how many AI credits they consume. Local automations don't support limits.

## Set a limit

1. Create or edit a **cloud** automation.
2. Expand **AI credit limits** directly below the prompt box. When the section is collapsed, it shows whether any limits are set.
3. Fill in only the limits you want. Leave a limit empty to skip it.

## Choose sensible limits

| Automation | Starting point |
|---|---|
| Read-only report (status digest, stuck work) | Low. It reads and summarizes. |
| Triage (labels and a comment) | Low per run, but it runs on every issue, so watch the total |
| Reproduce bugs or write code | Higher. It runs commands and may iterate. |

1. Run it a few times with **Create and run** or **Run now**.
2. Check the usage of those runs.
3. Set the limit with some headroom above the typical run.

## Other ways to control spend

- Use **lighter models** for simple automations.
- Keep prompts **scoped** ("only issues opened in the last 7 days").
- Use **trigger filters** (labels, paths, queries) so the automation runs only when needed.
- For dynamic workflows, ask for a limit when you run them: *"…with an AI credit limit of N"*.

📖 [Setting AI credit limits for cloud automations](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/using-automations)
