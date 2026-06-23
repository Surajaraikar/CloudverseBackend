export const DATE_FORMAT = {
  FULL_PG: 'YYYY-MM-DD HH:mm:ss',
  FULL_JS: 'YYYY-MM-DDTHH:mm:ss[Z]',
  DATE: 'YYYY-MM-DD',
  YM: 'YYYY-MM',
}

const _1_MIN_S = 60
const _1_HOUR_S = 60 * _1_MIN_S
const _1_DAY_S = 24 * _1_HOUR_S
const _1_WEEK_S = 7 * _1_DAY_S

export const DURATION = {
  _1_MIN_S,
  _5_MIN_S: 5 * _1_MIN_S,
  _15_MIN_S: 15 * _1_MIN_S,
  _1_HOUR_S: _1_HOUR_S,
  _6_HOUR_S: 6 * _1_HOUR_S,
  _8_HOUR_S: 8 * _1_HOUR_S,
  _12_HOUR_S: 12 * _1_HOUR_S,
  _1_DAY_S,
  _1_WEEK_S,
  ZERO: 0,
}
