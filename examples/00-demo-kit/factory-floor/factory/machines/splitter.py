def route(items, filters):
    lanes = {name: [] for name in filters}
    lanes["overflow"] = []
    for item in items:
        for name, accepts in filters.items():
            if accepts(item):
                lanes[name].append(item)
                break
        else:
            lanes["overflow"].append(item)
    return lanes
