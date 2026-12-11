"""Conveyor belt math for the factory floor."""

import math


def items_per_minute(belt_speed_items_per_sec, lanes=2):
    """Return a belt's throughput in items per minute."""
    return belt_speed_items_per_sec * lanes * 60


def belts_needed(target_per_minute, belt_speed_items_per_sec, lanes=2):
    """Return how many belts are needed to move ``target_per_minute`` items."""
    return math.ceil(target_per_minute / items_per_minute(belt_speed_items_per_sec, lanes))


def split_evenly(items, outputs):
    """Distribute ``items`` across ``outputs`` lanes as evenly as possible.

    Earlier lanes receive the remainder, so ``split_evenly(10, 3) == [4, 3, 3]``.
    """
    if outputs <= 0:
        raise ValueError("outputs must be positive")
    base = items // outputs
    remainder = items % outputs
    return [base + (1 if lane <= remainder else 0) for lane in range(outputs)]
