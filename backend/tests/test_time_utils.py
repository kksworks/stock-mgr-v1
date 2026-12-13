import unittest
from datetime import date, datetime

from backend.time_utils import KST, market_session_date, prev_day_basis


def kst(y, m, d, hh, mm=0):
    return datetime(y, m, d, hh, mm, tzinfo=KST)


class TestMarketSessionDate(unittest.TestCase):
    # 2026-12-14 = 월요일, 12-15 = 화요일, 12-12 = 토요일, 12-13 = 일요일

    def test_weekday_after_open_is_today(self):
        self.assertEqual(market_session_date(kst(2026, 12, 15, 9, 0)), date(2026, 12, 15))
        self.assertEqual(market_session_date(kst(2026, 12, 15, 23, 59)), date(2026, 12, 15))

    def test_weekday_before_open_is_previous_weekday(self):
        # 화요일 00:30 → 월요일 값 유지
        self.assertEqual(market_session_date(kst(2026, 12, 15, 0, 30)), date(2026, 12, 14))
        self.assertEqual(market_session_date(kst(2026, 12, 15, 8, 59)), date(2026, 12, 14))

    def test_monday_before_open_is_friday(self):
        self.assertEqual(market_session_date(kst(2026, 12, 14, 7, 0)), date(2026, 12, 11))

    def test_weekend_is_friday(self):
        self.assertEqual(market_session_date(kst(2026, 12, 12, 14, 0)), date(2026, 12, 11))
        self.assertEqual(market_session_date(kst(2026, 12, 13, 22, 0)), date(2026, 12, 11))

    def test_naive_datetime_treated_as_kst(self):
        self.assertEqual(market_session_date(datetime(2026, 12, 15, 10, 0)), date(2026, 12, 15))


class TestPrevDayBasis(unittest.TestCase):
    def test_pending_before_open(self):
        self.assertEqual(prev_day_basis(kst(2026, 12, 15, 1, 0)), ('2026-12-14', True))

    def test_not_pending_after_open(self):
        self.assertEqual(prev_day_basis(kst(2026, 12, 15, 9, 30)), ('2026-12-15', False))

    def test_pending_on_weekend(self):
        self.assertEqual(prev_day_basis(kst(2026, 12, 13, 12, 0)), ('2026-12-11', True))


if __name__ == "__main__":
    unittest.main(verbosity=2)
