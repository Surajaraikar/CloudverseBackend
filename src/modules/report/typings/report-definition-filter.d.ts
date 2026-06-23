import { ReportStatus } from '@common/enums/report-status.enum'
import { ReportCategoryType } from '@common/enums/report-category.enum'
import { ReportGranularityType } from '@common/enums/report-granurarity.enum'

export type ReportDefinitionFilterType = {
  search?: string
  category?: ReportCategoryType[]
  createdOn?: Date
  granularity?: ReportGranularityType[]
  status?: ReportStatus[]
}
