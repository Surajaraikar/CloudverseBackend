import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { ReportAggregatedBy, ReportType } from '@common/enums/report-type.enum'
import { ReportCategoryType } from '@common/enums/report-category.enum'
import { ReportGranularityType } from '@common/enums/report-granurarity.enum'
import { ReportScheduleAssetEntity } from './report-asset.entity'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'

@ObjectType()
export class ReportScheduleGroupByEntity {
  @Field(() => String, { nullable: true })
  date?: Date | string

  @Field(() => String, { nullable: true })
  endDate?: Date | string

  @Field(() => [ReportScheduleAssetEntity], { nullable: false })
  data?: ReportScheduleAssetEntity[]
}

@ObjectType()
export class ReportScheduleEntity {
  // ---------- Generic fields ----------
  @Field(() => ReportType, { nullable: false })
  type: ReportType

  @Field(() => ReportCategoryType, { nullable: false })
  category: ReportCategoryType

  @Field(() => ReportGranularityType, { nullable: false })
  granularity: ReportGranularityType

  @Field(() => String, { nullable: false })
  name: string

  @Field(() => String, { nullable: true })
  description?: string

  @Field(() => Date, { nullable: false })
  fromDate: Date

  @Field(() => Date, { nullable: false })
  toDate: Date

  @Field(() => [ReportScheduleGroupByEntity], { nullable: false })
  assets: ReportScheduleGroupByEntity[]

  @Field(() => ReportAggregatedBy, {
    nullable: true,
    description: 'Report Aggregated By',
  })
  aggregatedBy?: ReportAggregatedBy | string

  @Field(() => [ScopeFilterDto], { nullable: true })
  scope?: ScopeFilterDto[]

  // ---------- PDF specific fields ----------
  @Field(() => Float, { nullable: true })
  totalCost?: number

  @Field(() => Float, { nullable: true })
  costDiff?: number

  @Field(() => Int, { nullable: true })
  totalAsset?: number

  @Field(() => Int, { nullable: true })
  assetDiff?: number

  @Field(() => String, { nullable: true })
  downloadUrl?: string
}
