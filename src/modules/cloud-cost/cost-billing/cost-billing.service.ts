import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { Integration, Prisma } from '@prisma/client'
import { CostBillingInterface } from '../../../common/interfaces/cost-daily.interface'
import { PrismaService } from '../../prisma/prisma.service'
import { BaseInterface } from '../../../common/interfaces/base.interface'
import { AwsCostBillingApiService } from './aws/aws.service'
import AwsCostBillingTransform from '../../../common/transforms/aws/cost-billing.transform'
import { AzureCostBillingApiService } from './azure/azure.service'
import AzureCostBillingTransform from '../../../common/transforms/azure/cost-billing.transform'
import { AlcCostBillingApiService } from './alc/alc.service'
import AlcCostBillingTransform from '../../../common/transforms/alc/cost-billing.transform'
import { DoCostBillingApiService } from './do/do.service'
import DoCostBillingTransform from '../../../common/transforms/do/cost-billing.transform'
import { HuaweiCostBillingApiService } from './huawei/huawei.service'
import HuaweiCostBillingTransform from '../../../common/transforms/huawei/cost-billing.transform'
import { TccCostBillingApiService } from './tcc/tcc.service'
import TencentCostBillingTransform from '../../../common/transforms/tcc/cost-billing.transform'
import moment from 'moment'
import { GcpCostBillingApiService } from './gcp/gcp.service'
import GcpCostBillingTransform from '../../../common/transforms/gcp/cost-billing.transform'
import { VALID_INTEGRATION_WHERE } from '../../../common/constants/queries/integration.query'
import { CostGranularityEnum } from '../../../common/enums/cost-groupby.enum'
import { CostOvertimeModel } from '../cost-monthly/dto/cost-overtime.model'
import { FindManyCloudResourcesDto } from '../../cloud-resources/dto/find-many-cloud-resources.dto'
import { CostQueryDto } from '../../cloud-resources/dto/cost-query.dto'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CostSumModel } from '../base/dto/cost-sum.model'
import { CostOrderByDto } from '../base/dto/cost-orderby.dto'
import { SortOrder } from '../../../@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { CostService } from '../cost-service/cost-service.service'
import { DatabricksCostBillingApiService } from './databricks/databricks.service'
import DatabricksCostBillingTransform from '../../../common/transforms/databricks/cost-billing.transform'
import { CostTagService } from '../cost-tag/cost-tag.service'
import { OracleCostBillingApiService } from './oci/oci.service'
import { OracleCostAndUsageService } from '@modules/cost-and-usage/oci/oracle-cur.service'
import OCIUtils from '@utils/oci.utils'
import { SnapshotProductService } from '@modules/snapshot-product/snapshot-product.service'
import IntegrationUtils from '@utils/integration.utils'

const DEFAULT_POINTS = 14
@Injectable()
export class CostBillingService implements BaseInterface<CostBillingInterface> {
  private logger = new Logger(CostBillingService.name)
  constructor(
    readonly prisma: PrismaService,
    private readonly awsCostBillingApiService: AwsCostBillingApiService,
    private readonly azureCostBillingApiService: AzureCostBillingApiService,
    private readonly alcCostBillingApiService: AlcCostBillingApiService,
    private readonly doCostBillingApiService: DoCostBillingApiService,
    private readonly huaweiCostBillingApiService: HuaweiCostBillingApiService,
    private readonly tccCostBillingApiService: TccCostBillingApiService,
    private readonly gcpCostBillingApiService: GcpCostBillingApiService,
    private readonly databricksCostBillingApiService: DatabricksCostBillingApiService,
    private readonly oracleCostBillingApiService: OracleCostBillingApiService,
    private readonly costService: CostService,
    private readonly costTagService: CostTagService,
    private readonly oracleCostAndUsageService: OracleCostAndUsageService,
    private readonly snapshotProductService: SnapshotProductService,
  ) {}

  async fetchAll(
    jobId: number,
    integration: Integration,
  ): Promise<CostBillingInterface[]> {
    let costData = []
    try {
      const { provider } = integration
      switch (provider) {
        case CloudProvider.AWS: {
          const rawData = await this.awsCostBillingApiService.fetchAll(
            integration,
          )
          costData = AwsCostBillingTransform(jobId, rawData)
          break
        }
        case CloudProvider.GCP: {
          const rawData = await this.gcpCostBillingApiService.fetchAll(
            integration,
          )
          costData = GcpCostBillingTransform(jobId, rawData[0] || [])
          break
        }
        case CloudProvider.AZURE: {
          const rawData = await this.azureCostBillingApiService.fetchAll(
            integration,
          )
          costData = AzureCostBillingTransform(jobId, rawData)
          break
        }
        case CloudProvider.DO: {
          const rawData = await this.doCostBillingApiService.fetchAll(
            integration,
          )
          costData = DoCostBillingTransform(jobId, rawData)
          break
        }
        case CloudProvider.ALC: {
          const rawData = await this.alcCostBillingApiService.fetchAll(
            integration,
          )
          costData = AlcCostBillingTransform(jobId, rawData)
          break
        }
        case CloudProvider.HUAWEI: {
          const rawData = await this.huaweiCostBillingApiService.fetchAll(
            integration,
          )
          costData = HuaweiCostBillingTransform(jobId, rawData)
          break
        }
        case CloudProvider.TCC: {
          const rawData = await this.tccCostBillingApiService.fetchAll(
            integration,
          )
          costData = TencentCostBillingTransform(jobId, rawData)
          break
        }
        case CloudProvider.DATABRICKS: {
          const rawData = await this.databricksCostBillingApiService.fetchAll(
            integration,
          )
          costData = DatabricksCostBillingTransform(jobId, rawData)
          break
        }
        case CloudProvider.ORACLE: {
          await this.oracleCostAndUsageService.getOracleCostAndUsage(
            integration.id,
          )
          costData = await this.oracleCostBillingApiService.fetchAll(
            integration,
            jobId,
          )
          break
        }
        default: {
          this.logger.warn(
            `Cost from billing is not supported for provider ${provider}`,
          )
        }
      }
    } catch (e) {
      this.logger.warn(`Failed to fetch cost billing data for jobId ${jobId}`)
    }

    // Temporary run the cost job here since we don't have a cron job for it
    try {
      this.logger.log(
        `Fetching cost service data for integration id ${integration.id}`,
      )
      await this.costService.fetchAllAndSync(integration)
    } catch (e) {
      this.logger.error(
        `Failed to fetch cost service data for integration id ${integration.id}`,
      )
      this.logger.error(e)
    }

    try {
      this.logger.log(
        `Fetching cost service data for integration id ${integration.id}`,
      )
      await this.costTagService.fetchAllAndSync(integration)
    } catch (e) {
      this.logger.error(
        `Failed to fetch cost service data for integration id ${integration.id}`,
      )
      this.logger.error(e)
    }

    return costData
  }

  async syncToDb(
    orgId: number,
    jobInfoId: number,
    costData: CostBillingInterface[],
  ) {
    try {
      const conditions = costData.map((cost) => ({
        date: cost.date,
        jobInfoId,
      }))

      await this.prisma.$transaction([
        this.prisma.costBilling.deleteMany({
          where: { OR: conditions },
        }),
        this.prisma.costBilling.createMany({
          data: costData,
          skipDuplicates: true,
        }),
      ])
    } catch (e) {
      this.logger.error(
        `Failed to sync cost billing data to db for jobInfoId ${jobInfoId}`,
      )
      this.logger.error(e)
    }
  }

  async getCostByMonth(
    orgId: number,
    billingCycle: string,
    provider?: CloudProvider,
    range?: CostQueryDto,
  ): Promise<number> {
    const cost = await this.prisma.costBilling.findMany({
      where: {
        jobInfo: {
          integration: {
            ...VALID_INTEGRATION_WHERE,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            provider: provider ? provider : undefined,
          },
        },
        billingCycle,
        ...this.buildRangeCostQuery(range),
      },
      select: {
        amountInUsd: true,
      },
    })
    const sumOfCost = cost.reduce((acc, cur) => {
      return acc + cur.amountInUsd
    }, 0)
    return sumOfCost || 0
  }
  async getAverageCostByMonth(
    orgId: number,
    provider?: CloudProvider,
    range?: CostQueryDto,
  ): Promise<number> {
    const cost = await this.prisma.costBilling.findMany({
      where: {
        jobInfo: {
          integration: {
            ...VALID_INTEGRATION_WHERE,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            provider: provider ? provider : undefined,
          },
        },
        ...this.buildRangeCostQuery(range),
      },
      select: {
        amountInUsd: true,
        date: true,
        jobInfo: {
          select: {
            integration: {
              select: {
                id: true,
              },
            },
          },
        },
      },
    })
    // Check if all integration has cost in every month
    if (range.endDate && range.startDate) {
      const checkIntegration = {}
      cost.forEach((c) => {
        const key = `${c.jobInfo.integration.id}-${moment(c.date).format(
          DATE_FORMAT.YM,
        )}`
        checkIntegration[key] = true
      })
      const listAvailableIntegration = await this.prisma.integration.findMany({
        where: {
          ...VALID_INTEGRATION_WHERE,
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          provider: provider ? provider : undefined,
        },
        select: {
          id: true,
        },
      })
      // Loop through all month in each integration if there is no cost in any month return null
      // TODO: verify if this is correct
      for (
        let startMonth = moment(range.startDate);
        startMonth.isBefore(range.endDate);
        startMonth.add(1, 'month')
      ) {
        for (const integration of listAvailableIntegration) {
          const key = `${integration.id}-${startMonth.format(DATE_FORMAT.YM)}`
          if (!checkIntegration[key]) {
            return null
          }
        }
      }
    }
    const sumOfCost = cost.reduce((acc, cur) => {
      return acc + cur.amountInUsd
    }, 0)
    return sumOfCost || 0
  }

  buildRangeCostQuery(range: CostQueryDto) {
    if (!range?.startDate || !range?.endDate) return undefined

    const { startDate, endDate } = range

    return {
      date: {
        gte: startDate,
        lt: endDate,
      },
    }
  }

  async getCostOvertime(
    orgId: number,
    granularity: CostGranularityEnum,
    query: FindManyCloudResourcesDto,
  ): Promise<CostOvertimeModel[]> {
    const { filter, queryCost } = query
    switch (granularity) {
      // case CostGranularityEnum.HALF_YEAR:
      //   return await this.groupBySixMonths(orgId, cloudIdsMap, queryCost)
      // case CostGranularityEnum.YEARLY:
      //   return await this.groupByYearly(orgId, cloudIdsMap, queryCost)
      // case CostGranularityEnum.MONTHLY:
      //   return await this.groupByMonthly(orgId, cloudIdsMap, queryCost)
      // case CostGranularityEnum.WEEKLY:
      //   return await this.groupByWeekly(orgId, cloudIdsMap, queryCost)
      // case CostGranularityEnum.QUARTERLY:
      //   return await this.groupByQuarterly(orgId, cloudIdsMap, queryCost)
      case CostGranularityEnum.DAILY:
        return await this.groupByDaily(orgId, queryCost)
      default:
        throw new BadRequestException('INVALID GRANULARITY')
    }
  }

  async groupByDaily(
    orgId: number,
    queryCost?: CostQueryDto,
    provider?: CloudProvider[],
  ): Promise<CostOvertimeModel[]> {
    const endDate = queryCost?.endDate || moment().startOf('day').toDate()
    const startDate =
      queryCost?.startDate ||
      moment(endDate).subtract(DEFAULT_POINTS, 'days').toDate()
    const cost = await this.prisma.costBilling.findMany({
      where: {
        jobInfo: {
          integration: {
            ...VALID_INTEGRATION_WHERE,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            provider: provider ? { in: provider } : undefined,
          },
        },
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      select: {
        jobInfo: {
          select: {
            integration: {
              select: {
                provider: true,
              },
            },
          },
        },
        amountInUsd: true,
        date: true,
      },
      orderBy: {
        date: 'asc',
      },
    })
    const costByDailyAndProvider = cost.reduce((acc, cur) => {
      const { provider } = cur.jobInfo.integration
      const date = moment(cur.date).format(DATE_FORMAT.DATE)
      const key = `${provider}-${date}`
      if (!acc[key]) {
        acc[key] = {
          date: moment(cur.date).toDate(),
          amountInUsd: 0,
          provider,
        }
      }
      acc[key].amountInUsd += cur.amountInUsd
      return acc
    }, {})
    return Object.values(costByDailyAndProvider)
  }

  async groupByWeekly(
    orgId: number,
    queryCost?: CostQueryDto,
    provider?: CloudProvider[],
  ): Promise<CostOvertimeModel[]> {
    const endDate = queryCost?.endDate || moment().startOf('day').toDate()
    const startDate =
      queryCost?.startDate ||
      moment(endDate).subtract(DEFAULT_POINTS, 'weeks').toDate()

    const cost = await this.prisma.costBilling.findMany({
      where: {
        jobInfo: {
          integration: {
            ...VALID_INTEGRATION_WHERE,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            provider: provider ? { in: provider } : undefined,
          },
        },
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      select: {
        jobInfo: {
          select: {
            integration: {
              select: {
                provider: true,
              },
            },
          },
        },
        amountInUsd: true,
        date: true,
      },
      orderBy: {
        date: 'asc',
      },
    })

    const costByWeekAndProvider = cost.reduce((acc, cur) => {
      const week = moment(cur.date).startOf('week').format(DATE_FORMAT.DATE)
      const provider = cur.jobInfo.integration.provider
      const amountInUsd = cur.amountInUsd
      const key = `${week}-${provider}`
      if (acc[key]) {
        acc[key].amountInUsd += amountInUsd
      } else {
        acc[key] = {
          date: moment(cur.date).utc().startOf('week').toDate(),
          amountInUsd,
          provider: CloudProvider[provider],
        }
      }
      return acc
    }, {})
    return Object.values(costByWeekAndProvider)
  }

  async groupByMonthly(
    orgId: number,
    queryCost?: CostQueryDto,
    provider?: CloudProvider[],
  ): Promise<CostOvertimeModel[]> {
    const endDate = queryCost?.endDate || moment().startOf('day').toDate()

    const startDate =
      queryCost?.startDate ||
      moment(endDate).subtract(DEFAULT_POINTS, 'months').toDate()

    const cost = await this.prisma.costBilling.findMany({
      where: {
        jobInfo: {
          integration: {
            ...VALID_INTEGRATION_WHERE,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            provider: provider ? { in: provider } : undefined,
          },
        },
        date: {
          gte: startDate,
          lt: endDate,
        },
      },
      select: {
        jobInfo: {
          select: {
            integration: {
              select: {
                provider: true,
              },
            },
          },
        },
        amountInUsd: true,
        date: true,
      },
      orderBy: {
        date: 'asc',
      },
    })

    const costByMonthAndProvider = cost.reduce((acc, cur) => {
      const month = moment(cur.date).format(DATE_FORMAT.YM)
      const provider = cur.jobInfo.integration.provider
      const amountInUsd = cur.amountInUsd
      const key = `${month}-${provider}`

      if (acc[key]) {
        acc[key].amountInUsd += amountInUsd
      } else {
        acc[key] = {
          date: moment(cur.date).utc().startOf('month').toDate(),
          amountInUsd,
          provider: CloudProvider[provider],
        }
      }

      return acc
    }, {})

    return Object.values(costByMonthAndProvider)
  }

  async getCostMonthlyByProvider(
    orgId: number,
    queryCost: CostQueryDto,
    orderBy?: CostOrderByDto,
  ): Promise<CostSumModel[]> {
    const cost = await this.prisma.costBilling.findMany({
      where: {
        jobInfo: {
          integration: {
            ...VALID_INTEGRATION_WHERE,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
        },
        date: {
          gte: queryCost.startDate,
          lt: queryCost.endDate,
        },
      },
      select: {
        jobInfo: {
          select: {
            integration: {
              select: {
                provider: true,
              },
            },
          },
        },
        amountInUsd: true,
        date: true,
      },
    })

    const endOfYesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()
    const providerCostMap = {}
    const predictionCostMapping = {}

    if (queryCost.endDate >= endOfYesterday) {
      const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
      const queryForecastCost = Prisma.sql`
        SELECT SUM(cpd."amountInUsd"), i.provider
        FROM cloud_provider_driver.cost_prediction_daily cpd
          LEFT JOIN cloud_provider_driver.resource_data rd ON rd.id = cpd."resourceDataId"
          LEFT JOIN cloud_provider_driver.job_info ji on rd."jobInfoId" = ji.id
          LEFT JOIN cloud_provider_driver.integration i on ji."integrationId" = i.id
          ${orgQuery.join}
        WHERE cpd.date >= NOW()::DATE
          AND cpd.date <= ${moment().endOf('month').toDate()}
          AND rd."isDeleted" = false
          AND ji."isDeleted" = false
          AND ${orgQuery.where}
          AND i."isDeleted" = false
          AND i.provider IS NOT NULL
        GROUP BY i.provider;
      `

      const predictionCost = await this.prisma
        .connectSlaveDB()
        .$queryRaw<Array<{ sum: number; provider: string }>>(queryForecastCost)

      predictionCost.forEach((item) => {
        predictionCostMapping[item.provider] = item.sum
      })
    }

    cost.forEach((item) => {
      const provider = item.jobInfo.integration.provider
      if (!providerCostMap[provider]) {
        providerCostMap[provider] = 0
      }
      providerCostMap[provider] += item.amountInUsd
    })

    const result = Object.keys(providerCostMap)
      .map((provider) => {
        return {
          key: CloudProvider[provider],
          amountInUsd: providerCostMap[provider],
          forecastInUsd:
            (predictionCostMapping[provider] || 0) + providerCostMap[provider],
        }
      })
      .sort((a, b) => {
        if (orderBy?.amountInUsd === SortOrder.asc) {
          return a.amountInUsd - b.amountInUsd
        }

        return b.amountInUsd - a.amountInUsd
      })

    return result
  }

  async getCostDailyByProvider(
    orgId: number,
    queryCost: CostQueryDto,
  ): Promise<CostSumModel[]> {
    const cost = await this.prisma.costBilling.findMany({
      where: {
        jobInfo: {
          integration: {
            ...VALID_INTEGRATION_WHERE,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
        },
        date: {
          gte: queryCost.startDate,
          lte: queryCost.endDate,
        },
      },
      select: {
        jobInfo: {
          select: {
            integration: {
              select: {
                provider: true,
              },
            },
          },
        },
        amountInUsd: true,
        date: true,
      },
    })
    return cost.map((item) => ({
      key: CloudProvider[item.jobInfo.integration.provider],
      amountInUsd: item.amountInUsd,
      date: item.date,
    }))
  }

  async getCostMonthlyByAccount(
    orgId: number,
    queryCost: CostQueryDto,
    orderBy?: CostOrderByDto,
  ): Promise<CostSumModel[]> {
    const cost = await this.prisma.costBilling.findMany({
      where: {
        jobInfo: {
          integration: {
            ...VALID_INTEGRATION_WHERE,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
        },
        date: {
          gte: queryCost.startDate,
          lt: queryCost.endDate,
        },
      },
      select: {
        jobInfo: {
          select: {
            integration: {
              select: {
                name: true,
                id: true,
              },
            },
          },
        },
        amountInUsd: true,
        date: true,
      },
    })
    const accountCostMap = {}
    cost.forEach((item) => {
      const accountName = `${item.jobInfo.integration.id}-${item.jobInfo.integration.name}`
      if (!accountCostMap[accountName]) {
        accountCostMap[accountName] = {
          key: item.jobInfo.integration.name,
          amountInUsd: 0,
        }
      }
      accountCostMap[accountName].amountInUsd += item.amountInUsd
    })

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const queryForecastCost = Prisma.sql`
SELECT SUM(cpd."amountInUsd"), i.name, i.id
FROM cloud_provider_driver.cost_prediction_daily cpd
         LEFT JOIN cloud_provider_driver.resource_data rd ON rd.id = cpd."resourceDataId"
         LEFT JOIN cloud_provider_driver.job_info ji on rd."jobInfoId" = ji.id
         LEFT JOIN cloud_provider_driver.integration i on ji."integrationId" = i.id
          ${orgQuery.join}
WHERE cpd.date >= NOW()::DATE
  AND cpd.date <= ${queryCost.endDate}
  AND rd."isDeleted" = false
  AND ji."isDeleted" = false
  AND ${orgQuery.where}
  AND i."isDeleted" = false
  AND i.provider IS NOT NULL
GROUP BY i.name, i.id;
`

    const predictionCost = await this.prisma
      .connectSlaveDB()
      .$queryRaw<Array<{ sum: number; name: string; id: number }>>(
        queryForecastCost,
      )

    const predictionCostMapping = {}

    predictionCost.forEach((item) => {
      const _key = `${item.id}-${item.name}`
      predictionCostMapping[_key] = item.sum
    })
    // TODO: cache predictionCostMapping

    return Object.keys(accountCostMap)
      .map((account) => {
        return {
          key: accountCostMap[account].key,
          amountInUsd: accountCostMap[account].amountInUsd,
          forecastInUsd:
            (predictionCostMapping[account] || 0) +
            accountCostMap[account].amountInUsd,
        }
      })
      .sort((a, b) => {
        if (orderBy?.amountInUsd === SortOrder.asc) {
          return a.amountInUsd - b.amountInUsd
        }

        return b.amountInUsd - a.amountInUsd
      })
  }
}
