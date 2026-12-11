# The Copilot Factory ⚙️

A one-page cheat sheet, styled after factory-building games, about orchestrating agentic work and building **automations** with the GitHub Copilot app.

**View it:** https://beardofedu.github.io/github-copilot-automations/

## What's inside

- **Tech tree:** Ask → Delegate → Automate → Orchestrate
- **Main base:** what the Copilot app is, plus sessions, modes, and connectors
- **Machines:** the parts of an automation (prompt, trigger, tools, type, model, credit limits)
- **Blueprints:** automation prompts you can copy and paste, grouped by role
- **Control room:** Projects and canvases
- **Mega-factory:** dynamic workflows, `/fleet`, and automation groups
- **Safety:** guardrails that keep humans in control
- **Quests:** challenges for the week, with progress you can track

## Build a demo repository

The demos run in a **private** throwaway repo built from [`examples/00-demo-kit`](examples/00-demo-kit/). You need the [GitHub CLI](https://cli.github.com/) (`gh`) signed in, Python 3, and Copilot cloud agent available for your account or organization.

```bash
git clone https://github.com/beardofedu/github-copilot-automations.git
cd github-copilot-automations/examples/00-demo-kit
REPO=YOUR-ORG/copilot-factory-demo

# 1. Create the repo, labels, dynamic workflow, and the 3 automations (disabled)
./setup-demo-repo.sh "$REPO"

# 2. Optional: set an AI credit limit on each automation in the Automations view
#    https://github.com/$REPO/agents/automations

# 3. Enable the automations. They must be enabled BEFORE the issues are opened.
./enable-automations.sh "$REPO"

# 4. Open the 4 demo issues. This triggers the automations and spends AI credits.
./seed-issues.sh "$REPO"
```

To do it all in one step without setting credit limits, run `./setup-demo-repo.sh "$REPO" --seed`. It creates the repo, enables the automations, and opens the issues, in that order.

| Script | What it does |
|---|---|
| `setup-demo-repo.sh REPO [--enable] [--seed]` | Creates the repo and the automations (disabled unless `--enable` or `--seed`) |
| `create-automations.sh REPO` | Creates only the automations and group. Safe to re-run. |
| `enable-automations.sh REPO [--disable]` | Turns the automations on, or off after the demo |
| `seed-issues.sh REPO` | Opens the demo issues. Stops if the automations aren't all enabled. |

Add `DRY_RUN=1` before any script to print its commands without running them. Then open the new repo's README, which has step-by-step instructions for running every demo.

**Between demos**, delete the repo and run the steps again. You'll need the `delete_repo` scope:

```bash
gh auth refresh -s delete_repo
gh repo delete "$REPO" --yes
```

## Hands-on examples

The [`examples/`](examples/) folder has one sub-folder per section of the one-pager, each with a README, plus working demos for a **single session**, **parallel / `/fleet`**, a **dynamic workflow**, and an **automation group**. Start with [`examples/README.md`](examples/README.md).

All artwork was created with AI image generation. The scenes are animated: generated "clean plate" backgrounds (`assets/anim/`) and cut-out sprites (`assets/sprites/`) are layered with SVG motion paths, glows, and scroll parallax in [`assets/anim/factory-anim.js`](assets/anim/factory-anim.js). The **MOTION** button in the header turns animation off. The page shows the original static art when the visitor has reduced motion turned on or JavaScript is off. Inspired by factory-automation games. Not affiliated with Factorio or Satisfactory.
