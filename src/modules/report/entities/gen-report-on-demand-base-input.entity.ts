import { Field, InputType } from '@nestjs/graphql'
import { ReportAggregatedBy, ReportType } from '@common/enums/report-type.enum'
import { ReportCategoryType } from '@common/enums/report-category.enum'
import { ReportGranularityType } from '@common/enums/report-granurarity.enum'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'

@InputType()
export class GenerateReportOnDemandBaseInput {
  @Field(() => String, { nullable: false, description: 'Report name' })
  name: string

  @Field(() => String, { nullable: true, description: 'Report description' })
  description?: string

  @Field(() => ReportCategoryType, {
    nullable: false,
    description: 'Report category',
  })
  category: ReportCategoryType

  @Field(() => ReportGranularityType, {
    nullable: false,
    description: 'Report granularity',
  })
  granularity: ReportGranularityType

  @Field(() => ReportType, { nullable: false, description: 'Report file type' })
  type: ReportType

  @Field(() => [ScopeFilterDto], { nullable: false, defaultValue: [] })
  scopeFilter: ScopeFilterDto[]

  @Field(() => ReportAggregatedBy, {
    nullable: true,
    description: 'Report Aggregated By',
    defaultValue: ReportAggregatedBy.ASSET,
  })
  aggregatedBy?: ReportAggregatedBy
}

@InputType()
export class GenerateReportOnDemandGenericInput extends GenerateReportOnDemandBaseInput {
  @Field(() => Date, { nullable: false, description: 'Start date' })
  fromDate!: Date

  @Field(() => Date, { nullable: false, description: 'End date' })
  toDate!: Date
}
