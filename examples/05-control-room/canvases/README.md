# 🖥 Canvases: shared screens

A canvas is an interactive surface in the app's right-hand panel. **Both you and the agent** can work on it: the agent updates it while it works, and you can edit the same surface.

## Use a built-in canvas

| Canvas | Try this prompt |
|---|---|
| **Browser** | *"Open the GitHub Pages site for this repo in the browser canvas and check that every image loads."* |
| **Editor** | *"Draft a one-page rollout plan for automations in a Markdown canvas so I can edit it."* |
| **Terminal** | *"Run `python3 -m unittest` in a visible terminal canvas."* |
| **Office (Word, Excel, PowerPoint)** | *"Turn this week's status digest into a one-page Word doc with Wins, Risks, and Asks."* |

## Install a canvas

1. **Customize → Browse**, then select **Canvas** in the dropdown next to the search field.
2. Find a canvas. If it needs a plugin, click **Install**.
3. Click **New session** next to the canvas to open it.

## Build your own with `/create-canvas`

In any session:

```text
/create-canvas Create a kanban canvas for the Copilot Factory demo repo with columns
Inbox, Triaged, Reproduced, and Done. People can drag cards. The agent can call
get_board, add_card, and move_card, and should move issues to Reproduced when they get
the "reproduced" label.
```

Choose where to save it:

| Scope | Location | Use for |
|---|---|---|
| Repository | `.github/extensions/` | Team-shared canvases, committed to the repo |
| User | `~/.copilot/extensions/` | Personal canvases |

> Canvases and dynamic workflows are both **extensions**. The [`factory-inspection` workflow](../../06-mega-factory/dynamic-workflow/) lives in the same `.github/extensions/` folder.

📖 [Working with canvas extensions](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/working-with-canvas-extensions)
