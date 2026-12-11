def total_demand(machines):
    return sum(machines.values())


def is_overloaded(demand, capacity, margin=0.1):
    return demand > capacity * (1 - margin)
