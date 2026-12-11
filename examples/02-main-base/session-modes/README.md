# 🎚 Session modes: Plan, Interactive, Autopilot

Choose how much autonomy to give the agent. You can switch modes as the work moves along.

| Mode | How it works | Use it when |
|---|---|---|
| **Plan** | Copilot proposes a plan, and you approve it before any work starts | You want to agree on the scope and approach first |
| **Interactive** | You work together and steer as it goes | The task is fuzzy or high-stakes |
| **Autopilot** | Copilot works the task through and reports back | The task is well-defined |

## Try all three on the same task

In a session on your [demo repo](../../00-demo-kit/), use this prompt each time:

```text
Add input validation to factory/machines/smelter.py so negative ore raises ValueError,
with unit tests.
```

1. **Plan:** read the plan, then reply *"Also cover `fuel_needed`"* before you approve it.
2. **Interactive:** stop it partway and redirect: *"Use a helper function instead."*
3. **Autopilot:** let it finish, then review the diff and test output.

## Save AI credits

- Use **Plan** to check the scope before a long run.
- Match the model to the task: lighter models for simple edits, stronger ones for hard debugging.
- Start a **new session** when you switch tasks, to keep the context focused.

📖 [About the GitHub Copilot app](https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/copilot-surfaces/github-copilot-app)
