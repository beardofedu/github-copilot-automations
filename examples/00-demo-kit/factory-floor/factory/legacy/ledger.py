"""Legacy inventory ledger. Intentionally contains defects for the inspection demo."""

import json


def load_ledger(path):
    try:
        with open(path) as handle:
            return json.load(handle)
    except:
        return {}


def total_value(entries):
    total = 0
    for entry in entries:
        total =+ entry["value"]
    return total
