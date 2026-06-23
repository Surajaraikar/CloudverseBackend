import { registerEnumType } from '@nestjs/graphql'

export enum LookerDashboardField {
  id = 'id',
  title = 'title',
  category = 'category',
  type = 'type',
  createdAt = 'createdAt',
  lastRunAt = 'lastRunAt',
}

export enum PerspectiveSpendTrendType {
  MONTHLY = 'MONTHLY',
  WEEKLY = 'WEEKLY',
}

export enum FilterLookerDashboardField {
  search = 'search',
  category = 'category',
  type = 'type',
}

export enum LookerReportType {
  TEMPLATE = 'TEMPLATE',
  NEW_REPORT = 'NEW_REPORT',
}

export enum LookerScheduleFormat {
  PDF = 'wysiwyg_pdf',
  CSV = 'csv_zip',
}

export enum LookerRenderTaskFormat {
  PDF = 'pdf',
  CSV = 'csv',
  PNG = 'png',
  JPG = 'jpg',
}

export enum LookerReportFileType {
  PDF = 'PDF',
  CSV = 'CSV',
}

export enum LookerReportFrequency {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
}

export enum LookerReportCategory {
  COST = 'COST',
  ASSET = 'ASSET',
  UTILIZATION = 'UTILIZATION',
  SAVINGS = 'SAVINGS',
  COST_ANOMALIES = 'COST_ANOMALIES',
}

export const LookerReportCategoryLabel = {
  [LookerReportCategory.COST]: 'Cost',
  [LookerReportCategory.ASSET]: 'Assets',
  [LookerReportCategory.UTILIZATION]: 'Utilization',
  [LookerReportCategory.SAVINGS]: 'Savings',
  [LookerReportCategory.COST_ANOMALIES]: 'Cost Anomalies',
}

export const LookerReportTypeLabel = {
  [LookerReportType.TEMPLATE]: 'Template',
  [LookerReportType.NEW_REPORT]: 'New Report',
}

registerEnumType(LookerReportType, {
  name: 'LookerReportType',
  description: 'Looker Report Type',
})

registerEnumType(LookerReportFileType, {
  name: 'LookerReportFileType',
  description: 'Looker Report File Type',
})

registerEnumType(LookerReportFrequency, {
  name: 'LookerReportFrequency',
  description: 'Looker Report Frequency',
})

registerEnumType(LookerReportCategory, {
  name: 'LookerReportCategory',
  description: 'Looker Report Category',
})
