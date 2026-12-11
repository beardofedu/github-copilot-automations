# Seed issues

[`../seed-issues.sh`](../seed-issues.sh) opens these as GitHub issues. The first line of each file (minus the `# `) becomes the title, and the rest becomes the body.

| File | Kind | What a good triage automation should do |
|---|---|---|
| `01-splitter-creates-items.md` | Clear bug with reproduction steps | Label it `bug` + `area:conveyor`. The reproducer should confirm it and add `reproduced`. |
| `02-power-keeps-going-out.md` | Vague report | Label it `needs-info` and ask for steps and the affected machine |
| `03-train-station.md` | Feature with acceptance criteria | Label it `enhancement` + `area:machines` |
| `04-legacy-ledger-total.md` | Bug in legacy code | Label it `bug` + `area:legacy`. The reproducer should confirm it. |

Add your own by creating `05-something.md`. The script picks up any file that starts with a digit.
