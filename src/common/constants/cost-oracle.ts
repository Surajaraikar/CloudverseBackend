import { DateRange } from '@common/entities/date-range.entity'

export const RANGE_GRANUALY_DAILY = 93
export const RANGE_YEAR_AVAILABLE = 1

export type SyncManyProductOracleType = {
  orgId: number
  isSyncHistory: boolean
  productIds?: number[]
  dateRange?: DateRange
  isUpdate?: boolean
}
