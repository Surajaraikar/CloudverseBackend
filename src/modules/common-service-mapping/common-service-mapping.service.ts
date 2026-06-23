import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  CloudProvider,
  CommonServiceAllocationMode,
  PerspectiveType,
  Prisma,
  PrismaPromise,
} from '@prisma/client'
import moment from 'moment'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { PlatformIAMUtils, PrismaUtils, RedisCacheUtils, Time } from '@utils'
import { ScopeFilterType } from '@common/types/scope-filter'
import ProductUtils from '@utils/product.utils'
import {
  CACHE_COMMON_SERVICE_ASSET_LIST,
  CACHE_KEY_COMMON_SERVICE_NO_OF_ASSET,
  CACHE_MARKETPLACE_AWS,
  CACHE_SERVICES_AWS,
} from '@common/constants/redis-cache-key.constants'

import { BatchPayload } from '@common/interfaces/batch-payload.interface'
import { ProductTypeEnum } from '@common/enums/product-type.enum'
import { PrismaService } from '@modules/prisma/prisma.service'
import {
  CommonServiceExtras,
  CommonServiceMappingCreateManyDto,
} from '@modules/common-service-mapping/dto/common-service-mapping-create-many-dto'
import { CommonServicesPerspectiveCardEntity } from './entities/common-services-perspective-card.entity'
import { TopCommonServiceSpendAndSavingDto } from './dto/common-services-perspective-card.dto'
import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostDailyService } from '@modules/cloud-cost/cost-daily/cost-daily.service'
import { ICommonServiceMappingNoOfAssets } from '@common/interfaces/common-service-mark-shared-resource.interface'
import { RecommendationsService } from '@modules/recommendations/recommendations.service'
import { ProductDashboardDetailEntity } from '@modules/product-mapping/entities/product-dashboard-detail.entity'
import { DateRange } from '@common/entities/date-range.entity'
import { PaginatedProductMapping } from '@modules/product-mapping/entities/paginated-product-mapping.entity'
import { FindManyCommonServiceMappingDto } from './dto/find-many-common-service-mapping.dto'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import { ContainerType } from '@common/enums/container.enum'
import { CloudResourcesService } from '@modules/cloud-resources/cloud-resources.service'
import { RedisCacheService } from '../redis-cache/redis-cache.service'
import {
  CommonServicesByPerspectiveArgs,
  ResourceDataSharing,
} from './dto/common-services-by-perspective-arg.dto'
import { CommonServicesListByPerspective } from './entities/common-service-list-by-perspective.entity'
import { PerspectiveUpdateByCostShare } from './entities/perspective-update-by-cost-share.entity'
import { ProductCommonServiceMappingEntity } from '@modules/product-mapping/entities/product-common-service-mapping.entity'
import { ProductAssetType } from '@generated/prisma-nestjs-graphql/prisma/product-asset-type.enum'

import { CommonServicesSpendOverTimeArgs } from './dto/common-service-spend-over-time.dto'
import { CommonServicesSpendAnalysisArgs } from './dto/common-service-spend-analysis.dto'
import { CommonServiceSpendAnalysisEntity } from './entities/common-service-spend-analysis.entity'
import { ProductSpendOverTimeEntity } from '@modules/product-mapping/entities/product-spend-over-time.entity'
import { CommonServiceSpendAndSavingDto } from './dto/common-service-spend-and-saving.dto'
import { SnapshotCommonServiceService } from '@modules/snapshot-common-service/snapshot-common-service.service'
import { CommonServiceDashboardDetailDto } from './dto/common-service-dashboard-detail.dto'
import { AddCommonServiceType } from '@common/enums/add-common-service.enum'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { ProductCostQueryInput } from '@modules/product-mapping/entities/product-costs-query-input.entity'
import DateUtil from '@utils/date.util'
import { PerspectiveCost } from '@modules/product-mapping/entities/asset-cost.entity'
import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { UNTAGGED_VALUE } from '@common/constants/resource-data.constant'
import { ScopeOperatorEnum } from '@common/enums/scope-operator.enum'
import {
  CostExplorerClient,
  GetCostAndUsageCommand,
  GetCostAndUsageCommandInput,
  GetCostAndUsageCommandOutput,
  ResultByTime,
} from '@aws-sdk/client-cost-explorer'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { ServicesNameEntity } from './entities/services-name.entity'
import { MarketPlaceEntity } from './entities/marketplace.entity'
import isEmpty from 'lodash/isEmpty'
import {
  CommonServiceServicesListEntity,
  ServicesCostObj,
} from './entities/common-service-services-list.entity'
import { DURATION } from '@common/constants/time.constant'
import { CustomProductMappingEntity } from '@modules/product-mapping/entities/custom-product-mapping.entity'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import { ProductAssetOrderBy } from '@modules/product-mapping/dto/find-many-product-asset.dto'
import CommonServiceUtils from '@utils/common-service.utils'

import { FindManyCsAssetDto } from './dto/find-many-product-asset-dto'
import {
  CsAssetEntity,
  PaginatedCsAssetEntity,
} from './entities/cs-mapping-asset.entity'

@Injectable()
export class CommonServiceMappingService {
  private readonly COST_MAX_MONTH_WINDOW_SIZE = 6

  constructor(
    private readonly prisma: PrismaService,
    private readonly costDailyService: CostDailyService,
    private readonly recommendationsService: RecommendationsService,
    private readonly cloudResourcesService: CloudResourcesService,
    private readonly redisCacheService: RedisCacheService,
    private readonly snapshotCommonServiceService: SnapshotCommonServiceService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
  ) {}

  private logger = new Logger(CommonServiceMappingService.name)
  // Default date range is current month
  // from today to end of month
  private defaultPredictionDateRange: DateRange = {
    from: moment().utc().startOf('day').toDate(),
    to: moment().utc().endOf('month').toDate(),
  }

  async getResourceDataByRule(orgId: number, rules: ScopeFilterType[]) {
    let isIncludeUntagQuery = undefined

    let convertedScopeFilter: ScopeFilterType[] = []

    if (rules?.length > 0) {
      convertedScopeFilter = await Promise.all(
        rules?.map(async (filter) => {
          if (
            filter.type === ScopeTypeEnum.TAG &&
            (filter.values as number[]).includes(UNTAGGED_VALUE)
          ) {
            isIncludeUntagQuery = { operator: filter.operator }
          }
          if (filter.type === ScopeTypeEnum.ACCOUNT_TAG) {
            const accountTagResult =
              await this.prisma.accountTagMapping.findMany({
                select: {
                  integrationId: true,
                },
                where: {
                  tagId: {
                    in: filter.values as number[],
                  },
                },
              })
            const integrationIds = accountTagResult
              .map((tag) => tag.integrationId)
              .filter((value, index, self) => self.indexOf(value) === index)

            return {
              ...filter,
              values: integrationIds,
            }
          }
          return filter
        }),
      )
    }

    let where: any

    if (isIncludeUntagQuery) {
      const taggedResourceIds =
        (await this.cloudResourcesService.getUserTaggedResourcesIds(orgId)) ||
        []

      where = {
        AND: [
          {
            isDeleted: false,
            jobInfo: {
              is: {
                integration: {
                  orgId,
                  ...VALID_INTEGRATION_WHERE,
                },
              },
            },
          },
          isIncludeUntagQuery.operator === ScopeOperatorEnum.IS
            ? {
                OR: [
                  {
                    id: {
                      notIn: taggedResourceIds,
                    },
                  },
                  ...PrismaUtils.buildOnlyTagFilterQuery(convertedScopeFilter),
                ],
              }
            : {
                // excludeAssets = tagged Assets
                // if Operator = IS_NOT, then find tagged Assets
                AND: [
                  {
                    id: {
                      in: taggedResourceIds,
                    },
                  },
                  ...PrismaUtils.buildOnlyTagFilterQuery(convertedScopeFilter),
                ],
              },
          ...(await PrismaUtils.buildScopeFilterQuery(
            convertedScopeFilter,
            orgId,
            this.prisma,
            true,
          )),
        ],
      }
    } else {
      where = {
        AND: [
          {
            isDeleted: { equals: false },
            jobInfo: {
              is: {
                integration: {
                  orgId,
                  ...VALID_INTEGRATION_WHERE,
                },
              },
            },
          },
          ...(await PrismaUtils.buildScopeFilterQuery(
            convertedScopeFilter,
            orgId,
            this.prisma,
          )),
        ],
      }
    }

    const select = {
      id: true,
      productMapping: {
        select: {
          resourceDataId: true,
          percentValue: true,
        },
      },
    }

    const resourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where,
        select,
      })

    return resourceData.map((item: any) => ({
      ...item,
      resourceDataId: item.id,
      assetType: ProductAssetType.AUTO_RULE,
      availablePercent: 0,
      percentValue: 100,
    }))
  }

  async getCommonServiceSpendAndSavingsOvertime(
    orgId: number,
    dto: CommonServiceSpendAndSavingDto,
  ): Promise<ProductSpendOverTimeEntity> {
    const { commonServiceId, frequency, startDate, endDate } = dto
    const period: DateRange = { from: startDate, to: endDate }

    const query = this.getCostsQuery(orgId, {
      ids: [commonServiceId],
      period,
      groupBy: frequency,
    })

    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)

    const results: ProductSpendOverTimeEntity = {
      id: commonServiceId,
      spendOverTime: costs.map((cost) => ({
        value: cost.onDemandCost,
        date: cost.date,
        potentialSaving: cost.potentialSavings,
      })),
    }

    return results
  }

  async getCommonServiceCostByProductId(
    orgId: number,
    productId: number,
    dateRange: DateRange,
  ): Promise<number> {
    const costQuery = Prisma.sql`
      SELECT
        cdbcs."actualCostInUsd" * pcsm."percentValue" / 100 as cost
      FROM
      cloud_provider_driver.product_common_service_mapping pcsm
      JOIN
      cloud_provider_driver.cost_daily_by_common_service cdbcs
      ON
        cdbcs."commonServiceId" = pcsm."commonServiceId"
      WHERE
        pcsm."productId" = ${productId}
        AND pcsm."orgId" = ${orgId}
        AND cdbcs.date >= ${dateRange.from}
        AND cdbcs.date < ${dateRange.to}
    `

    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRaw<{ cost: number }[]>(costQuery)
      .catch((e) => {
        throw new InternalServerErrorException(
          e,
          ErrorMessage.DATABASE_QUERY_ERROR,
        )
      })

    return costs.reduce((sum, cost) => sum + cost.cost, 0)
  }

  getPodsByRules(orgId: number, rules: ScopeFilterType[]) {
    const query: Prisma.ContainerPodFindManyArgs = {
      where: {
        isDeleted: false,
        AND: PrismaUtils.buildScopeFilterQueryForContainer(rules, orgId),
      },
      select: {
        id: true,
      },
    }

    return this.prisma.containerPod.findMany(query)
  }

  getNamespacesByRules(orgId: number, rules: ScopeFilterType[]) {
    return this.prisma.containerNamespace.findMany({
      where: {
        isDeleted: false,
        AND: PrismaUtils.buildScopeFilterQueryForContainer(rules, orgId),
      },
      select: {
        id: true,
      },
    })
  }

  /**
   * The function `getCommonServiceForecastCost` calculates the forecasted cost for a common service by
   * summing the actual cost from the beginning of the month until yesterday and the prediction cost for
   * a given date range.
   * @param {number} commonServiceId - The `commonServiceId` parameter is the unique identifier of a
   * common service. It is used to identify the specific common service for which you want to retrieve
   * the forecast cost.
   * @param {DateRange} dateRange - The `dateRange` parameter is an optional parameter that specifies the
   * range of dates for which you want to calculate the forecast cost. It is of type `DateRange`, which
   * is an object with two properties: `from` and `to`. The `from` property represents the start date of
   * the
   * @returns The function `getCommonServiceForecastCost` returns a promise that resolves to a number.
   */
  async getCommonServiceForecastCost(
    commonServiceId: number,
    dateRange: DateRange = this.defaultPredictionDateRange,
  ): Promise<number> {
    const { from, to } = dateRange
    const firstDayOfThisMonth = moment().utc().startOf('month').toDate()
    const yesterday = moment().utc().subtract(1, 'day').toDate()

    // get month to yesterday cost of common service
    const monthToYesterdayCost =
      await this.prisma.costDailyByCommonService.aggregate({
        _sum: {
          actualCostInUsd: true,
        },
        where: {
          commonServiceId,
          date: {
            gte: firstDayOfThisMonth,
            lte: yesterday,
          },
        },
      })

    // get the prediction value of all the assets exist in common service (currently)
    const predictionCost = await this.prisma.costPredictionDaily.aggregate({
      _sum: {
        amountInUsd: true,
      },
      where: {
        date: {
          gte: from,
          lte: to,
        },
        resourceData: {
          isDeleted: false,
          commonServiceMapping: {
            some: {
              commonServiceId,
            },
          },
        },
      },
    })

    return (
      monthToYesterdayCost._sum.actualCostInUsd +
      predictionCost._sum.amountInUsd
    )
  }

  async updateMany(
    orgId: number,
    dto: CommonServiceMappingCreateManyDto,
  ): Promise<{ count: number }> {
    const {
      commonServiceId,
      commonServiceName,
      type,
      rules,
      accountIds,
      extras,
    } = dto

    const existingCommonServiceMappings =
      await this.prisma.commonServiceMapping.findMany({
        where: {
          isDeleted: false,
          commonServiceId,
          orgId,
        },
        select: {
          resourceDataId: true,
          commonServiceId: true,
          id: true,
        },
      })

    let existingCount = existingCommonServiceMappings.length

    if (type === ProductTypeEnum.MANUAL) {
      try {
        await this.prisma.$transaction(async (tx) => {
          await tx.commonServiceMapping.deleteMany({
            where: {
              commonServiceId,
            },
          })

          await tx.costDailyByCommonService.deleteMany({
            where: {
              orgId,
              commonServiceId,
            },
          })
        })
      } catch (error) {
        throw new InternalServerErrorException(
          error,
          'Failed to delete old service mapping',
        )
      }

      await this.createCostDailyForManualCs(orgId, commonServiceId, extras)

      return { count: 0 }
    }

    if (type === ProductTypeEnum.RULE) {
      const resourceDataPromise = this.getResourceDataByRule(orgId, rules)
      const podsPromise = this.getPodsByRules(orgId, rules)
      const namespacesPromise = this.getNamespacesByRules(orgId, rules)

      const [resourceData, podsData, namespacesData] = await Promise.all([
        resourceDataPromise,
        podsPromise,
        namespacesPromise,
      ])

      // remove pod mappings and namespace mappings
      await Promise.all([
        this.prisma.commonServicePodMapping.deleteMany({
          where: {
            commonServiceId,
            orgId,
          },
        }),
        this.prisma.commonServiceNamespaceMapping.deleteMany({
          where: {
            commonServiceId,
            orgId,
          },
        }),
        this.prisma.commonServiceMapping.deleteMany({
          where: {
            commonServiceId,
            orgId,
          },
        }),
      ])

      const createManyPodMappings: Prisma.CommonServicePodMappingCreateManyInput[] =
        podsData.map((pod) => ({
          orgId,
          commonServiceName,
          commonServiceId,
          podId: pod.id,
        }))

      const createManyNamespaceMappings: Prisma.CommonServiceNamespaceMappingCreateManyInput[] =
        namespacesData.map((ns) => ({
          orgId,
          commonServiceName,
          commonServiceId,
          namespaceId: ns.id,
        }))

      const createManyResourceMappings: Prisma.CommonServiceMappingCreateManyInput[] =
        resourceData.map((rid) => ({
          commonServiceName,
          commonServiceId,
          orgId,
          resourceDataId: rid.id,
        }))

      // create common service mapping
      const { count } = await this.insertMany(
        createManyResourceMappings,
        createManyPodMappings,
        createManyNamespaceMappings,
      )

      existingCount = count
    } else if (type === ProductTypeEnum.ACCOUNT) {
      // By Account = Rule Is Account but not allocate percent
      const convertedToByRules = [
        {
          type: ScopeTypeEnum.ACCOUNT,
          operator: ScopeOperatorEnum.IS,
          values: accountIds,
        },
      ]

      const resourceDataPromise = this.getResourceDataByRule(
        orgId,
        convertedToByRules,
      )
      const podsPromise = this.getPodsByRules(orgId, convertedToByRules)
      const namespacesPromise = this.getNamespacesByRules(
        orgId,
        convertedToByRules,
      )

      const [resourceData, podsData, namespacesData] = await Promise.all([
        resourceDataPromise,
        podsPromise,
        namespacesPromise,
      ])

      // remove pod mappings and namespace mappings
      await Promise.all([
        this.prisma.commonServicePodMapping.deleteMany({
          where: {
            commonServiceId,
            orgId,
          },
        }),
        this.prisma.commonServiceNamespaceMapping.deleteMany({
          where: {
            commonServiceId,
            orgId,
          },
        }),
        this.prisma.commonServiceMapping.deleteMany({
          where: {
            commonServiceId,
            orgId,
          },
        }),
      ])

      const createManyPodMappings: Prisma.CommonServicePodMappingCreateManyInput[] =
        podsData.map((pod) => ({
          orgId,
          commonServiceName,
          commonServiceId,
          podId: pod.id,
        }))

      const createManyNamespaceMappings: Prisma.CommonServiceNamespaceMappingCreateManyInput[] =
        namespacesData.map((ns) => ({
          orgId,
          commonServiceName,
          commonServiceId,
          namespaceId: ns.id,
        }))

      const createManyResourceMappings: Prisma.CommonServiceMappingCreateManyInput[] =
        resourceData.map((rid) => ({
          commonServiceName,
          commonServiceId,
          orgId,
          resourceDataId: rid.id,
        }))

      // create common service mapping
      const { count } = await this.insertMany(
        createManyResourceMappings,
        createManyPodMappings,
        createManyNamespaceMappings,
      )

      existingCount = count
    } else if (type === ProductTypeEnum.SERVICE) {
      // By Account = Rule Is Account but not allocate percent

      // remove pod mappings and namespace mappings
      await Promise.all([
        this.prisma.commonServicePodMapping.deleteMany({
          where: {
            commonServiceId,
            orgId,
          },
        }),
        this.prisma.commonServiceNamespaceMapping.deleteMany({
          where: {
            commonServiceId,
            orgId,
          },
        }),
        this.prisma.commonServiceMapping.deleteMany({
          where: {
            commonServiceId,
            orgId,
          },
        }),
      ])
      this.snapshotCommonServiceService
        .syncServicesCommonServiceDailyCost(orgId, true, [commonServiceId])
        .catch((err) => {
          this.logger.error(err)
        })

      existingCount = 0
    }

    // Update
    try {
      await this.prisma.commonServiceMapping.updateMany({
        where: {
          commonServiceId,
        },
        data: { commonServiceName },
      })
    } catch (e) {
      this.logger.error(
        `Update product mapping failed commonServiceId: ${commonServiceId}`,
        e,
      )
    }

    // Clear cache after update product mapping to get new data
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_KEY_COMMON_SERVICE_NO_OF_ASSET,
      orgId,
      commonServiceId,
    )
    this.redisCacheService.del(cacheKey).catch((e) => {
      this.logger.warn(
        `Remove cache Common Service No Of Asset By commonServiceId: ${commonServiceId} ${e}`,
      )
    })

    return {
      count: existingCount,
    }
  }

  async deleteAll(
    orgId: number,
    commonServiceId: number,
  ): Promise<BatchPayload> {
    try {
      const baseWhere = {
        where: {
          commonServiceId,
          orgId,
        },
      }

      // remove pod mappings and namespace mappings and cost daily also
      const [podMapping, nsMapping, rdMapping] = await Promise.all([
        this.prisma.commonServicePodMapping.deleteMany(baseWhere),
        this.prisma.commonServiceNamespaceMapping.deleteMany(baseWhere),
        this.prisma.commonServiceMapping.deleteMany(baseWhere),
        this.prisma.costDailyByCommonService.deleteMany(baseWhere),
        this.prisma.productCommonServiceMapping.deleteMany(baseWhere),
        this.prisma.snapshotCommonService.deleteMany(baseWhere),
        this.prisma.snapshotCommonServicePod.deleteMany(baseWhere),
        this.prisma.snapshotCommonServiceNamespace.deleteMany(baseWhere),
      ])

      return {
        count: podMapping.count + nsMapping.count + rdMapping.count,
      }
    } catch (e) {
      throw new InternalServerErrorException(
        ErrorMessage.DATABASE_QUERY_ERROR,
        e,
      )
    }
  }

  async getResourceDataByCommonServiceId(
    orgId: number,
    dto: FindManyCommonServiceMappingDto,
    cloudIds?: string[],
  ) {
    const { commonServiceId, fromDate, toDate } = dto

    if (fromDate && toDate && !cloudIds?.length) {
      return []
    }

    const resourceData = (
      await this.prisma.commonServiceMapping.findMany({
        where: {
          resourceData: {
            isDeleted: false,
            cloudId: cloudIds?.length ? { in: cloudIds } : undefined,
          },
          orgId,
          commonServiceId,
          isDeleted: false,
        },
        select: {
          resourceData: {
            select: {
              createdAt: true,
              id: true,
              name: true,
              cloudId: true,
              zoneId: true,
              regionId: true,
              region: {
                select: {
                  name: true,
                  city: true,
                },
              },
              resourceState: true,
              jobInfo: {
                select: {
                  integration: {
                    select: {
                      name: true,
                      provider: true,
                    },
                  },
                  resourceType: {
                    select: {
                      name: true,
                      label: true,
                    },
                  },
                },
              },
            },
          },
        },
      })
    ).map((r) => r.resourceData)

    const startOfMonth = moment.utc().startOf('month').toDate()
    const today = moment.utc().startOf('day').toDate()

    const cost = await this.prisma.costMonthly.groupBy({
      by: ['cloudId'],
      where: {
        cloudId: cloudIds?.length
          ? { in: cloudIds, mode: 'insensitive' }
          : undefined,
        jobInfo: {
          isDeleted: false,
          integration: { orgId, isDeleted: false },
        },
        date: {
          gte: startOfMonth,
          lt: today,
        },
      },
      _sum: { amountInUsd: true },
    })
    const cloudIdMapCost = cost.reduce(
      (result, current) => ({
        ...result,
        [current.cloudId.toLowerCase()]: current._sum.amountInUsd,
      }),
      {},
    )

    return resourceData.map((item) => ({
      ...item,
      accruedCost: cloudIdMapCost[item.cloudId.toLowerCase()],
    }))
  }

  async getContainersByCommonServiceId(
    orgId: number,
    commonServiceId: number,
    type: ContainerType,
  ) {
    const mappingQuery:
      | Prisma.CommonServicePodMappingFindManyArgs
      | Prisma.CommonServiceNamespaceMappingFindManyArgs = {
      where: {
        isDeleted: false,
        commonServiceId,
        [type.toLowerCase()]: {
          isDeleted: false,
          labelMapping: {
            some: {
              tag: {
                isDeleted: false,
                orgId,
              },
            },
          },
        },
      },
      include: {
        [type.toLowerCase()]: true,
      },
    }

    let data = []

    switch (type) {
      case ContainerType.POD: {
        data = await this.prisma.commonServicePodMapping.findMany(
          mappingQuery as Prisma.CommonServicePodMappingFindManyArgs,
        )

        break
      }
      case ContainerType.NAMESPACE: {
        data = await this.prisma.commonServiceNamespaceMapping.findMany(
          mappingQuery as Prisma.CommonServiceNamespaceMappingFindManyArgs,
        )

        break
      }
      default:
        return []
    }

    return data.map((container) => ({
      ...container[type.toLowerCase()],
      category: type,
      percentValue: container.percentValue,
      assetType: container.assetType,
    }))
  }

  async getSubAssetByCommonServiceId(
    orgId: number,
    dto: FindManyCommonServiceMappingDto,
    cloudIds?: string[],
  ) {
    const resourceData = await this.getResourceDataByCommonServiceId(
      orgId,
      dto,
      cloudIds,
    )

    const podsPromise = this.getContainersByCommonServiceId(
      orgId,
      dto.commonServiceId,
      ContainerType.POD,
    )

    const namespacesPromise = this.getContainersByCommonServiceId(
      orgId,
      dto.commonServiceId,
      ContainerType.NAMESPACE,
    )

    const [pods, namespaces] = await Promise.all([
      podsPromise,
      namespacesPromise,
    ])

    let [formatedPods, formatedNamespaces] = await Promise.all([
      this.cloudResourcesService.formatContainer(
        orgId,
        pods,
        ContainerType.POD,
      ),
      this.cloudResourcesService.formatContainer(
        orgId,
        namespaces,
        ContainerType.NAMESPACE,
      ),
    ])

    formatedNamespaces = formatedNamespaces.map((namespace) => {
      return {
        ...namespace,
        provider: namespace.jobInfo?.integration?.provider,
        account: namespace.jobInfo?.integration?.name,
        resourceType: ContainerType.NAMESPACE,
      }
    })

    formatedPods = formatedPods.map((pod) => {
      return {
        ...pod,
        provider: pod.jobInfo?.integration?.provider,
        account: pod.jobInfo?.integration?.name,
        resourceType: ContainerType.POD,
      }
    })

    const formatedResourceData = resourceData.map((resource) => {
      const { jobInfo } = resource

      return {
        ...resource,
        provider: jobInfo?.integration?.provider,
        account: jobInfo?.integration?.name,
        resourceType: jobInfo?.resourceType.label,
      }
    })

    return { formatedPods, formatedNamespaces, formatedResourceData }
  }

  async findCSMappingDefaultPagination(
    orgId: number,
    dto: FindManyCsAssetDto,
  ): Promise<PaginatedCsAssetEntity> {
    try {
      const { csId, take, skip, order, period, filter } = dto

      const { paginationQuery, orderQuery, filterQuery } =
        PaginationUtils.buildRawPaginationQuery<
          ProductAssetOrderBy,
          Record<string, string>
        >({
          skip,
          take,
          order,
          filter: filter ? { 'rd.name': filter.name } : null,
        })

      const paginationQueryRaw =
        PrismaUtils.converPrismaSQLToQueryRaw(paginationQuery)
      const orderQueryRaw = PrismaUtils.converPrismaSQLToQueryRaw(orderQuery)
      const filterQueryRaw = PrismaUtils.converPrismaSQLToQueryRaw(filterQuery)

      const fromDate = period.from.toISOString()
      const toDate = period.to.toISOString()
      const assetQuery = `
      SELECT
        rd.id,
        rd."name",
        rdi.provider,
        rc.label,
        rdi.name,
        lower(max(rd."cloudId")),
        rdi.id,
        CASE
          WHEN rd."regionId" IS NULL
            THEN NULL
          ELSE
            CONCAT(rm.name, ' - ', rm.city)
        END AS region,
        rd."resourceState"
      FROM
        cloud_provider_driver.common_service_mapping csm
      JOIN cloud_provider_driver.resource_data rd ON
        csm."resourceDataId" = rd.id
      JOIN cloud_provider_driver.job_info rdji ON
        rdji.id = rd."jobInfoId"
      JOIN cloud_provider_driver.integration rdi ON
        rdi.id = rdji."integrationId"
      LEFT JOIN cloud_provider_driver.resource_type rt ON
        rdji."resourceTypeId" = rt.id
      LEFT JOIN cloud_provider_driver.resource_category rc ON
        rt."categoryId" = rc.id
      LEFT JOIN
                cloud_provider_driver.region_mapping rm
              ON
        rm."regionId" = rd."regionId"
      WHERE
        ${filterQueryRaw}
        AND csm."commonServiceId"  = ${csId}
        AND rdi."isDeleted" = FALSE
        AND csm."isDeleted" = FALSE
        AND rdi."orgId" = ${orgId}
        AND rd."isDeleted" = FALSE
      GROUP BY
        rd.id,
        rdi.id,
        rc.id,
        rm.name,
        rm.city
        `

      const costQuery = `
        SELECT
          max(cd."amountInUsd") AS "trueCost",
          max(cd."amountInUsd") AS "onDemandCost",
          lower(cd."cloudId") AS cid,
          cdi.id,
          cd."startDate"
        FROM
          cloud_provider_driver.cost_daily cd
        LEFT JOIN cloud_provider_driver.job_info cdji ON
          cdji.id = cd."jobInfoId"
        LEFT JOIN cloud_provider_driver.integration cdi ON
          cdi.id = cdji."integrationId"
        WHERE
          TRUE
          AND cd."startDate" >= '${fromDate}'
          AND cd."startDate" < '${toDate}'
          AND cdi."orgId" = ${orgId}
          AND cdi."isDeleted" = FALSE
        GROUP BY
          cid,
          cdi.id,
          cd."startDate"
        `

      const csAssetQuery = `
          WITH
          asset (
            id,
            name,
            provider,
            category,
            account,
            cid,
            iid,
            region,
            "resourceState"
          ) AS (${assetQuery}),
          cost (
            "trueCost",
            "onDemandCost",
            cid,
            iid,
            date
          ) as (${costQuery})
          SELECT
            a.id,
            a.name,
            a.provider,
            a.category,
            a.account,
            a.cid,
            a.iid,
            a.region,
            COALESCE (sum(c."trueCost"),0) AS "trueCost",
            COALESCE (sum(c."onDemandCost"),0) AS "onDemandCost",
            a."resourceState"
          FROM
            asset a
            LEFT JOIN COST c ON
            c.cid = a.cid
            AND c.iid = a.iid
          GROUP BY a.id,
            a.name,
            a.provider,
            a.category,
            a.account,
            a.cid,
            a.iid,
            a.region,
            a."resourceState"
        ${orderQueryRaw}
        ${paginationQueryRaw}
        `

      const countQuery = assetQuery

      const assetNodes: any = await this.prisma
        .connectSlaveDB()
        .$queryRawUnsafe(csAssetQuery)

      const assetsNodesWithTag = await Promise.all(
        assetNodes.map(async (asset) => {
          const tags = await this.prisma.tagMapping.findMany({
            where: {
              resourceDataId: asset.id,
            },
            select: {
              tag: {
                select: {
                  id: true,
                  key: true,
                  value: true,
                },
              },
            },
          })
          const transformedTags = tags.map((tag) => {
            return {
              id: tag.tag.id,
              key: tag.tag.key,
              value: tag.tag.value,
            }
          })
          return {
            ...asset,
            tags: transformedTags,
          }
        }),
      )
      const csAssets = PaginationUtils.buildRawPaginated<CsAssetEntity>(
        this.prisma,
        assetsNodesWithTag,
        countQuery,
        skip,
        take,
      )

      return csAssets
    } catch (e) {
      throw new InternalServerErrorException(
        ErrorMessage.DATABASE_QUERY_ERROR,
        e,
      )
    }
  }
  async findAllByDefaultPagination(
    orgId: number,
    dto: FindManyCommonServiceMappingDto,
  ): Promise<PaginatedProductMapping> {
    try {
      const cacheKey = RedisCacheUtils.buildKey(
        CACHE_COMMON_SERVICE_ASSET_LIST,
        orgId,
        JSON.stringify(dto),
      )

      const cachedResult = await this.redisCacheService.get(cacheKey)

      if (cachedResult) {
        return cachedResult
      }

      const {
        commonServiceId,
        skip,
        take,
        fromDate,
        toDate,
        customOrderBy: order,
      } = dto

      const { orderQuery, paginationQuery } =
        PaginationUtils.buildRawPaginationQuery<
          ProductAssetOrderBy,
          Record<string, string>
        >({
          skip,
          take,
          order,
        })

      const rawPaginationQuery =
        PrismaUtils.converPrismaSQLToQueryRaw(paginationQuery)

      const rawOrderQuery = PrismaUtils.converPrismaSQLToQueryRaw(orderQuery)
      const fromDateStr = fromDate.toISOString()
      const toDateStr = toDate.toISOString()

      /* NOTE: due to resource_data and cost_daily do not have direct relationship, so we need to use aggregate(max) function to
          percentValue, trueCost, onDemandCost, savingsApplied, usageQuantity... to avoid duplicated asset
      */
      const allAssetsQuery = `
      SELECT
        rd.id,
        rd."name",
        max(rdi.provider) AS provider,
        max(rc.label) AS "resourceType",
        '${ProductAssetType.DEDICATED}' AS "assetType",
        max(rdi.name) AS account,
        lower(rd."cloudId") AS cid,
        max(rdi.id) AS "integrationId",
        rd."regionId",
        CASE
          WHEN rd."regionId" IS NULL THEN '-'
          ELSE CONCAT(max(rm.name), ' - ', max(rm.city))
        END AS region,
        rd."resourceState",
        rd."zoneId",
        max(scs.date) AS date
    FROM
        cloud_provider_driver.snapshot_common_service scs
        LEFT JOIN cloud_provider_driver.resource_data rd ON scs."resourceDataId" = rd.id
        LEFT JOIN cloud_provider_driver.job_info rdji ON rdji.id = rd."jobInfoId"
        LEFT JOIN cloud_provider_driver.integration rdi ON rdi.id = rdji."integrationId"
        LEFT JOIN cloud_provider_driver.resource_type rt ON rdji."resourceTypeId" = rt.id
        LEFT JOIN cloud_provider_driver.resource_category rc ON rt."categoryId" = rc.id
        LEFT JOIN cloud_provider_driver.region_mapping rm ON rm."regionId" = rd."regionId"
      WHERE
        scs."commonServiceId" = ${commonServiceId}
        AND rdi."isDeleted" = FALSE
        AND scs."isDeleted" = FALSE
        AND scs."date" >= '${fromDateStr}'
        AND scs."date" < '${toDateStr}'
        AND rdi."orgId" = ${orgId}
      GROUP BY
        rd.id
    `

      const totalAssetCount = await this.prisma
        .connectSlaveDB()
        .$queryRawUnsafe<{ count: number }[]>(
          `SELECT COUNT(*) FROM (${allAssetsQuery}) AS t`,
        )

      const assetOrders = [
        'name',
        'provider',
        'region',
        'zone',
        'resourceType',
        'resourceState',
        'createdAt',
        'resourceCreatedTime',
      ]

      let paginatedAssetsQuery = `
        ${allAssetsQuery},
        scs.date
      `

      const orderKeys = Object.keys(order)

      const requireManualOrder = orderKeys.some(
        (key) => !assetOrders.includes(key),
      )

      let assets: CustomProductMappingEntity[] = []

      if (!requireManualOrder) {
        paginatedAssetsQuery = `
          ${allAssetsQuery}
          ${rawOrderQuery}
          ${rawPaginationQuery}
        `
      }

      assets = await this.prisma
        .connectSlaveDB()
        .$queryRawUnsafe<CustomProductMappingEntity[]>(paginatedAssetsQuery)

      if (!assets.length) {
        return {
          nodes: [],
          totalCount: 0,
          pageInfo: {
            currentPage: 1,
            hasNextPage: false,
            hasPrevPage: false,
            nodeCount: 0,
          },
        }
      }

      const cloudIds = Array.from(
        new Set(assets.map((asset) => `'${asset.cid}'`)),
      )

      /* NOTE: currently, only support for usageUnit Hrs, need update for other usageUnits
       */
      const costQuery = (filter: string) => `
        SELECT
          max(cd."amountInUsd") AS "accruedCost",
          lower(cd."cloudId") AS cid,
          cd."startDate"
        FROM cloud_provider_driver.cost_daily cd
          LEFT JOIN cloud_provider_driver.job_info cdji ON cdji.id = cd."jobInfoId"
          LEFT JOIN cloud_provider_driver.integration cdi ON cdi.id = cdji."integrationId"
        WHERE
          cdi."orgId" = ${orgId}
          ${filter}
          AND cd."startDate" >= '${fromDateStr}'
          AND cd."startDate" < '${toDateStr}'
          AND cdi."isDeleted" = FALSE
        GROUP BY
          cid,
          cd."startDate"
      `

      const cloudIdFilterQuery = `AND lower(cd."cloudId") IN (${cloudIds.join(
        ',',
      )})`

      const costs = await this.prisma
        .connectSlaveDB()
        .$queryRawUnsafe<CustomProductMappingEntity[]>(
          costQuery(cloudIdFilterQuery),
        )

      costs.sort((a, b) => b.accruedCost - a.accruedCost)

      assets.forEach((asset) => {
        const cost = costs.find(
          (c) =>
            c.cid === asset.cid &&
            moment.utc(c.startDate).isSame(asset.date, 'day'),
        )

        asset.accruedCost = cost?.accruedCost ?? 0
      })

      const cids = Array.from(new Set(assets.map((asset) => asset.cid)))

      const formattedAssets = cids.map(
        (cloudId): CustomProductMappingEntity => {
          const groupedAssets = assets.filter((asset) => asset.cid === cloudId)
          let accruedCost = 0

          groupedAssets.forEach((asset) => {
            accruedCost += asset.accruedCost
          })

          return {
            id: groupedAssets[0]?.id,
            percentValue: groupedAssets[0]?.percentValue,
            name: groupedAssets[0]?.name,
            provider: groupedAssets[0]?.provider,
            account: groupedAssets[0]?.account,
            region: groupedAssets[0]?.region,
            assetType: groupedAssets[0]?.assetType,
            resourceState: groupedAssets[0]?.resourceState,
            accruedCost,
            regionId: groupedAssets[0]?.regionId,
            zoneId: groupedAssets[0]?.zoneId,
            resourceType: groupedAssets[0]?.resourceType,
          }
        },
      )

      if (requireManualOrder) {
        PaginationUtils.buildManualOrder<CustomProductMappingEntity>(
          formattedAssets,
          order as Record<string, SortOrder>,
        )
      }

      const results =
        PaginationUtils.buildManualPaginated<CustomProductMappingEntity>(
          formattedAssets,
          skip,
          take,
          Number(totalAssetCount[0]?.count ?? 0),
          !requireManualOrder,
        )

      this.redisCacheService.set(cacheKey, results).catch((e) => {
        this.logger.error(e)
      })

      return results
    } catch (err) {
      this.logger.error(err)
    }
  }

  private async getNoOfAssetById(
    orgId: number,
    commonServiceId: number,
  ): Promise<{ dedicated: number }> {
    const baseWhere = {
      where: {
        orgId,
        isDeleted: false,
        commonServiceId,
      },
    }

    const assetCountPromise = this.prisma.commonServiceMapping.count(baseWhere)
    const podCountPromise = this.prisma.commonServicePodMapping.count(baseWhere)

    const namespaceCountPromise =
      this.prisma.commonServiceNamespaceMapping.count(baseWhere)

    const [assetCount, podCount, namespaceCount] = await Promise.all([
      assetCountPromise,
      podCountPromise,
      namespaceCountPromise,
    ])

    return {
      dedicated: assetCount + podCount + namespaceCount,
    }
  }

  async getCommonServiceDashboardDetail(
    user: CurrentUserInterface,
    args: CommonServiceDashboardDetailDto,
  ): Promise<ProductDashboardDetailEntity> {
    const { orgId } = user
    const { commonServiceId, fromDate, toDate } = args

    const currentPeriod: DateRange = {
      from: fromDate,
      to: toDate,
    }

    const prevPeriod = DateUtil.getPrevDateRange(currentPeriod)

    const currentCostPromise = this.sumSavingsCost(orgId, {
      ids: [commonServiceId],
      period: currentPeriod,
    })

    const prevCostPromise = this.sumSavingsCost(orgId, {
      ids: [commonServiceId],
      period: prevPeriod,
    })

    const [currentCost, prevCost] = await Promise.all([
      currentCostPromise,
      prevCostPromise,
    ])

    const forecastCurrentMonth = await this.getCommonServiceForecastCost(
      commonServiceId,
    )

    return {
      trueCost: {
        totalOfLastMonthPrediction: 0,
        totalOfCurrent: currentCost.trueCost,
        totalOfLastMonth: prevCost.trueCost,
        totalOfCurrentPrediction: forecastCurrentMonth,
        totalOfSaving: currentCost.potentialSavings,
        currencyUnit: CurrencyUnit.USD,
      },
      onDemandCost: {
        totalOfLastMonthPrediction: 0,
        totalOfCurrent: currentCost.onDemandCost,
        totalOfLastMonth: prevCost.onDemandCost,
        totalOfCurrentPrediction: forecastCurrentMonth,
        totalOfSaving: currentCost.potentialSavings,
        currencyUnit: CurrencyUnit.USD,
      },
    }
  }

  async getNoOfAssets(user: CurrentUserInterface, commonServiceIds: number[]) {
    const { orgId } = user
    const results: ICommonServiceMappingNoOfAssets[] = await Promise.all(
      commonServiceIds.map(async (commonServiceId: number) => {
        const noOfAssetsPromise = this.getNoOfAssetById(orgId, commonServiceId)

        const commonServiceDetailsPromise =
          this.getCommonServiceDashboardDetail(user, { commonServiceId })

        const recommendationsSummaryPromise =
          this.recommendationsService.getCommonServiceRecommendationsSummary(
            orgId,
            commonServiceId,
          )

        const [noOfAssets, commonServiceDetails, recommendationsSummary] =
          await Promise.all([
            noOfAssetsPromise,
            commonServiceDetailsPromise,
            recommendationsSummaryPromise,
          ])

        return {
          id: commonServiceId,
          noOfAssets,
          health: ProductUtils.getProductHealthStatus(
            commonServiceDetails.asset,
          ),
          cost: {
            currencyUnit: CurrencyUnit.USD,
            value: commonServiceDetails?.trueCost?.totalOfCurrent || 0,
          },
          potentialSavings: recommendationsSummary.potentialSavings,
        }
      }),
    )

    return {
      data: results,
    }
  }

  async insertMany(
    createManyResourceMappings: Prisma.CommonServiceMappingCreateManyInput[],
    createManyPodMappings?: Prisma.CommonServicePodMappingCreateManyInput[],
    createManyNamespaceMappings?: Prisma.CommonServiceNamespaceMappingCreateManyInput[],
  ): Promise<BatchPayload> {
    const promises: Promise<BatchPayload>[] = [
      this.prisma.commonServiceMapping.createMany({
        data: createManyResourceMappings,
        skipDuplicates: true,
      }),
    ]

    if (createManyPodMappings) {
      promises.push(
        this.prisma.commonServicePodMapping.createMany({
          data: createManyPodMappings,
          skipDuplicates: true,
        }),
      )
    }

    if (createManyNamespaceMappings) {
      promises.push(
        this.prisma.commonServiceNamespaceMapping.createMany({
          data: createManyNamespaceMappings,
          skipDuplicates: true,
        }),
      )
    }

    const res = await Promise.all(promises)

    return { count: res.reduce((c, i) => c + i.count, 0) }
  }

  async createCostDailyForManualCs(
    orgId: number,
    commonServiceId: number,
    extras: CommonServiceExtras,
  ): Promise<void> {
    if (!extras) {
      throw new BadRequestException('Missing extras data')
    }

    const { startDate, monthlyAmount } = extras
    let { endDate, plans } = extras

    if (!endDate) {
      endDate = moment.utc().add(1, 'year').toDate()
    }

    if (!plans?.length) {
      plans = []
      const currentMoment = moment.utc(startDate).startOf('month')

      while (currentMoment.isSameOrBefore(moment(endDate), 'ms')) {
        plans.push({
          date: currentMoment.toDate(),
          amount: monthlyAmount,
        })

        currentMoment.add(1, 'month')
      }
    }

    await this.prisma.costDailyByCommonService.createMany({
      data: plans.map((plan) => ({
        date: plan.date,
        actualCostInUsd: plan.amount,
        restCost: plan.amount,
        onDemandCostInUsd: plan.amount,
        actualCost: plan.amount,
        orgId,
        commonServiceId,
      })),
    })
  }

  async createMany(
    orgId: number,
    input: CommonServiceMappingCreateManyDto,
  ): Promise<{ count: number }> {
    try {
      const {
        commonServiceId,
        commonServiceName,
        type,
        rules,
        accountIds,
        extras,
      } = input
      let { resourceDataIds } = input
      let pods = []
      let namespaces = []

      if (type === ProductTypeEnum.MANUAL) {
        await this.createCostDailyForManualCs(orgId, commonServiceId, extras)
        return { count: 0 }
      }

      if (type === ProductTypeEnum.RULE) {
        const resourceDataPromise = this.getResourceDataByRule(orgId, rules)

        const podsPromise = this.getPodsByRules(orgId, rules)

        const namespacesPromise = this.getNamespacesByRules(orgId, rules)

        const promises = await Promise.all([
          resourceDataPromise,
          podsPromise,
          namespacesPromise,
        ])

        resourceDataIds = promises[0].map((rd: { id: number }) => rd.id)
        pods = promises[1]
        namespaces = promises[2]
      } else if (type === ProductTypeEnum.ACCOUNT) {
        // By Account = Rule Is Account but not allocate percent
        const convertedToByRules = [
          {
            type: ScopeTypeEnum.ACCOUNT,
            operator: ScopeOperatorEnum.IS,
            values: accountIds,
          },
        ]
        const resourceDataPromise = this.getResourceDataByRule(
          orgId,
          convertedToByRules,
        )

        const podsPromise = this.getPodsByRules(orgId, convertedToByRules)

        const namespacesPromise = this.getNamespacesByRules(
          orgId,
          convertedToByRules,
        )

        const promises = await Promise.all([
          resourceDataPromise,
          podsPromise,
          namespacesPromise,
        ])

        resourceDataIds = promises[0].map((rd: { id: number }) => rd.id)
        pods = promises[1]
        namespaces = promises[2]
      } else if (type === ProductTypeEnum.SERVICE) {
        this.snapshotCommonServiceService
          .syncServicesCommonServiceDailyCost(orgId, true, [commonServiceId])
          .catch((err) => {
            this.logger.error(err)
          })

        return { count: 0 }
      } else if (type === ProductTypeEnum.UNALLOCATED) {
        resourceDataIds = await CommonServiceUtils.getAwsUnallocatedResourceIds(
          orgId,
          this.prisma,
          this.logger,
        )

        const createManyResourceMappings: Prisma.CommonServiceMappingCreateManyInput[] =
          resourceDataIds?.map((id: number) => ({
            commonServiceName,
            commonServiceId,
            orgId,
            resourceDataId: id,
          }))

        this.snapshotCommonServiceService
          .createManyUnAllocatedCost(orgId, true)
          .catch((err) =>
            this.logger.error(`Error unallocated cost:>> ${err}`, err?.stack),
          )

        return {
          count: (await this.insertMany(createManyResourceMappings)).count,
        }
      }
      // create product mapping
      const createManyResourceMappings: Prisma.CommonServiceMappingCreateManyInput[] =
        resourceDataIds?.map((id: number) => ({
          commonServiceName,
          commonServiceId,
          orgId,
          resourceDataId: id,
        }))

      const createManyPodMappings: Prisma.CommonServicePodMappingCreateManyInput[] =
        pods.map((pod) => ({
          orgId,
          commonServiceName,
          commonServiceId,
          podId: pod.id,
        }))

      const createManyNamespaceMappings: Prisma.CommonServiceNamespaceMappingCreateManyInput[] =
        namespaces.map((ns) => ({
          orgId,
          commonServiceName,
          commonServiceId,
          namespaceId: ns.id,
        }))

      const count = (
        await this.insertMany(
          createManyResourceMappings,
          createManyPodMappings,
          createManyNamespaceMappings,
        )
      ).count

      // async common service job
      this.snapshotCommonServiceService
        .syncCommonServiceDailyCost(orgId, true, [commonServiceId])
        .catch((err) => {
          this.logger.error(err)
        })

      return { count }
    } catch (err) {
      throw new InternalServerErrorException(err.message)
    }
  }

  async getTopCommonServicesBySpendAndSaving(
    orgId: number,
    args: TopCommonServiceSpendAndSavingDto,
  ): Promise<CommonServicesPerspectiveCardEntity[]> {
    const { numberOfNodes, fromDate, toDate } = args

    const mtdPeriod = Time.getCurrentMtd()

    const period: DateRange =
      fromDate && toDate ? { from: fromDate, to: toDate } : mtdPeriod

    const query = this.getCostsQuery(orgId, {
      period,
      limit: numberOfNodes,
    })

    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)

    const results = costs.map(
      (cost): CommonServicesPerspectiveCardEntity => ({
        id: cost.id,
        name: cost.name,
        spend: cost.onDemandCost,
        potentialSaving: cost.potentialSavings,
        currencyUnit: CurrencyUnit.USD,
      }),
    )

    return results
  }

  getNumberOfCommonServicesPoolsCreated(orgId: number): Promise<number> {
    return PlatformIAMUtils.getNumberOfCommonServicesPoolsCreated(orgId)
  }

  reAllocationProductCommonService(
    commonServiceId: number,
    productMappings: { productId: number; commonServiceId: number }[],
    productCostMap: Map<number, number>,
  ): PrismaPromise<unknown>[] {
    const totalCost = productMappings.reduce((sum, item) => {
      const productCost = productCostMap.get(item.productId)
      return sum + (productCost || 0)
    }, 0)

    if (totalCost === 0) {
      const percentValue = 100 / productMappings.length

      const updatePromises = productMappings.map(
        (productMapping): PrismaPromise<unknown> => {
          const { productId } = productMapping

          return this.prisma.productCommonServiceMapping.update({
            where: {
              commonServiceId_productId: {
                productId,
                commonServiceId,
              },
            },
            data: {
              percentValue,
            },
          })
        },
      )

      return updatePromises
    }

    const updateQueries = productMappings.map(
      (productMapping): PrismaPromise<unknown> => {
        const { productId } = productMapping
        const percentValue = (productCostMap.get(productId) / totalCost) * 100

        return this.prisma.productCommonServiceMapping.update({
          where: {
            commonServiceId_productId: {
              productId,
              commonServiceId,
            },
          },
          data: {
            percentValue,
          },
        })
      },
    )

    return updateQueries
  }

  async reAllocateCommonServiceMappings(
    orgId: number,
    commonServiceIds: number[],
    perspectiveType: PerspectiveType = PerspectiveType.PRODUCT,
  ): Promise<any[]> {
    const relatedProductMappings =
      await this.prisma.productCommonServiceMapping.findMany({
        where: {
          orgId,
          commonServiceId: {
            in: commonServiceIds,
          },
          perspectiveType,
          type: CommonServiceAllocationMode.COST_SHARE,
        },
        select: {
          productId: true,
          commonServiceId: true,
        },
      })

    let productIds = relatedProductMappings.map(
      (relatedProductMapping) => relatedProductMapping.productId,
    )

    productIds = Array.from(new Set(productIds).values())

    const productCostMap = new Map<number, number>()

    const mtdRange = {
      from: moment.utc().startOf('month').toDate(),
      to: moment.utc().endOf('day').toDate(),
    }

    await Promise.all(
      productIds.map(async (perspectiveId) => {
        const cost = await this.costDailyService.aggregateCostByProduct(
          orgId,
          perspectiveId,
          mtdRange,
        )

        productCostMap.set(perspectiveId, cost)
      }),
    )

    const updateQueries: PrismaPromise<unknown>[] = []

    commonServiceIds.map((commonServiceId) => {
      const subUpdateQueries = this.reAllocationProductCommonService(
        commonServiceId,
        relatedProductMappings.filter(
          (pm) => pm.commonServiceId === commonServiceId,
        ),
        productCostMap,
      )
      updateQueries.push(...subUpdateQueries)
    })

    return this.prisma.connectMasterDB().$transaction(updateQueries)
  }

  public async calculateProductCommonServiceAllocation(
    orgId: number,
    totalCostNewProduct: number,
    args: CommonServicesByPerspectiveArgs,
  ): Promise<{
    [key: number]: PerspectiveUpdateByCostShare
  }> {
    const { perspectiveType, perspectiveId, onlySelected } = args
    const startOfMonth = moment.utc().startOf('month').toDate()
    const today = moment.utc().startOf('day').toDate()
    let activeProductIds = []

    try {
      activeProductIds = await PlatformIAMUtils.getActiveProductIds(
        orgId,
        perspectiveType,
      )
    } catch (err) {
      this.logger.warn(
        `Error while getting active product ids: ${err}, stack: ${err.stack}`,
      )
    }

    // Get all common service ids and map with cost
    let commonServiceIds = []

    try {
      let commonIds = undefined
      if (onlySelected) {
        const perspectiveCommons =
          await this.prisma.productCommonServiceMapping.findMany({
            where: {
              perspectiveType,
              orgId,
              productId: perspectiveId,
              isDeleted: false,
            },
          })
        commonIds = perspectiveCommons.map((item) => {
          return item.commonServiceId
        })
      }

      commonServiceIds = await PlatformIAMUtils.getActiveCommonServices(
        orgId,
        commonIds,
      )
    } catch (err) {
      this.logger.warn(
        `Error while getting active common services: ${err}, stack: ${err.stack}`,
      )
    }

    this.logger.log(`CommonServiceIds: ${JSON.stringify(commonServiceIds)}`)
    const commonServiceMappingIds = {}

    await Promise.all(
      commonServiceIds.map(async (item) => {
        const commonServiceId = item.id

        const productCommonServiceMappingIds =
          await this.prisma.productCommonServiceMapping.findMany({
            where: {
              commonServiceId,
              productId: {
                in: activeProductIds,
              },
              type: CommonServiceAllocationMode.COST_SHARE,
            },
            select: {
              productId: true,
              commonServiceId: true,
            },
          })

        this.logger.log(
          `productCommonServiceMappingIds: ${JSON.stringify(
            productCommonServiceMappingIds,
          )}`,
        )

        // Calculate cost of all products (included the cost of the new product - totalCost)
        let totalProductsCost = totalCostNewProduct
        const totalProductsCount = 1 + productCommonServiceMappingIds.length // Include the new product

        const productCost = await Promise.all(
          productCommonServiceMappingIds.map(
            async (productCommonServiceMappingId) => {
              // First check cache and get the cost
              const cacheKey = this.buildKeyToCachePerspectiveCost(
                productCommonServiceMappingId.productId,
                startOfMonth,
                today,
              )

              this.logger.log(
                `cacheKeyPerspectiveCost: ${JSON.stringify(cacheKey)}`,
              )

              let cost: number = null

              try {
                cost = await this.redisCacheService.get(cacheKey)
                if (cost >= 0) {
                  this.logger.log(`costFromCachePerspectiveCost: ${cost}`)
                }
              } catch (err) {
                this.logger.warn(
                  `Error while getting cached cost: ${err}, stack: ${err.stack}`,
                )
              }

              if (cost === null) {
                // If not found in cache, calculate cost and set cache
                cost = await this.costDailyService.aggregateCostByProduct(
                  orgId,
                  productCommonServiceMappingId.productId,
                  {
                    from: startOfMonth,
                    to: today,
                  },
                )
                this.logger.log(`costFromAggregateProduct: ${cost}`)
                // Set cache
                try {
                  await this.redisCacheService.set(cacheKey, cost, {
                    ttl: DURATION._1_DAY_S,
                  })
                } catch (err) {
                  this.logger.warn(
                    `Error while setting cached cost: ${err}, stack: ${err.stack}`,
                  )
                }
              }

              // Sum up total cost
              totalProductsCost += cost

              return {
                cost,
                productId: productCommonServiceMappingId.productId,
              }
            },
          ),
        )

        this.logger.log(`totalProductsCost: ${totalProductsCost}`)

        if (totalProductsCost === 0) {
          commonServiceMappingIds[commonServiceId] = {
            commonServiceId,
            update: productCost.map((item) => ({
              productId: item.productId,
              percentage: 100 / totalProductsCount,
            })),
            percentage: 100 / totalProductsCount,
          }
        } else {
          commonServiceMappingIds[commonServiceId] = {
            commonServiceId,
            percentage: (totalCostNewProduct / totalProductsCost) * 100,
            update: productCost.map((item) => ({
              productId: item.productId,
              percentage: (item.cost / totalProductsCost) * 100,
            })),
          }
        }
      }),
    )

    return commonServiceMappingIds
  }

  private buildKeyToCachePerspectiveCost(
    perspectiveId: number,
    from: Date,
    to: Date,
  ): string {
    return `perspective-cost-${perspectiveId}-${from.toISOString()}-${to.toISOString()}`
  }

  public async getAssetCategoryFromCommonServiceIds(
    orgId: number,
    commonServiceIds: number[],
  ): Promise<{
    [key: number]: ProductCommonServiceMappingEntity
  }> {
    let commonServices = []
    try {
      commonServices = await PlatformIAMUtils.getActiveCommonServices(
        orgId,
        commonServiceIds,
      )
    } catch (err) {
      this.logger.warn(
        `Error while getting active common services: ${err}, stack: ${err.stack}`,
      )
    }
    const commonServiceCosts =
      await this.prisma.costDailyByCommonService.groupBy({
        by: ['commonServiceId'],
        where: {
          commonServiceId: { in: commonServiceIds },
          orgId,
          date: {
            gte: moment.utc().startOf('month').toDate(),
            lte: moment.utc().endOf('day').toDate(),
          },
        },
        _sum: {
          actualCostInUsd: true,
          computeCost: true,
          storageCost: true,
          networkCost: true,
          paasCost: true,
          restCost: true,
        },
      })

    const commonServiceMapCost = commonServiceCosts.reduce(
      (result, current) => ({
        ...result,
        [current.commonServiceId]: current._sum,
      }),
      {},
    )

    const numberOfService = await this.prisma.commonServiceMapping.groupBy({
      by: ['commonServiceId', 'commonServiceName'],
      where: {
        commonServiceId: { in: commonServiceIds },
        resourceData: {
          isDeleted: false,
        },
        orgId,
      },
      _count: { _all: true },
    })

    const numberOfServiceMapping = numberOfService.reduce(
      (result, current) => ({
        ...result,
        [current.commonServiceId]: current?._count?._all || 0,
      }),
      {},
    )

    return commonServices.reduce((result, current) => {
      return {
        ...result,
        [current.id]: {
          id: current.id,
          name: current.name,
          numberOfServices: numberOfServiceMapping[current.id] || 0,
          compute: commonServiceMapCost[current.id]?.computeCost || 0,
          storage: commonServiceMapCost[current.id]?.storageCost || 0,
          network: commonServiceMapCost[current.id]?.networkCost || 0,
          paas: commonServiceMapCost[current.id]?.paasCost || 0,
          rest: commonServiceMapCost[current.id]?.restCost || 0,
          totalCost: commonServiceMapCost[current.id]?.actualCostInUsd || 0,
        },
      }
    }, {})
  }

  public async listCommonServicesByPerspective(
    orgId: number,
    args: CommonServicesByPerspectiveArgs,
  ): Promise<CommonServicesListByPerspective[]> {
    const { perspectiveType, perspectiveId, resourceData: inputResource } = args
    const {
      added = [],
      removed = [],
      adjusted = [],
      rules,
    } = inputResource || {}

    // resources list will be extended from rules/created rules or created perspectiveId
    let resources = []
    if (rules?.length) {
      resources = await this.getResourceDataByRule(orgId, rules)
    } else if (perspectiveId) {
      resources = await this.prisma.productMapping.findMany({
        where: {
          productId: perspectiveId,
          orgId,
          isDeleted: false,
          perspectiveType,
          resourceDataId: {
            notIn: removed.map((item) => item.id),
          },
        },
        select: {
          resourceDataId: true,
          percentValue: true,
        },
      })
    }

    const addResources = added.map((item) => ({
      resourceDataId: item.id,
      percentValue: item.percentage,
    }))
    const resourceData: ResourceDataSharing[] = [
      ...resources,
      ...addResources,
    ].map((item) => {
      const adjustedPercentage = adjusted?.find(
        (adjust) => adjust.id === item.resourceDataId,
      )?.percentage

      return {
        id: item.resourceDataId,
        percentage: adjustedPercentage ?? item.percentValue,
      } as ResourceDataSharing
    })

    const startOfMonth = moment.utc().startOf('month').toDate()
    const today = moment.utc().startOf('day').toDate()
    const costOfCurrentProduct = await this.aggregateCostByAssetIds(
      orgId,
      resourceData,
      startOfMonth,
      today,
    )
    const commonServicesMapping =
      await this.calculateProductCommonServiceAllocation(
        orgId,
        costOfCurrentProduct,
        args,
      )

    const selectedCommonServices = !perspectiveId
      ? []
      : await this.prisma.productCommonServiceMapping.findMany({
          select: {
            id: true,
            type: true,
            percentValue: true,
            commonServiceId: true,
          },
          where: {
            productId: perspectiveId,
            perspectiveType,
          },
        })

    const res = await this.getAssetCategoryFromCommonServiceIds(
      orgId,
      Object.keys(commonServicesMapping).map((item) => Number(item)),
    )

    return Object.keys(commonServicesMapping).map((commServiceId) => {
      const percentage = commonServicesMapping[commServiceId].percentage
      const selected = selectedCommonServices.find(
        (item) => item.commonServiceId === res[commServiceId].id,
      )

      return {
        id: Number(commServiceId),
        name: res[commServiceId]?.name || '',
        percentage,
        costOfCompute: res[commServiceId]?.compute || 0,
        costOfNetwork: res[commServiceId]?.network || 0,
        costOfPaas: res[commServiceId]?.paas || 0,
        costOfRest: res[commServiceId]?.rest || 0,
        costOfStorage: res[commServiceId]?.storage || 0,
        noOfAsset: res[commServiceId]?.numberOfServices || 0,
        totalCost: res[commServiceId]?.totalCost || 0,
        totalAssetsCost: costOfCurrentProduct, // Total cost of all assets of current product
        type: selected?.type as AddCommonServiceType,
        percentValue: selected?.percentValue,
      }
    })
  }

  private async aggregateCostByAssetIds(
    orgId: number,
    resourceData: ResourceDataSharing[],
    from: Date,
    to: Date,
  ): Promise<number> {
    let totalCost = 0
    try {
      const listAssetsCloudId = await this.prisma
        .withExtension()
        .resourceData.findMany({
          where: {
            id: {
              in: resourceData.map((item) => item.id),
            },
            isDeleted: false,
            jobInfo: {
              integration: {
                isDeleted: false,
                orgId,
              },
              isDeleted: false,
            },
          },
          select: {
            id: true,
            cloudId: true,
          },
        })
      // First array [{id, percentage}]
      // Second array [{id, cloudId}]
      // We need to map cloudId to percentage
      // The work around is to create a mapping object {cloudId: percentage}
      // Maybe the method is hard to understand, but it's cost only O(n+m)
      const idMapping = {}
      for (const item of listAssetsCloudId) {
        idMapping[item.id] = {
          cloudId: item.cloudId,
        }
      }

      for (const item of resourceData) {
        if (idMapping[item.id]) {
          idMapping[item.id].percentage = item.percentage
        }
      }
      // Now we have a mapping object {id: {cloudId, percentage}}
      // Now we make a object {cloudId: percentage} to query percentage by cloudId in O(1)
      const cloudIdMapping = {}

      for (const item of Object.keys(idMapping)) {
        cloudIdMapping[idMapping[item].cloudId] = idMapping[item].percentage
      }

      const cloudIds = listAssetsCloudId.map((item) => item.cloudId)
      let cloudIdsWhereRaw = ''
      if (cloudIds?.length) {
        const listCloudIds = cloudIds.map((item) => `('${item.toLowerCase()}')`)
        cloudIdsWhereRaw = `
          AND EXISTS (
            SELECT 1
            FROM (
                VALUES ${listCloudIds.join(', ')}
            ) AS list_cloud (id)
            where list_cloud.id = LOWER(cd."cloudId")
          )
        `
      }
      const rawQuery = `
      SELECT cd."cloudId", SUM(cd."amountInUsd") as _sum
      FROM cloud_provider_driver.cost_daily cd
      LEFT JOIN job_info ji ON ji.id = cd."jobInfoId"
      LEFT JOIN integration i ON i.id = ji."integrationId"
      WHERE
      i."isDeleted" = false
      AND i."orgId" = ${orgId}
      ${from ? `AND cd."startDate" >= '${from.toISOString()}'` : ''}
      ${to ? `AND cd."startDate" <= '${to.toISOString()}'` : ''}
      ${cloudIdsWhereRaw}
      group by cd."cloudId"
      `
      let aggregate = await this.prisma
        .connectSlaveDB()
        .$queryRawUnsafe<Array<any>>(rawQuery)
        .catch((e) => {
          throw new InternalServerErrorException(
            e,
            ErrorMessage.DATABASE_QUERY_ERROR,
          )
        })

      aggregate = aggregate.map((item: any) => {
        return {
          cloudId: item.cloudId,
          _sum: {
            amountInUsd: item._sum,
          },
        }
      })

      totalCost = aggregate.reduce((total, item) => {
        if (cloudIdMapping[item.cloudId]) {
          return (
            total + item._sum.amountInUsd * (cloudIdMapping[item.cloudId] / 100)
          )
        }
        return total
      }, 0)
    } catch (err) {
      this.logger.warn(
        `Error while getting cost of assets: ${err}, stack: ${err.stack}`,
      )
    }
    return totalCost
  }

  async getCommonServiceSpendOverTime(
    orgId: number,
    args: CommonServicesSpendOverTimeArgs,
  ): Promise<ProductSpendOverTimeEntity[]> {
    const { fromDate, toDate, frequency, numberOfNodes, commonServiceIds } =
      args
    const period: DateRange = { from: fromDate, to: toDate }

    const queryInput: ProductCostQueryInput = {
      period,
      ids: commonServiceIds,
    }

    const topCommonServicesQuery = this.getCostsQuery(orgId, {
      ...queryInput,
      limit: numberOfNodes,
    })

    const topCommonServices = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(topCommonServicesQuery)

    if (!topCommonServices.length) {
      return []
    }

    const topCommonServiceIds = topCommonServices.map((topCost) => topCost.id)

    const topCommonServicesSpendOvertimeQuery = this.getCostsQuery(orgId, {
      ...queryInput,
      groupBy: frequency,
      ids: topCommonServiceIds,
    })

    const rawTopCommonServicesSpendOvertime = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(topCommonServicesSpendOvertimeQuery)

    const spendOvertimeMap = new Map<number, ProductSpendOverTimeEntity>()

    for (const rawProductSpendOvertime of rawTopCommonServicesSpendOvertime) {
      const { id, name, date, onDemandCost, potentialSavings } =
        rawProductSpendOvertime

      const newSpendOvertime = {
        date,
        value: onDemandCost,
        potentialSaving: potentialSavings,
      }

      if (spendOvertimeMap.has(id)) {
        spendOvertimeMap.get(id).spendOverTime.push(newSpendOvertime)
        continue
      }

      spendOvertimeMap.set(id, {
        id,
        name,
        spendOverTime: [newSpendOvertime],
      })
    }

    const results: ProductSpendOverTimeEntity[] = topCommonServiceIds.map(
      (id) => spendOvertimeMap.get(id),
    )

    return results
  }

  async getCommonServiceSpendAnalysis(
    orgId: number,
    args: CommonServicesSpendAnalysisArgs,
  ): Promise<CommonServiceSpendAnalysisEntity[]> {
    const { fromDate, toDate, numberOfNodes } = args
    const dayDiff = moment(toDate).diff(fromDate, 'day') || 1
    const period: DateRange = { from: fromDate, to: toDate }

    const query = this.getCostsQuery(orgId, {
      period,
      limit: numberOfNodes,
    })

    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)

    const results = costs.map(
      (cost): CommonServiceSpendAnalysisEntity => ({
        id: cost.id,
        name: cost.name,
        totalCost: cost.onDemandCost / dayDiff,
        compute: 0,
        storage: 0,
        network: 0,
        paas: 0,
        rest: cost.onDemandCost / dayDiff,
      }),
    )

    return results
  }

  getCostsQuery(orgId: number, input: ProductCostQueryInput): Prisma.Sql {
    const { ids, period, groupBy, limit } = input

    const commonServiceCostFilter = ids?.length
      ? Prisma.sql`and cdbcs."commonServiceId" in (${Prisma.join(ids)})`
      : Prisma.empty

    const commonServiceFilter = ids?.length
      ? Prisma.sql`and cs.id in (${Prisma.join(ids)})`
      : Prisma.empty

    const groupByQuery = groupBy ? Prisma.sql`, granularity` : Prisma.empty

    const granularityQuery = DateUtil.getCustomGroupByQuery(
      groupBy,
      'cdbcs.date',
      period,
    )

    const orderByQuery = groupBy
      ? Prisma.sql`order by csc.date asc`
      : Prisma.sql`order by "onDemandCost" desc, id desc`

    const limitQuery = limit ? Prisma.sql`limit ${limit}` : Prisma.empty

    const formatDateQuery = groupBy
      ? Prisma.sql`
        case
          when csc.date is null or csc.date < ${period.from} then ${period.from}
          when csc.date > ${period.to} then ${period.to}
          else csc.date
        end as date,`
      : Prisma.sql`csc.date as date,`

    const periodFilterQuery =
      period?.from && period?.to
        ? Prisma.sql`
            and cdbcs."date" >= ${period.from}
            and cdbcs."date" < ${period.to}
          `
        : Prisma.empty

    const commonServiceCostQuery = Prisma.sql`
      select
        ${granularityQuery}
        cdbcs."commonServiceId",
        coalesce(
          sum(cdbcs."onDemandCostInUsd"),
          coalesce(sum(cdbcs."actualCostInUsd"), 0)
        ),
        sum(cdbcs."actualCostInUsd"),
        avg(cdbcs."potentialSaving"),
        sum(cdbcs."networkCost"),
        sum(cdbcs."computeCost"),
        sum(cdbcs."storageCost"),
        sum(cdbcs."paasCost"),
        sum(cdbcs."restCost")
      from
        cloud_provider_driver.cost_daily_by_common_service cdbcs
      where true
        ${commonServiceCostFilter}
        ${periodFilterQuery}
        and cdbcs."orgId" = ${orgId}
      group by
        cdbcs."commonServiceId"
        ${groupByQuery}
    `

    const query = Prisma.sql`
      with
        common_service_cost (
          date,
          csid,
          on_demand_cost,
          true_cost,
          potential_savings,
          network,
          compute,
          storage,
          paas,
          rest
        ) as (${commonServiceCostQuery})
      select
        ${formatDateQuery}
        cs.id,
        cs.name,
        coalesce(csc.compute, 0) as compute,
        coalesce(csc.storage, 0) as storage,
        coalesce(csc.network, 0) as network,
        coalesce(csc.paas, 0) as paas,
        coalesce(csc.rest, 0) as rest,
        coalesce(csc.true_cost, 0) as "trueCost",
        coalesce(csc.on_demand_cost, 0) as "onDemandCost",
        coalesce(csc.potential_savings, 0) as "potentialSavings"
      from
        platform_iam."CommonService" cs
        left join common_service_cost csc on cs.id = csc.csid
      where true
        ${commonServiceFilter}
        and cs."isDeleted" = false
        and cs."organizationId" = ${orgId}
      ${orderByQuery}
      ${limitQuery}
    `

    return query
  }

  async sumSavingsCost(
    orgId: number,
    input: ProductCostQueryInput,
  ): Promise<PerspectiveCost | undefined> {
    const query = this.getCostsQuery(orgId, input)
    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)

    const defaultCost: PerspectiveCost = {
      trueCost: 0,
      onDemandCost: 0,
      savingsApplied: 0,
    }

    return costs[0] || defaultCost
  }

  async getServicesByAWSConsole(orgId: number): Promise<ServicesNameEntity> {
    let servicesList: string[] = []
    const integrations =
      await this.snapshotCommonServiceService.findAllAWSIntegrationsForPerspective(
        orgId,
      )

    const fromDate = moment
      .utc()
      .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
      .format('YYYY-MM-DD')

    const toDate = moment.utc().format('YYYY-MM-DD')

    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_SERVICES_AWS,
      orgId,
      integrations.map((item) => item.id).join(','),
      fromDate,
      toDate,
    )

    servicesList = (await this.redisCacheService.get(cacheKey)) || []

    if (!isEmpty(servicesList)) {
      return { services: servicesList }
    }

    const params: GetCostAndUsageCommandInput = {
      TimePeriod: {
        Start: fromDate,
        End: toDate, // AWS SDK use the start of end date
      },
      Granularity: 'MONTHLY',
      Metrics: ['NetUnblendedCost'],
      GroupBy: [
        {
          Type: 'DIMENSION',
          Key: 'SERVICE',
        },
      ],
    }

    for (const integration of integrations) {
      try {
        const credentials = await this.cloudAuthAwsService.getAwsCredentials(
          integration,
        )
        const client = new CostExplorerClient({
          region: AwsRegionsEnum.SINGAPORE,
          credentials: credentials,
        })

        const costCommand = new GetCostAndUsageCommand(params)

        const queryResult: GetCostAndUsageCommandOutput = await client.send(
          costCommand,
        )

        const servicesResult = []
        for (const item of queryResult.ResultsByTime) {
          const servicesResList = item.Groups.map((item) => item.Keys[0])
          servicesResult.push(...servicesResList)
        }
        servicesList.push(...servicesResult)
      } catch (err) {
        Logger.error('getServicesByAWSConsole: ', err)
      }
    }

    //remove duplicate servicesName
    servicesList = [...new Set(servicesList)]

    await this.redisCacheService.set(cacheKey, servicesList, {
      ttl: DURATION._1_DAY_S,
    })

    return {
      services: servicesList,
    }
  }

  async getMarketplacesByAWSConsole(orgId: number): Promise<MarketPlaceEntity> {
    let marketList: string[] = []
    const integrations =
      await this.snapshotCommonServiceService.findAllAWSIntegrationsForPerspective(
        orgId,
      )

    const fromDate = moment
      .utc()
      .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
      .format('YYYY-MM-DD')

    const toDate = moment.utc().format('YYYY-MM-DD')

    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_MARKETPLACE_AWS,
      orgId,
      integrations.map((item) => item.id).join(','),
      fromDate,
      toDate,
    )

    marketList = (await this.redisCacheService.get(cacheKey)) || []

    if (!isEmpty(marketList)) {
      return { markets: marketList }
    }

    const params: GetCostAndUsageCommandInput = {
      TimePeriod: {
        Start: fromDate,
        End: toDate, // AWS SDK use the start of end date
      },
      Granularity: 'MONTHLY',
      Metrics: ['NetUnblendedCost'],
      GroupBy: [
        {
          Type: 'DIMENSION',
          Key: 'BILLING_ENTITY',
        },
      ],
    }

    for (const integration of integrations) {
      try {
        const credentials = await this.cloudAuthAwsService.getAwsCredentials(
          integration,
        )

        const client = new CostExplorerClient({
          region: AwsRegionsEnum.SINGAPORE,
          credentials: credentials,
        })

        const costCommand = new GetCostAndUsageCommand(params)

        const queryResult: GetCostAndUsageCommandOutput = await client.send(
          costCommand,
        )

        const marketsResult = []
        for (const item of queryResult.ResultsByTime) {
          const servicesResList = item.Groups.map((item) => item.Keys[0])
          marketsResult.push(...servicesResList)
        }

        marketList.push(...marketsResult)
      } catch (err) {
        Logger.error('getServicesByAWSConsole: ', err)
      }
    }

    //remove duplicate servicesName
    marketList = [...new Set(marketList)]

    await this.redisCacheService.set(cacheKey, marketList, {
      ttl: DURATION._1_DAY_S,
    })

    return {
      markets: marketList,
    }
  }

  private sumCostsByKeys(data: ResultByTime[]): ServicesCostObj[] {
    const sumsByKeys = {}

    for (const period of data) {
      for (const group of period.Groups) {
        const key = group.Keys[0]
        const amount = Number.parseFloat(group.Metrics.UnblendedCost.Amount)
        if (!sumsByKeys[key]) {
          sumsByKeys[key] = 0
        }
        sumsByKeys[key] += amount
      }
    }

    // Transform sumsByKeys into the desired format with 'name' and 'cost'
    const resultList = Object.keys(sumsByKeys).map((key) => {
      return {
        name: key,
        cost: sumsByKeys[key],
        //TODO: only support AWS for now
        provider: CloudProvider.AWS,
      }
    })

    return resultList
  }

  // TODO: optimize build cache
  private async calculateUnblendedCostFromAWSConsole(
    rules: { type: string; values: string[] }[],
    orgId: number,
    period: DateRange,
  ): Promise<ServicesCostObj[]> {
    const currentPeriodParams = {
      from: moment.utc(period.from).format('YYYY-MM-DD'),
      to: moment.utc(period.to).format('YYYY-MM-DD'),
    }

    const filters =
      this.snapshotCommonServiceService.buildCostParamForAWS(rules)

    const costParams: GetCostAndUsageCommandInput = {
      TimePeriod: {
        Start: currentPeriodParams.from,
        End: currentPeriodParams.to,
      },
      Granularity: 'MONTHLY',
      Metrics: ['UnblendedCost'],
      Filter: filters,
      GroupBy: [
        {
          Type: 'DIMENSION',
          Key: 'SERVICE',
        },
      ],
    }

    const integrations =
      await this.snapshotCommonServiceService.findAllAWSIntegrationsForPerspective(
        orgId,
      )

    const cost: ServicesCostObj[] = []

    for (const integration of integrations) {
      try {
        const credentials = await this.cloudAuthAwsService.getAwsCredentials(
          integration,
        )

        const client = new CostExplorerClient({
          region: AwsRegionsEnum.SINGAPORE,
          credentials: credentials,
        })

        const unblendedCostCommand = new GetCostAndUsageCommand(costParams)

        const unblendedCostResponse = await client.send(unblendedCostCommand)

        cost.push(...this.sumCostsByKeys(unblendedCostResponse.ResultsByTime))
      } catch (err) {
        Logger.error(
          '🚀 ~ ProductMappingService ~ integrations.forEach ~ err:',
          err,
        )
      }
    }

    const result: ServicesCostObj[] = Object.values(
      cost.reduce((acc, { name, cost, provider }) => {
        const key = `${name}|${provider}` // Use a separator that is unlikely to be part of the name or provider.
        if (!acc[key]) {
          acc[key] = { name, cost: 0, provider }
        }
        acc[key].cost += cost
        return acc
      }, {}),
    )

    return result
  }

  async getServicesCostDetailByCommonServices(
    orgId: number,
    commonServiceId: number,
    dateRange: DateRange,
  ): Promise<CommonServiceServicesListEntity> {
    const commonServicesObjList =
      await this.snapshotCommonServiceService.listAllServicesCommonService(
        orgId,
        [commonServiceId],
      )

    let cost = []
    for (const commonService of commonServicesObjList) {
      const commonServiceId = commonService.id
      cost = await this.calculateUnblendedCostFromAWSConsole(
        commonService.rules,
        orgId,
        dateRange,
      )

      this.logger.log({
        describe: 'getServicesCostDetailByCommonServices',
        commonServiceId,
        orgId,
        dateRange,
        unblendedCost: cost.length,
      })
    }

    return {
      servicesCost: cost,
    }
  }
}
