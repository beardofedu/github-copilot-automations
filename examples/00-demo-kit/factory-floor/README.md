# 🏭 factory-floor: the Copilot Factory demo app

A tiny, dependency-free Python app for demoing the GitHub Copilot app. Its flaws are **intentional**. Each one exists for a specific demo.

| Path | Planted for | Flaw |
|---|---|---|
| [`factory/conveyor.py`](factory/) | Single session | `split_evenly` creates items out of thin air (off-by-one) |
| [`factory/machines/`](factory/machines/) | Parallel / `/fleet` | Five modules with no docstrings and no tests |
| [`factory/legacy/`](factory/legacy/) | Dynamic workflow | Real defects for a parallel, cross-checked inspection |
| [`tests/`](tests/) | Single session | 3 failing tests that prove the bug |
| [`tools/check_fleet.py`](tools/) | Parallel / `/fleet` | A scoreboard that shows how many machines are done |

## Run it

```bash
python3 -m unittest            # expect 3 failures until the splitter bug is fixed
python3 tools/check_fleet.py   # expect 0/5 until every machine is documented and tested
```

No installs needed. It uses only the Python 3.9+ standard library.

> If this copy came from `setup-demo-repo.sh`, `.github/extensions/factory-inspection/` contains the dynamic workflow demo. See the [examples](https://github.com/beardofedu/github-copilot-automations/tree/main/examples/06-mega-factory/dynamic-workflow).
