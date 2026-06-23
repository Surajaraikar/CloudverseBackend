import { Int, Field, ObjectType } from '@nestjs/graphql'
import { ReportGranularityType as ReportGranularityTypeEnum } from '@common/enums/report-granurarity.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ReportGranularityType } from '@prisma/client'

@ObjectType()
class HistoricDataSnapshot {
  @Field(() => Date, { nullable: false })
  date: Date

  @Field(() => Int, { nullable: false })
  assetsCount: number
}

@ObjectType()
class HistoricData {
  @Field(() => [HistoricDataSnapshot], { nullable: true })
  snapshots?: Array<HistoricDataSnapshot>

  // granularity: day, week, every 30 days
  @Field(() => ReportGranularityTypeEnum, { nullable: true })
  granularity?: ReportGranularityType
}

@ObjectType()
class SummaryBarChart {
  @Field(() => CloudProvider, { nullable: false })
  provider: CloudProvider

  @Field(() => Int, { nullable: false })
  assetsCount: number
}

// last run: date, summary is array of provider and assetsCount
@ObjectType()
class LastRun {
  @Field(() => Date, { nullable: true })
  date: Date

  @Field(() => [SummaryBarChart], { nullable: true })
  summary: Array<SummaryBarChart>

  // granularity: day, week, every 30 days
  @Field(() => ReportGranularityTypeEnum, { nullable: true })
  granularity?: ReportGranularityType
}

@ObjectType()
export class ReportOverviewEntity {
  @Field(() => HistoricData, { nullable: true })
  historicData?: HistoricData

  @Field(() => LastRun, { nullable: true })
  lastRun: LastRun
}

@ObjectType()
export class ReportOverview {
  @Field(() => ReportOverviewEntity, { nullable: true })
  untaggedAssets: ReportOverviewEntity

  @Field(() => ReportOverviewEntity, { nullable: true })
  newAssets: ReportOverviewEntity

  @Field(() => ReportOverviewEntity, { nullable: true })
  uptimeAssets: ReportOverviewEntity

  @Field(() => ReportOverviewEntity, { nullable: true })
  perspective: ReportOverviewEntity
}
