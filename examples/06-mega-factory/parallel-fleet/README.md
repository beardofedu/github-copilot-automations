# ⚡ Parallel / `/fleet`: many drones at once

**Goal:** Document and test five independent modules at the same time, then watch the scoreboard go from **0/5** to **5/5**.

| | |
|---|---|
| **Feature** | `/fleet` (Copilot splits work across subagents) **or** parallel sessions in the app |
| **Sample** | Five modules in [`factory/machines/`](../../00-demo-kit/factory-floor/factory/machines/) with no docstrings or tests |
| **Proof** | `python3 tools/check_fleet.py` → `5/5 machines complete` |
| **Time** | 5–8 minutes |

## Before the demo

```bash
cd examples/00-demo-kit/factory-floor
python3 tools/check_fleet.py    # 0/5 machines complete
```

## Option A: one session with `/fleet`

Open a session on your demo repo (or a clone of this repo). In a clone of this repo, add `examples/00-demo-kit/factory-floor/` before each path. Then send:

```text
/fleet For each module in factory/machines/ (assembler, smelter, splitter, miner, power),
work in parallel, one subagent per module:
1. Add a module docstring and a docstring for every public function.
2. Add tests/test_<module>.py using unittest, covering normal values, edge cases, and errors.
Don't change function behavior. When all subagents finish, run `python3 -m unittest`
and `python3 tools/check_fleet.py`, and show me the scoreboard.
```

Copilot splits the work, runs the subagents in parallel, and combines their results in one branch.

## Option B: parallel sessions (one per module)

This option shows the app's **parallel workspaces**. Each session gets its own branch and worktree.

1. Start five sessions on the demo repo, or three if you're short on time.
2. In each one, send the prompt with a different module name:

   ```text
   Add a module docstring, docstrings for every public function, and
   tests/test_assembler.py for factory/machines/assembler.py. Don't change behavior.
   Run `python3 tools/check_fleet.py` and show the result.
   ```

3. Switch between sessions in the sidebar to show them all working at once.
4. Open one PR per session. Small, reviewable changes.
5. After reviewing and merging the PRs, run the checker on a checkout containing all the merged changes to see the combined scoreboard. Each isolated session only sees its own changes; reaching 5/5 requires completing all five modules.

## What to point out

- **Independent pieces scale out:** no module depends on another, so the work parallelizes cleanly.
- **`/fleet` vs. parallel sessions:** `/fleet` gives you one coordinated result. Parallel sessions give you separate PRs you can review on their own.
- **The checker is the contract:** a script, not a person, decides when the work is done.

## Success criteria

```text
✅ assembler   ok     | tests: N passed
✅ miner       ok     | tests: N passed
✅ power       ok     | tests: N passed
✅ smelter     ok     | tests: N passed
✅ splitter    ok     | tests: N passed

5/5 machines complete
```

## Learn more

- [Dynamic workflows vs. autopilot and `/fleet`](https://docs.github.com/copilot/concepts/agents/dynamic-workflows#how-dynamic-workflows-differ-from-autopilot-and-fleet)
- [Working with agent sessions](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/agent-sessions)
