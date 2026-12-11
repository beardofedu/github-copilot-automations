# 01 · Tech tree: Ask → Delegate → Automate → Orchestrate

Do one exercise per tier, in order. Each one takes 5 minutes or less and links to a deeper example.

| Tier | You… | Copilot… | Deeper example |
|---|---|---|---|
| **T1 Ask** | Type a question | Answers. You do the work. | [`02-main-base/chat-without-code`](../02-main-base/chat-without-code/) |
| **T2 Delegate** | Hand over a *task* | Plans, works in the background, and reports back | [`06-mega-factory/single-session`](../06-mega-factory/single-session/) |
| **T3 Automate** | Write the task once and add a trigger | Runs it on a schedule or when an event happens | [`03-machines`](../03-machines/) |
| **T4 Orchestrate** | Define the process | Runs many agents with checks and human checkpoints | [`06-mega-factory`](../06-mega-factory/) |

## T1 · Ask

Open **Chats** in the Copilot app and send:

```text
Explain what a Copilot automation is in three sentences, for a product manager.
```

## T2 · Delegate

Open a session on your [demo repo](../00-demo-kit/) and send:

```text
Find the bug that makes `python3 -m unittest` fail, fix it, and show me the passing run.
```

## T3 · Automate

Click **Automations → Create automation**, then describe what you want:

```text
Every weekday at 9am, list the open issues in this repository that have no labels,
and suggest a label for each one.
```

## T4 · Orchestrate

```text
/fleet Add docstrings and unit tests to every module in factory/machines/, one subagent per module.
```

Then try the full [dynamic workflow](../06-mega-factory/dynamic-workflow/) or the [automation group](../06-mega-factory/automation-group/).

> **Rule of thumb:** move up a tier only when the tier below feels repetitive.
