# 00 · Demo kit: build your demo floor

Every example uses the same small sample app, **factory-floor**. This kit turns it into a **private** GitHub repo, because automations only run in private or internal repos.

## What's in the kit

| Path | Purpose |
|---|---|
| [`factory-floor/`](factory-floor/) | The sample Python app, with a planted bug, undocumented modules, and legacy code that has defects |
| [`seed-issues/`](seed-issues/) | Four demo issues: a clear bug, a vague report, a feature request, and a legacy bug |
| [`setup-demo-repo.sh`](setup-demo-repo.sh) | Creates the private repo, adds the dynamic workflow extension, and creates labels |
| [`seed-issues.sh`](seed-issues.sh) | Opens the seed issues (run this *after* you create issue-triggered automations) |

## Set it up (about 2 minutes)

```bash
cd examples/00-demo-kit
gh auth login                       # if you haven't already
./setup-demo-repo.sh YOUR-ORG/copilot-factory-demo
```

To preview the commands first, run `DRY_RUN=1 ./setup-demo-repo.sh YOUR-ORG/copilot-factory-demo`.

Then:

1. **Enable Copilot cloud agent** for the repo if your org requires it (**Settings → Copilot → Cloud agent**, or ask your admin).
2. **Add the repo to the Copilot app:** **Sessions → +** and pick the new repo.
3. Create the automations you want to demo (see [`03-machines`](../03-machines/), [`04-blueprints`](../04-blueprints/), or [`06-mega-factory/automation-group`](../06-mega-factory/automation-group/)).
4. Open the issues:

   ```bash
   ./seed-issues.sh YOUR-ORG/copilot-factory-demo
   ```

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
