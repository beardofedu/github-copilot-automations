# tests/

Standard-library `unittest` tests. Run them from `factory-floor/`:

```bash
python3 -m unittest
```

`test_conveyor.py` has **3 tests that fail on purpose** until the `split_evenly` off-by-one bug is fixed. That's the goal of the [single-session demo](https://github.com/beardofedu/github-copilot-automations/tree/main/examples/06-mega-factory/single-session/).

The [parallel/fleet demo](https://github.com/beardofedu/github-copilot-automations/tree/main/examples/06-mega-factory/parallel-fleet/) adds `test_assembler.py`, `test_smelter.py`, `test_splitter.py`, `test_miner.py`, and `test_power.py` here.
