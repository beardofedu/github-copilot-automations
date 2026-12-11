# 00 · Demo kit: build your demo floor

Every example uses the same small sample app, **factory-floor**. This kit turns it into a **private** GitHub repo, because automations only run in private or internal repos.

## What's in the kit

| Path | Purpose |
|---|---|
| [`factory-floor/`](factory-floor/) | The sample Python app, with a planted bug, undocumented modules, and legacy code that has defects |
| [`seed-issues/`](seed-issues/) | Four demo issues: a clear bug, a vague report, a feature request, and a legacy bug |
| [`setup-demo-repo.sh`](setup-demo-repo.sh) | Creates the private repo, adds the dynamic workflow extension, creates labels, and runs `create-automations.sh` |
| [`create-automations.sh`](create-automations.sh) | Creates the **Bug Intake Line** group and its three automations, **disabled** by default |
| [`automations/`](automations/) | The automation definitions (name, trigger, tools, prompt) as REST API JSON |
| [`enable-automations.sh`](enable-automations.sh) | Enables the three automations (`--disable` turns them off after the demo) |
| [`seed-issues.sh`](seed-issues.sh) | Opens the seed issues. It stops unless all three automations exist and are enabled. |

## Set it up (about 3 minutes)

The order matters: **create the automations → enable them → open the issues**. Issues opened before the automations are enabled don't trigger them.

```bash
cd examples/00-demo-kit
gh auth login                                    # if you haven't already
REPO=YOUR-ORG/copilot-factory-demo

./setup-demo-repo.sh "$REPO"     # 1. repo, labels, dynamic workflow, automations (disabled)
                                 # 2. optional: set AI credit limits in the Automations view
./enable-automations.sh "$REPO"  # 3. enable the automations
./seed-issues.sh "$REPO"         # 4. open the issues; this triggers the automations
```

To do it in one step (no credit limits), run `./setup-demo-repo.sh "$REPO" --seed`. Use `--enable` to enable the automations without opening issues. To preview any script, put `DRY_RUN=1` in front of it.

Also:

- **Enable Copilot cloud agent** for the repo if your org requires it (**Settings → Copilot → Cloud agent**, or ask your admin). If that's off, setup still creates the repo but skips the automations. Fix the setting, then run `./create-automations.sh "$REPO"`.
- **Add the repo to the Copilot app:** **Sessions → +** and pick the new repo.
- **After the demo**, run `./enable-automations.sh "$REPO" --disable` so nothing else spends credits, or delete the repo.

### Create only the automations

If the repo already exists, run:

```bash
./create-automations.sh "$REPO"            # disabled
ENABLED=1 ./create-automations.sh "$REPO"  # enabled
```

The script is safe to re-run. It skips automations and the group if they already exist (matched by name), and never changes existing ones. It uses the [agent automations REST API](https://docs.github.com/en/rest/agent-automations/agent-automations), which is in public preview. Groups are called *automation tags* in that API. To build other automations, see [`03-machines`](../03-machines/) or [`04-blueprints`](../04-blueprints/).

## Run the demo tests

The demo repo's README is [`factory-floor/README.md`](factory-floor/README.md), and it includes **step-by-step test instructions**. Each test has a starting state, steps, and a pass check:

| Test | Demo |
|---|---|
| 0 | Check the starting state (3 failing tests, 0/5 machines) |
| 1 | Single session: fix the splitter bug from an issue |
| 2 | Parallel / `/fleet`: document and test five modules |
| 3 | Dynamic workflow: `factory-inspection` with a human checkpoint |
| 4 | Automation group: Bug Intake Line, seed issues, improvement loop |

## Check the sample app locally

```bash
cd examples/00-demo-kit/factory-floor
python3 -m unittest            # 3 failures on purpose (single-session demo)
python3 tools/check_fleet.py   # 0/5 machines complete on purpose (fleet demo)
```

## Reset between demos

Delete the demo repo and run the setup script again:

```bash
gh repo delete YOUR-ORG/copilot-factory-demo --yes
./setup-demo-repo.sh YOUR-ORG/copilot-factory-demo
```

> Deleting a repo needs the `delete_repo` scope: `gh auth refresh -s delete_repo`.
