# 🏭 factory-floor: the Copilot Factory demo app

A tiny, dependency-free Python app for demoing the GitHub Copilot app. Its flaws are **intentional**. Each one exists for a specific demo test.

| Path | Planted for | Flaw |
|---|---|---|
| `factory/conveyor.py` | Test 1 · Single session | `split_evenly` creates items out of thin air (off-by-one) |
| `factory/machines/` | Test 2 · Parallel / `/fleet` | Five modules with no docstrings and no tests |
| `factory/legacy/` | Test 3 · Dynamic workflow | Real defects for a parallel, cross-checked inspection |
| `tests/` | Test 1 · Single session | 3 failing tests that prove the bug |
| `tools/check_fleet.py` | Test 2 · Parallel / `/fleet` | A scoreboard that shows how many machines are done |
| `.github/extensions/factory-inspection/` | Test 3 · Dynamic workflow | The `factory-inspection` workflow, added by the setup script |

> Created by [`setup-demo-repo.sh`](https://github.com/beardofedu/github-copilot-automations/tree/main/examples/00-demo-kit) from [beardofedu/github-copilot-automations](https://github.com/beardofedu/github-copilot-automations). Full guides for every feature are in [`examples/`](https://github.com/beardofedu/github-copilot-automations/tree/main/examples).

---

## 🚀 Start here: running the demos

This repo is a **throwaway**. Recreate it for each event with the [demo kit](https://github.com/beardofedu/github-copilot-automations/tree/main/examples/00-demo-kit). The scripts there must run from a clone of `beardofedu/github-copilot-automations`, not from this repo:

```bash
git clone https://github.com/beardofedu/github-copilot-automations.git
cd github-copilot-automations/examples/00-demo-kit
```

### 1. Check what setup already did

| Item | Created by | How to check |
|---|---|---|
| Code, labels, `factory-inspection` workflow | `setup-demo-repo.sh` | You're reading this README, so it worked |
| 3 automations in the **Bug Intake Line** group | `setup-demo-repo.sh` (**disabled** unless you used `--enable` or `--seed`) | [Automations](https://github.com/your-org/copilot-factory-demo/agents/automations) |
| 4 demo issues | `seed-issues.sh`, or `setup-demo-repo.sh --seed` | [Issues](https://github.com/your-org/copilot-factory-demo/issues) |

### 2. Get ready (about 15 minutes before you present)

1. **Clone this repo** to run the local checks:

   ```bash
   gh repo clone your-org/copilot-factory-demo
   cd copilot-factory-demo
   python3 -m unittest            # expect: FAILED (failures=3)
   python3 tools/check_fleet.py   # expect: 0/5 machines complete
   ```

2. **Add this repo to the Copilot app:** **Sessions → +** and pick `your-org/copilot-factory-demo`.
3. **Turn on the automations, then open the issues, if you haven't already.** If you used `setup-demo-repo.sh --seed`, skip to step 4. Otherwise, the order matters, because issues opened while the automations are disabled don't trigger them. From the demo kit folder:

   ```bash
   REPO=your-org/copilot-factory-demo
   # Optional first: set an AI credit limit on each automation in the Automations view
   ./enable-automations.sh "$REPO"
   ./seed-issues.sh "$REPO"       # refuses to run until all 3 automations are enabled
   ```

   Do this **before** the session starts. The automations take a few minutes to label, comment, and reproduce, so the results are ready when you reach Test 4. Test 1 also starts from one of these issues.
4. **Check the automation runs** in **Automations → (automation) → runs**. Each issue should have labels and a comment from the Intake Inspector.

### 3. Suggested run of show

For a broad audience, go from simplest to most advanced:

| Order | Demo | What the audience should take away | Time |
|---|---|---|---|
| 1 | [Test 1 · Single session](#test-1--single-session-one-agent-fixes-one-bug-about-5-min) | Start from an issue, plan, review, and get a PR, all in one place | 5 min |
| 2 | [Test 2 · Parallel / `/fleet`](#test-2--parallel--fleet-many-agents-independent-tasks-58-min) | One request, many agents working at once | 5–8 min |
| 3 | [Test 4 · Automation group](#test-4--automation-group-the-bug-intake-line-10-min-plus-a-few-minutes-for-triggers) | Copilot works on its own when events happen, and people approve improvements | 10 min |
| 4 | [Test 3 · Dynamic workflow](#test-3--dynamic-workflow-a-repeatable-multi-agent-process-810-min) | A repeatable multi-agent process with a human checkpoint | 8–10 min |

**Presenter tips**

- **Have a backup.** Agent runs vary in speed. Run each demo once before the event, and keep the resulting PRs and runs open in browser tabs in case a live run is slow.
- **Start long runs first.** Send the `/fleet` and dynamic workflow prompts, then talk through what's happening while they run.
- **Zoom in.** Increase the app's text size, and close unrelated sessions so the audience can follow along.
- **Don't merge demo PRs** if you want to run a test again without recreating the repo.

### 4. After the demo

Turn off the automations so they stop spending credits, or delete the repo:

```bash
./enable-automations.sh "$REPO" --disable    # from the demo kit folder
gh repo delete "$REPO" --yes                 # needs: gh auth refresh -s delete_repo
```

---

## 🧪 How to run the demo tests

Each test has a **starting state**, **steps**, and a **pass check**. Tests 1–3 work in any order. Test 1 uses a seeded issue, and Test 4 needs the automations enabled **before** the issues are opened. See [Get ready](#2-get-ready-about-15-minutes-before-you-present).

### Before you start

| Need | Check |
|---|---|
| The [GitHub Copilot app](https://docs.github.com/copilot/how-tos/github-copilot-app/getting-started), signed in | The app opens and shows your repos |
| This repo added to the app | **Sessions → +** → pick this repo |
| Python 3.9+ | `python3 --version` |
| GitHub CLI (`gh`), signed in | `gh auth status` |
| Copilot cloud agent enabled for this repo (Test 4 only) | **Settings → Copilot → Cloud agent** |

Set a shell variable for this repo. The commands below use it:

```bash
REPO=your-org/copilot-factory-demo
```

### Test 0 · Check the starting state (1 min)

```bash
python3 -m unittest            # expect: FAILED (failures=3)
python3 tools/check_fleet.py   # expect: 0/5 machines complete
```

If either result differs, someone has already fixed the demo. Reset the repo first (see [Reset](#-reset-after-a-demo)).

---

### Test 1 · Single session: one agent fixes one bug (about 5 min)

1. In the app, click **Issues** and open **"Splitter creates items out of thin air"**. If it doesn't exist yet, enable the automations and seed the issues (see [Get ready](#2-get-ready-about-15-minutes-before-you-present)), or start from a prompt instead.
2. Start a session from the issue and set the mode to **Plan**.
3. Send:

   ```text
   Fix this issue. Find the root cause, make the smallest correct change, and run
   `python3 -m unittest` to prove every test passes. Don't change the tests.
   ```

4. Review the plan, approve it, and let it run.
5. Click **Changes** to check the diff, then **Create PR**.

**✅ Pass when:**
- The session's test run shows `OK` (7 tests).
- The diff changes only `factory/conveyor.py` (`<=` → `<`).
- A pull request is open. **Don't merge it** if you want to run Test 1 again.

---

### Test 2 · Parallel / `/fleet`: many agents, independent tasks (5–8 min)

1. Start a new session on this repo.
2. Send:

   ```text
   /fleet For each module in factory/machines/ (assembler, smelter, splitter, miner, power),
   work in parallel, one subagent per module:
   1. Add a module docstring and a docstring for every public function.
   2. Add tests/test_<module>.py using unittest, covering normal values, edge cases, and errors.
   Don't change function behavior. When all subagents finish, run `python3 -m unittest`
   and `python3 tools/check_fleet.py`, and show me the scoreboard.
   ```

   **Alternative:** to show parallel sessions instead, start one session per module and send the same request with a single module name in each.

**✅ Pass when:** `python3 tools/check_fleet.py` prints **`5/5 machines complete`**. `python3 -m unittest` will still show the 3 Test 1 failures unless that fix is merged.

---

### Test 3 · Dynamic workflow: a repeatable multi-agent process (8–10 min)

1. Start a **new** session on this repo, so the extension in `.github/extensions/factory-inspection/` loads. If the app asks whether to trust the repository's extensions, review the code first.
2. Confirm the workflow is registered:

   ```text
   What dynamic workflows are available?
   ```

   **✅ Check:** `factory-inspection` is listed.
3. Run it:

   ```text
   Run the factory-inspection dynamic workflow on factory/legacy/dispatch.py,
   factory/legacy/ledger.py, and factory/legacy/sensors.py.
   ```

4. Approve the run. Watch the **Inspect and verify** phase: one inspector per file runs in parallel, then one verifier per finding.
5. The run **pauses** at **Review checkpoint** and lists the confirmed findings. Review them, then send:

   ```text
   Resume the factory-inspection run.
   ```

**✅ Pass when:** the final report has a Markdown table of **confirmed findings**, with no "⚠ … review is incomplete" warning. If a file couldn't be inspected or a finding couldn't be verified, the report says so; resume or rerun to complete it. The confirmed findings should include most of these planted defects:

| File | Defect |
|---|---|
| `sensors.py` | Shell injection via `sensor_id` with `shell=True` |
| `ledger.py` | `total =+ value` returns only the last value |
| `ledger.py` | Bare `except:` hides every error |
| `dispatch.py` | Mutable default argument `queue=[]` |
| `dispatch.py` / `sensors.py` | Division by zero (`speed == 0`, empty `readings`) |

---

### Test 4 · Automation group: the Bug Intake Line (10 min, plus a few minutes for triggers)

#### 4a. Check the automations

Open **Automations** in the app (or **Agents → Automations** on this repo on GitHub). You should see three **Shared** automations in the **Bug Intake Line** group.

`setup-demo-repo.sh` creates them **disabled** so they don't spend AI credits before the demo. Their definitions live in [`examples/00-demo-kit/automations/`](https://github.com/beardofedu/github-copilot-automations/tree/main/examples/00-demo-kit/automations). Before Test 4:

1. Optionally, set an **AI credit limit** on each automation (this is only available in the UI).
2. **Enable** all three automations: run `./enable-automations.sh "$REPO"` from the demo kit folder, or turn each one on in the Automations view.

If you already enabled them and seeded the issues during [Get ready](#2-get-ready-about-15-minutes-before-you-present), skip to [4c](#4c-watch-the-results).

#### What each automation does

The three automations work as one intake line. Two do the work, and one evaluates the results. They share the group's artifact storage, so each one can see what the others recorded.

```text
issue opened ──► 🔍 Intake Inspector ──(adds "bug")──► 🧪 Bug Reproducer
                        │                                      │
                        └──────► 📦 shared group artifacts ◄───┘
                                          │
              weekly ──► 📋 Line Supervisor ──► proposed improvement ──► 👤 you apply or dismiss
```

**🔍 Intake Inspector: triages every new issue**

- **Runs when:** an issue is opened by someone with write access.
- **What it does:**
  1. Reads the issue and applies **exactly one area label**: `area:conveyor` (belts and splitters), `area:machines` (`factory/machines/`), or `area:legacy` (`factory/legacy/`).
  2. Applies **`bug`** for broken behavior or **`enhancement`** for new capability.
  3. Applies **`needs-info`** if a bug has no reproduction steps or a feature has no acceptance criteria.
  4. Posts **one short comment** explaining the labels and asking any questions.
  5. Records a decision entry in the shared artifacts: issue number, labels, and confidence.
- **Tools:** read issue, list labels, update labels, add comment.
- **Guardrails:** changes only the triggering issue. It never closes, reopens, or assigns issues, and never removes labels that people added.

**🧪 Bug Reproducer: confirms bugs by running the code**

- **Runs when:** the `bug` label is added to an issue, by a person or by the Intake Inspector (its trigger allows **People and Copilot**).
- **What it does:**
  1. Reads the issue to find the claimed behavior and any reproduction steps.
  2. Runs `python3 -m unittest`, plus a minimal version of any snippet in the issue (`python3 -c ...`).
  3. **If reproduced:** adds the **`reproduced`** label and comments with the exact commands and output.
  4. **If not:** comments with what it tried and what information would help. It doesn't add `reproduced`.
  5. Records the outcome in the shared artifacts: issue number, reproduced (yes/no), and commands run.
- **Tools:** read issue, get file contents, search code, update labels, add comment.
- **Guardrails:** changes only the triggering issue. It never edits, commits, or pushes code, and never opens pull requests.

**📋 Line Supervisor: evaluates the line and proposes improvements**

- **Runs when:** weekly, on Monday at 14:00 UTC, or whenever you click **Run now**.
- **What it does:**
  1. Reads the shared artifacts from the Intake Inspector and Bug Reproducer.
  2. Reviews the past 7 days of issues for **mistakes**: labels people changed, wrong or missing `needs-info`, and bugs that weren't reproduced but people later confirmed.
  3. Writes a **scorecard** to the shared artifacts: issues triaged, labels corrected, reproduction successes and failures, and the top recurring mistake.
  4. If it finds a recurring mistake, **proposes a prompt update** to the responsible automation, citing issue numbers as evidence.
- **Tools:** list, search, and read issues; list and read automations; propose automation update.
- **Guardrails:** it can't change issues or apply changes. Every improvement is a **proposal** that a person applies or dismisses.

#### Check the settings

| Automation | Trigger | Required setting |
|---|---|---|
| Intake Inspector | Issue opened | Can be triggered by: **Only people** |
| Bug Reproducer | Issue labeled `bug` | Can be triggered by: **People and Copilot** ⚠️ |
| Line Supervisor | Weekly schedule | Tools include **Propose automation update**, not **Update automation** |

> ⚠️ If Bug Reproducer is set to **Only people**, it won't fire when the Intake Inspector adds the `bug` label. The script sets this through the API field `allow_copilot_triggers: true`.
>
> Missing automations? From a clone of `beardofedu/github-copilot-automations`, run `examples/00-demo-kit/create-automations.sh "$REPO"`. It skips anything that already exists. Add `ENABLED=1` to create them enabled.

#### 4b. Open the test issues

From a clone of `beardofedu/github-copilot-automations`:

```bash
cd examples/00-demo-kit
./seed-issues.sh "$REPO"     # stops if any of the 3 automations isn't enabled
```

Or open just the first one by hand:

```bash
gh issue create --repo "$REPO" --title "Splitter creates items out of thin air" \
  --body 'split_evenly(9, 3) returns [4, 3, 3] (10 items from 9). Steps: from factory.conveyor import split_evenly; split_evenly(9, 3)'
```

#### 4c. Watch the results

The runs appear in **Automations → (automation) → runs**. After a few minutes, check the labels:

```bash
gh issue list --repo "$REPO" --state all --json number,title,labels \
  --jq '.[] | "#\(.number) \(.title) → \([.labels[].name] | join(", "))"'
```

**✅ Pass when** the labels roughly match:

| Issue | Expected labels | Expected comment |
|---|---|---|
| Splitter creates items out of thin air | `bug`, `area:conveyor`, then `reproduced` | Inspector explains the labels. Reproducer shows the failing command and output. |
| Power keeps going out | `needs-info` (often also `bug`) | Inspector asks for reproduction steps and the affected machine |
| Add a train station module | `enhancement`, `area:machines` | Inspector explains the labels |
| Ledger total is always the last entry's value | `bug`, `area:legacy`, then `reproduced` | Reproducer shows `total_value(...)` returning `3` |

#### 4d. Show the improvement loop

1. **Correct a label by hand.** For example, change an area label the Inspector got wrong, or remove `bug` from "Power keeps going out".
2. Open **Line Supervisor** and click **Run now**.
3. Open the run, and check the Intake Inspector for a **proposed improvement**.

**✅ Pass when:** the Supervisor's run writes a scorecard. If it found a repeated mistake, a proposal appears on the responsible automation, and nothing changes until you **Apply** it. With a single correction it may only report the issue and not propose anything. That's expected.

---

## 🔄 Reset after a demo

The fastest reset is to recreate the repo from a clone of `beardofedu/github-copilot-automations`:

```bash
gh repo delete "$REPO" --yes                 # needs: gh auth refresh -s delete_repo
cd examples/00-demo-kit && ./setup-demo-repo.sh "$REPO"
```

The setup script recreates the automations, disabled. Set credit limits again, then run `./enable-automations.sh "$REPO"` and `./seed-issues.sh "$REPO"`. Or run `./setup-demo-repo.sh "$REPO" --seed` to do all of it at once.

To reset lightly instead, close the demo PRs without merging, then close and delete the seeded issues:

```bash
gh issue list --repo "$REPO" --state all --json number --jq '.[].number' \
  | xargs -I{} gh issue delete {} --repo "$REPO" --yes
```
