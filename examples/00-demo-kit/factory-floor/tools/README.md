# tools/

## `check_fleet.py`: fleet scoreboard

For each module in `factory/machines/`, it checks that the module and every public function have docstrings, and that `tests/test_<module>.py` exists and passes.

```bash
python3 tools/check_fleet.py
```

```text
MACHINE        DOCS   TESTS
⬜ assembler   missing: <module>, craft_time, outputs_per_minute | tests: missing
...
0/5 machines complete
```

It exits `0` only when all five machines are complete. Put it on screen before and after the [parallel/fleet demo](https://github.com/beardofedu/github-copilot-automations/tree/main/examples/06-mega-factory/parallel-fleet/).
