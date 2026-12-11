# factory/

The sample app's package.

| Module | Contents |
|---|---|
| `conveyor.py` | Belt throughput, belts needed, and `split_evenly`, which has the **planted off-by-one bug** for the [single-session demo](https://github.com/beardofedu/github-copilot-automations/tree/main/examples/06-mega-factory/single-session/) |
| [`machines/`](machines/) | Five undocumented, untested modules for the [parallel/fleet demo](https://github.com/beardofedu/github-copilot-automations/tree/main/examples/06-mega-factory/parallel-fleet/) |
| [`legacy/`](legacy/) | Defective legacy code for the [dynamic workflow demo](https://github.com/beardofedu/github-copilot-automations/tree/main/examples/06-mega-factory/dynamic-workflow/) |

Don't fix these files in *this* repo. Fix them in your demo repo (or in a session you discard), so the demos still work next time.
