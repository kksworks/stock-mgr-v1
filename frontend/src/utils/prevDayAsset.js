/**
 * balance_history.prev_day_asset_change + 원금대비 % 표시용
 */

export function formatPrevDayMoney(change) {
  if (change == null || Number.isNaN(Number(change))) return '—'
  const n = Math.round(Number(change))
  const sign = n > 0 ? '+' : ''
  return `${sign}₩${n.toLocaleString()}`
}

export function formatPrevDayPercent(pct) {
  if (pct == null || Number.isNaN(Number(pct))) return ''
  const n = Number(pct)
  const sign = n > 0 ? '+' : ''
  return `${sign}${n.toFixed(2)}%`
}

/** 상승/하락 색 (전역 .text-stock-up / .text-stock-down) */
export function prevDayChangeClass(change) {
  if (change == null || Number.isNaN(Number(change))) return 'text-muted'
  const n = Number(change)
  if (n > 0) return 'text-stock-up'
  if (n < 0) return 'text-stock-down'
  return 'text-muted'
}

const WEEKDAY_KO = ['일', '월', '화', '수', '목', '금', '토']

/**
 * 장 시작 전(자정~09:00, 주말)에는 백엔드가 직전 거래일 전일대비를 그대로 내려주며
 * prev_day_pending=true, prev_day_basis_date='YYYY-MM-DD' 를 함께 준다.
 * 한 화면의 계좌들은 기준일이 같으므로 목록/단건 어느 쪽이든 첫 pending 항목으로 판단한다.
 */
export function getPrevDayPending(source) {
  const list = Array.isArray(source) ? source : source ? [source] : []
  const hit = list.find((x) => x && x.prev_day_pending)
  if (!hit) return { pending: false, title: '' }
  return { pending: true, title: prevDayPendingTitle(hit.prev_day_basis_date) }
}

export function prevDayPendingTitle(basisDate) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(basisDate || ''))
  if (!m) return '장 시작 전 — 직전 거래일 기준 값입니다. 09:00 장 시작 후 갱신됩니다.'
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  return `${Number(m[2])}/${Number(m[3])}(${WEEKDAY_KO[d.getDay()]}) 장 마감 기준 — 09:00 장 시작 후 갱신됩니다.`
}
