def craft_time(recipe_seconds, speed=1.0):
    if speed <= 0:
        raise ValueError("speed must be positive")
    return recipe_seconds / speed


def outputs_per_minute(recipe_seconds, items_per_craft=1, speed=1.0):
    return 60 / craft_time(recipe_seconds, speed) * items_per_craft
