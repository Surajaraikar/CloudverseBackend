import { DashboardAssetResourceCategory } from './dashboard-asset-resource-type'
import { DashboardAssetSummaryType } from './dashboard-asset-summary'

export type DashboardAssetDataType = {
  resourceCategory: DashboardAssetResourceCategory
  summary: DashboardAssetSummaryType[]
  total: number
}

export type DashboardTopAssetDataType = {
  resourceCategory: DashboardAssetResourceCategory
  total: number
}
