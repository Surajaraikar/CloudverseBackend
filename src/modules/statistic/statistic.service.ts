import { Injectable, Logger } from '@nestjs/common'
import moment from 'moment'
import { RecommendationState } from '@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { StatisticalTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/statistical-type.enum'
import { StatisticDailyCreateManyInput } from '@generated/prisma-nestjs-graphql/statistic-daily/statistic-daily-create-many.input'
import { RecommendationChart } from '@common/dtos/recommendation-chart.output'
import { PrismaService } from '../prisma/prisma.service'
import { ResourceDataState } from '../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceDrilldownTypeEnum } from '@common/constants/resource-drilldown-seed.constant'
import { ResourceDataPricingModeEnum } from '@common/enums/resource-data-pricing-mode.enum'
import { CloudProvider, StatisticDaily } from '@prisma/client'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { IntegrationUtils } from '@utils'

@Injectable()
export class StatisticService {
  constructor(private readonly prisma: PrismaService) {}
  private readonly ACCRUED_COST_VS_POTENTIAL_SAVING_CHART_TYPE = [
    StatisticalTypeEnum.ACCRUED_COST,
    StatisticalTypeEnum.POTENTIAL_SAVING,
    StatisticalTypeEnum.POTENTIAL_SAVING_CUSTOM,
    StatisticalTypeEnum.RECOMMENDS_COUNT,
    StatisticalTypeEnum.ASSETS_COUNT,
  ]
  private readonly logger = new Logger(this.constructor.name)

  async getStatisticsDaily(
    startDate: moment.Moment,
    endDate: moment.Moment,
    orgId: number,
    provider: CloudProvider,
  ): Promise<RecommendationChart[]> {
    // Add 1 day to endDate to include the last day
    endDate = endDate.add(1, 'days')

    const res = await this.prisma.statisticDaily.findMany({
      where: {
        integration: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        type: {
          in: this.ACCRUED_COST_VS_POTENTIAL_SAVING_CHART_TYPE,
        },
        date: {
          gte: startDate.toDate(),
          lte: endDate.toDate(),
        },
        provider,
      },
    })
    return this.toRecommendationChartDaily(res)
  }

  async getStatisticsWeekly(
    startDate: moment.Moment,
    endDate: moment.Moment,
    orgId: number,
    provider: CloudProvider,
  ): Promise<RecommendationChart[]> {
    const res = await this.prisma.statisticDaily.findMany({
      where: {
        integration: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        type: {
          in: this.ACCRUED_COST_VS_POTENTIAL_SAVING_CHART_TYPE,
        },
        date: {
          gte: startDate.startOf('week').toDate(),
          lte: endDate.endOf('week').toDate(),
        },
        provider,
      },
    })
    return this.toRecommendationChartWeekly(res)
  }

  async getStatisticsMonthly(
    startDate: moment.Moment,
    endDate: moment.Moment,
    orgId: number,
    provider: CloudProvider,
  ): Promise<RecommendationChart[]> {
    const res = await this.prisma.statisticDaily.findMany({
      where: {
        integration: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        type: {
          in: this.ACCRUED_COST_VS_POTENTIAL_SAVING_CHART_TYPE,
        },
        date: {
          gte: startDate.startOf('month').toDate(),
          lte: endDate.endOf('month').toDate(),
        },
        provider,
      },
    })
    return this.toRecommendationChartMonthly(res)
  }

  async syncByOrgId(
    startDate: moment.Moment,
    endDate: moment.Moment,
    orgId: number,
  ) {
    const providers = Object.values(CloudProvider)
    const isDemo = orgId === Number(process.env.DEMO_ORG_ID)

    const promises = providers.map((provider) =>
      isDemo
        ? this.syncStatisticDemo(startDate, endDate, orgId, provider)
        : this.syncStatistic(startDate, endDate, orgId, provider),
    )

    await Promise.all([
      this.prisma.statisticDaily.deleteMany({
        where: { integrationId: null },
      }),
      ...promises,
    ])
  }

  async syncStatistic(
    startDate: moment.Moment,
    endDate: moment.Moment,
    orgId: number,
    provider: CloudProvider,
  ) {
    const from = startDate.clone()
    const to = endDate.clone()

    await Promise.allSettled([
      this.syncRecommendationByDays(from, to, orgId, provider),
      this.syncAssetsByDays(from, to, orgId, provider),
      this.syncCostByDays(from, to, orgId, provider),
    ])
  }

  async syncStatisticDemo(
    startDate: moment.Moment,
    endDate: moment.Moment,
    orgId: number,
    provider: CloudProvider,
  ) {
    await Promise.allSettled([
      this.syncRecommendationByDays(
        startDate.clone(),
        endDate.clone(),
        orgId,
        provider,
      ),
      this.syncAssetsByDays(null, null, orgId, provider),
      this.syncCostByDays(startDate.clone(), endDate.clone(), orgId, provider),
    ])
  }

  async syncRecommendationByDays(
    startDate: moment.Moment,
    endDate: moment.Moment,
    orgId: number,
    provider: CloudProvider,
  ) {
    const res = await this.prisma.recommendation.findMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
            isDeleted: false,
            provider,
          },
        },
        isDeleted: false,
        state: {
          not: RecommendationState.DISMISSED,
        },
      },
      select: {
        updatedAt: true,
        isCustom: true,
        potentialSaving: true,
        currencyUnit: true,
        jobInfo: {
          select: {
            integrationId: true,
            integration: {
              select: {
                provider: true,
              },
            },
          },
        },
      },
    })

    const groupByCount = {}
    const groupByPotentialSaving = {}

    res.forEach((rec) => {
      const date = moment(rec.updatedAt).format(DATE_FORMAT.DATE)
      const provider = rec.jobInfo.integration.provider
      const integrationId = rec.jobInfo.integrationId
      const isCustom = rec.isCustom

      const recommendKey = `${date}-${provider}-${integrationId}`
      if (!groupByCount[recommendKey]) {
        groupByCount[recommendKey] = {
          value: 0,
          date: moment(date).toDate(),
          type: StatisticalTypeEnum.RECOMMENDS_COUNT,
          provider,
          unit: null,
          integrationId,
        }
      }

      const potentialKey = `${date}-${provider}-${integrationId}-${isCustom}`
      if (!groupByPotentialSaving[potentialKey]) {
        groupByPotentialSaving[potentialKey] = {
          value: 0,
          date: moment(date).toDate(),
          type: isCustom
            ? StatisticalTypeEnum.POTENTIAL_SAVING_CUSTOM
            : StatisticalTypeEnum.POTENTIAL_SAVING,
          provider,
          unit: rec.currencyUnit,
          integrationId,
        }
      }

      groupByCount[recommendKey].value += 1
      groupByPotentialSaving[potentialKey].value += rec.potentialSaving
    })

    const statisticInputs = [
      ...Object.values(groupByCount),
      ...Object.values(groupByPotentialSaving),
    ] as StatisticDailyCreateManyInput[]

    await this.prisma.statisticDaily.createMany({
      data: statisticInputs,
      skipDuplicates: true,
    })
  }

  async syncAssetsByDays(
    startDate: moment.Moment,
    endDate: moment.Moment,
    orgId: number,
    provider: CloudProvider,
  ) {
    this.logger.log(
      `Starting syncAssetsByDays for orgId=${orgId}, provider=${provider}`,
    )

    // Fetch all resource data updated within the time range and relevant to the org/provider
    const res = await this.prisma.withExtension().resourceData.findMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
            isDeleted: false,
            provider,
          },
        },
        updatedAt: {
          gte: startDate.toDate(),
          lte: endDate.toDate(),
        },
        isDeleted: false,
      },
      select: {
        updatedAt: true,
        resourceState: true,
        jobInfo: {
          select: {
            integrationId: true,
            integration: {
              select: {
                provider: true,
              },
            },
            resourceType: {
              select: {
                id: true,
              },
            },
          },
        },
      },
    })

    this.logger.log(`Fetched ${res.length} resourceData rows`)

    // Fetch drilldowns with related resource type mapping
    const drilldowns = await this.prisma.resourceDrilldown.findMany({
      include: {
        ResourceDrilldownMapping: {
          select: {
            resourceType: {
              select: {
                id: true,
              },
            },
          },
        },
      },
    })

    // Group data by date, provider, and other keys
    const groupBy = {}

    for (const resourceData of res) {
      const date = moment(resourceData.updatedAt).format(DATE_FORMAT.DATE)
      const provider = resourceData.jobInfo.integration.provider
      const integrationId = resourceData.jobInfo.integrationId
      const resourceTypeId = resourceData.jobInfo.resourceType.id
      const state = resourceData.resourceState

      // Track total assets
      const totalKey = `${date}-${provider}-${integrationId}`
      if (!groupBy[totalKey]) {
        groupBy[totalKey] = {
          value: 0,
          date: moment(date).toDate(),
          type: StatisticalTypeEnum.ASSETS_COUNT,
          provider,
          unit: null,
          integrationId,
        }
      }
      groupBy[totalKey].value += 1

      // Track running assets
      if (state === ResourceDataState.RUNNING) {
        const runningKey = `${date}-${provider}-${integrationId}-${state}`
        if (!groupBy[runningKey]) {
          groupBy[runningKey] = {
            value: 0,
            date: moment(date).toDate(),
            type: StatisticalTypeEnum.RUNNING_ASSETS_COUNT,
            provider,
            unit: null,
            integrationId,
          }
        }
        groupBy[runningKey].value += 1
      }

      // Track drilldown by drilldown type
      for (const drilldown of drilldowns) {
        const drilldownResourceTypes = drilldown.ResourceDrilldownMapping.map(
          (item) => item.resourceType.id,
        )
        if (drilldownResourceTypes.includes(resourceTypeId)) {
          const drilldownKey = `${date}-${provider}-${integrationId}-${drilldown.type}`
          if (!groupBy[drilldownKey]) {
            groupBy[drilldownKey] = {
              value: 0,
              date: moment(date).toDate(),
              type: StatisticalTypeEnum.DRILLDOWN_COUNT,
              provider,
              unit: null,
              integrationId,
              resourceDrilldownType: drilldown.type,
            }
          }
          groupBy[drilldownKey].value += 1
        }
      }
    }

    const statisticInputs = Object.values(
      groupBy,
    ) as StatisticDailyCreateManyInput[]

    this.logger.log(
      `Prepared ${statisticInputs.length} records for insertion into statisticDaily`,
    )

    // Insert grouped statistics
    await this.prisma.statisticDaily.createMany({
      data: statisticInputs,
      skipDuplicates: true,
    })

    this.logger.log(
      `Completed syncAssetsByDays for orgId=${orgId}, provider=${provider}`,
    )
  }

  isPricingMode(pricingMode, drilldownType): boolean {
    switch (pricingMode) {
      case ResourceDataPricingModeEnum.ON_DEMAND: {
        switch (drilldownType) {
          case ResourceDrilldownTypeEnum.VM_ON_DEMAND:
            return true
          default:
            return false
        }
      }

      case ResourceDataPricingModeEnum.SPOT: {
        switch (drilldownType) {
          case ResourceDrilldownTypeEnum.VM_SPOT:
            return true
          default:
            return false
        }
      }

      case ResourceDataPricingModeEnum.RESERVED: {
        switch (drilldownType) {
          case ResourceDrilldownTypeEnum.VM_RESERVED:
            return true
          default:
            return false
        }
      }

      default:
        return false
    }
  }

  async syncCostByDays(
    startDate: moment.Moment,
    endDate: moment.Moment,
    orgId: number,
    provider: CloudProvider,
  ) {
    this.logger.log(
      `Starting syncCostByDays for orgId=${orgId}, provider=${provider}`,
    )

    // Step 1: Aggregate directly in DB to save memory
    const aggregated = await this.prisma.costMonthly.groupBy({
      by: ['date', 'currencyUnit', 'jobInfoId'],
      where: {
        jobInfo: {
          integration: {
            orgId,
            isDeleted: false,
            provider,
          },
        },
        date: {
          gte: startDate.clone().startOf('month').toDate(),
          lte: endDate.toDate(),
        },
      },
      _sum: {
        amountInUsd: true,
      },
    })

    this.logger.log(`Aggregated ${aggregated.length} cost records from DB`)

    // Step 2: Join with integration info in batch
    const jobInfoIds = [...new Set(aggregated.map((a) => a.jobInfoId))]

    const jobInfoMap = Object.fromEntries(
      (
        await this.prisma.jobInfo.findMany({
          where: { id: { in: jobInfoIds } },
          select: {
            id: true,
            integrationId: true,
            integration: { select: { provider: true } },
          },
        })
      ).map((j) => [
        j.id,
        {
          integrationId: j.integrationId,
          provider: j.integration.provider,
        },
      ]),
    )

    // Step 3: Construct final records
    const records: StatisticDailyCreateManyInput[] = aggregated.map((entry) => {
      const jobInfo = jobInfoMap[entry.jobInfoId]
      return {
        value: entry._sum.amountInUsd ?? 0,
        date: moment(entry.date).startOf('day').toDate(),
        type: StatisticalTypeEnum.ACCRUED_COST,
        provider: jobInfo.provider,
        unit: entry.currencyUnit,
        integrationId: jobInfo.integrationId,
      }
    })

    this.logger.log(`Prepared ${records.length} statistics for insertion`)

    // Step 4: Clean old data
    const deleteTxns = records.map((stat) =>
      this.prisma.statisticDaily.deleteMany({
        where: {
          date: stat.date,
          integrationId: stat.integrationId,
          type: StatisticalTypeEnum.ACCRUED_COST,
        },
      }),
    )
    await this.prisma.connectMasterDB().$transaction(deleteTxns)

    // Step 5: Insert in batches of 500 to avoid memory peaks
    const BATCH_SIZE = 500
    for (let i = 0; i < records.length; i += BATCH_SIZE) {
      const chunk = records.slice(i, i + BATCH_SIZE)
      await this.prisma.statisticDaily.createMany({
        data: chunk,
        skipDuplicates: true,
      })
    }

    this.logger.log(
      `Completed syncCostByDays for orgId=${orgId}, provider=${provider}`,
    )
  }

  toRecommendationChartDaily(
    statisticList: StatisticDaily[],
  ): RecommendationChart[] {
    const accruedCost = {}
    const potentialSaving = {}
    statisticList.forEach((statistic) => {
      // By default, we will group by date
      const date = moment(statistic.date).utc().toISOString()

      if (!accruedCost[date]) {
        accruedCost[date] = {
          type: StatisticalTypeEnum.ACCRUED_COST,
          dateString: date,
          value: 0,
          unit: statistic.unit,
          additional: [
            {
              label: 'No. of Assets',
              value: 0,
            },
          ],
        }
      }
      if (!potentialSaving[date]) {
        potentialSaving[date] = {
          type: StatisticalTypeEnum.POTENTIAL_SAVING,
          dateString: date,
          value: 0,
          unit: statistic.unit,
          additional: [
            {
              label: 'No. of Recommendations',
              value: 0,
            },
          ],
        }
      }
      switch (statistic.type) {
        case StatisticalTypeEnum.ACCRUED_COST: {
          accruedCost[date].value += statistic.value
          break
        }
        case StatisticalTypeEnum.POTENTIAL_SAVING_CUSTOM:
        case StatisticalTypeEnum.POTENTIAL_SAVING: {
          potentialSaving[date].value += statistic.value
          break
        }

        case StatisticalTypeEnum.ASSETS_COUNT: {
          accruedCost[date].additional[0].value += statistic.value
          break
        }
        case StatisticalTypeEnum.RECOMMENDS_COUNT: {
          potentialSaving[date].additional[0].value += statistic.value
          break
        }
      }
    })
    const listAccruedCost = Object.values(accruedCost) as RecommendationChart[]
    const listPotentialSaving = Object.values(
      potentialSaving,
    ) as RecommendationChart[]

    return [...listAccruedCost, ...listPotentialSaving]
  }

  toRecommendationChartWeekly(
    statisticList: StatisticDaily[],
  ): RecommendationChart[] {
    const accruedCost = {}
    const potentialSaving = {}
    statisticList.forEach((statistic) => {
      // If granularity is week, then we need to group the data base on the first day of week
      const date = moment(statistic.date).startOf('week').utc().toISOString()

      if (!accruedCost[date]) {
        accruedCost[date] = {
          currentDate: statistic.date,
          type: StatisticalTypeEnum.ACCRUED_COST,
          dateString: date,
          value: 0,
          unit: statistic.unit,
          additional: [
            {
              label: 'No. of Assets',
              value: 0,
            },
          ],
        }
      }
      if (!potentialSaving[date]) {
        potentialSaving[date] = {
          currentDate: statistic.date,
          type: StatisticalTypeEnum.POTENTIAL_SAVING,
          dateString: date,
          value: 0,
          unit: statistic.unit,
          additional: [
            {
              label: 'No. of Recommendations',
              value: 0,
            },
          ],
        }
      }
      switch (statistic.type) {
        case StatisticalTypeEnum.ACCRUED_COST: {
          accruedCost[date].value += statistic.value
          break
        }
        case StatisticalTypeEnum.POTENTIAL_SAVING_CUSTOM:
        case StatisticalTypeEnum.POTENTIAL_SAVING: {
          potentialSaving[date].value += statistic.value
          break
        }
        case StatisticalTypeEnum.ASSETS_COUNT: {
          accruedCost[date].additional[0].value += statistic.value
          break
        }
        case StatisticalTypeEnum.RECOMMENDS_COUNT: {
          potentialSaving[date].additional[0].value += statistic.value
          break
        }
      }
    })
    const listAccruedCost = Object.values(accruedCost) as RecommendationChart[]
    const listPotentialSaving = Object.values(
      potentialSaving,
    ) as RecommendationChart[]

    return [...listAccruedCost, ...listPotentialSaving]
  }

  toRecommendationChartMonthly(
    statisticList: StatisticDaily[],
  ): RecommendationChart[] {
    const accruedCost = {}
    const potentialSaving = {}
    statisticList.forEach((statistic) => {
      // If granularity is week, then we need to group the data base on the first day of week
      const date = moment(statistic.date).startOf('month').utc().toISOString()

      if (!accruedCost[date]) {
        accruedCost[date] = {
          currentDate: statistic.date,
          type: StatisticalTypeEnum.ACCRUED_COST,
          dateString: date,
          value: 0,
          unit: statistic.unit,
          additional: [
            {
              label: 'No. of Assets',
              value: 0,
            },
          ],
        }
      }
      if (!potentialSaving[date]) {
        potentialSaving[date] = {
          currentDate: statistic.date,
          type: StatisticalTypeEnum.POTENTIAL_SAVING,
          dateString: date,
          value: 0,
          unit: statistic.unit,
          additional: [
            {
              label: 'No. of Recommendations',
              value: 0,
            },
          ],
        }
      }
      switch (statistic.type) {
        case StatisticalTypeEnum.ACCRUED_COST: {
          accruedCost[date].value += statistic.value
          break
        }
        case StatisticalTypeEnum.POTENTIAL_SAVING_CUSTOM:
        case StatisticalTypeEnum.POTENTIAL_SAVING: {
          potentialSaving[date].value += statistic.value
          break
        }
        case StatisticalTypeEnum.ASSETS_COUNT: {
          accruedCost[date].additional[0].value += statistic.value
          break
        }
        case StatisticalTypeEnum.RECOMMENDS_COUNT: {
          potentialSaving[date].additional[0].value += statistic.value
          break
        }
      }
    })
    const listAccruedCost = Object.values(accruedCost) as RecommendationChart[]
    const listPotentialSaving = Object.values(
      potentialSaving,
    ) as RecommendationChart[]

    return [...listAccruedCost, ...listPotentialSaving]
  }
}
