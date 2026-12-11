# factory/machines/

Five small, independent modules. None of them have docstrings or tests **on purpose**. The work splits cleanly into five pieces, which makes it ideal for the [parallel/fleet demo](https://github.com/beardofedu/github-copilot-automations/tree/main/examples/06-mega-factory/parallel-fleet/).

| Module | Functions |
|---|---|
| `assembler.py` | `craft_time`, `outputs_per_minute` |
| `smelter.py` | `bars_from_ore`, `fuel_needed` |
| `splitter.py` | `route` |
| `miner.py` | `ore_per_minute`, `minutes_to_deplete` |
| `power.py` | `total_demand`, `is_overloaded` |

To see what's still missing, run `python3 tools/check_fleet.py` from `factory-floor/`.
