# Splitter creates items out of thin air

`split_evenly` in `factory/conveyor.py` hands out more items than it receives.

**Steps to reproduce**

```python
from factory.conveyor import split_evenly
split_evenly(9, 3)   # expected [3, 3, 3]
```

**Actual:** `[4, 3, 3]`, which is 10 items from a 9-item input.

**Expected:** The lane totals always add up to the input. `python3 -m unittest` currently fails 3 tests.
