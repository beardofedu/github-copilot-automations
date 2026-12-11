# extension/

The Copilot extension that registers the **factory-inspection** dynamic workflow.

| File | Role |
|---|---|
| `extension.mjs` | Entry point. Calls `defineWorkflow` and `joinSession({ workflows: [...] })`. Copilot discovers extensions by this file name. |
| `workflow.mjs` | The workflow itself: `meta` (name, description, phases, args schema) and `run(ctx)`. It has no SDK imports, so it can be tested offline. |

## How `run(ctx)` works

| Step | API | Why |
|---|---|---|
| Validate `args.files` | plain JS | Fail fast with a helpful message |
| Inspect, then verify | `ctx.pipeline(files, inspect, verify)` | Each file moves to verification as soon as *its* inspection finishes, with no waiting on the slowest file |
| Verify each finding | `ctx.parallel(...)` inside the stage | One independent verifier per finding |
| Structured results | `ctx.agent(prompt, { schema })` | Findings and verdicts come back as typed JSON |
| Unique agents | `label: "inspect:<file>"`, `"verify:<file>:<i>"` | Identical calls are memoized, so labels keep agents distinct |
| Human checkpoint | `ctx.pause("human-review-v1")` | A durable pause. On resume, earlier agent results replay from the journal. |
| Progress | `ctx.phase()` / `ctx.log()` | Shows what's happening while the run works |

## Install

Copy both files into `.github/extensions/factory-inspection/` (project scope) or `~/.copilot/extensions/factory-inspection/` (user scope), then start a new session. See the [parent README](../).

The `@microsoft/copilot-sdk` import is resolved automatically by Copilot, so there's nothing to install.
