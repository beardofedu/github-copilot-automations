# 🏭 Copilot Factory: hands-on examples

Each folder here matches a section of the [Copilot Factory one-pager](https://beardofedu.github.io/github-copilot-automations/). Every folder has a README that explains how to use the feature. Sub-folders hold extra examples, and the **Mega-factory** folder has four working demos.

| # | Folder | One-pager section | What you'll do |
|---|---|---|---|
| 00 | [`00-demo-kit`](00-demo-kit/) | (shared) | Set up a private demo repo with a sample app, labels, and seed issues |
| 01 | [`01-tech-tree`](01-tech-tree/) | Tech tree | Try one exercise for each tier: Ask → Delegate → Automate → Orchestrate |
| 02 | [`02-main-base`](02-main-base/) | Main base | Chats, sessions from issues, session modes, connectors |
| 03 | [`03-machines`](03-machines/) | Build a machine | Scheduled, event-triggered, and Copilot-built automations, plus credit limits |
| 04 | [`04-blueprints`](04-blueprints/) | Blueprints | Four copy-and-paste automations with recommended settings |
| 05 | [`05-control-room`](05-control-room/) | Control room | Projects and canvases |
| 06 | [`06-mega-factory`](06-mega-factory/) | Mega-factory | **Working demos:** single session, parallel/`/fleet`, dynamic workflow, automation group |
| 07 | [`07-safety`](07-safety/) | Safety regulations | A guardrail checklist and least-privilege settings |
| 08 | [`08-quests`](08-quests/) | Quests | Weekly challenges, each with a definition of done |

## Before you start

| You need | For |
|---|---|
| The [GitHub Copilot app](https://docs.github.com/copilot/how-tos/github-copilot-app/getting-started) and a Copilot plan | Everything |
| On Copilot Business or Enterprise, an admin must enable the **Copilot CLI** policy | Signing in to the app |
| A **private or internal** repository with **Copilot cloud agent** enabled | Cloud automations and automation groups (they aren't available in public repos, including this one) |
| Python 3.9+ | Running the sample app and checkers locally |
| Node.js 18+ (optional) | Running the dynamic workflow's offline test |
| [GitHub CLI](https://cli.github.com/) (`gh`) | The demo kit setup scripts |

> 💡 **Fastest path:** run [`00-demo-kit/setup-demo-repo.sh`](00-demo-kit/) once. It creates a private demo repo that every example can use.

## Folder tree

```text
examples/
├── 00-demo-kit/            sample app, setup + seed scripts, seed issues
├── 01-tech-tree/
├── 02-main-base/           chat-without-code · session-from-issue · session-modes · connectors
├── 03-machines/            scheduled-automation · event-triggered-automation · build-with-copilot · ai-credit-limits
├── 04-blueprints/          weekly-status-digest · new-issue-triage · review-comment-radar · release-notes-drafter
├── 05-control-room/        projects · canvases
├── 06-mega-factory/        single-session · parallel-fleet · dynamic-workflow · automation-group
├── 07-safety/
└── 08-quests/
```

> Features marked **public preview** (Projects, connectors, dynamic workflows, computer use) may change. Check the linked GitHub Docs for the latest details.
