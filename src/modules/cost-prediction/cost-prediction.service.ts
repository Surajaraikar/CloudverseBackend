import { Injectable, Logger } from '@nestjs/common'
import moment from 'moment'
import { PrismaService } from '../prisma/prisma.service'
import { CostQueryDto } from '../cloud-resources/dto/cost-query.dto'
import { CloudProvider } from '../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CostSumModel } from '../cloud-cost/base/dto/cost-sum.model'
import { VALID_INTEGRATION_WHERE } from '../../common/constants/queries/integration.query'
import { CostBillingService } from '../cloud-cost/cost-billing/cost-billing.service'
import { Prisma } from '@prisma/client'

@Injectable()
export class CostPredictionService {
  private logger = new Logger(CostPredictionService.name)
  constructor(
    readonly prisma: PrismaService,
    private readonly costBillingService: CostBillingService,
  ) {}
  async seedDataPredictionDaily(orgId: number) {
    const listResourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          jobInfo: {
            integration: {
              isDeleted: false,
              orgId,
            },
          },
        },
        select: {
          cloudId: true,
          id: true,
        },
      })

    const costDaily = await this.prisma.costDaily.groupBy({
      by: ['cloudId'],
      where: {
        cloudId: {
          in: listResourceData.map((item) => item.cloudId),
        },
      },
      _avg: {
        amountInUsd: true,
      },
    })
    const mapCostByCloudId = {}
    costDaily.forEach((item) => {
      mapCostByCloudId[item.cloudId] = item._avg.amountInUsd
    })

    try {
      // generate data for next 30 days
      for (let i = 0; i < 30; i++) {
        const date = moment().add(i, 'days').startOf('day').toDate()
        const listData = []
        listResourceData.forEach((item) => {
          listData.push({
            resourceDataId: item.id,
            date,
            amountInUsd:
              mapCostByCloudId[item.cloudId] || Math.random() * 0.5 + 0.05,
          })
        })
        await this.prisma.costPredictionDaily.createMany({
          data: listData,
          skipDuplicates: true,
        })
      }
    } catch (error) {
      this.logger.warn(error)
    }
  }

  // TODO: refactor param as dto
  async getCurrentMonthPrediction(
    orgId: number,
    resourceDataIds?: number[],
    provider?: CloudProvider,
    range?: CostQueryDto,
  ) {
    const listData = await this.prisma.costPredictionDaily.findMany({
      where: {
        resourceData: {
          id:
            resourceDataIds && resourceDataIds.length > 0
              ? { in: resourceDataIds }
              : undefined,
          jobInfo: {
            integration: {
              isDeleted: false,
              orgId,
              provider: provider ? provider : undefined,
            },
          },
        },
        ...this.buildRangeCostQuery(range),
      },
      select: {
        amountInUsd: true,
      },
    })
    return listData.reduce((acc, cur) => acc + cur.amountInUsd, 0)
  }

  // TODO: generic this function
  async getCurrentMonthPredictionByProvider(orgId): Promise<CostSumModel[]> {
    const startDate = moment().startOf('month').toDate()
    const yesterday = moment().subtract(1, 'days').startOf('day').toDate()
    const today = moment().startOf('day').toDate()
    const endDate = moment().endOf('month').toDate()
    // Get current cost
    const currentCost = await this.costBillingService.getCostMonthlyByProvider(
      orgId,
      {
        startDate,
        endDate: yesterday,
      },
    )
    const currentCostMap = {}
    currentCost.forEach((item) => {
      currentCostMap[item.key] = item.amountInUsd
    })

    // Get forecast cost
    const cost = await this.prisma.costPredictionDaily.findMany({
      where: {
        resourceData: {
          jobInfo: {
            integration: {
              ...VALID_INTEGRATION_WHERE,
              orgId,
            },
          },
        },
        date: {
          gte: today,
          lte: endDate,
        },
      },
      select: {
        resourceData: {
          select: {
            id: true,
            jobInfo: {
              select: {
                integration: {
                  select: {
                    provider: true,
                  },
                },
              },
            },
          },
        },
        amountInUsd: true,
        date: true,
      },
    })

    const providerCostMap = {}
    cost.forEach((item) => {
      const provider = item.resourceData.jobInfo.integration.provider
      if (!providerCostMap[provider]) {
        providerCostMap[provider] = {
          assets: new Set(),
          cost: 0,
        }
      }
      providerCostMap[provider].cost += item.amountInUsd
      providerCostMap[provider].assets.add(item.resourceData.id)
    })
    return Object.keys(providerCostMap)
      .map((provider) => {
        return {
          key: CloudProvider[provider],
          amountInUsd:
            currentCostMap[provider] + providerCostMap[provider].cost || 0,
          assets: providerCostMap[provider].assets.size,
        }
      })
      .sort((a, b) => {
        return b.amountInUsd - a.amountInUsd
      })
  }

  buildRangeCostQuery(range: CostQueryDto) {
    if (!range) return undefined
    const { startDate, endDate } = range
    return {
      date: startDate && endDate ? { gte: startDate, lte: endDate } : undefined,
    }
  }

  /**
   * This function checks if a tenant has a cost history of more than 5 days and if the data is
   * continuous.
   *
   * Check the last 10 days, if the tenant has the account that has the history cost more than 5 days.
   *
   * @param {number} orgId - The `orgId` parameter is a number that represents the ID of an organization.
   * It is used to filter data related to that specific organization.
   *
   * @returns The function `checkForecastAvailable` returns a Promise that resolves to a boolean value.
   * The boolean value indicates whether the tenant has the account that has the history cost more than 5
   * days.
   */
  async checkForecastAvailable(orgId: number): Promise<boolean> {
    // If the tenant have the account that has the history cost more than 5 days -> return true
    // If the data is continuous: numberDayBefore should equal number of samples
    const numberOfSamples = 5
    const queryCheckCostDaily = Prisma.sql`
SELECT COUNT(*)
FROM "cloud_provider_driver"."cost_daily"
WHERE (("cloud_provider_driver"."cost_daily"."id") IN (SELECT "t0"."id"
                                                       FROM "cloud_provider_driver"."cost_daily" AS "t0"
                                                                INNER JOIN "cloud_provider_driver"."job_info" AS "j0"
                                                                           ON ("j0"."id") = ("t0"."jobInfoId")
                                                       WHERE (("j0"."id") IN (SELECT "t1"."id"
                                                                              FROM "cloud_provider_driver"."job_info" AS "t1"
                                                                                       INNER JOIN "cloud_provider_driver"."integration" AS "j1"
                                                                                                  ON ("j1"."id") = ("t1"."integrationId")
                                                                              WHERE ("j1"."isDeleted" = False AND "j1"."orgId" = ${orgId})))) AND
       "cloud_provider_driver"."cost_daily"."startDate" >= NOW()::DATE - INTERVAL '10 days' AND
       "cloud_provider_driver"."cost_daily"."startDate" <= NOW()::DATE - INTERVAL '1 days')
GROUP BY "cloud_provider_driver"."cost_daily"."cloudId", "cloud_provider_driver"."cost_daily"."jobInfoId" HAVING COUNT(*) >= ${numberOfSamples} LIMIT 1;    `
    const cost = await this.prisma
      .connectSlaveDB()
      .$queryRaw<Array<{ count: string }>>(queryCheckCostDaily)
    return cost?.length > 0
  }
}
