# Ledger total is always the last entry's value

`total_value` in `factory/legacy/ledger.py` returns only the value of the final entry instead of the sum.

**Steps to reproduce**

```python
from factory.legacy.ledger import total_value
total_value([{"value": 2}, {"value": 3}])   # expected 5
```

**Actual:** `3`
