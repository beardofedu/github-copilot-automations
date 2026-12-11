# 06 · Mega-factory: orchestration demos

Four ways to run work with agents, from one drone to a self-improving production line. Each sub-folder is a **working demo** built on the [demo kit](../00-demo-kit/).

| Demo | Layout | Use when | Time to demo |
|---|---|---|---|
| [`single-session/`](single-session/) | One agent, one task | A well-defined task: *"fix this bug"* | 5 min |
| [`parallel-fleet/`](parallel-fleet/) | Copilot splits work across subagents (`/fleet`) or parallel sessions | Many similar, independent pieces of work | 5–8 min |
| [`dynamic-workflow/`](dynamic-workflow/) | A process defined in code, with stages, parallel agents, cross-checks, and a human checkpoint | A process you want to run **the same way every time** | 8–10 min |
| [`automation-group/`](automation-group/) | Automations that share artifacts and propose their own improvements | Ongoing work that should get better from its own outcomes | 10 min plus waiting for triggers |

## How to choose

```text
Is it one task?            ──► single session
Is it N independent tasks? ──► parallel sessions or /fleet
Must the steps, checks, and
human approvals be fixed?  ──► dynamic workflow
Should it run on its own and
learn from outcomes?       ──► automation group  (+ call a dynamic workflow inside if needed)
```

**Automation vs. workflow:** an automation decides **when** something runs. A dynamic workflow defines **how** a multi-step process runs.

## Shared setup

```bash
cd examples/00-demo-kit
./setup-demo-repo.sh YOUR-ORG/copilot-factory-demo
```

The single-session, fleet, and dynamic workflow demos also work locally in a clone of this repository. The automation group needs the private demo repo.
