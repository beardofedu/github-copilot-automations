# 🤖 Single session: one drone, one task

**Goal:** Copilot fixes a real bug from an issue, proves the fix with tests, and opens a pull request. Nothing merges without you.

| | |
|---|---|
| **Feature** | A Copilot app session, which gets its own branch and worktree |
| **Sample** | `split_evenly` in [`factory/conveyor.py`](../../00-demo-kit/factory-floor/factory/) has an off-by-one bug |
| **Proof** | `python3 -m unittest` goes from **3 failures** to **OK** |
| **Time** | About 5 minutes |

## Before the demo

```bash
cd examples/00-demo-kit/factory-floor
python3 -m unittest    # show the 3 failures
```

## Run it

### Option A: start from an issue (recommended)

1. Build the demo repo with the [demo kit](../../00-demo-kit/) (`setup-demo-repo.sh`, `enable-automations.sh`, then `seed-issues.sh`) so issue **"Splitter creates items out of thin air"** exists. If you don't need the automations, run `SKIP_CHECK=1 ./seed-issues.sh YOUR-ORG/copilot-factory-demo` instead.
2. In the Copilot app, click **Issues**, open that issue, and start a session from it.
3. Set the mode to **Plan** and send:

   ```text
   Fix this issue. Find the root cause, make the smallest correct change, and run
   `python3 -m unittest` to prove every test passes. Don't change the tests.
   ```

4. Review the plan. Point out that **Copilot proposes and you approve**. Then approve it.
5. When it finishes, click **Changes** to show the one-character diff (`<=` → `<`).
6. Click **Create PR**. The pull request goes through your repo's normal checks and reviews.

### Option B: start from a prompt in this repo

Open a session on a clone of this repository and send:

```text
In examples/00-demo-kit/factory-floor, `python3 -m unittest` fails. Find the root
cause in factory/conveyor.py, fix it with the smallest change, and show the passing
test run. Don't change the tests.
```

> Discard the session afterward instead of merging. That keeps the bug in place for the next demo.

## What to point out

- **Isolation:** the session works on its own branch and worktree, so your checkout is untouched.
- **Modes:** use Plan to agree on the approach, Interactive to steer each step, and Autopilot to let it run to completion.
- **Evidence:** the agent ran the tests itself and shows you the output.
- **Guardrails:** the result is a PR, not a merge.

## Success criteria

- `python3 -m unittest` → `OK` (7 tests)
- The diff touches only `factory/conveyor.py`

## Learn more

- [Working with agent sessions in the GitHub Copilot app](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/agent-sessions)
