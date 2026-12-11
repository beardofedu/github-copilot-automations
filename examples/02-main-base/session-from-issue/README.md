# 🎫 Start a session from an issue

**Who:** Developers. **Needs:** a repository added to the Copilot app.

Each session runs on its **own branch and worktree**, so several sessions can work on one repo without colliding.

## Try it

1. Add your [demo repo](../../00-demo-kit/) to the app: **Sessions → +**.
2. Click **Issues**, open **"Splitter creates items out of thin air"**, and start a session from it.
3. Pick a mode (see [`session-modes`](../session-modes/)) and a model, then send:

   ```text
   Fix this issue with the smallest correct change and prove it with `python3 -m unittest`.
   ```

4. While it works, notice:
   - the **branch** name the session created,
   - the integrated **terminal** where it runs the tests,
   - **Changes** above the prompt box, which shows the diff.
5. Click **Create PR**, then **PR** to view it in the app.

## Other ways to start

| Start from | How |
|---|---|
| A prompt | **New** → choose the repo → describe the task |
| A pull request | **Pull requests** → open a PR → start a session to review or update it |
| A cloud sandbox | Run the session in the cloud so it doesn't use your machine, and follow it from any Copilot client |

📖 [Working with agent sessions](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/agent-sessions) · [Managing issues and pull requests](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/managing-issues-and-pull-requests)
