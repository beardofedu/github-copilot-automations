# 03 · Build a machine: automations

An **automation** is a prompt you write once, plus a **trigger** for when it runs, plus the **tools** it may use. Copilot runs it every time the trigger fires.

| Part | What it is | Example |
|---|---|---|
| 📜 **Prompt** | Plain-language instructions | "Summarize last week's merged PRs…" |
| 🔔 **Trigger** | Schedule, repo event, or API | Weekly · Issue opened · PR merged |
| 🔧 **Tools** | What it's allowed to do | Read issue · Update labels · Add comment |
| 🏷 **Type** | **Personal** (your identity and credits) or **Shared** (visible to the repo, acts as Copilot). You can't change it later. | Shared for team triage |
| 🧠 **Model** *(optional)* | Model, reasoning effort, agent | Default is fine to start |
| ⛽ **AI credit limits** *(optional, cloud only)* | Caps on spend | See [`ai-credit-limits`](ai-credit-limits/) |

## Local vs. cloud

| | Local automation | Cloud automation |
|---|---|---|
| Runs | On your machine, while the app is running | In the cloud, even when your laptop is asleep |
| Triggers | Schedules and on demand | Schedules, **repository events**, API |
| Repo requirements | (none) | **Private or internal** repo with Copilot cloud agent enabled. You need **write access**. |

## Examples in this folder

| Sub-folder | Trigger | Shows |
|---|---|---|
| [`scheduled-automation/`](scheduled-automation/) | Weekly | Creating an automation by hand, plus **Create and run** |
| [`event-triggered-automation/`](event-triggered-automation/) | Issue opened | Event triggers, write scope, and who can trigger it |
| [`build-with-copilot/`](build-with-copilot/) | (Copilot picks) | Describing the outcome and letting Copilot build the automation |
| [`ai-credit-limits/`](ai-credit-limits/) | (any) | Capping spend |

### Cloud triggers at a glance

Schedule (hourly/daily/weekly) · Issue opened · Issue labeled · Issue assigned · Issue comment · PR opened · PR synchronized · PR ready for review · PR labeled · PR assigned · PR merged · PR comment · PR review submitted · PR merge conflict · Workflow run failed · Sub-issue added · Discussion opened/updated/comment

> The exact list depends on your repo. The **Trigger** dropdown shows what's available.

📖 [Copilot automations](https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations) · [Using automations in the Copilot app](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/using-automations)
