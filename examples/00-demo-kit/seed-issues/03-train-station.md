# Add a train station module

We want trains to carry ore between outposts. Please add a `factory/machines/train_station.py` that can load and unload cargo wagons.

**Acceptance criteria**

- `load(wagon, items, capacity)` returns the items that did not fit
- `unload(wagon)` empties a wagon and returns its contents
- Unit tests cover a full wagon, an empty wagon, and overflow
