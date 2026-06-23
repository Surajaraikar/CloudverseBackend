import { ResourceDataState } from '@prisma/client'

export type DashboardAssetSummaryType = {
  status: ResourceDataState
  count: number
}
