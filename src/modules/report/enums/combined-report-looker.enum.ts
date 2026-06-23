import { registerEnumType } from '@nestjs/graphql'

export enum CombinedReportLookerCategory {
  UNTAGGED_ASSETS = 'UNTAGGED_ASSETS',
  NEW_ASSETS = 'NEW_ASSETS',
  UPTIME_ASSETS = 'UPTIME_ASSETS',
  PERSPECTIVE = 'PERSPECTIVE',
  ASSETS_REPORT = 'ASSETS_REPORT',
  COST_REPORT = 'COST_REPORT',
  UTILIZATION = 'UTILIZATION',
  SAVINGS = 'SAVINGS',
  COST_ANOMALIES = 'COST_ANOMALIES',
}

export enum CombinedReportLookerType {
  OFF_THE_SHELF = 'OFF_THE_SHELF',
  CUSTOM_REPORT = 'CUSTOM_REPORT',
}

export const CombinedReportLookerCategoryLabel = {
  [CombinedReportLookerCategory.UNTAGGED_ASSETS]: 'Untagged Assets',
  [CombinedReportLookerCategory.NEW_ASSETS]: 'New Assets',
  [CombinedReportLookerCategory.UPTIME_ASSETS]: 'Uptime Assets',
  [CombinedReportLookerCategory.PERSPECTIVE]: 'Perspective',
  [CombinedReportLookerCategory.ASSETS_REPORT]: 'Assets Report',
  [CombinedReportLookerCategory.COST_REPORT]: 'Cost Report',
  [CombinedReportLookerCategory.UTILIZATION]: 'Utilization',
  [CombinedReportLookerCategory.SAVINGS]: 'Savings',
  [CombinedReportLookerCategory.COST_ANOMALIES]: 'Cost Anomalies',
}

export const CombinedReportLookerTypeLabel = {
  [CombinedReportLookerType.OFF_THE_SHELF]: 'Off The Shelf',
  [CombinedReportLookerType.CUSTOM_REPORT]: 'Custom Report',
}

registerEnumType(CombinedReportLookerCategory, {
  name: 'CombinedReportLookerCategory',
  description: 'Combined Report Looker Category',
})

registerEnumType(CombinedReportLookerType, {
  name: 'CombinedReportLookerType',
  description: 'Combined Report Looker Type',
})
