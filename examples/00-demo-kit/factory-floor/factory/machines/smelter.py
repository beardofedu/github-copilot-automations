def bars_from_ore(ore, ore_per_bar=1):
    if ore_per_bar <= 0:
        raise ValueError("ore_per_bar must be positive")
    return ore // ore_per_bar


def fuel_needed(ore, fuel_per_ore=0.5):
    return ore * fuel_per_ore
