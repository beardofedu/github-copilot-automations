# 🏭 Dynamic workflow: `factory-inspection`

**Goal:** Run a repeatable, multi-agent process that works the same way every time:

```text
files ──► inspector per file (parallel) ──► verifier per finding (parallel)
      ──► ⏸ human review checkpoint ──► report of confirmed findings only
```

| | |
|---|---|
| **Feature** | Dynamic workflows (**public preview**, all Copilot plans, no setup in the Copilot app) |
| **Code** | [`extension/`](extension/): a real Copilot extension that registers the workflow |
| **Sample** | Defective files in [`factory/legacy/`](../../00-demo-kit/factory-floor/factory/legacy/) |
| **Offline test** | [`test/mock-run.mjs`](test/): proves the flow without using AI credits |
| **Time** | 8–10 minutes |

## 1. Install the workflow

Dynamic workflows live in Copilot **extensions**. Choose a scope:

**Demo repo (already done):** [`setup-demo-repo.sh`](../../00-demo-kit/) copies the extension to `.github/extensions/factory-inspection/`.

**Any repo (project scope)**, run from the repo root:

```bash
mkdir -p .github/extensions/factory-inspection
cp path/to/examples/06-mega-factory/dynamic-workflow/extension/*.mjs .github/extensions/factory-inspection/
```

**Just you (user scope):**

```bash
mkdir -p ~/.copilot/extensions/factory-inspection
cp examples/06-mega-factory/dynamic-workflow/extension/*.mjs ~/.copilot/extensions/factory-inspection/
```

Start a **new session** so the extension loads. If asked, trust the repository's extensions. They run code on your machine, so review [`extension/`](extension/) first.

## 2. Find it

```text
What dynamic workflows are available?
```

You should see **factory-inspection**.

## 3. Run it

In the demo repo:

```text
Run the factory-inspection dynamic workflow on factory/legacy/dispatch.py,
factory/legacy/ledger.py, and factory/legacy/sensors.py.
```

In a clone of this repo, prefix the paths with `examples/00-demo-kit/factory-floor/`.

Approve the run when prompted. Limits are optional but recommended. You can add something like *"with an AI credit limit of N"*.

## 4. Watch it work

| Phase | What you see |
|---|---|
| **Inspect and verify** | One inspector agent per file, all in parallel. Each finding goes to an independent verifier agent as soon as its file is done. |
| **Review checkpoint** | The run logs each confirmed finding, then **pauses**. Talk through the findings with the audience. |
| **Report** | Resume the run. It returns a Markdown table of confirmed findings, flags any failed inspections as incomplete, and includes JSON. |

To resume, ask:

```text
Resume the factory-inspection run.
```

### Expected findings

The planted defects (exact wording varies by model):

| File | Defect | Severity (typical) |
|---|---|---|
| `sensors.py` | Shell injection via `sensor_id` with `shell=True` | high |
| `ledger.py` | `total =+ value` returns only the last value | high/medium |
| `ledger.py` | Bare `except:` hides every error | medium |
| `dispatch.py` | Mutable default argument `queue=[]` | medium |
| `dispatch.py` / `sensors.py` | Division by zero (`speed == 0`, empty `readings`) | medium/low |

Anything the verifier can't back with code is **rejected** and left out of the report. That's the point of the cross-check.

If a verifier fails to respond, its finding is **unverified**, not rejected. The report lists these findings and marks the review incomplete; the JSON includes them in `failedVerifications`.

## 5. Run it from a terminal (optional)

With [Copilot CLI](https://docs.github.com/copilot/how-tos/copilot-cli) and the extension installed at project or user scope:

```bash
copilot workflow run factory-inspection \
  --args '{"files":["factory/legacy/dispatch.py","factory/legacy/ledger.py","factory/legacy/sensors.py"]}' \
  --allow-tool=read
```

This command doesn't show approval prompts. Grant the permissions the agents need, such as `--allow-tool=read`. The run pauses at the checkpoint and prints its run ID.

## 6. Test it offline (no AI credits)

```bash
node examples/06-mega-factory/dynamic-workflow/test/mock-run.mjs
```

The test fakes the workflow context and checks the parallel fan-out, the verifier filter, the pause and resume, and input validation.

## Make it yours

Ask Copilot to build one for your own process:

```text
Create a dynamic workflow named release-readiness that runs our tests, asks one
agent to assess any failures, pauses for my review, and then drafts release notes.
Save it as a project extension.
```

## Learn more

- [Dynamic workflows (concepts)](https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/dynamic-workflows)
- [Using dynamic workflows](https://docs.github.com/copilot/how-tos/use-copilot-agents/use-dynamic-workflows)
