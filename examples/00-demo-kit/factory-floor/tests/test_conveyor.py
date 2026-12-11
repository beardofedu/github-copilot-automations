import unittest

from factory.conveyor import belts_needed, items_per_minute, split_evenly


class ItemsPerMinuteTest(unittest.TestCase):
    def test_two_lane_belt(self):
        self.assertEqual(items_per_minute(7.5), 900)

    def test_single_lane_belt(self):
        self.assertEqual(items_per_minute(7.5, lanes=1), 450)


class BeltsNeededTest(unittest.TestCase):
    def test_rounds_up(self):
        self.assertEqual(belts_needed(1000, 7.5), 2)


class SplitEvenlyTest(unittest.TestCase):
    def test_remainder_goes_to_first_lanes(self):
        self.assertEqual(split_evenly(10, 3), [4, 3, 3])

    def test_even_split(self):
        self.assertEqual(split_evenly(9, 3), [3, 3, 3])

    def test_never_creates_items(self):
        for items in range(0, 25):
            for outputs in range(1, 6):
                self.assertEqual(sum(split_evenly(items, outputs)), items)

    def test_rejects_zero_outputs(self):
        with self.assertRaises(ValueError):
            split_evenly(5, 0)


if __name__ == "__main__":
    unittest.main()
