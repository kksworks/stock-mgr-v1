/**
 * 차트(canvas) 공용 색상 — Chart.js는 CSS var()를 직접 못 쓰므로 style.css의 토큰을 런타임에 읽어온다.
 * 테마(라이트/다크)·사이트 컬러가 바뀐 뒤 차트를 다시 그리면 자동으로 새 값이 반영된다.
 */

function readVar(name, fallback) {
  if (typeof window === 'undefined') return fallback
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return v || fallback
}

/** 산뜻한 분류 팔레트(--color-category-1..8) — 잔고·포트폴리오 화면 차트용 */
const CATEGORY_FALLBACK = ['#14a37a', '#e0912b', '#4f6fe0', '#e0566f', '#1fa5c6', '#8b63e0', '#6fae2c', '#ec7a3c']

export function getCategoryPalette() {
  return CATEGORY_FALLBACK.map((hex, i) => readVar(`--color-category-${i + 1}`, hex))
}

/** 대시보드 구분용 팔레트(--dash-cat-1..8) — 여러 계열을 한 차트에서 비교하는 MainDashboard 전용 */
const DASH_FALLBACK = ['#10a874', '#f08c0c', '#5b5ff0', '#ec3d62', '#0ea8cc', '#9b4df0', '#6fb51c', '#f46a1f']

export function getDashPalette() {
  return DASH_FALLBACK.map((hex, i) => readVar(`--dash-cat-${i + 1}`, hex))
}

/** 축·범례·그리드·도넛 테두리 등 차트 크롬 색 */
export function getChartChrome() {
  return {
    text: readVar('--ui-text-subtle', '#3b4555'),
    muted: readVar('--ui-text-muted', '#5f6b7d'),
    grid: readVar('--ui-border', '#e3e6eb'),
    surface: readVar('--ui-surface', '#ffffff'),
    neutral: readVar('--color-category-default', '#94a3b8'),
    font: '"Noto Sans KR", sans-serif',
  }
}
