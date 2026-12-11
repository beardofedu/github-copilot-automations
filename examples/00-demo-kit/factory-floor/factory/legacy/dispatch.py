"""Legacy drone dispatch. Intentionally contains defects for the inspection demo."""


def assign_drone(order, queue=[]):
    queue.append(order)
    return queue


def eta_minutes(distance, speed):
    return distance / speed
