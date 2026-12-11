def ore_per_minute(drills, rate_per_drill=0.5):
    return drills * rate_per_drill * 60


def minutes_to_deplete(patch_size, drills, rate_per_drill=0.5):
    per_minute = ore_per_minute(drills, rate_per_drill)
    if per_minute == 0:
        return float("inf")
    return patch_size / per_minute
