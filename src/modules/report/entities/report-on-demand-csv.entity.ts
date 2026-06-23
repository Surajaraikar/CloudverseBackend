import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { ReportAggregatedBy, ReportType } from '@common/enums/report-type.enum'
import { ReportCategoryType } from '@common/enums/report-category.enum'
import { ReportGranularityType } from '@common/enums/report-granurarity.enum'
import { ReportAssetEntity } from './report-asset.entity'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'

@ObjectType()
export class ReportGroupByOnDemandEntity {
  @Field(() => String, { nullable: false })
  date?: string

  @Field(() => String, { nullable: true })
  endDate?: string

  @Field(() => [ReportAssetEntity], { nullable: false })
  data?: ReportAssetEntity[]
}

@ObjectType()
export class ReportOnDemandEntity {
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

  @Field(() => ReportAggregatedBy, { nullable: true })
  aggregatedBy?: ReportAggregatedBy

  @Field(() => [ScopeFilterDto], { nullable: true })
  scope?: ScopeFilterDto[]

  @Field(() => [ReportGroupByOnDemandEntity], { nullable: false })
  assets: ReportGroupByOnDemandEntity[]

  // ---------- PDF specific fields ----------

  // -- cost fields --
  @Field(() => Float, { nullable: true })
  perspectiveTotalCost?: number

  @Field(() => Float, { nullable: true })
  perspectivePrevTotalCost?: number

  @Field(() => Float, { nullable: true })
  commonServiceTotalCost?: number

  @Field(() => Float, { nullable: true })
  commonServicePrevTotalCost?: number

  @Field(() => Float, { nullable: true })
  totalCost?: number

  @Field(() => Float, { nullable: true })
  costDiff?: number

  // -- asset count fields --
  @Field(() => Int, { nullable: true })
  totalAsset?: number

  @Field(() => Int, { nullable: true })
  assetDiff?: number

  @Field(() => Int, { nullable: true })
  perspectiveTotalAsset?: number

  @Field(() => Int, { nullable: true })
  perspectiveAssetDiff?: number

  @Field(() => Int, { nullable: true })
  commonServiceTotalAsset?: number

  @Field(() => Int, { nullable: true })
  commonServiceAssetDiff?: number

  // S3 download URL
  @Field(() => String, { nullable: true })
  downloadUrl?: string
}
