"""Legacy sensor reader. Intentionally contains defects for the inspection demo."""

import subprocess


def read_sensor(sensor_id):
    result = subprocess.run(f"cat /var/factory/sensors/{sensor_id}", shell=True, capture_output=True, text=True)
    return float(result.stdout)


def average(readings):
    return sum(readings) / len(readings)
