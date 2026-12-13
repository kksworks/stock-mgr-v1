from datetime import datetime, time, timedelta, timezone
from zoneinfo import ZoneInfo

KST = ZoneInfo("Asia/Seoul")


def now_kst():
    return datetime.now(KST)


def ensure_kst(dt):
    if dt is None:
        return None
    if dt.tzinfo is None:
        return dt.replace(tzinfo=KST)
    return dt.astimezone(KST)


def ensure_kst_from_utc_naive(dt):
    """MongoDB에서 tz 없는 UTC datetime으로 반환되는 값을 KST로 정규화."""
    if dt is None:
        return None
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc).astimezone(KST)
    return dt.astimezone(KST)



# 국내 정규장 시작 시각 (KST). 이 시각 전에는 아직 "오늘" 시세가 형성되지 않았으므로
# 전일대비 등 일 단위 지표는 직전 거래일 값을 그대로 보여준다.
MARKET_OPEN_TIME = time(9, 0)


def market_session_date(now=None):
    """전일대비 표시 기준이 되는 거래일(date)을 반환.

    - 평일 09:00 이후 → 오늘
    - 평일 09:00 이전, 주말 → 직전 평일
    공휴일은 반영하지 않는다(휴장일엔 시세가 변하지 않아 그날 값이 0 근처로 표시될 수 있음).
    """
    now = ensure_kst(now) if now is not None else now_kst()
    d = now.date()
    if d.weekday() < 5 and now.time() >= MARKET_OPEN_TIME:
        return d
    d -= timedelta(days=1)
    while d.weekday() >= 5:
        d -= timedelta(days=1)
    return d


def prev_day_basis(now=None):
    """(기준 거래일 'YYYY-MM-DD', 장 시작 전 여부) — 기준일이 달력상 오늘과 다르면 아직 업데이트 전."""
    now = ensure_kst(now) if now is not None else now_kst()
    basis = market_session_date(now).strftime('%Y-%m-%d')
    return basis, basis != now.strftime('%Y-%m-%d')
