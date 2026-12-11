# 🔁 Automation group: the Bug Intake Line

**Goal:** Three cloud automations work as one production line. Two do the work, and one evaluates the results and **proposes improvements** to the others. A human approves every proposal.

```text
issue opened ──► 🔍 Intake Inspector ──(labels "bug")──► 🧪 Bug Reproducer
                        │                                      │
                        └────────► 📦 shared group artifacts ◄─┘
                                          │
                     weekly ──► 📋 Line Supervisor ──► proposed improvements ──► 👤 you approve
```

| | |
|---|---|
| **Feature** | Automation groups: automations with the **same ownership** share persistent artifact storage and can propose improvements |
| **Needs** | A **private or internal** repo with Copilot cloud agent enabled, and write access. Use the [demo kit](../../00-demo-kit/). |
| **Plans** | Copilot Pro, Pro+, Max, Business, Enterprise |
| **Time** | 10 minutes, plus a few minutes for triggers to fire |

## 1. Prepare the demo floor

```bash
cd examples/00-demo-kit
./setup-demo-repo.sh YOUR-ORG/copilot-factory-demo   # creates labels too
```

The setup script also creates the three automations below and the **Bug Intake Line** group, all **disabled**. Skip to step 3 to check them, then enable them. Use step 2 to show the audience how to build the group with Copilot instead.

Don't seed issues yet. The automations need to be enabled first:

```bash
./enable-automations.sh YOUR-ORG/copilot-factory-demo   # after setting any AI credit limits
```

## 2. Create the group with Copilot (recommended)

The Copilot app can design a self-improving group for you.

1. Click **Automations → Create automation**.
2. Choose the demo repo from the dropdown under the prompt box.
3. Under **Type**, choose **Shared**. All members must have the same ownership to share artifacts.
4. Paste this prompt and click **Start session**:

   ```text
   Create an automation group named "Bug Intake Line" in this repository with three
   shared cloud automations that share artifacts:

   1. "Intake Inspector": runs when an issue is opened. Reads the issue and applies
      exactly one area label (area:conveyor, area:machines, or area:legacy) plus
      "bug" or "enhancement". Adds "needs-info" if reproduction steps or acceptance
      criteria are missing. Posts one short comment explaining the labels. Records
      the issue number, labels, and confidence in the group's shared artifacts. It may
      only change the triggering issue and must never close or assign issues.

   2. "Bug Reproducer": runs when the "bug" label is added, including when Copilot
      adds it. Tries to reproduce the bug by running `python3 -m unittest` and a
      minimal snippet from the issue. If reproduced, adds the "reproduced" label and
      comments with the command and output. Otherwise comments with what it tried.
      Records the outcome in the shared artifacts. It must not push code.

   3. "Line Supervisor": runs weekly. Reviews the past week's issues and the shared
      artifacts, and finds where people changed Copilot's labels or where
      reproduction failed. Writes a short scorecard to the shared artifacts. If it
      sees a repeated mistake, proposes a prompt update to the responsible automation
      for a human to review. It must never apply changes directly.

   Give each automation only the tools it needs, and set a modest AI credit limit on each.
   ```

5. Answer Copilot's questions, then review each automation it creates against the table in step 3.

## 3. Check the configuration (or create the automations manually)

To build the automations yourself, use **Automations → Create automation → Create manually** with **Run in the cloud** on, and **Type: Shared** for all three. Paste each prompt from step 2.

| Setting | 🔍 Intake Inspector | 🧪 Bug Reproducer | 📋 Line Supervisor |
|---|---|---|---|
| **Trigger** | Issue opened | Issue labeled → `bug` | Schedule → weekly |
| **When triggered, can change** | Only the triggering issue | Only the triggering issue | (n/a) |
| **Can be triggered by** | Only people | **People and Copilot** ⚠️ | (n/a) |
| **Tools** | Read issue · List labels · Update issue or PR labels · Add PR or issue comment | Read issue · Get file · Search code · Update issue or PR labels · Add PR or issue comment | List issues · Search issues · Read issue · List automations · Get automation · **Propose automation update** |
| **Never grant** | Update issue state · Update assignees | Commit and push changes · Create PR | **Update automation** (applies changes with no human review) |

> ⚠️ The Bug Reproducer **must** allow **People and Copilot**. Otherwise the `bug` label that the Intake Inspector adds won't trigger it. In the REST API, this is `"allow_copilot_triggers": true` on the trigger. See [`automations/bug-reproducer.json`](../../00-demo-kit/automations/bug-reproducer.json).

If you created the automations manually, ask Copilot in the Automations view to add all three to a group named **Bug Intake Line**.

## 4. Run the demo

```bash
./seed-issues.sh YOUR-ORG/copilot-factory-demo   # stops if any automation isn't enabled
```

| Issue | Expected outcome |
|---|---|
| Splitter creates items out of thin air | `bug` + `area:conveyor` → Reproducer adds `reproduced` |
| Power keeps going out | `needs-info` (vague report) |
| Add a train station module | `enhancement` + `area:machines` |
| Ledger total is always the last entry's value | `bug` + `area:legacy` → Reproducer adds `reproduced` |

Then show the improvement loop:

1. **Correct one label by hand.** For example, change an area label the Inspector got wrong, or add a better one.
2. Open **Line Supervisor** and **Run now**. Don't wait a week.
3. Open the Intake Inspector. If the Supervisor found a pattern, a **proposed improvement** appears with a description and the changes. **Apply** or **Dismiss** it. Nothing changes until a human decides.

## What to point out

- **Shared memory:** decisions and outcomes live in the group's artifacts, so each member sees what the others did.
- **Self-improvement with a human gate:** the Supervisor *proposes*, and people *approve*.
- **Least privilege:** each member has only the tools for its job, can only change the triggering issue, and has a credit cap.
- **Transparency:** cloud automation sessions, including prompts and logs, are visible to everyone with read access to the repo. Never put secrets in prompts.

## Clean up

Run `./enable-automations.sh YOUR-ORG/copilot-factory-demo --disable`, or disable or delete the three automations in **Automations**. Then delete the demo repo (see the [demo kit](../../00-demo-kit/)).

## Learn more

- [Copilot automations (concepts, including proposed improvements)](https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations)
- [Using automations in the GitHub Copilot app](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/using-automations)
