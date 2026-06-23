import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { CloudCostInterface } from '@common/interfaces/cloud-cost.interface'
import {
  CostCommonInterface,
  CostDailyInterface,
  CostMonthlyInterface,
  CostWeeklyInterface,
} from '@common/interfaces/cost-daily.interface'
import AlcCostDailyTransform from '@common/transforms/alc/cost-daily.transform'
import AwsCostDailyTransform from '@common/transforms/aws/cost-daily.transform'
import AzureCostDailyTransform from '@common/transforms/azure/cost-daily.transform'
import GcpCostDailyTransform from '@common/transforms/gcp/cost-daily.transform'
import HuaweiCostDailyTransform from '@common/transforms/huawei/cost-daily.transform'
import TccCostDailyTransform from '@common/transforms/tcc/cost-daily.transform'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { TccCostDailyApiService } from '@modules/cloud-cost/cost-common/tcc/tcc.service'
import { AlcCostDailyApiService } from '@modules/cloud-cost/cost-daily/alc/alc.service'
import { AwsCostDailyApiService } from '@modules/cloud-cost/cost-daily/aws/aws.service'
import { AzureCostDailyApiService } from '@modules/cloud-cost/cost-daily/azure/azure.service'
import { GcpCostDailyApiService } from '@modules/cloud-cost/cost-daily/gcp/gcp.service'
import { HuaweiCostDailyApiService } from '@modules/cloud-cost/cost-daily/huawei/huawei.service'
import { Injectable, Logger } from '@nestjs/common'
import { CostDaily, Integration } from '@prisma/client'
import moment from 'moment'
import {
  IEventPublish,
  IEventUpdateCostPublish,
} from '@common/interfaces/event.interface'
import AwsCostDaily14DaysTransform from '../../../common/transforms/aws/cost-daily-14-days.transform'
import { PrismaService } from '../../prisma/prisma.service'
import { QueueService } from '../../queue/queue.service'
import { CostDailyService } from '../cost-daily/cost-daily.service'
import { CostMonthlyService } from '../cost-monthly/cost-monthly.service'
import { CostWeeklyService } from '../cost-weekly/cost-weekly.service'
import { AwsCostDaily14DaysApiService } from './aws/aws-14-days.service'
import { AwsCostDailyByTagApiService } from './aws/aws-by-tag.service'
import AwsCostDailyByTagTransform from '@common/transforms/aws/cost-daily-by-tag.transform'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { SyncOptionBaseType } from '@modules/base/types/sync-options.type'

@Injectable()
export class CostCommonService
  implements CloudCostInterface<CostDailyInterface>
{
  private logger = new Logger(CostCommonService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly awsCostDaily14daysApiService: AwsCostDaily14DaysApiService,
    private readonly awsCostDailyApiService: AwsCostDailyApiService,
    private readonly tccCostDailyApiService: TccCostDailyApiService,
    private readonly gcpCostDailyApiService: GcpCostDailyApiService,
    private readonly azureCostDailyApiService: AzureCostDailyApiService,
    private readonly alcCostDailyApiService: AlcCostDailyApiService,
    private readonly huaweiCostDailyApiService: HuaweiCostDailyApiService,
    private readonly costDailyService: CostDailyService,
    private readonly costMonthlyService: CostMonthlyService,
    private readonly costWeeklyService: CostWeeklyService,
    private readonly rabbitmqService: QueueService,
    private readonly awsCostDailyByTagApiService: AwsCostDailyByTagApiService,
  ) {}

  async fetchAll(
    jobId: number,
    integration: Integration,
    options?: SyncOptionBaseType<any>,
  ): Promise<CostDailyInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        return this.awsAllocationCost(jobId, integration, options)
        // ! Deprecated 🚮: consider removing
        // Ondeman cost now just only support AWS
        // return this.calculateOndemandCost(costData, integration)
      }
      case CloudProvider.AZURE: {
        const cost = await this.azureCostDailyApiService.fetchAll(
          integration,
          options,
        )
        return AzureCostDailyTransform(jobId, cost)
      }

      case CloudProvider.ALC: {
        const cost = await this.alcCostDailyApiService.fetchAll(integration)
        return AlcCostDailyTransform(jobId, cost)
      }

      case CloudProvider.HUAWEI: {
        const cost = await this.huaweiCostDailyApiService.fetchAll(integration)
        return HuaweiCostDailyTransform(jobId, cost)
      }
      case CloudProvider.GCP: {
        const cost = await this.gcpCostDailyApiService.fetchAll(integration)
        return GcpCostDailyTransform(jobId, cost)
      }
      case CloudProvider.TCC: {
        const cost = await this.tccCostDailyApiService.fetchAll(integration)
        return TccCostDailyTransform(jobId, cost)
      }
      default:
        this.logger.warn(
          `Cost common is not supported for provider ${provider}`,
        )
        return []
    }
  }

  async awsAllocationCost(
    jobId: number,
    integration: Integration,
    options?: SyncOptionBaseType<any>,
  ) {
    const { isSyncHistorical } = integration
    const dailyCost = await this.awsAllocationCostDaily(
      jobId,
      integration,
      options,
    )

    let cost14Days = []
    if (isSyncHistorical) {
      cost14Days =
        (await this.awsAllocationCost14Days(jobId, integration)) || []
    }
    const costData = [...dailyCost, ...cost14Days]

    return costData
  }

  async awsAllocationCostDaily(
    jobId: number,
    integration: Integration,
    options?: SyncOptionBaseType<any>,
  ) {
    const today = new Date()
    let startDate = options?.start
      ? moment(options.start).format(DATE_FORMAT.DATE)
      : moment(today).subtract(3, 'days').format(DATE_FORMAT.DATE)
    let endDate = options?.end
      ? moment(options.end).format(DATE_FORMAT.DATE)
      : moment(today).format(DATE_FORMAT.DATE)

    const costByResource = await this.awsAllocationCostDailyByResource(
      jobId,
      integration,
      startDate,
      endDate,
    )

    const costByTag = await this.awsAllocationCostByTag(
      jobId,
      integration,
      startDate,
      endDate,
    )

    return [...costByResource, ...costByTag]
  }

  async awsAllocationCost14Days(jobId: number, integration: Integration) {
    const costByResource = await this.awsAllocationCost14DaysByResource(
      jobId,
      integration,
    )

    const today = new Date()
    const startDate = moment(today)
      .subtract(14, 'days')
      .format(DATE_FORMAT.DATE)
    const endDate = moment(today).format(DATE_FORMAT.DATE)
    const costByTag = await this.awsAllocationCostByTag(
      jobId,
      integration,
      startDate,
      endDate,
    )

    return [...costByResource, ...costByTag]
  }

  async awsAllocationCostDailyByResource(
    jobId: number,
    integration: Integration,
    startDate: string,
    endDate: string,
  ) {
    try {
      const costDaily = await this.awsCostDailyApiService.fetchAll(
        integration,
        {
          start: startDate,
          end: endDate,
        },
      )
      return AwsCostDailyTransform(jobId, costDaily)
    } catch (error) {
      this.logger.error(error.message, error.stack)
      return []
    }
  }

  async awsAllocationCost14DaysByResource(
    jobId: number,
    integration: Integration,
  ) {
    try {
      this.logger.debug(`Start fetch 14 days cost for jobId: ${jobId}`)
      const cost14days = await this.awsCostDaily14daysApiService.fetchAll(
        integration,
      )
      return AwsCostDaily14DaysTransform(jobId, cost14days)
    } catch (error) {
      this.logger.warn(error)
      return []
    }
  }

  async awsAllocationCostByTag(
    jobId: number,
    integration: Integration,
    startDate,
    endDate,
  ) {
    try {
      const costByTag = await this.awsCostDailyByTagApiService.fetchAll(
        integration,
        startDate,
        endDate,
      )
      return AwsCostDailyByTagTransform(jobId, costByTag)
    } catch (error) {
      this.logger.warn(error)
      return []
    }
  }

  async syncToDb(
    orgId: number,
    jobInfoId: number,
    costData: CostCommonInterface[],
  ) {
    const costJobInfos = await this.prisma.jobInfo.findMany({
      where: {
        integration: {
          orgId,
          ...VALID_INTEGRATION_WHERE,
          jobInfo: {
            some: {
              id: jobInfoId,
            },
          },
        },
      },
      include: {
        resourceType: true,
        integration: true,
      },
    })
    this.logger.log('Sync cost common to DB', {
      costJobInfos: costJobInfos.length,
    })

    const dailyJobInfo = costJobInfos.find(
      (job) => job.resourceType.name === ResourceTypeEnum.COST_DAILY,
    )

    const monthlyJobInfo = costJobInfos.find(
      (job) => job.resourceType.name === ResourceTypeEnum.COST_MONTHLY,
    )
    const weeklyJobInfo = costJobInfos.find(
      (job) => job.resourceType.name === ResourceTypeEnum.COST_WEEKLY,
    )

    // Transform cost common to cost daily
    const dailyCost = (
      await this.transformCostCommonToDailyCost(costData, dailyJobInfo.id)
    ).filter((cost) => cost.cloudId)

    try {
      await this.costDailyService.syncToDb(orgId, dailyJobInfo.id, dailyCost)
    } catch (e) {
      this.logger.error(`Sync cost daily to DB Error: ${e}`)
    }

    const dailyData = await this.prisma.costDaily.findMany({
      where: {
        jobInfoId: dailyJobInfo.id,
      },
    })
    // Transform
    const monthlyData = this.transformDailyToMonthlyCost(
      dailyData,
      monthlyJobInfo.id,
    )
    const weeklyData = this.transformDailyToWeeklyCost(
      dailyData,
      weeklyJobInfo.id,
    )

    this.costMonthlyService
      .syncToDb(orgId, monthlyJobInfo.id, monthlyData)
      .then(() => {
        this.logger.log({
          description: `Successfully sync to monthly cost: Count: ${monthlyData.length}`,
          orgId,
          jobInfoId,
        })
      })
      .catch((e) => {
        this.logger.error(`Sync to DB Error: ${e}`)
      })

    this.costMonthlyService
      .syncToDbByIntegration(orgId, monthlyJobInfo.id, monthlyData)
      .then(() => {
        this.logger.log({
          description: `Successfully sync to monthly cost By Integration: Count: ${monthlyData.length}`,
          orgId,
          jobInfoId,
        })
      })
      .catch((e) => {
        this.logger.error(`Sync to DB By Integration Error: ${e}`)
      })

    this.costMonthlyService
      .syncToDbByDept(orgId, monthlyJobInfo.id, monthlyData)
      .then(() => {
        this.logger.log({
          description: `Successfully sync to monthly cost by dept: Count: ${monthlyData.length}`,
          orgId,
          jobInfoId,
        })
      })
      .catch((e) => {
        this.logger.error(`Sync to DB by dept Error: ${e}`)
      })

    this.costMonthlyService
      .syncToDbByRegion(orgId, monthlyJobInfo.id, monthlyData)
      .then(() => {
        this.logger.log({
          description: `Successfully sync to monthly cost By Region: Count: ${monthlyData.length}`,
          orgId,
          jobInfoId,
        })
      })
      .catch((e) => {
        this.logger.error(`Sync to DB By Region Error: ${e}`)
      })

    this.costMonthlyService
      .syncToDbByZone(orgId, monthlyJobInfo.id, monthlyData)
      .then(() => {
        this.logger.log({
          description: `Successfully sync to monthly orgId: ${orgId} - jobId: ${jobInfoId} cost by zone: Count: ${monthlyData.length}`,
          orgId,
          jobInfoId,
        })
      })
      .catch((e) => {
        this.logger.error(`Sync to DB by zone Error: ${e}`)
      })

    this.costMonthlyService
      .syncToDbByResourceType(orgId, monthlyJobInfo.id, monthlyData)
      .then(() => {
        this.logger.log({
          description: `Successfully sync to monthly cost by resource type: Count: ${monthlyData.length}`,
          orgId,
          jobInfoId,
        })
      })
      .catch((e) => {
        this.logger.error(`Sync to DB by resource type Error: ${e}`)
      })

    this.costWeeklyService
      .syncToDb(orgId, weeklyJobInfo.id, weeklyData)
      .then(() => {
        // Pub event to update cost
        const message: IEventUpdateCostPublish = {
          orgId,
        }
        const event: IEventPublish = {
          exchange: process.env.RABBITMQ_COST_EXCHANGE,
          routingKey: 'cost.update',
          message,
        }
        this.rabbitmqService.publishEvent(event)

        this.logger.log({
          description: `Successfully sync to weekly cost: Count: ${weeklyData.length}`,
          orgId,
          jobInfoId,
          event,
        })
      })
      .catch((e) => {
        this.logger.error(e)
      })
  }

  transformDailyToMonthlyCost(
    costDailyData: CostDaily[],
    jobInfoId: number,
  ): CostMonthlyInterface[] {
    const map: {
      [key: string]: CostMonthlyInterface
    } = {}

    for (const costDailyRecord of costDailyData) {
      const year = costDailyRecord.startDate.getFullYear()
      const month = costDailyRecord.startDate.getMonth()
      const key = `${jobInfoId}-${costDailyRecord.cloudId}-${year}-${month}`
      if (!(key in map)) {
        map[key] = {
          date: new Date(Date.UTC(year, month, 1)),
          amount: costDailyRecord.amount,
          amountInUsd: costDailyRecord.amountInUsd,
          currencyUnit: costDailyRecord.currencyUnit,
          jobInfoId,
          cloudId: costDailyRecord.cloudId,
        }
      } else {
        map[key].amount += costDailyRecord.amount
        map[key].amountInUsd += costDailyRecord.amountInUsd
      }
    }
    return Object.values(map)
  }

  transformDailyToWeeklyCost(
    costDailyData: CostDaily[],
    jobInfoId: number,
  ): CostWeeklyInterface[] {
    const map: {
      [key: string]: CostWeeklyInterface
    } = {}
    for (const costDailyRecord of costDailyData) {
      const week = moment(costDailyRecord.startDate).isoWeek()
      const startDate = moment(costDailyRecord.startDate).startOf('isoWeek')
      const endDate = moment(costDailyRecord.startDate).endOf('isoWeek')
      const year = moment(startDate).year()
      const key = `${jobInfoId}-${costDailyRecord.cloudId}-${week}-${year}`
      if (!(key in map)) {
        map[key] = {
          startDate: startDate.toDate(),
          endDate: endDate.toDate(),
          amount: costDailyRecord.amount,
          amountInUsd: costDailyRecord.amountInUsd,
          currencyUnit: costDailyRecord.currencyUnit,
          jobInfoId,
          cloudId: costDailyRecord.cloudId,
          weekOfYear: week,
          year: year,
        }
      }
    }
    return Object.values(map)
  }

  async transformCostCommonToDailyCost(
    costCommonData: CostCommonInterface[],
    jobInfoId: number,
  ): Promise<CostDailyInterface[]> {
    const map: {
      [key: string]: CostDailyInterface
    } = {}
    const cloudIds = costCommonData.map((item) => item.cloudId)
    const setCloudIds = new Set(cloudIds)
    const existedResource = await this.prisma
      .withExtension()
      .resourceData.findMany({
        select: { cloudId: true },
        where: { cloudId: { in: [...setCloudIds], mode: 'insensitive' } },
      })
    const existedCloudIds = existedResource.map((item) =>
      item.cloudId.toLowerCase(),
    )

    for (const costDailyRecord of costCommonData) {
      if (
        !existedCloudIds.includes(costDailyRecord.cloudId?.toLowerCase()) &&
        costDailyRecord.clusterId
      ) {
        costDailyRecord.cloudId = costDailyRecord.clusterId
      }
      delete costDailyRecord?.clusterId

      const year = costDailyRecord.startDate.getFullYear()
      const month = costDailyRecord.startDate.getMonth()
      const day = costDailyRecord.startDate.getDate()
      const key = `${jobInfoId}-${costDailyRecord.cloudId}-${year}-${month}-${day}`
      if (!(key in map)) {
        map[key] = { ...costDailyRecord, jobInfoId }
      }
    }
    return Object.values(map)
  }

  // ! Deprecated 🚮: consider removing
  async calculateOndemandCost(
    costData: CostDailyInterface[],
    integration: Integration,
  ): Promise<CostDailyInterface[]> {
    // Get unique ids from list costData
    const ids = Array.from(new Set(costData.map((item) => item.cloudId)))
    const resourceDatas = await this.prisma.resourceData.findMany({
      where: {
        jobInfo: {
          integrationId: integration.id,
          resourceType: {
            name: ResourceTypeEnum.CE_INSTANCE,
          },
        },
        isDeleted: false,
        cloudId: {
          in: ids,
        },
      },
      select: {
        variant: true,
        cloudId: true,
        regionId: true,
      },
    })
    const instanceTypeMapping = {}
    for (const data of resourceDatas) {
      const {
        variant,
        cloudId,
        regionId,
      }: {
        variant: any
        cloudId: string
        regionId: string
      } = data
      const { InstanceType, PlatformDetails, Placement } = variant
      instanceTypeMapping[cloudId] = {
        instanceType: InstanceType,
        tenancy: Placement?.Tenancy,
        operatingSystem: PlatformDetails,
        regionId,
      }
    }

    return Promise.all(
      costData.map(async (item) => {
        const typeInfo = instanceTypeMapping[item.cloudId]
        if (typeInfo) {
          try {
            const pricing = await this.prisma.instanceTypeMapping.findUnique({
              where: {
                UQ_InstanceTypeMapping_Name_Provider_RegionId_Operating_System_Tenancy:
                  {
                    name: typeInfo.instanceType,
                    provider: integration.provider,
                    regionId: typeInfo.regionId,
                    operatingSystem: typeInfo.operatingSystem,
                    tenancy: typeInfo.tenancy,
                  },
              },
              select: {
                hourlyCost: true,
              },
            })
            if (pricing && pricing.hourlyCost) {
              item.onDemandCost = item.usageQuantity * pricing.hourlyCost
            }
          } catch (e) {
            this.logger.error(
              `Error when calulate on demand cost of ${item.cloudId} with type ${typeInfo.instanceType}, ${e}`,
            )
          }
        }
        return item
      }),
    )
  }
}
