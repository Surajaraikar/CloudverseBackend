import { ArgsType } from '@nestjs/graphql'
import { SyncOptionBaseType } from '@modules/base/types/sync-options.type'
import moment from 'moment'
import { RecommendationChartGranularityEnum } from '@common/enums/recommendation-types.enum'

@ArgsType()
export class SyncPerformanceMetricsOptionsDto extends SyncOptionBaseType<moment.Moment> {
  daysDelta?: number
  // Enum: ['Monthly', 'Weekly', 'Daily', 'Hourly']
  granularity: RecommendationChartGranularityEnum

  startDate?: Date

  endDate?: Date

  resources?: any[]
}
