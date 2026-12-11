# factory/legacy/

Legacy code with **intentional defects** for the [dynamic workflow demo](https://github.com/beardofedu/github-copilot-automations/tree/main/examples/06-mega-factory/dynamic-workflow/). The `factory-inspection` workflow should find most of these, and its verifier should confirm them.

| File | Planted defects |
|---|---|
| `dispatch.py` | Mutable default argument (`queue=[]`) · division by zero when `speed` is 0 |
| `ledger.py` | Bare `except:` that hides every error · `total =+ ...` typo, so the total is only the last value |
| `sensors.py` | Shell command injection through `sensor_id` (`shell=True`) · division by zero on an empty list |

> ⚠️ This code is unsafe on purpose. Don't copy it into real projects. Code scanning may flag it in public repos, which is expected.
