# 🗺 Projects: the factory map

> **Public preview.** Projects in the GitHub Copilot app may change.

A Project gives Copilot an **ongoing goal**. Copilot coordinates the work by starting sessions, setting up recurring tasks, and creating artifacts, and you follow progress in one place.

## Create the demo Project

1. In the sidebar, click **+** next to **Projects**.
2. Under **Which repositories should this Project use?**, add your [demo repo](../../00-demo-kit/).
3. Optionally, add context: **Library → Add → Add file…**. For example, add [`../../00-demo-kit/seed-issues/03-train-station.md`](../../00-demo-kit/seed-issues/) as a spec.
4. Send:

   ```text
   I want to use this project to get the Copilot Factory demo repo release-ready.
   First:
   1. Fix the failing tests (the splitter bug).
   2. Add docstrings and tests for every module in factory/machines/.
   3. Draft release notes for these changes.
   Open a separate pull request for each code change. Ask me before merging anything.
   ```

## Track and steer

Open **Overview** in the right-hand panel:

| Group | Meaning |
|---|---|
| **Needs input** | Decisions, reviews, and permission requests waiting on **you** |
| **Open** | Work with an open PR (status, PR link, lines added and deleted) |
| **Working** | Sessions in progress |
| **Done** | Completed work |

- Click a session to review its conversation, changes, PR, and plan, or to **Steer this session**.
- Ask the Project: *"What's the status of everything, and what needs my decision?"*

## Add recurring work

```text
Every Monday at 9 AM my time, summarize what changed in the demo repo last week and
list anything waiting on my review.
```

Then check **Automations** in the Project's right-hand panel for the schedule. From there you can **Pause**, **Edit schedule…**, or **Delete…**.

## Review artifacts

**Library → All Files**: **Agent** holds what Copilot created, and **User** holds what you added.

📖 [Working with projects in the GitHub Copilot app](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/github-copilot-app/working-with-projects)
