import axios from 'axios'
import csv from 'csv-parser'
import * as zlib from 'zlib'
import * as stream from 'stream'
import { promisify } from 'util'
import { Injectable, Logger, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { InstanceTypeService } from './instance-type/instance-type.service'
import { CostTypesEnum } from '@common/enums/cost-types.enum'
import moment from 'moment'
import _ from 'lodash'
import {
  CloudProvider,
  CloudRecommendationState,
  Integration,
  Prisma,
  RecommendationPriority,
  RecommendationState,
  RecommendationType,
} from '@prisma/client'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import {
  CustomRecommendationSubTypeEnum,
  RecommendationCategoryEnum,
  RecommendationChartGranularityEnum,
} from '@common/enums/recommendation-types.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CurrencyUnit } from '../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CloudResourcesService } from '../cloud-resources/cloud-resources.service'
import { TaggingService } from '../data-mapping/tagging/tagging.service'
import { SyncHistoricalMetricDto } from './dto/sync-historical-metric.dto'
import { ResourceMetricsService } from '@modules/resource-metrics/resource-metrics.service'
import { ThresholdObservationService } from '@modules/custom-recommendations/threshold-observation/threshold-observation.service'
import { CustomRecommendationGenerationService } from '@modules/custom-recommendation-generation/custom-recommendation-generation.service'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { RedisCacheService } from '../redis-cache/redis-cache.service'
import { CloudCostService } from '@modules/cloud-cost/cloud-cost.service'
import { CloudwatchLogService } from '@modules/cloud-resources/aws/cloudwatch/cloudwatch-log.service'
import { DataCur } from './dto/sync-data-cur.dto'
import { CloudAuthService } from '@modules/cloud-auth/cloud-auth.service'
import { SyncObservationMetricDto } from './dto/sync-observation-metric.dto'
import { SyncPerformanceMetricsOptionsDto } from '@modules/resource-metrics/dto/sync-peformance-metrics-options.dto'
import { SyncCustomRecommendationDto } from './dto/sync-custom-recommendation.dto'
import { SyncThresholdObservationOptions } from '@modules/custom-recommendations/base/base-metrics.service'
import { CloudPriceUtils } from '@utils'
import { HttpStatusCode } from '@common/enums/utils.enum'
import { PRISMA_BATCH_SIZE } from '@common/constants/prisma.chunk.constant'
import { LoadCostDailyDto } from './dto/load-cost-daily.dto'
import { LoadDataTransferDto } from './dto/load-data-transfer.dto'
import { DataWarehouseService } from '@modules/data-warehouse/data-warehouse.service'
import { SyncResourceDto } from './dto/sync-resource.dto'
import { AggregateCostDailyFromCurDto } from './dto/aggregate-cost-daily-cur.dto'
import DateUtil from '@utils/date.util'
import { CurrencyService } from '@modules/currency/currency.service'
import { RefreshCustomRecommendationDto } from './dto/refresh-custom-recommendation.dto'
import { RecommendationValidator } from './recommendation-validator/service'
import { SyncCostOverTimeDto } from './dto/sync-cost-overtime.dto'
import { ResourceLevelAnomalyService } from '@modules/cloud-cost/resource-level-anomaly/resource-level-anomaly.service'
import { CostDailyService } from '@modules/cloud-cost/cost-daily/cost-daily.service'
import { QueueService } from '@modules/queue/queue.service'
import { IEventPublish } from '@common/interfaces/event.interface'
import { AnnouncementsIngestionService } from '@modules/announcements-ingestion/announcements-ingestion.service'

@Injectable()
export class SystemService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly instanceTypeService: InstanceTypeService,
    private readonly cloudResourceService: CloudResourcesService,
    private readonly taggingService: TaggingService,
    private readonly resourceMetricsService: ResourceMetricsService,
    private readonly thresholdObservationService: ThresholdObservationService,
    private readonly customRecommendationGenerationService: CustomRecommendationGenerationService,
    private readonly redisCacheService: RedisCacheService,
    private readonly cloudCostService: CloudCostService,
    private readonly cloudwatchLogService: CloudwatchLogService,
    private readonly cloudAuthService: CloudAuthService,
    private readonly dataWarehouse: DataWarehouseService,
    private readonly currencyService: CurrencyService,
    private readonly recommendationValidator: RecommendationValidator,
    private readonly resourceLevelAnomalyService: ResourceLevelAnomalyService,
    private readonly costDailyService: CostDailyService,
    private readonly queueService: QueueService,
    private readonly announcementsIngestionService: AnnouncementsIngestionService,
  ) {}

  private logger = new Logger(SystemService.name)

  async syncAnnouncements() {
    return this.announcementsIngestionService.ingestAllFeeds()
  }

  async clearCache(key: string) {
    return this.redisCacheService.del(key)
  }

  async tagResources(integrationId: number) {
    const integration = await this.prisma.integration.findFirst({
      where: {
        id: integrationId,
        isDeleted: false,
      },
    })
    if (!integration) {
      throw new NotFoundException(
        `Integration with id ${integrationId} is not found or is deleted.`,
      )
    }

    const resourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          jobInfo: {
            integrationId,
            isDeleted: false,
          },
          isDeleted: false,
        },
        include: {
          jobInfo: {
            select: {
              resourceType: {
                select: {
                  name: true,
                },
              },
            },
          },
          tagMapping: {
            include: {
              tag: true,
            },
          },
        },
      })
    const dataByresourceType = resourceData.reduce((res, item) => {
      const resourceType = item.jobInfo.resourceType.name
      if (res[resourceType]) {
        res[resourceType].push(item)
      } else {
        res[resourceType] = [item]
      }
      return res
    }, {})
    Promise.all(
      Object.keys(dataByresourceType).map((resourceType) => {
        const dataTotag =
          this.cloudResourceService.getInstanceNotTaggingAWSCost(
            dataByresourceType[resourceType],
          )
        this.logger.log(
          `Start tagging for: ${resourceType} with ${dataTotag.length} resources.`,
        )
        this.logger.log(
          `Resource to tag: ${JSON.stringify(
            dataTotag.map((item) => item.id),
          )}`,
        )
        return this.taggingService.autoTagCloudverseCloudId(
          integration,
          resourceType as ResourceTypeEnum,
          this.cloudResourceService.getInstanceNotTaggingAWSCost(dataTotag),
        )
      }),
    ).catch((e) => {
      this.logger.error(
        `Error while tagging resources of integration ${integrationId}: ${JSON.stringify(
          e,
        )}`,
      )
    })
  }

  async syncInstanceType() {
    await this.instanceTypeService.syncInstanceType()
  }

  async demoDataImprovement() {
    await this.updateBillingCost()
    await this.customRecommendation()
  }

  async updateBillingCost() {
    const orgId = +process.env.DEMO_ORG_ID
    const userId = +process.env.DEMO_ADMIN_ID
    const integrations = await this.prisma.integration.findMany({
      where: {
        orgId,
        userId,
        isDeleted: false,
      },
    })

    integrations.forEach(async (integration) => {
      const jobInfo = await this.prisma.jobInfo.findFirst({
        where: {
          resourceType: {
            name: CostTypesEnum.COST_BILLING,
          },
          integration: {
            id: integration.id,
          },
        },
      })
      if (jobInfo) {
        const last4Months = moment(new Date()).subtract(4, 'months').toDate()
        const jobId = jobInfo.id
        const aggregateCost = await this.prisma.costDaily.groupBy({
          by: ['startDate'],
          _sum: {
            amountInUsd: true,
            amount: true,
          },
          where: {
            jobInfo: {
              integration: {
                id: integration.id,
              },
            },
            startDate: {
              gte: last4Months,
            },
          },
        })

        const data = aggregateCost.map(
          (item): Prisma.CostBillingCreateManyInput => {
            const billingCycle = moment(item.startDate).format(DATE_FORMAT.YM)
            const costBilling = {
              jobInfoId: jobId,
              date: item.startDate,
              amount: item._sum.amount,
              amountInUsd: item._sum.amountInUsd,
              currencyUnit: CurrencyUnit.USD,
              billingCycle: billingCycle,
            }

            return costBilling
          },
        )
        await this.prisma.costBilling.createMany({
          data,
          skipDuplicates: true,
        })
      }
    })
  }

  async customRecommendation() {
    const orgId = +process.env.DEMO_ORG_ID
    const userId = +process.env.DEMO_ADMIN_ID
    const integrations = await this.prisma.integration.findMany({
      where: {
        orgId,
        userId,
        isDeleted: false,
        provider: {
          in: [CloudProvider.AWS, CloudProvider.GCP, CloudProvider.AZURE],
        },
      },
    })

    integrations.forEach(async (integration) => {
      const jobInfo = await this.prisma.jobInfo.findFirst({
        where: {
          integration: {
            id: integration.id,
          },
          resourceType: {
            name: ResourceTypeEnum.CUSTOM_RECOMMENDATION_GENERATION_IDLE,
          },
        },
      })
      if (jobInfo) {
        const jobId = jobInfo.id
        const instances = await this.prisma
          .withExtension()
          .resourceData.findMany({
            where: {
              isDeleted: false,
              jobInfo: {
                integration: {
                  id: integration.id,
                },
                resourceType: {
                  name: ResourceTypeEnum.CE_INSTANCE,
                },
              },
            },
          })

        const snapshots = await this.prisma
          .withExtension()
          .resourceData.findMany({
            where: {
              isDeleted: false,
              jobInfo: {
                integration: {
                  id: integration.id,
                },
                resourceType: {
                  name: ResourceTypeEnum.CE_SNAPSHOT,
                },
              },
            },
          })

        const networks = await this.prisma
          .withExtension()
          .resourceData.findMany({
            where: {
              isDeleted: false,
              jobInfo: {
                integration: {
                  id: integration.id,
                },
                resourceType: {
                  name: ResourceTypeEnum.CE_LOAD_BALANCER,
                },
              },
            },
          })

        for (let i = 0; i < 5; i++) {
          const customInstances = this.generateCustomRecommendation(
            integration,
            jobId,
            ResourceTypeEnum.CE_INSTANCE,
            instances,
          )
          await this.prisma.recommendation.createMany({
            data: customInstances,
          })

          const customSnapshots = this.generateCustomRecommendation(
            integration,
            jobId,
            ResourceTypeEnum.CE_SNAPSHOT,
            snapshots,
          )
          await this.prisma.recommendation.createMany({
            data: customSnapshots,
          })

          const customNetworks = this.generateCustomRecommendation(
            integration,
            jobId,
            ResourceTypeEnum.CE_LOAD_BALANCER,
            networks,
          )
          await this.prisma.recommendation.createMany({
            data: customNetworks,
          })
        }
      }
    })
  }

  generateCustomRecommendation(
    integration: Integration,
    jobId: number,
    resourceType,
    resourceData,
  ): Prisma.RecommendationCreateManyInput[] {
    const custom = []
    resourceData.forEach((item) => {
      const data = {
        jobInfoId: jobId,
        resourceDataId: item.id,
        provider: integration.provider,
        priority: RecommendationPriority.MEDIUM,
        recommendationCloudId: item.cloudId,
        potentialSaving: +_.random(101, 300, true).toFixed(2),
        state: RecommendationState.ACTIVE,
        type: RecommendationType.ASSET,
        cloudState: CloudRecommendationState.ACTIVE,
        isCustom: true,
        regionId: resourceData.regionId,
        category: RecommendationCategoryEnum.COST,
        title: '',
        description: '',
        subType: '',
        action: '',
      }
      const period = +_.random(14, 30)
      switch (resourceType) {
        case ResourceTypeEnum.CE_INSTANCE:
          data.title = `Save $${data.potentialSaving} by stopping Idle VM '${item.cloudId}'`
          data.description = `In the last ${period} days, the average CPU utilization for the Idle VM was ${+_.random(
            0,
            5,
          )}%.<br/>
          In the last ${period} days, the average Memory utilization for the Idle VM was ${+_.random(
            0,
            5,
          )}%.<br/>
          In the last ${period} days, the average Network traffic for the Idle VM was ${+_.random(
            0,
            2730,
          )} B/s.<br/>
          `
          data.action = RECOMMENDATION_ACTION_ENUM.STOP
          data.subType = CustomRecommendationSubTypeEnum.IDLE_VM
          break
        case ResourceTypeEnum.CE_SNAPSHOT:
          data.title = `Save $${data.potentialSaving} by deleting the Snapshot '${item.cloudId}'`
          data.description = `A snapshot is unused for more than ${+_.random(
            30,
            90,
          )} days.`
          data.action = RECOMMENDATION_ACTION_ENUM.DELETE
          data.subType = CustomRecommendationSubTypeEnum.IDLE_SNAPSHOT
          break
        case ResourceTypeEnum.CE_LOAD_BALANCER:
          data.title = `Save $${data.potentialSaving} by deleting the LB '${item.cloudId}'`
          data.description = `In the last ${period} days, the average Network traffic for the Idle Load Balancer was ${+_.random(
            0,
            2730,
          )} B/s.`
          data.action = RECOMMENDATION_ACTION_ENUM.DELETE
          data.subType = CustomRecommendationSubTypeEnum.IDLE_LOAD_BALANCER
          break
        default:
          break
      }
      custom.push(data)
    })
    return custom
  }

  async syncAwsCostServices(
    orgId: number,
    tags: string[],
    startDate?: string,
    endDate?: string,
  ): Promise<void> {
    try {
      await this.cloudCostService.syncAwsCostServices(
        orgId,
        tags,
        startDate,
        endDate,
      )
    } catch (error) {
      this.logger.error(error)
    }
  }

  async syncAwsCloudWatch(orgId: number, region: string, tags: string[]) {
    try {
      return await this.cloudwatchLogService.syncAwsCloudWatch(
        orgId,
        region,
        tags,
      )
    } catch (error) {
      this.logger.error(error)
    }
  }

  async syncAwsResourceTag(
    orgId: number,
    options: {
      startDate?: string
      endDate?: string
      tagKey?: string
    },
  ) {
    let { startDate, endDate } = options
    if (!startDate) {
      startDate = moment.utc().subtract(4, 'days').format(DATE_FORMAT.DATE)
    }
    if (!endDate) {
      endDate = moment.utc().format(DATE_FORMAT.DATE)
    }
    try {
      return await this.cloudCostService.syncAwsResourceTag(orgId, {
        startDate,
        endDate,
        tagKey: options.tagKey,
      })
    } catch (e) {
      this.logger.error(e)
    }
  }

  async syncAwsEc2Prices() {
    const apiUrl = `${process.env.CLOUDPRICE_API_URL}/batch/aws/export_aws_ec2_prices.gz?subscription-key=${process.env.CLOUDPRICE_SUBSCRIPTION_KEY}`
    return this.syncCloudPriceDataToDB(
      apiUrl,
      CloudPriceUtils.mapAwsEc2PriceData,
      this.prisma.exportAwsEc2Prices,
    )
  }

  async syncAwsEc2Types() {
    const apiUrl = `${process.env.CLOUDPRICE_API_URL}/batch/aws/export_aws_ec2_types.gz?subscription-key=${process.env.CLOUDPRICE_SUBSCRIPTION_KEY}`
    return this.syncCloudPriceDataToDB(
      apiUrl,
      CloudPriceUtils.mapAwsEc2TypeData,
      this.prisma.exportAwsEc2Types,
    )
  }

  async syncAwsRdsPrices() {
    const apiUrl = `${process.env.CLOUDPRICE_API_URL}/batch/aws/export_aws_rds_prices.gz?subscription-key=${process.env.CLOUDPRICE_SUBSCRIPTION_KEY}`
    return this.syncCloudPriceDataToDB(
      apiUrl,
      CloudPriceUtils.mapAwsRdsPriceData,
      this.prisma.exportAwsRdsPrices,
    )
  }

  async syncAwsRdsTypes() {
    const apiUrl = `${process.env.CLOUDPRICE_API_URL}/batch/aws/export_aws_rds_types.gz?subscription-key=${process.env.CLOUDPRICE_SUBSCRIPTION_KEY}`
    return this.syncCloudPriceDataToDB(
      apiUrl,
      CloudPriceUtils.mapAwsRdsTypeData,
      this.prisma.exportAwsRdsTypes,
    )
  }

  async syncAzureVmPrices() {
    const apiUrl = `${process.env.CLOUDPRICE_API_URL}/batch/azure/azure_vm_prices_usd.gz?subscription-key=${process.env.CLOUDPRICE_SUBSCRIPTION_KEY}`
    return this.syncCloudPriceDataToDB(
      apiUrl,
      CloudPriceUtils.mapAzureVmPriceData,
      this.prisma.exportAzureVmPrices,
    )
  }

  async syncAzureVmTypes() {
    const apiUrl = `${process.env.CLOUDPRICE_API_URL}/batch/azure/azure_vm_types.gz?subscription-key=${process.env.CLOUDPRICE_SUBSCRIPTION_KEY}`
    return this.syncCloudPriceDataToDB(
      apiUrl,
      CloudPriceUtils.mapAzureVmTypeData,
      this.prisma.exportAzureVmTypes,
    )
  }

  async syncGcpComputePrices() {
    const apiUrl = `${process.env.CLOUDPRICE_API_URL}/batch/gcp/export_gcp_compute_prices.gz?subscription-key=${process.env.CLOUDPRICE_SUBSCRIPTION_KEY}`
    return this.syncCloudPriceDataToDB(
      apiUrl,
      CloudPriceUtils.mapGcpComputePriceData,
      this.prisma.exportGcpComputePrices,
    )
  }

  async syncGcpComputeTypes() {
    const apiUrl = `${process.env.CLOUDPRICE_API_URL}/batch/gcp/export_gcp_compute_types.gz?subscription-key=${process.env.CLOUDPRICE_SUBSCRIPTION_KEY}`
    return this.syncCloudPriceDataToDB(
      apiUrl,
      CloudPriceUtils.mapGcpComputeTypeData,
      this.prisma.exportGcpComputeTypes,
    )
  }

  async syncAwsResourceTagByCur(orgId: number, dataCur: DataCur[]) {
    try {
      return await this.cloudCostService.syncAwsResourceTagByCur(orgId, dataCur)
    } catch (e) {
      this.logger.error(e)
    }
  }

  async syncHistoricalMetric(dto: SyncHistoricalMetricDto) {
    const {
      orgIds,
      providers,
      integrationIds,
      resourceMetricTypes,
      granularity,
      startDate,
      endDate,
    } = dto
    const whereClause: Prisma.IntegrationWhereInput = {
      isDeleted: false,
      isConnected: true,
    }
    if (orgIds && orgIds.length > 0) {
      whereClause.orgId = { in: orgIds }
    }
    if (providers && providers.length > 0) {
      whereClause.provider = { in: providers }
    }

    if (integrationIds && integrationIds.length > 0) {
      whereClause.id = { in: integrationIds }
    }

    const integrations = await this.prisma.integration.findMany({
      where: whereClause,
    })

    if (integrations.length === 0) {
      this.logger.error('No integration found')
      return
    }

    integrations.forEach(async (integration) => {
      integration = await this.cloudAuthService.checkAccess(
        integration.orgId,
        integration.userId,
        integration.id,
        'RESOURCE_METRICS',
      )
      if (resourceMetricTypes && resourceMetricTypes.length > 0) {
        for (const resourceMetricType of resourceMetricTypes) {
          this.resourceMetricsService
            .syncAll(
              integration,
              {
                granularity: granularity as RecommendationChartGranularityEnum,
                startDate: moment.utc(startDate).toDate(),
                endDate: moment.utc(endDate).toDate(),
              } as SyncPerformanceMetricsOptionsDto,
              resourceMetricType,
            )
            .catch((e) => {
              this.logger.error(e)
            })
        }
      } else {
        this.resourceMetricsService
          .syncAll(integration, {
            granularity: granularity as RecommendationChartGranularityEnum,
            startDate: moment.utc(startDate).toDate(),
            endDate: moment.utc(endDate).toDate(),
          } as SyncPerformanceMetricsOptionsDto)
          .catch((e) => {
            this.logger.error(e)
          })
      }
    })
  }

  async syncObservationMetric(dto: SyncObservationMetricDto) {
    const {
      orgIds,
      providers,
      integrationIds,
      resourceObservationTypes,
      cloudIds,
      startDate,
      endDate,
    } = dto

    const integrationFilter: Prisma.IntegrationWhereInput = {
      isDeleted: false,
      isConnected: true,
    }

    if (orgIds && orgIds.length > 0) {
      integrationFilter.orgId = { in: orgIds }
    }

    if (providers && providers.length > 0) {
      integrationFilter.provider = { in: providers }
    }

    if (integrationIds && integrationIds.length > 0) {
      integrationFilter.id = { in: integrationIds }
    }

    const integrations = await this.prisma.integration.findMany({
      where: {
        ...integrationFilter,
      },
    })

    if (integrations.length === 0) {
      this.logger.error('No integration found')
      return
    }

    integrations.forEach((integration) => {
      if (resourceObservationTypes && resourceObservationTypes.length > 0) {
        for (const resourceObservationType of resourceObservationTypes) {
          this.thresholdObservationService
            .syncAll(
              integration,
              {
                cloudIds,
                startDate: moment.utc(startDate).toDate(),
                endDate: moment.utc(endDate).toDate(),
              } as SyncThresholdObservationOptions,
              resourceObservationType,
            )
            .catch((e) => {
              this.logger.error(e)
            })
        }
      } else {
        this.thresholdObservationService
          .syncAll(integration, {
            cloudIds,
            startDate: moment.utc(startDate).toDate(),
            endDate: moment.utc(endDate).toDate(),
          } as SyncThresholdObservationOptions)
          .catch((e) => {
            this.logger.error(e)
          })
      }
    })
  }

  async syncCustomRecommendation(body: SyncCustomRecommendationDto) {
    const whereClause: Prisma.IntegrationWhereInput = {
      isDeleted: false,
      isConnected: true,
    }
    if (body.orgIds && body.orgIds.length > 0) {
      whereClause.orgId = { in: body.orgIds }
    }
    if (body.providers && body.providers.length > 0) {
      whereClause.provider = { in: body.providers }
    }
    if (body.integrationIds && body.integrationIds.length > 0) {
      whereClause.id = { in: body.integrationIds }
    }
    const integrations = await this.prisma.integration.findMany({
      where: whereClause,
    })
    if (integrations.length === 0) {
      this.logger.error('No integration found')
      return
    }

    integrations.forEach((integration) => {
      this.customRecommendationGenerationService
        .syncAll(
          integration,
          {
            cloudIds: body.cloudIds,
            thresholdCategories: body.thresholdCategories,
          } as any,
          body.resourceType,
        )
        .catch((e) => {
          this.logger.error(e)
        })
    })
  }

  private async syncCloudPriceDataToDB(
    apiUrl: string,
    mapFunction: (chunk: any) => any,
    prismaModel: any,
  ): Promise<boolean> {
    try {
      // Fetch the gzipped CSV file
      const response = await axios({
        url: apiUrl,
        method: 'GET',
        responseType: 'stream',
      })

      if (response.status !== 200) {
        throw new Error(`Failed to fetch file, status code: ${response.status}`)
      }

      const pipeline = promisify(stream.pipeline)
      const data = []
      const batchOperations = []

      await pipeline(
        response.data,
        zlib.createGunzip(),
        csv(),
        new stream.Writable({
          objectMode: true,
          write: async (chunk, _encoding, callback) => {
            try {
              data.push(mapFunction(chunk))

              // Create batch operation when the batch size reaches PRISMA_BATCH_SIZE
              if (data.length === PRISMA_BATCH_SIZE) {
                batchOperations.push(
                  prismaModel.createMany({
                    data: [...data],
                    skipDuplicates: true,
                  }),
                )
                data.length = 0 // Clear the array after adding to batch
              }

              callback()
            } catch (err) {
              callback(new Error(`Error writing data: ${err.message}`))
            }
          },
        }),
      )

      // Add any remaining data to batch operations
      if (data.length > 0) {
        batchOperations.push(
          prismaModel.createMany({
            data,
            skipDuplicates: true,
          }),
        )
      }

      // Execute all operations in a single transaction
      await this.prisma.$transaction([
        // First delete all existing records
        prismaModel.deleteMany({}),
        // Then execute all batch inserts
        ...batchOperations,
      ])

      return true
    } catch (error) {
      throw new Error(`Error fetching or processing CSV: ${error.message}`)
    }
  }


async loadDataTransfer(dto: LoadDataTransferDto) {
  try {
    const {
      startDate,
      endDate,
      providers
    } = dto
    const start = startDate ?
      moment.utc(startDate).toDate() :
      moment.utc().subtract(1, 'days').toDate()
    const end = endDate ? moment.utc(endDate).toDate() : moment.utc().toDate()

    for (const provider of providers || [CloudProvider.AWS, CloudProvider.GCP, CloudProvider.AZURE]) {
      switch (provider) {
        case CloudProvider.AWS: {
          await this.loadAWSDataTransfer(start, end)
          break
        }
        case CloudProvider.GCP: {
          // TODO: Implement GCP data loading
          this.logger.log('GCP data transfer loading not implemented yet')
          break
        }
        case CloudProvider.AZURE: {
          // TODO: Implement Azure data loading
          this.logger.log('Azure data transfer loading not implemented yet')
          break
        }
        default:
          throw new Error(`Unsupported provider: ${provider}`)
      }
    }
  } catch (error) {
    this.logger.error('Error in loadDataTransfer:', error)
    throw error
  }
}

private async loadAWSDataTransfer(start: Date, end: Date) {
  try {
    const result = await this.prisma.$queryRaw<[{ count: bigint }]>`
      SELECT COUNT(*) as count
      FROM (
        SELECT 1
        FROM cloud_provider_driver.aws_cost_and_usage
        WHERE "bill_billing_period_start_date" >= ${start}
          AND "bill_billing_period_start_date" <= ${end}
          AND "product_product_family" = 'Data Transfer'
          AND "line_item_line_item_type" = 'Usage'
        GROUP BY
          "orgId",
          "integrationId",
          "provider", 
          "line_item_usage_account_id",
          "product_from_region_code",
          "product_to_region_code",
          "line_item_availability_zone",
          "product_servicecode",
          "product_transfer_type",
          "line_item_usage_type",
          "pricing_unit",
          "line_item_currency_code",
          "bill_billing_period_start_date",
          "bill_billing_period_end_date",
          "line_item_resource_id",
          "pricing_term"
      ) grouped_data
    `

    const totalRows = Number(result[0].count)
    this.logger.log(`Total AWS data transfer rows to process: ${totalRows}`)

    if (totalRows === 0) {
      this.logger.log('No AWS data transfer rows found for the specified date range')
      return
    }

    const BATCH_SIZE = 5000 // Reduced batch size for better memory management
    const PROCESSING_BATCH_SIZE = 5 // Process 5 batches at a time to avoid memory issues

    // Process data in smaller batches to avoid memory issues
    for (let offset = 0; offset < totalRows; offset += BATCH_SIZE * PROCESSING_BATCH_SIZE) {
      const processingBatches = []
      
      // Create batches for processing
      for (let i = 0; i < PROCESSING_BATCH_SIZE && offset + i * BATCH_SIZE < totalRows; i++) {
        const currentOffset = offset + i * BATCH_SIZE
        const promise = this.fetchAWSDataTransferBatch(start, end, currentOffset, BATCH_SIZE)
        processingBatches.push(promise)
      }

      // Process batches in parallel
      const batchResults = await Promise.all(processingBatches)
      const allRows = batchResults.flat()

      this.logger.log(`Processed batches, ${allRows.length} rows`)

      // Insert the batch
      if (allRows.length > 0) {
        await this.bulkInsertDataTransfer(allRows)
        this.logger.log(`Inserted ${allRows.length} rows into data_transfers table`)
      }
    }

    this.logger.log('AWS data transfer loading completed successfully')
  } catch (error) {
    this.logger.error('Error in loadAWSDataTransfer:', error)
    throw error
  }
}

private async fetchAWSDataTransferBatch(
  start: Date, 
  end: Date, 
  offset: number, 
  limit: number
) {
  try {
    const rows = await this.prisma.$queryRaw`
      SELECT 
        "orgId",
        "integrationId", 
        "provider",
        "line_item_usage_account_id" as "accountId",
        "product_from_region_code" as "sourceRegion",
        COALESCE("product_to_region_code", 'External') as "destinationRegion",
        "line_item_availability_zone" as "sourceAvailabilityZone",
        "product_servicecode" as "sourceServiceCode",
        "product_transfer_type" as "transferCategory",
        "line_item_usage_type" as "usageType",
        SUM("line_item_usage_amount"::numeric) as "usageVolume",
        "pricing_unit" as "volumeUnit", 
        AVG("pricing_public_on_demand_rate"::numeric) as "unitRate",
        SUM("line_item_unblended_cost"::numeric) as "costAmount",
        "line_item_currency_code" as "currency",
        "bill_billing_period_start_date" as "billingPeriodStart",
        "bill_billing_period_end_date" as "billingPeriodEnd", 
        DATE("bill_billing_period_start_date") as "usageDate",
        "line_item_resource_id" as "resourceId",
        "pricing_term" as "pricingTerm",
        CASE "product_transfer_type"
          WHEN 'AWS Outbound' THEN 'INTERNET_EGRESS'
          WHEN 'InterRegion Outbound' THEN 'CROSS_REGION_OUTBOUND'
          WHEN 'InterRegion Inbound' THEN 'CROSS_REGION_INBOUND'
          WHEN 'IntraRegion' THEN 'INTRA_REGION'
          WHEN 'AWS Inbound' THEN 'INTERNET_INGRESS'
          ELSE COALESCE("product_transfer_type", 'UNKNOWN')
        END as "transferType"
      FROM cloud_provider_driver.aws_cost_and_usage
      WHERE "bill_billing_period_start_date" >= ${start}
        AND "bill_billing_period_start_date" <= ${end}
        AND "product_product_family" = 'Data Transfer'
        AND "line_item_line_item_type" = 'Usage'
      GROUP BY
        "orgId",
        "integrationId",
        "provider", 
        "line_item_usage_account_id",
        "product_from_region_code",
        "product_to_region_code",
        "line_item_availability_zone",
        "product_servicecode",
        "product_transfer_type",
        "line_item_usage_type",
        "pricing_unit",
        "line_item_currency_code",
        "bill_billing_period_start_date",
        "bill_billing_period_end_date",
        "line_item_resource_id",
        "pricing_term"
      ORDER BY "bill_billing_period_start_date", "orgId", "integrationId"
      LIMIT ${limit} OFFSET ${offset}
    `
    return rows
  } catch (error) {
    this.logger.error(`Error fetching AWS data transfer batch at offset ${offset}:`, error)
    throw error
  }
}

private async bulkInsertDataTransfer(rows: any[]) {
  const BULK_INSERT_SIZE = 1000

  try {
    // Use Prisma's createMany for better performance and safety
    const dataTransferRows = rows.map(row => ({
      orgId: row.orgId,
      integrationId: row.integrationId,
      provider: row.provider,
      accountId: row.accountId,
      sourceRegion: row.sourceRegion,
      destinationRegion: row.destinationRegion,
      sourceAvailabilityZone: row.sourceAvailabilityZone,
      destinationAvailabilityZone: null,
      sourceServiceCode: row.sourceServiceCode,
      destinationServiceCode: null,
      transferType: row.transferType,
      transferCategory: row.transferCategory,
      usageType: row.usageType,
      usageVolume: row.usageVolume ? parseFloat(row.usageVolume.toString()) : null,
      volumeUnit: row.volumeUnit,
      unitRate: row.unitRate ? parseFloat(row.unitRate.toString()) : null,
      costAmount: parseFloat(row.costAmount.toString()),
      currency: row.currency || 'USD',
      billingPeriodStart: row.billingPeriodStart,
      billingPeriodEnd: row.billingPeriodEnd,
      usageDate: row.usageDate,
      resourceId: row.resourceId,
      pricingTerm: row.pricingTerm,
    }))

    // Insert in batches
    for (let i = 0; i < dataTransferRows.length; i += BULK_INSERT_SIZE) {
      const batch = dataTransferRows.slice(i, i + BULK_INSERT_SIZE)
      
      try {
        await this.prisma.dataTransfer.createMany({
          data: batch,
          skipDuplicates: true, // Skip duplicates to avoid errors
        })
        
        this.logger.log(`Successfully inserted batch of ${batch.length} rows into data_transfers`)
      } catch (error) {
        this.logger.error(`Error inserting batch starting at index ${i}:`, error)
        
        for (const row of batch) {
          try {
            await this.prisma.dataTransfer.create({
              data: row,
            })
          } catch (individualError) {
            this.logger.error(`Error inserting individual row:`, individualError)
          }
        }
      }
    }
  } catch (error) {
    this.logger.error('Error in bulkInsertDataTransfer:', error)
    throw error
  }
}

  async loadCostDaily(dto: LoadCostDailyDto) {
    const { startDate, endDate, aggregations, isBulk } = dto

    const start = startDate
      ? moment.utc(startDate).toDate()
      : moment.utc().subtract(1, 'days').toDate()
    const end = endDate ? moment.utc(endDate).toDate() : moment.utc().toDate()

    for (const aggregation of aggregations || ['service']) {
      let rows = [],
        table = '',
        dateName = ''
      switch (aggregation) {
        case 'service':
          {
            table = 'cost_daily'
            dateName = 'startDate'
            const totalRows = await this.prisma.costDaily.count({
              where: {
                startDate: {
                  gte: start,
                  lte: end,
                },
              },
            })

            this.logger.log(`Total rows: ${totalRows}`)

            const BATCH_SIZE = 50000

            const promises = []

            for (let offset = 0; offset < totalRows; offset += BATCH_SIZE) {
              const promise = this.prisma.costDaily.findMany({
                where: {
                  startDate: {
                    gte: start,
                    lte: end,
                  },
                },
                skip: offset,
                take: BATCH_SIZE,
                select: {
                  jobInfo: {
                    select: {
                      integration: {
                        select: {
                          orgId: true,
                          id: true,
                          provider: true,
                        },
                      },
                    },
                  },
                  cloudId: true,
                  startDate: true,
                  endDate: true,
                  amount: true,
                  amountInUsd: true,
                  currencyUnit: true,
                  usageQuantity: true,
                  usageUnit: true,
                  onDemandCost: true,
                  isSavingsApplied: true,
                  credit: true,
                  createdAt: true,
                  updatedAt: true,
                },
              })
              promises.push(promise)
              this.logger.log(`Batch promise ${offset} inserted.`)
            }

            await Promise.all(promises).then((batches) => {
              batches.forEach((batch) => {
                rows = rows.concat(batch)
              })
            })

            rows = rows.map((row) => ({
              orgId: row.jobInfo.integration.orgId,
              integrationId: row.jobInfo.integration.id,
              provider: row.jobInfo.integration.provider,
              cloudId: row.cloudId,
              startDate: new Date(row.startDate),
              endDate: new Date(row.endDate),
              amount: row.amount,
              amountInUsd: row.amountInUsd,
              currencyUnit: row.currencyUnit,
              usageQuantity: row.usageQuantity,
              usageUnit: row.usageUnit,
              onDemandCost: row.onDemandCost,
              isSavingsApplied: row.isSavingsApplied,
              credit: row.credit,
              createdAt: new Date(row.createdAt),
              updatedAt: new Date(row.updatedAt),
            }))
          }
          break
        case 'product':
          {
            table = 'cost_daily_by_product'
            dateName = 'date'
            rows = await this.prisma.costDailyByProduct.findMany({
              where: {
                date: {
                  gte: start,
                  lte: end,
                },
              },
              select: {
                orgId: true,
                productId: true,
                date: true,
                actualCostInUsd: true,
                averageInUsd: true,
                standardDeviation: true,
                lowerControlLimit: true,
                upperControlLimit: true,
                isAnomaly: true,
                sampleSize: true,
                currencyUnit: true,
                potentialSaving: true,
                health: true,
                computeCost: true,
                networkCost: true,
                paasCost: true,
                restCost: true,
                storageCost: true,
                onDemandCostInUsd: true,
                tax: true,
                createdAt: true,
                updatedAt: true,
              },
            })
          }
          break
        case 'tenant':
          {
            table = 'cost_daily_by_tenant'
            dateName = 'date'
            rows = await this.prisma.costDailyByTenant.findMany({
              where: {
                date: {
                  gte: start,
                  lte: end,
                },
              },
              select: {
                orgId: true,
                date: true,
                actualCostInUsd: true,
                averageInUsd: true,
                standardDeviation: true,
                lowerControlLimit: true,
                upperControlLimit: true,
                isAnomaly: true,
                sampleSize: true,
                currencyUnit: true,
                createdAt: true,
                updatedAt: true,
              },
            })
          }
          break
        default:
          throw new Error(`Unsupported aggregation: ${aggregation}`)
      }
      this.logger.log(`Loading ${rows.length} rows to ${table}.`)
      await this.dataWarehouse.bulkDeleteRows(
        {
          dateName,
          start,
          end,
        },
        {
          table: table,
        },
      )
      await this.dataWarehouse.bulkInsertRows(rows, {
        table: table,
      })
    }
  }

  async syncResource(dto: SyncResourceDto) {
    const { orgIds, providers, integrationIds, resourceTypes } = dto

    const whereClause: Prisma.IntegrationWhereInput = {}
    if (orgIds && orgIds.length > 0) {
      whereClause.orgId = { in: orgIds }
    }
    if (providers && providers.length > 0) {
      whereClause.provider = { in: providers }
    }

    if (integrationIds && integrationIds.length > 0) {
      whereClause.id = { in: integrationIds }
    }

    const integrations = await this.prisma.integration.findMany({
      where: whereClause,
    })

    if (integrations.length === 0) {
      this.logger.error('No integration found')
      return
    }

    integrations.forEach(async (integration) => {
      integration = await this.cloudAuthService.checkAccess(
        integration.orgId,
        integration.userId,
        integration.id,
      )
      if (resourceTypes && resourceTypes.length > 0) {
        for (const resourceType of resourceTypes) {
          this.cloudResourceService
            .syncResources(integration, resourceType)
            .catch((e) => {
              this.logger.error(e)
            })
        }
      } else {
        this.cloudResourceService.syncResources(integration).catch((e) => {
          this.logger.error(e)
        })
      }
    })
  }

  async aggregateCostDailyFromCUR(dto: AggregateCostDailyFromCurDto) {
    const { orgIds, startDate, endDate } = dto
    const start = startDate
      ? moment.utc(startDate).toDate()
      : moment.utc().subtract(7, 'days').startOf('day').toDate()
    const end = endDate
      ? moment.utc(endDate).endOf('day').toDate()
      : moment.utc().endOf('day').toDate()
    if (!orgIds || orgIds.length === 0) {
      throw new Error('orgIds is required')
    }
    // date truncation by month
    const splittedWeeks = DateUtil.splitPeriodByWeek({
      from: start,
      to: end,
    })

    for (const orgId of orgIds) {
      const findCurConfigedProvidersQuery = Prisma.sql`
     select provider
      from cloud_provider_driver.integration
      where "orgId" = ${orgId}
        and "isDeleted" = false
      and ("curConfig" is not null or provider = 'GCP')
      group by provider
     `
      const findCurConfigedProviders = await this.prisma.$queryRaw<
        { provider: CloudProvider }[]
      >(findCurConfigedProvidersQuery)
      if (findCurConfigedProviders.length === 0) {
        this.logger.warn(
          `No providers configured for CUR in organization ${orgId}`,
        )
        continue
      }
      const jobInfos = await this.prisma.jobInfo.findMany({
        where: {
          AND: [
            {
              resourceType: {
                name: ResourceTypeEnum.COST_DAILY,
              },
            },
            {
              integration: {
                orgId,
                isDeleted: false,
              },
            },
          ],
        },
        select: {
          id: true,
          integration: {
            select: {
              id: true,
              provider: true,
            },
          },
        },
      })

      // handle each providers
      const providers = findCurConfigedProviders.map(
        (provider) => provider.provider,
      )

      for (const provider of providers) {
        for (const week of splittedWeeks) {
          try {
            switch (provider) {
              case CloudProvider.AWS: {
                try {
                  await this.aggregateCostDailyFromAwsCur(orgId, jobInfos, {
                    from: week.from,
                    to: week.to,
                  })
                } catch (e) {
                  this.logger.error(
                    `Error while processing AWS CUR for org ${orgId} in week ${week.from} - ${week.to}: ${e.message}`,
                  )
                  continue
                }

                break
              }
              case CloudProvider.GCP: {
                this.logger.warn(
                  'GCP CUR data processing is not implemented yet.',
                )
                break
              }
              case CloudProvider.AZURE: {
                try {
                  await this.aggregateCostDailyFromAzureCur(orgId, jobInfos, {
                    from: week.from,
                    to: week.to,
                  })
                } catch (e) {
                  this.logger.error(
                    'Error while processing Azure CUR data: ' + e.message,
                  )
                }

                break
              }
              default: {
                this.logger.warn(
                  'Unsupported provider: ' +
                    provider +
                    ' in organization ' +
                    orgId,
                )
              }
            }
          } catch (e) {
            this.logger.error(
              `Error while processing provider ${provider} for org ${orgId}: ${e.message}`,
            )
            continue
          }
        }
      }
      this.logger.log(
        `Finished processing cost daily data for organization ${orgId} from ${start} to ${end}`,
      )
    }
  }

  async aggregateCostDailyFromAzureCur(
    orgId: number,
    jobInfos: any[],
    dateRange: { from: Date; to: Date },
  ) {
    const curQuery = Prisma.sql`
                select acau."resourceId",
                      acau."integrationId",
                      sum(acau."costInBillingCurrency") as "onDemandCost",
                      acau."billingCurrencyCode",
                      acau."unitOfMeasure" as "usageUnit",
                      sum(quantity) as "usageQuantity",
                        date_trunc('day', acau.date) as "startOfDate"
                from cloud_provider_driver.azure_cost_and_usage acau
                where acau."orgId" = ${orgId}
                  and acau."integrationId" is not null
                  and acau."resourceId" is not null
                  and acau."resourceId" != ''
                  and acau.date >= ${dateRange.from}::timestamp
                  and acau.date <= ${dateRange.to}::timestamp
                group by acau."resourceId",
                        acau."integrationId",
                        acau."billingCurrencyCode",
                        acau."unitOfMeasure",
                        date_trunc('day', acau.date)
                `
    const curData = await this.prisma.$queryRaw<
      {
        resourceId: string
        integrationId: number
        onDemandCost: number
        billingCurrencyCode: string
        usageUnit: string
        usageQuantity: number
        startOfDate: Date
      }[]
    >(curQuery)
    this.logger.log(
      '>>>INSERTING AZURE CUR DATA TO COST DAILY - ORG: ' +
        orgId +
        ' - COUNT: ' +
        curData.length,
    )

    // Process data in chunks of 1000 with parallel processing
    const BATCH_SIZE = 1000
    const CONCURRENT_LIMIT = 10 // Process 10 batches concurrently

    for (let i = 0; i < curData.length; i += BATCH_SIZE * CONCURRENT_LIMIT) {
      const chunks = []

      // Create chunks for concurrent processing
      for (
        let j = 0;
        j < CONCURRENT_LIMIT && i + j * BATCH_SIZE < curData.length;
        j++
      ) {
        const startIndex = i + j * BATCH_SIZE
        const endIndex = Math.min(startIndex + BATCH_SIZE, curData.length)
        chunks.push(curData.slice(startIndex, endIndex))
      }

      // Process chunks concurrently
      const chunkPromises = chunks.map(async (chunk, chunkIndex) => {
        const operations = []

        for (const item of chunk) {
          const jobInfo = jobInfos.find(
            (ji) => ji.integration.id === item.integrationId,
          )
          if (!jobInfo) {
            this.logger.warn(
              `Job info not found for integration ${item.integrationId} in organization ${orgId}`,
            )
            continue
          }

          const amountInUsd = await this.currencyService.convertToUSD(
            item.onDemandCost,
            item.billingCurrencyCode || 'USD',
          )

          const costDaily = {
            jobInfoId: jobInfo.id,
            cloudId: item.resourceId,
            startDate: item.startOfDate,
            endDate: item.startOfDate,
            amount: amountInUsd,
            amountInUsd: amountInUsd,
            onDemandCost: amountInUsd,
            currencyUnit: 'USD',
            usageQuantity: item.usageQuantity,
            usageUnit: item.usageUnit,
          }

          // Individual upsert to avoid losing records on failure
          operations.push(
            this.prisma.costDaily
              .upsert({
                where: {
                  UQ_CostDaily_JobId_CloudId_StartDate: {
                    jobInfoId: jobInfo.id,
                    cloudId: item.resourceId,
                    startDate: item.startOfDate,
                  },
                },
                create: costDaily,
                update: costDaily,
              })
              .catch((error) => {
                this.logger.error(
                  `Failed to upsert Azure cost daily for resourceId ${item.resourceId}: ${error.message}`,
                )
                return null // Return null for failed operations
              }),
          )
        }

        // Execute all operations in this chunk concurrently
        const results = await Promise.allSettled(operations)
        const successCount = results.filter(
          (r) => r.status === 'fulfilled' && r.value !== null,
        ).length
        const failCount = results.length - successCount

        this.logger.log(
          `Chunk ${
            chunkIndex + 1
          } completed: ${successCount} success, ${failCount} failed`,
        )

        return { successCount, failCount }
      })

      // Wait for all chunks to complete
      const chunkResults = await Promise.allSettled(chunkPromises)
      const totalSuccess = chunkResults.reduce(
        (sum, result) =>
          sum + (result.status === 'fulfilled' ? result.value.successCount : 0),
        0,
      )
      const totalFailed = chunkResults.reduce(
        (sum, result) =>
          sum + (result.status === 'fulfilled' ? result.value.failCount : 0),
        0,
      )

      this.logger.log(
        `Batch ${
          Math.floor(i / (BATCH_SIZE * CONCURRENT_LIMIT)) + 1
        } completed: ${totalSuccess} success, ${totalFailed} failed`,
      )
    }
  }

  async aggregateCostDailyFromAwsCur(
    orgId: number,
    jobInfos: {
      id: number
      integration: {
        id: number
        provider: CloudProvider
      }
    }[],
    dateRange: { from: Date; to: Date },
  ) {
    const curQuery = Prisma.sql`
                    select acau."integrationId",
                          date_trunc('day', acau.line_item_usage_start_date) as "startOfDate",
                          sum(line_item_unblended_cost)                      as "onDemandCost",
                          sum(line_item_net_unblended_cost)                  as "actualCost",
                          line_item_currency_code,
                          acau.line_item_resource_id,
                          sum(acau.line_item_usage_amount)                   as "usageQuantity",
                          acau.pricing_unit                                  as "usageUnit"
                    from cloud_provider_driver.aws_cost_and_usage acau
                    where acau."orgId" = ${orgId}
                      and line_item_usage_start_date >= ${dateRange.from}::timestamp
                      and line_item_usage_start_date <= ${dateRange.to}::timestamp
                      and line_item_resource_id is not null
                      and line_item_resource_id != ''
                      and acau."integrationId" is not null
                    group by acau."integrationId",
                            date_trunc('day', acau.line_item_usage_start_date),
                            line_item_currency_code,
                            acau.line_item_resource_id,
                            acau.pricing_unit
                    order by date_trunc('day', acau.line_item_usage_start_date)
                    `
    const curData = await this.prisma.$queryRaw<
      {
        integrationId: number
        startOfDate: Date
        onDemandCost: number
        actualCost: number
        line_item_currency_code: string
        line_item_resource_id: string
        usageQuantity: number
        usageUnit: string
      }[]
    >(curQuery)

    this.logger.log(
      '>>>INSERTING AWS CUR DATA TO COST DAILY - ORG: ' +
        orgId +
        ' - COUNT: ' +
        curData.length,
    )

    // Process data in chunks of 1000 with parallel processing
    const BATCH_SIZE = 1000
    const CONCURRENT_LIMIT = 10 // Process 10 batches concurrently

    for (let i = 0; i < curData.length; i += BATCH_SIZE * CONCURRENT_LIMIT) {
      const chunks = []

      // Create chunks for concurrent processing
      for (
        let j = 0;
        j < CONCURRENT_LIMIT && i + j * BATCH_SIZE < curData.length;
        j++
      ) {
        const startIndex = i + j * BATCH_SIZE
        const endIndex = Math.min(startIndex + BATCH_SIZE, curData.length)
        chunks.push(curData.slice(startIndex, endIndex))
      }

      // Process chunks concurrently
      const chunkPromises = chunks.map(async (chunk, chunkIndex) => {
        const operations = []

        for (const item of chunk) {
          const jobInfo = jobInfos.find(
            (ji) => ji.integration.id === item.integrationId,
          )
          if (!jobInfo) {
            this.logger.warn(
              `Job info not found for integration ${item.integrationId} in organization ${orgId}`,
            )
            continue
          }

          const amountInUsd = await this.currencyService.convertToUSD(
            item.actualCost,
            item.line_item_currency_code || 'USD',
          )
          const onDemandCostInUsd = await this.currencyService.convertToUSD(
            item.onDemandCost,
            item.line_item_currency_code || 'USD',
          )
          const costDaily = {
            jobInfoId: jobInfo.id,
            cloudId: item.line_item_resource_id,
            startDate: item.startOfDate,
            endDate: item.startOfDate,
            amount: amountInUsd,
            amountInUsd: amountInUsd,
            onDemandCost: onDemandCostInUsd,
            currencyUnit: 'USD',
            usageQuantity: item.usageQuantity,
            usageUnit: item.usageUnit,
          }

          // Individual upsert to avoid losing records on failure
          operations.push(
            this.prisma.costDaily
              .upsert({
                where: {
                  UQ_CostDaily_JobId_CloudId_StartDate: {
                    jobInfoId: jobInfo.id,
                    cloudId: item.line_item_resource_id,
                    startDate: item.startOfDate,
                  },
                },
                create: costDaily,
                update: costDaily,
              })
              .catch((error) => {
                this.logger.error(
                  `Failed to upsert AWS cost daily for resourceId ${item.line_item_resource_id}: ${error.message}`,
                )
                return null // Return null for failed operations
              }),
          )
        }

        // Execute all operations in this chunk concurrently
        const results = await Promise.allSettled(operations)
        const successCount = results.filter(
          (r) => r.status === 'fulfilled' && r.value !== null,
        ).length
        const failCount = results.length - successCount

        this.logger.log(
          `AWS Chunk ${
            chunkIndex + 1
          } completed: ${successCount} success, ${failCount} failed`,
        )

        return { successCount, failCount }
      })

      // Wait for all chunks to complete
      const chunkResults = await Promise.allSettled(chunkPromises)
      const totalSuccess = chunkResults.reduce(
        (sum, result) =>
          sum + (result.status === 'fulfilled' ? result.value.successCount : 0),
        0,
      )
      const totalFailed = chunkResults.reduce(
        (sum, result) =>
          sum + (result.status === 'fulfilled' ? result.value.failCount : 0),
        0,
      )

      this.logger.log(
        `AWS Batch ${
          Math.floor(i / (BATCH_SIZE * CONCURRENT_LIMIT)) + 1
        } completed: ${totalSuccess} success, ${totalFailed} failed`,
      )
    }
  }

  async refreshMaterializedView() {
    try {
      const mv_cost_overtime_daily = Prisma.sql`
    REFRESH MATERIALIZED VIEW CONCURRENTLY cloud_provider_driver.mv_cost_overtime_daily;`
      await this.prisma.$queryRaw(mv_cost_overtime_daily)
      this.logger.log('Materialized view mv_cost_overtime_daily refreshed.')
    } catch (error) {
      this.logger.error(
        `Error refreshing mv_cost_overtime_daily: ${error.message}`,
      )
    }

    try {
      const mv_cost_overtime_monthly = Prisma.sql`
    REFRESH MATERIALIZED VIEW CONCURRENTLY cloud_provider_driver.mv_cost_overtime_monthly;`
      await this.prisma.$queryRaw(mv_cost_overtime_monthly)
      this.logger.log('Materialized view mv_cost_overtime_monthly refreshed.')
    } catch (error) {
      this.logger.error(
        `Error refreshing mv_cost_overtime_monthly: ${error.message}`,
      )
    }

    try {
      const mv_cost_overtime_weekly = Prisma.sql`
    REFRESH MATERIALIZED VIEW CONCURRENTLY cloud_provider_driver.mv_cost_overtime_weekly;`
      await this.prisma.$queryRaw(mv_cost_overtime_weekly)
      this.logger.log('Materialized view mv_cost_overtime_weekly refreshed.')
    } catch (error) {
      this.logger.error(
        `Error refreshing mv_cost_overtime_weekly: ${error.message}`,
      )
    }
  }

  async refreshCustomRecommendation(body: RefreshCustomRecommendationDto) {
    try {
      if (
        !body ||
        !body.orgIds ||
        !Array.isArray(body.orgIds) ||
        body.orgIds.length === 0
      ) {
        throw new Error('orgIds is required and must be a non-empty array')
      }
      const orgIds = body.orgIds
      await Promise.allSettled(
        orgIds.map((org) => this.recommendationValidator.generateMany(org)),
      )
    } catch (error) {
      this.logger.error('Error in refreshCustomRecommendation:', error)
      throw error
    }
  }

  async syncResourceLevelAnomaly(days: number, from?: Date, to?: Date, orgId?: number) {
    try {
      if (from && to) {
        this.logger.log(`Starting resource-level anomaly sync from ${from.toISOString()} to ${to.toISOString()}${orgId ? ` for orgId ${orgId}` : ''}`)
      } else {
        this.logger.log(`Starting resource-level anomaly sync for ${days} days${orgId ? ` for orgId ${orgId}` : ''}`)
      }
      const result = await this.resourceLevelAnomalyService.sync(days, from, to, orgId)
      this.logger.log(`Resource-level anomaly sync completed: ${result.message}`)
      return result
    } catch (error) {
      this.logger.error('Error in syncResourceLevelAnomaly:', error)
      throw error
    }
  }

  async syncCostOvertimeDaily(dto: SyncCostOverTimeDto) {
    const { orgIds, dateRange, providers } = dto
    const defaultDateRange = {
      from: moment.utc().startOf('month').toDate(),
      to: moment.utc().endOf('month').toDate(),
    }
    const finalDateRange = dateRange || defaultDateRange

    const fromStr = moment
      .utc(finalDateRange.from)
      .startOf('day')
      .format('YYYY-MM-DD')
    const toStr = moment
      .utc(finalDateRange.to)
      .endOf('day')
      .format('YYYY-MM-DD')

    const processAllOrgs = !orgIds || orgIds.length === 0
    const targetOrgIds = processAllOrgs ? [] : orgIds

    this.logger.log(
      `Syncing cost overtime daily for ${
        processAllOrgs
          ? 'all organizations'
          : `orgIds: ${targetOrgIds.join(', ')}`
      }, dateRange: ${fromStr} to ${toStr}${
        providers ? `, providers: ${providers.join(', ')}` : ''
      }`,
    )

    const BATCH_SIZE = 2000 // Optimized for bulk operations
    const CONCURRENT_BATCHES = 2 // Reduced to avoid connection pool exhaustion

    const providerFilter = providers?.length
      ? Prisma.sql`AND acau.provider::TEXT = ANY(${providers})`
      : Prisma.empty
    const gcpProviderFilter =
      providers?.length && !providers.includes('GCP' as CloudProvider)
        ? Prisma.sql`AND 1=0`
        : Prisma.empty
    const azureProviderFilter =
      providers?.length && !providers.includes('AZURE' as CloudProvider)
        ? Prisma.sql`AND 1=0`
        : Prisma.empty
    const costBillingProviderFilter = providers?.length
      ? Prisma.sql`AND i.provider::TEXT = ANY(${providers})`
      : Prisma.empty

    const orgIdFilter = processAllOrgs
      ? Prisma.empty
      : Prisma.sql`AND acau."orgId" = ANY(${targetOrgIds})`
    const gcpOrgIdFilter = processAllOrgs
      ? Prisma.empty
      : Prisma.sql`AND gcau."orgId" = ANY(${targetOrgIds})`
    const azureOrgIdFilter = processAllOrgs
      ? Prisma.empty
      : Prisma.sql`AND azcau."orgId" = ANY(${targetOrgIds})`
    const costBillingOrgIdFilter = processAllOrgs
      ? Prisma.empty
      : Prisma.sql`AND i."orgId" = ANY(${targetOrgIds})`

    await this.processCostOvertimeDailyInBatches({
      batchSize: BATCH_SIZE,
      concurrentBatches: CONCURRENT_BATCHES,
      dateRange: finalDateRange,
      orgIdFilter,
      gcpOrgIdFilter,
      azureOrgIdFilter,
      costBillingOrgIdFilter,
      providerFilter,
      gcpProviderFilter,
      azureProviderFilter,
      costBillingProviderFilter,
    })
    this.logger.log(
      `Successfully synced cost overtime daily for ${
        processAllOrgs
          ? 'all organizations'
          : `orgIds: ${targetOrgIds.join(', ')}`
      }, dateRange: ${fromStr} to ${toStr}`,
    )
  }

  private async processCostOvertimeDailyInBatches(params: {
    batchSize: number
    concurrentBatches: number
    dateRange: { from: Date; to: Date }
    orgIdFilter: any
    gcpOrgIdFilter: any
    azureOrgIdFilter: any
    costBillingOrgIdFilter: any
    providerFilter: any
    gcpProviderFilter: any
    azureProviderFilter: any
    costBillingProviderFilter: any
  }) {
    const {
      batchSize,
      concurrentBatches,
      dateRange,
      orgIdFilter,
      gcpOrgIdFilter,
      azureOrgIdFilter,
      costBillingOrgIdFilter,
      providerFilter,
      gcpProviderFilter,
      azureProviderFilter,
      costBillingProviderFilter,
    } = params

    const dataSources = [
      {
        name: 'AWS',
        query: Prisma.sql`
          SELECT 
            sum(line_item_unblended_cost) as cost,
            acau.line_item_currency_code as currency,
            date_trunc('day', acau.line_item_usage_start_date) as date,
            acau."orgId",
            acau.provider::TEXT as provider
          FROM cloud_provider_driver.aws_cost_and_usage acau
          WHERE date_trunc('day', acau.line_item_usage_start_date) >= ${dateRange.from}::timestamp
            AND date_trunc('day', acau.line_item_usage_start_date) <= ${dateRange.to}::timestamp
            ${orgIdFilter}
            ${providerFilter}
          GROUP BY acau.line_item_currency_code, date_trunc('day', acau.line_item_usage_start_date), acau."orgId", acau.provider
        `,
      },
      {
        name: 'GCP',
        query: Prisma.sql`
          SELECT 
            sum(gcau.cost) as cost,
            gcau.currency,
            date_trunc('day', gcau."usageStartTime") as date,
            gcau."orgId",
            'GCP'::TEXT as provider
          FROM cloud_provider_driver.gcp_cost_and_usage gcau
          WHERE date_trunc('day', gcau."usageStartTime") >= ${dateRange.from}::timestamp
            AND date_trunc('day', gcau."usageStartTime") <= ${dateRange.to}::timestamp
            ${gcpOrgIdFilter}
            ${gcpProviderFilter}
          GROUP BY gcau.currency, date_trunc('day', gcau."usageStartTime"), gcau."orgId"
        `,
      },
      {
        name: 'Azure',
        query: Prisma.sql`
          SELECT 
            sum(azcau."costInBillingCurrency") as cost,
            azcau."billingCurrencyCode" as currency,
            date_trunc('day', azcau.date) as date,
            azcau."orgId",
            'AZURE'::TEXT as provider
          FROM cloud_provider_driver.azure_cost_and_usage azcau
          WHERE date_trunc('day', azcau.date) >= ${dateRange.from}::timestamp
            AND date_trunc('day', azcau.date) <= ${dateRange.to}::timestamp
            ${azureOrgIdFilter}
            ${azureProviderFilter}
          GROUP BY azcau."billingCurrencyCode", date_trunc('day', azcau.date), azcau."orgId"
        `,
      },
      {
        name: 'CostBilling',
        query: Prisma.sql`
          SELECT 
            sum(cb.amount) as cost,
            cb."currencyUnit" as currency,
            date_trunc('day', cb.date) as date,
            i."orgId",
            i.provider::TEXT as provider
          FROM cloud_provider_driver.cost_billing cb
          LEFT JOIN cloud_provider_driver.job_info ji ON cb."jobInfoId" = ji.id
          LEFT JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
          WHERE date_trunc('day', cb.date) >= ${dateRange.from}::timestamp
            AND date_trunc('day', cb.date) <= ${dateRange.to}::timestamp
            ${costBillingOrgIdFilter}
            AND NOT EXISTS (
              SELECT 1 FROM cloud_provider_driver.integration i2
              WHERE (i2."curConfig" is not null or i2.provider = 'GCP')
                AND i2."orgId" = i."orgId"
                AND i2.provider = i.provider
            )
            ${costBillingProviderFilter}
          GROUP BY cb."currencyUnit", date_trunc('day', cb.date), i.provider, i."orgId"
        `,
      },
    ]

    for (const source of dataSources) {
      this.logger.log(`Processing ${source.name} data in batches...`)

      const data = await this.prisma.$queryRaw<
        Array<{
          cost: number
          currency: string
          date: Date
          orgId: number
          provider: string
        }>
      >(source.query)

      this.logger.log(`Found ${data.length} ${source.name} records to process`)

      if (data.length === 0) continue

      const chunks = []
      for (let i = 0; i < data.length; i += batchSize) {
        chunks.push(data.slice(i, i + batchSize))
      }

      for (let i = 0; i < chunks.length; i += concurrentBatches) {
        const concurrentChunks = chunks.slice(i, i + concurrentBatches)

        const batchPromises = concurrentChunks.map(async (chunk, index) => {
          const batchNumber = i + index + 1
          this.logger.log(
            `Processing ${source.name} batch ${batchNumber}/${chunks.length} with ${chunk.length} records`,
          )

          try {
            // Create VALUES clause for batch upsert
            const values = chunk
              .map(
                (record) =>
                  `(${record.cost}, '${
                    record.currency
                  }', '${record.date.toISOString()}', ${record.orgId}, '${
                    record.provider
                  }')`,
              )
              .join(', ')

            const bulkUpsertQuery = Prisma.sql`
              INSERT INTO cloud_provider_driver.cost_overtime_daily (cost, currency, date, "orgId", provider)
              VALUES ${Prisma.raw(values)}
              ON CONFLICT ("orgId", provider, date, currency) 
              DO UPDATE SET cost = EXCLUDED.cost
            `

            await this.prisma.$queryRaw(bulkUpsertQuery)

            this.logger.log(
              `${source.name} batch ${batchNumber}/${chunks.length} completed successfully with ${chunk.length} records`,
            )
          } catch (error) {
            this.logger.error(
              `${source.name} batch ${batchNumber} failed: ${error.message}`,
            )
            // Fallback to individual upserts for this batch
            await this.fallbackToIndividualUpserts(
              chunk,
              source.name,
              batchNumber,
            )
          }

          return { successCount: chunk.length, failCount: 0 }
        })

        await Promise.all(batchPromises)
      }
    }
  }

  private async fallbackToIndividualUpserts(
    chunk: Array<{
      cost: number
      currency: string
      date: Date
      orgId: number
      provider: string
    }>,
    sourceName: string,
    batchNumber: number,
  ) {
    this.logger.log(
      `Falling back to individual upserts for ${sourceName} batch ${batchNumber}`,
    )

    const operations = chunk.map((record) =>
      this.prisma.costOvertimeDaily.upsert({
        where: {
          orgId_provider_date_currency: {
            orgId: record.orgId,
            provider: record.provider,
            date: record.date,
            currency: record.currency,
          },
        },
        create: {
          cost: record.cost,
          currency: record.currency,
          date: record.date,
          orgId: record.orgId,
          provider: record.provider,
        },
        update: {
          cost: record.cost,
        },
      }),
    )

    const results = await Promise.allSettled(operations)
    const successCount = results.filter((r) => r.status === 'fulfilled').length
    const failCount = results.length - successCount

    this.logger.log(
      `${sourceName} batch ${batchNumber} fallback completed: ${successCount} success, ${failCount} failed`,
    )
  }

  async syncCostOvertimeWeekly(dto: SyncCostOverTimeDto) {
    const { orgIds, dateRange, providers } = dto
    const defaultDateRange = {
      from: moment.utc().startOf('month').toDate(),
      to: moment.utc().endOf('month').toDate(),
    }
    const finalDateRange = dateRange || defaultDateRange

    const weekFromStr = moment(finalDateRange.from)
      .startOf('week')
      .format('YYYY-MM-DD')
    const weekToStr = moment(finalDateRange.to)
      .endOf('week')
      .format('YYYY-MM-DD')

    const processAllOrgs = !orgIds || orgIds.length === 0
    const targetOrgIds = processAllOrgs ? [] : orgIds

    this.logger.log(
      `Syncing cost overtime weekly for ${
        processAllOrgs
          ? 'all organizations'
          : `orgIds: ${targetOrgIds.join(', ')}`
      }, week range: ${weekFromStr} to ${weekToStr}${
        providers ? `, providers: ${providers.join(', ')}` : ''
      }`,
    )

    const weekFrom = moment(finalDateRange.from).startOf('week').toDate()
    const weekTo = moment(finalDateRange.to).endOf('week').toDate()

    if (processAllOrgs) {
      const deleteQuery = providers?.length
        ? Prisma.sql`DELETE FROM cloud_provider_driver.cost_overtime_weekly WHERE date >= ${weekFrom}::timestamp AND date <= ${weekTo}::timestamp AND provider::TEXT = ANY(${providers})`
        : Prisma.sql`DELETE FROM cloud_provider_driver.cost_overtime_weekly WHERE date >= ${weekFrom}::timestamp AND date <= ${weekTo}::timestamp`

      await this.prisma.$queryRaw(deleteQuery)
    } else {
      for (const orgId of targetOrgIds) {
        const deleteQuery = providers?.length
          ? Prisma.sql`DELETE FROM cloud_provider_driver.cost_overtime_weekly WHERE date >= ${weekFrom}::timestamp AND date <= ${weekTo}::timestamp AND "orgId" = ${orgId} AND provider::TEXT = ANY(${providers})`
          : Prisma.sql`DELETE FROM cloud_provider_driver.cost_overtime_weekly WHERE date >= ${weekFrom}::timestamp AND date <= ${weekTo}::timestamp AND "orgId" = ${orgId}`

        await this.prisma.$queryRaw(deleteQuery)
      }
    }

    const providerFilter = providers?.length
      ? Prisma.sql`AND provider::TEXT = ANY(${providers})`
      : Prisma.empty

    const orgIdFilter = processAllOrgs
      ? Prisma.empty
      : Prisma.sql`AND "orgId" = ANY(${targetOrgIds})`

    const query = Prisma.sql`
      INSERT INTO cloud_provider_driver.cost_overtime_weekly (cost, currency, date, "orgId", provider)
      SELECT 
        sum(cost) as cost,
        currency,
        date_trunc('week', date) as date,
        "orgId",
        provider
      FROM cloud_provider_driver.cost_overtime_daily
      WHERE date >= ${weekFrom}::timestamp
        AND date <= ${weekTo}::timestamp
        ${orgIdFilter}
        ${providerFilter}
      GROUP BY currency, date_trunc('week', date), "orgId", provider

      ON CONFLICT ("orgId", provider, date, currency) DO UPDATE SET
        cost = EXCLUDED.cost
    `

    await this.prisma.$queryRaw(query)
    this.logger.log(
      `Successfully synced cost overtime weekly for ${
        processAllOrgs
          ? 'all organizations'
          : `orgIds: ${targetOrgIds.join(', ')}`
      }, weeks: ${weekFromStr} to ${weekToStr}`,
    )
  }

  async syncCostOvertimeMonthly(dto: SyncCostOverTimeDto) {
    const { orgIds, dateRange, providers } = dto
    const defaultDateRange = {
      from: moment.utc().startOf('month').toDate(),
      to: moment.utc().endOf('month').toDate(),
    }
    const finalDateRange = dateRange || defaultDateRange

    const monthFromStr = moment(finalDateRange.from)
      .startOf('month')
      .format('YYYY-MM-DD')
    const monthToStr = moment(finalDateRange.to)
      .endOf('month')
      .format('YYYY-MM-DD')

    const processAllOrgs = !orgIds || orgIds.length === 0
    const targetOrgIds = processAllOrgs ? [] : orgIds

    this.logger.log(
      `Syncing cost overtime monthly for ${
        processAllOrgs
          ? 'all organizations'
          : `orgIds: ${targetOrgIds.join(', ')}`
      }, month range: ${monthFromStr} to ${monthToStr}${
        providers ? `, providers: ${providers.join(', ')}` : ''
      }`,
    )

    const monthFrom = moment(finalDateRange.from).startOf('month').toDate()
    const monthTo = moment(finalDateRange.to).endOf('month').toDate()

    if (processAllOrgs) {
      const deleteQuery = providers?.length
        ? Prisma.sql`DELETE FROM cloud_provider_driver.cost_overtime_monthly WHERE date >= ${monthFrom}::timestamp AND date <= ${monthTo}::timestamp AND provider::TEXT = ANY(${providers})`
        : Prisma.sql`DELETE FROM cloud_provider_driver.cost_overtime_monthly WHERE date >= ${monthFrom}::timestamp AND date <= ${monthTo}::timestamp`

      await this.prisma.$queryRaw(deleteQuery)
    } else {
      for (const orgId of targetOrgIds) {
        const deleteQuery = providers?.length
          ? Prisma.sql`DELETE FROM cloud_provider_driver.cost_overtime_monthly WHERE date >= ${monthFrom}::timestamp AND date <= ${monthTo}::timestamp AND "orgId" = ${orgId} AND provider::TEXT = ANY(${providers})`
          : Prisma.sql`DELETE FROM cloud_provider_driver.cost_overtime_monthly WHERE date >= ${monthFrom}::timestamp AND date <= ${monthTo}::timestamp AND "orgId" = ${orgId}`

        await this.prisma.$queryRaw(deleteQuery)
      }
    }

    const providerFilter = providers?.length
      ? Prisma.sql`AND provider::TEXT = ANY(${providers})`
      : Prisma.empty

    const orgIdFilter = processAllOrgs
      ? Prisma.empty
      : Prisma.sql`AND "orgId" = ANY(${targetOrgIds})`

    const query = Prisma.sql`
      INSERT INTO cloud_provider_driver.cost_overtime_monthly (cost, currency, date, "orgId", provider)
      SELECT 
        sum(cost) as cost,
        currency,
        date_trunc('month', date) as date,
        "orgId",
        provider
      FROM cloud_provider_driver.cost_overtime_daily
      WHERE date >= ${monthFrom}::timestamp
        AND date <= ${monthTo}::timestamp
        ${orgIdFilter}
        ${providerFilter}
      GROUP BY currency, date_trunc('month', date), "orgId", provider

      ON CONFLICT ("orgId", provider, date, currency) DO UPDATE SET
        cost = EXCLUDED.cost
    `

    await this.prisma.$queryRaw(query)
    this.logger.log(
      `Successfully synced cost overtime monthly for ${
        processAllOrgs
          ? 'all organizations'
          : `orgIds: ${targetOrgIds.join(', ')}`
      }, months: ${monthFromStr} to ${monthToStr}`,
    )
  }

  /**
   * Extract date selection logic for predicted cost anomaly sync
   * Returns target date and day count for processing
   */
  private async getTargetDateForPredictedCostSync(
    orgId?: number,
    date?: string,
    days?: number,
  ): Promise<{ targetDate: Date; dayCount: number }> {
    // New behavior: start from provided date or today, and move forward N days
    const targetDate = date
      ? moment(new Date(date)).startOf('day').toDate()
      : moment().startOf('day').toDate()
    const dayCount = Number.isFinite(days) && days > 0 ? Math.floor(days) : 30
    return { targetDate, dayCount }
  }

  async syncPredictedCostAnomaly(orgId?: number, date?: string, days?: number) {
    try {
      this.logger.log(`Starting predicted cost anomaly sync (SERVICE LEVEL ONLY) - orgId: ${orgId}, date: ${date}, days: ${days}`)
      
      const { targetDate, dayCount } = await this.getTargetDateForPredictedCostSync(orgId, date, days)
      
      if (orgId) {
        // Process specific organization - go forwards from targetDate
        this.logger.log({
          describe: 'syncPredictedCostAnomaly_starting_processing',
          orgId,
          targetDate: targetDate.toISOString(),
          dayCount,
          dateRange: {
            from: moment(targetDate).format('YYYY-MM-DD'),
            to: moment(targetDate).add(dayCount - 1, 'days').format('YYYY-MM-DD'),
          },
        })
        
          // For the service-level forward run, do not depend on cost_overtime_pred_daily existence
        let processedCount = 0
        let skippedCount = 0
        for (let i = 0; i < dayCount; i++) {
          const processDate = moment(targetDate).add(i, 'days').toDate()
          try {
            await this.costDailyService.calculateServiceLevelPredictedAnomalies(orgId, processDate, 30)
            processedCount++
          } catch (error) {
            skippedCount++
            this.logger.error({
              describe: 'syncPredictedCostAnomaly_error_processing_date',
              orgId,
              date: moment(processDate).format('YYYY-MM-DD'),
              error: error?.message,
            })
          }
        }
        
        this.logger.log({
          describe: 'syncPredictedCostAnomaly_processing_complete',
          orgId,
          processedCount,
          skippedCount,
          totalAttempted: dayCount,
        })
        
        // Generate AI insights for anomalous predicted costs across the processed forward date range
        const fromDate = targetDate
        const toDate = moment(targetDate).add(dayCount - 1, 'days').toDate()
        const aiInsightsResult = await this.costDailyService.generatePredictedCostAIInsightsForDateRange(orgId, fromDate, toDate)
        
        // Populate model accuracy from MLflow data
        const modelAccuracyResult =
          await this.costDailyService.populateModelAccuracyFromMLflow(orgId)
        
        return {
          success: true,
          message: `Predicted cost anomaly sync completed for orgId: ${orgId}`,
          orgId,
          processedDays: dayCount,
          aiInsights: aiInsightsResult,
          modelAccuracy: modelAccuracyResult,
          dateRange: {
            from: moment(targetDate).format('YYYY-MM-DD'),
            to: moment(targetDate).add(dayCount - 1, 'days').format('YYYY-MM-DD')
          }
        }
      } else {
        // Process all organizations - service level only
        const fromDate = targetDate
        const activeOrgIds = await this.costDailyService.getOrgIdsActive()
        
        this.logger.log(`Processing service-level predicted anomalies for ${activeOrgIds.length} organizations`)
        
        let totalProcessed = 0
        let totalSkipped = 0
        
        for (let dayOffset = 0; dayOffset < dayCount; dayOffset++) {
          const processDate = moment(targetDate).add(dayOffset, 'days').toDate()
          await Promise.all(
            activeOrgIds.map(async (activeOrgId) => {
              try {
                await this.costDailyService.calculateServiceLevelPredictedAnomalies(activeOrgId, processDate, 30)
                totalProcessed++
              } catch (error) {
                totalSkipped++
                this.logger.error(`Failed to process service-level anomalies for org ${activeOrgId} on ${moment(processDate).format('YYYY-MM-DD')}:`, error)
              }
            })
          )
        }
        
        this.logger.log(`Service-level processing complete - processed: ${totalProcessed}, skipped: ${totalSkipped}`)
        
        // Generate AI insights for all organizations
        let totalAiInsights = { processed: 0, succeeded: 0, failed: 0 }
        
        for (const activeOrgId of activeOrgIds) {
          try {
            const aiResult = await this.costDailyService.generatePredictedCostAIInsights(activeOrgId, dayCount)
            totalAiInsights.processed += aiResult.processed
            totalAiInsights.succeeded += aiResult.succeeded
            totalAiInsights.failed += aiResult.failed
          } catch (error) {
            this.logger.warn(`Failed to generate AI insights for org ${activeOrgId}:`, error)
          }
        }
        
        // Populate model accuracy from MLflow data (once for all orgs)
        const modelAccuracyResult = await this.costDailyService.populateModelAccuracyFromMLflow()
        
        return {
          success: true,
          message: 'Predicted cost anomaly sync completed for all organizations (service level only)',
          processedDays: dayCount,
          aiInsights: totalAiInsights,
          modelAccuracy: modelAccuracyResult,
          dateRange: {
            from: moment(fromDate).format('YYYY-MM-DD'),
            to: moment(targetDate).add(dayCount - 1, 'days').format('YYYY-MM-DD')
          }
        }
      }
    } catch (error) {
      this.logger.error('Error in syncPredictedCostAnomaly:', error)
      throw error
    }
  }

  /**
   * Sync predicted cost anomalies for tenant level only
   * Only processes cost_daily_by_tenant_pred table
   * Does NOT process service-level tables or generate AI insights
   */
  async syncPredictedCostAnomalyTenant(orgId?: number, date?: string, days?: number) {
    try {
      this.logger.log(`Starting tenant predicted cost anomaly sync - orgId: ${orgId}, date: ${date}, days: ${days}`)
      
      const { targetDate, dayCount } = await this.getTargetDateForPredictedCostSync(orgId, date, days)
      const today = moment().startOf('day').toDate()
      
      if (orgId) {
        // Process specific organization - go forwards from targetDate
        this.logger.log({
          describe: 'syncPredictedCostAnomalyTenant_starting_processing',
          orgId,
          targetDate: targetDate.toISOString(),
          dayCount,
          dateRange: {
            from: moment(targetDate).format('YYYY-MM-DD'),
            to: moment(targetDate).add(dayCount - 1, 'days').format('YYYY-MM-DD'),
          },
        })
        
        let processedCount = 0
        let skippedCount = 0
        for (let i = 0; i < dayCount; i++) {
          const processDate = moment(targetDate).add(i, 'days').toDate()
          // For predicted costs, we allow future dates (they have predicted data)
          // The calculateAveragePredictedCostByTenant will skip if no source data exists (returns early)
          try {
            // Only process tenant-level predicted anomalies (not service-level)
            // Check if we have source data before processing
            const dateStr = moment(processDate).format('YYYY-MM-DD')
            const hasSourceData = await this.prisma.$queryRaw<Array<{ count: number }>>`
              SELECT COUNT(*)::int AS count
              FROM cloud_provider_driver.cost_overtime_pred_daily
              WHERE "orgId" = ${orgId}
                AND date::date = ${dateStr}::date
            `
            
            if (hasSourceData && hasSourceData[0] && hasSourceData[0].count > 0) {
              await this.costDailyService.calculateAveragePredictedCostByTenant(orgId, processDate, undefined, false)
              processedCount++
            } else {
              skippedCount++
              this.logger.debug({
                describe: 'syncPredictedCostAnomalyTenant_no_source_data',
                orgId,
                date: dateStr,
              })
            }
          } catch (error) {
            skippedCount++
            this.logger.error({
              describe: 'syncPredictedCostAnomalyTenant_error_processing_date',
              orgId,
              date: moment(processDate).format('YYYY-MM-DD'),
              error: error?.message,
            })
          }
        }
        
        this.logger.log({
          describe: 'syncPredictedCostAnomalyTenant_processing_complete',
          orgId,
          processedCount,
          skippedCount,
          totalAttempted: dayCount,
        })
        
        return {
          success: true,
          message: `Tenant predicted cost anomaly sync completed for orgId: ${orgId}`,
          orgId,
          processedDays: dayCount,
          processedCount,
          skippedCount,
          dateRange: {
            from: moment(targetDate).format('YYYY-MM-DD'),
            to: moment(targetDate).add(dayCount - 1, 'days').format('YYYY-MM-DD')
          }
        }
      } else {
        // Process all organizations - tenant level only
        const fromDate = moment(targetDate).toDate()
        const activeOrgIds = await this.costDailyService.getOrgIdsActive()
        
        this.logger.log(`Processing tenant-level predicted anomalies for ${activeOrgIds.length} organizations`)
        
        let totalProcessed = 0
        let totalSkipped = 0
        
        for (let dayOffset = 0; dayOffset < dayCount; dayOffset++) {
          const processDate = moment(targetDate).add(dayOffset, 'days').toDate()
          // For predicted costs, we allow future dates (they have predicted data)
          // The calculateAveragePredictedCostByTenant will skip if no source data exists
          
          await Promise.all(
            activeOrgIds.map(async (activeOrgId) => {
              try {
                await this.costDailyService.calculateAveragePredictedCostByTenant(activeOrgId, processDate, undefined, false)
                totalProcessed++
              } catch (error) {
                totalSkipped++
                this.logger.error(`Failed to process tenant-level anomalies for org ${activeOrgId} on ${moment(processDate).format('YYYY-MM-DD')}:`, error)
              }
            })
          )
        }
        
        this.logger.log(`Tenant-level processing complete - processed: ${totalProcessed}, skipped: ${totalSkipped}`)
        
        return {
          success: true,
          message: 'Tenant predicted cost anomaly sync completed for all organizations',
          processedDays: dayCount,
          processedCount: totalProcessed,
          skippedCount: totalSkipped,
          dateRange: {
            from: moment(fromDate).format('YYYY-MM-DD'),
            to: moment(targetDate).add(dayCount - 1, 'days').format('YYYY-MM-DD')
          }
        }
      }
    } catch (error) {
      this.logger.error('Error in syncPredictedCostAnomalyTenant:', error)
      throw error
    }
  }

  async syncCostDaily(orgId?: number, date?: string, days?: number) {
    try {
      this.logger.log(`Starting cost daily sync - orgId: ${orgId}, date: ${date}, days: ${days}`)
      
      let targetDate: Date
      let dayCount: number
      
      const today = moment().startOf('day').toDate()
      const yesterday = moment().subtract(1, 'day').startOf('day').toDate()
      
      if (date) {
        // Use provided date as the end date
        targetDate = moment(new Date(date)).startOf('day').toDate()
        dayCount = Number.isFinite(days) && days > 0 ? Math.floor(days) : 1
      } else {
        // No date provided - sync last 30 days from yesterday (since today might not have complete data)
        targetDate = yesterday
        dayCount = Number.isFinite(days) && days > 0 ? Math.floor(days) : 30
      }
      
      // Ensure we never process future dates
      if (targetDate > today) {
        targetDate = yesterday
        this.logger.warn(`Target date was in the future, adjusted to yesterday: ${moment(yesterday).format('YYYY-MM-DD')}`)
      }
      
      if (orgId) {
        // Process specific organization - go backwards from targetDate
        for (let i = 0; i < dayCount; i++) {
          const processDate = moment(targetDate).subtract(i, 'days').toDate()
          // Skip if date is in the future
          if (processDate > today) {
            continue
          }
          await this.costDailyService.calculateAverageCostByTenant(orgId, processDate)
        }
        
        const fromDate = moment(targetDate).subtract(dayCount - 1, 'days').toDate()
        
        const result = {
          success: true,
          message: `Cost daily sync completed for orgId: ${orgId}`,
          orgId,
          processedDays: dayCount,
          dateRange: {
            from: moment(fromDate).format('YYYY-MM-DD'),
            to: moment(targetDate).format('YYYY-MM-DD')
          }
        }

        // Check for anomalies and send notification
        await this.sendAnomalyNotification(orgId, fromDate, targetDate)

        return result
      } else {
        // Process all organizations
        const fromDate = moment(targetDate).subtract(dayCount - 1, 'days').toDate()
        await this.costDailyService.calculateAverageCostByIntegrationWithARange(fromDate, targetDate)
        
        const result = {
          success: true,
          message: 'Cost daily sync completed for all organizations',
          processedDays: dayCount,
          dateRange: {
            from: moment(fromDate).format('YYYY-MM-DD'),
            to: moment(targetDate).format('YYYY-MM-DD')
          }
        }

        // Check for anomalies and send notification (for all orgs)
        await this.sendAnomalyNotification(undefined, fromDate, targetDate)

        return result
      }
    } catch (error) {
      this.logger.error('Error in syncCostDaily:', error)
      throw error
    }
  }

  /**
   * Check for anomalies and send notification to RabbitMQ
   */
  private async sendAnomalyNotification(
    orgId?: number,
    fromDate?: Date,
    toDate?: Date,
  ): Promise<void> {
    try {
      // Build WHERE clause
      let whereClause = 'WHERE cdt."isAnomaly" = true'

      if (orgId) {
        whereClause += ` AND cdt."orgId" = ${orgId}`
      }

      if (fromDate && toDate) {
        const fromDateStr = fromDate.toISOString().split('T')[0]
        const toDateStr = toDate.toISOString().split('T')[0]
        whereClause += ` AND cdt.date >= '${fromDateStr}'::date AND cdt.date <= '${toDateStr}'::date`
      }

      // Query anomalies
      const query = `
        SELECT 
          cdt."orgId",
          cdt.date::date AS date,
          cdt."actualCostInUsd",
          cdt."averageInUsd",
          (cdt."actualCostInUsd" - COALESCE(cdt."averageInUsd", 0)) AS "impactCost"
        FROM cloud_provider_driver.cost_daily_by_tenant cdt
        ${whereClause}
        ORDER BY cdt."orgId", cdt.date DESC
      `

      const anomalies = await this.prisma.$queryRawUnsafe<
        Array<{
          orgId: number
          date: Date
          actualCostInUsd: number
          averageInUsd: number
          impactCost: number
        }>
      >(query)

      if (anomalies.length === 0) {
        this.logger.log('No anomalies found. No notification sent.')
        return
      }

      this.logger.log(
        `Found ${anomalies.length} anomaly/anomalies. Sending notification to RabbitMQ...`,
      )

      // Group by orgId
      const anomaliesByOrg = anomalies.reduce((acc, anomaly) => {
        if (!acc[anomaly.orgId]) {
          acc[anomaly.orgId] = []
        }
        acc[anomaly.orgId].push(anomaly)
        return acc
      }, {} as Record<number, typeof anomalies>)

      // Send notification for each organization
      for (const [orgIdStr, orgAnomalies] of Object.entries(anomaliesByOrg)) {
        const orgIdNum = parseInt(orgIdStr, 10)

        // Get organization slugId for URL construction
        const slugId = await this.getOrganizationSlugId(orgIdNum)

        if (!slugId) {
          this.logger.warn(
            `No slugId found for orgId: ${orgIdNum}. Skipping notification.`,
          )
          continue
        }

        // Get tenant admin emails for this organization
        const tenantAdmins = await this.getTenantAdminEmails(orgIdNum)

        if (tenantAdmins.length === 0) {
          this.logger.warn(
            `No tenant admins found for orgId: ${orgIdNum}. Skipping notification.`,
          )
          continue
        }

        // Calculate summary
        const totalAnomalies = orgAnomalies.length
        const totalImpactCost = orgAnomalies.reduce(
          (sum, a) => sum + (Number(a.impactCost) || 0),
          0,
        )
        const dates = orgAnomalies.map((a) => a.date.toISOString().split('T')[0])
        const dateRange = {
          from: dates.sort()[0],
          to: dates.sort().reverse()[0],
        }

        // Determine anomaly type (positive or negative)
        const hasPositiveAnomaly = orgAnomalies.some((a) => Number(a.impactCost) > 0)
        const hasNegativeAnomaly = orgAnomalies.some((a) => Number(a.impactCost) < 0)
        let anomalyType = 'Cost Anomaly'
        if (hasPositiveAnomaly && hasNegativeAnomaly) {
          anomalyType = 'Mixed Cost Anomalies'
        } else if (hasPositiveAnomaly) {
          anomalyType = 'Cost Increase Anomaly'
        } else if (hasNegativeAnomaly) {
          anomalyType = 'Cost Decrease Anomaly'
        }

        // Build subject
        const subject = `${anomalyType} Alert: ${totalAnomalies} Anomal${totalAnomalies > 1 ? 'ies' : 'y'} Detected`

        // Format anomalies for payload (similar to pendingPolicies structure)
        const formattedAnomalies = orgAnomalies.map((anomaly, index) => {
          const impactCost = Number(anomaly.impactCost) || 0
          const impactPercent =
            Number(anomaly.averageInUsd) > 0
              ? Math.round((Math.abs(impactCost) / Number(anomaly.averageInUsd)) * 100 * 100) / 100
              : 0
          const isPositive = impactCost > 0

          return {
            name: `${isPositive ? 'Cost Increase' : 'Cost Decrease'} - ${moment(anomaly.date).format('YYYY-MM-DD')}`,
            environment: `Organization ID: ${orgIdNum}`,
            requestedBy: 'System',
            requestedAt: moment(anomaly.date).format('YYYY-MM-DD HH:mm UTC'),
            summary: `${isPositive ? 'Cost increased' : 'Cost decreased'} by $${Math.abs(impactCost).toFixed(2)} (${impactPercent}%) from baseline of $${Number(anomaly.averageInUsd).toFixed(2)}. Actual cost: $${Number(anomaly.actualCostInUsd).toFixed(2)}.`,
            approvalUrl: `https://${slugId}.cloudverse.ai/spend/cost-anomalies?orgId=${orgIdNum}&date=${moment(anomaly.date).format('YYYY-MM-DD')}`,
          }
        })

        // Build message payload in the required format
        const messagePayload = {
          pattern: 'notification.sendMail',
          data: {
            subject: subject,
            recipients: tenantAdmins.map((admin) => admin.email),
            template: 'ANOMALY_ALERT',
            payload: {
              recipientName: 'Admin',
              title: `${totalAnomalies} Cost Anomal${totalAnomalies > 1 ? 'ies' : 'y'} Detected`,
              anomalies: formattedAnomalies,
              additionalIssues: [], // Empty for now, can be populated if needed
              viewAllAnomaliesUrl: `https://${slugId}.cloudverse.ai/spend/all-anomalies?mode=topservice`,
            },
          },
        }

        const eventData: IEventPublish = {
          exchange: process.env.RABBITMQ_ALARM_NOTIFICATION_EXCHANGE || process.env.RABBITMQ_ALARM_EXCHANGE || 'alarm-trigger-exchange-test',
          routingKey: '', // Empty routing key (matches the binding in RabbitMQ)
          message: messagePayload,
        }

        await this.queueService.publishEvent(eventData)

        this.logger.log(
          `✅ Anomaly notification sent to RabbitMQ for orgId: ${orgIdNum}, Total anomalies: ${totalAnomalies}, Recipients: ${tenantAdmins.length}`,
        )
      }
    } catch (error) {
      this.logger.error('Failed to send anomaly notification:', error)
      // Don't throw - we don't want to break the sync if notification fails
    }
  }

  /**
   * Get tenant admin emails for an organization
   */
  private async getTenantAdminEmails(orgId: number): Promise<
    Array<{
      id: number
      email: string
      firstName: string | null
      lastName: string | null
    }>
  > {
    try {
      const query = `
        SELECT 
          u.id,
          u.email,
          u."firstName",
          u."lastName"
        FROM platform_iam."User" u
        JOIN platform_iam."_RealmRoleToUser" rru ON u.id = rru."B"
        JOIN platform_iam."RealmRole" rr ON rru."A" = rr.id
        WHERE u."organizationId" = ${orgId}
          AND rr.name = 'Tenant Admin'
          AND u."isDeleted" = false
          AND u.email IS NOT NULL
          AND u.email != ''
      `

      const admins = await this.prisma.$queryRawUnsafe<
        Array<{
          id: number
          email: string
          firstName: string | null
          lastName: string | null
        }>
      >(query)

      return admins || []
    } catch (error) {
      this.logger.error(`Failed to get tenant admin emails for orgId ${orgId}:`, error)
      return []
    }
  }

  /**
   * Get organization slugId for URL construction
   */
  private async getOrganizationSlugId(orgId: number): Promise<string | null> {
    try {
      // First check if organization exists at all
      const orgCheckQuery = `
        SELECT id, "slugId", "isDeleted"
        FROM platform_iam."Organization"
        WHERE id = ${orgId}
        LIMIT 1
      `
      const orgCheck = await this.prisma.$queryRawUnsafe<
        Array<{ id: number; slugId: string | null; isDeleted: boolean }>
      >(orgCheckQuery)

      if (orgCheck.length === 0) {
        return null
      }

      const org = orgCheck[0]

      if (org.isDeleted) {
        return null
      }

      if (!org.slugId || org.slugId.trim() === '') {
        return null
      }

      return org.slugId
    } catch (error) {
      this.logger.error(`Failed to get slugId for orgId ${orgId}:`, error)
      return null
    }
  }

  async syncCostDailyByAccount(startDate?: string, endDate?: string) {
    try {
      // Determine date window: default last 4 days inclusive [today-3, today]
      const start = startDate
        ? moment.utc(startDate).startOf('day')
        : moment.utc().startOf('day').subtract(3, 'days')
  
      const end = endDate
        ? moment.utc(endDate).startOf('day')
        : moment.utc().startOf('day')
  
      let cur = start.clone()
      let processed = 0
  
      while (cur.isSameOrBefore(end)) {
        const dayStr = cur.format('YYYY-MM-DD')
  
        const upsertQuery = Prisma.sql`
          WITH daily AS (
            SELECT
              ji."integrationId" AS "integrationId",
              i.provider::text AS provider,
              cb."date"::date AS date,
              COALESCE(SUM(cb."amount"), 0) AS "actualCost",
              COALESCE(SUM(cb."amountInUsd"), 0) AS "actualCostInUsd",
              COALESCE(MAX(cb."currencyUnit"), 'USD') AS "currencyUnit"
            FROM cloud_provider_driver.cost_billing cb
            JOIN cloud_provider_driver.job_info ji
              ON cb."jobInfoId" = ji.id
            JOIN cloud_provider_driver.integration i
              ON ji."integrationId" = i.id
            WHERE cb."date"::date = ${dayStr}::date
              AND i."isDeleted" = FALSE
            GROUP BY
              ji."integrationId",
              i.provider::text,
              cb."date"::date
          )
          INSERT INTO cloud_provider_driver.cost_daily_by_account (
            "integrationId",
            "date",
            "provider",
            "actualCost",
            "actualCostInUsd",
            "currencyUnit",
            "createdAt",
            "updatedAt"
          )
          SELECT
            d."integrationId",
            d.date,
            d.provider,
            d."actualCost",
            d."actualCostInUsd",
            d."currencyUnit",
            NOW(),
            NOW()
          FROM daily d
          ON CONFLICT ("integrationId", "date") DO UPDATE
          SET
            "provider" = EXCLUDED."provider",
            "actualCost" = EXCLUDED."actualCost",
            "actualCostInUsd" = EXCLUDED."actualCostInUsd",
            "currencyUnit" = EXCLUDED."currencyUnit",
            "updatedAt" = NOW();
        `
  
        await this.prisma.$executeRaw(upsertQuery)
        processed += 1
        cur = cur.add(1, 'day')
      }
  
      return {
        message: 'done',
        processedDays: processed,
        dateRange: {
          from: start.format('YYYY-MM-DD'),
          to: end.format('YYYY-MM-DD'),
        },
      }
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync Cost Daily By Account: ${error.message} stack: ${error.stack}`,
      )
      throw error
    }
  }
  
}
