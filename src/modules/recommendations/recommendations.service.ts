import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common'
import { Integration } from '../integrations/entities/integration.entity'
import { JobInfoService } from '../job-info/job-info.service'
import { PrismaService } from '../prisma/prisma.service'
import { RecommendationFactory } from './factories/recommendation.factory'
import { RecommendationCreateInterface } from '@common/interfaces/recommendation.interface'
import { Recommendation } from '@generated/prisma-nestjs-graphql/recommendation/recommendation.model'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { JobOutput } from '@common/dtos/job.ouput'
import { RecommendationCountByCategory } from '@common/dtos/recommendation-by-category.output'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { FindAllRecommendationsArgs } from './dto/find-all-recommendations.args'
import {
  CloudProvider,
  Prisma,
  RecommendationPriority,
  RecommendationState as PrismaRecommendationState,
} from '@prisma/client'
import { IPaginatedType } from '@common/abstractions/paginated.abstraction'
import { RecommendationEntity } from './entity/recommendation.entity'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import { PaginationConstant } from '@common/constants/pagination.constant'
import { OrderDirection } from '@common/graphql/order/order-direction'
import {
  RecommendationOrder,
  RecommendationOrderField,
} from './dto/recommendation-order.input'
import {
  CustomRecommendationSubTypeEnum,
  RECOMMENDATION_CATEGORY_MAPPING,
  RECOMMENDATION_CATEGORY_MAPPING_PAAS_IAAS,
  RECOMMENDATION_CATEGORY_RESOURCE,
  RECOMMENDATION_CATEGORY_RESOURCE_LABEL,
  RECOMMENDATION_CATEGORY_RESOURCE_MAPPING,
  RECOMMENDATION_SUBTYPE_LABEL_MAPPING,
  RECOMMENDATION_TYPE_LABEL_MAPPING,
  RecommendationChartGranularityEnum,
  RecommendationTypeEnum,
  RecommendationTypeLabelEnum,
  RecommendationTypePaasIaasEnum,
  RevertRecommendationTypeEnum,
} from '@common/enums/recommendation-types.enum'
import {
  RecommendationOverview,
  RecommendationOverviewList,
} from '@common/dtos/recommendation-overview-list.output'
import {
  RecommendationSummary,
  RecommendationSummaryPaasIaas,
  RecommendationSummaryPaasIaasItem,
} from '@common/dtos/recommendation-summary.output'
import { InsightsService } from './insights/insights.service'
import { TopGroupRecommendation } from '@common/dtos/recommendation-top-group.output'
import { RecommendationDashboard } from '@common/dtos/recommendation-dashboard.output'
import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { JobSyncBase } from '../base/job-sync.base'
import { ResourceCategoryEnum } from '@common/enums/resource-category.enum'
import { RecommendationTypeEnumMapping } from '@common/transforms/data-filter/recommender-type-filter.transform'
import { RecommendationState } from '@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { DismissRecommendationService } from './dismiss/dismiss.service'
import { DismissRecommendationDto } from '@common/dtos/dismiss-recommendation.dto'
import {
  getCategoriesFromServiceGroups,
  SERVICE_GROUPS,
  getServiceGroupForSubType,
} from '@common/constants/service-categories-map.constant'
import { RecommendationChart } from '@common/dtos/recommendation-chart.output'
import moment from 'moment'
import { StatisticService } from '../statistic/statistic.service'
import { ImplementRecommendService } from './implement/implement.service'
import { DescribeContainerNodeRecommendationsArgs } from './dto/find-all-container-node-recommendation.args'
import { RecommendationFilterByProviderInput } from './dto/recommendation-filter-by-provider.input'
import {
  PotentitalSavingCategory,
  PotentitalSavingSummary,
} from './dto/potential-saving-summary.output'
import { PotentitalSavingSummaryReport } from './dto/potential-saving-summary-report.output'
import { ReportServiceType, ReportType } from '@common/enums/report.enum'
import { HttpUtils, Password, StringUtils } from '@utils'
import { PotentitalSavingCategoryResource } from './dto/potential-saving-by-category.output'
import { RecommendationOverviewSummaryCard } from './dto/overview-summary-card'
import { RecommendationSummaryArgs } from './dto/recommendation-summary.args'
import { DateRange } from '@common/entities/date-range.entity'
import { OpenApiSignApiKeyArgs } from './dto/openapi-sign-apikey.args'
import { OpenApiResponseCommon } from './../../common/dtos/onpenapi-common-response'
import IntegrationUtils from '@utils/integration.utils'
import { DataFilterService } from '../data-filter/data-filter.service'
import { FilterTypeEnum } from '../../common/enums/filter-types.enum'
import { RedisCacheService } from '../redis-cache/redis-cache.service'
import { RedisCacheUtils } from '../../utils'
import {
  CACHE_KEY_RECOMMENDATION_OVERVIEW_CARD,
  CACHE_KEY_RECOMMENDATION_COUNT_BY_TYPE,
} from '@common/constants/redis-cache-key.constants'
import { DURATION } from '@common/constants/time.constant'
import { RecommendationSortOrder } from '@common/enums/recommendation.enum'
import { CurrencyService } from '@modules/currency/currency.service'
import { RecommendationSource } from '@common/enums/recommendation-source.enum'

type RecommendationSummaryQuery = {
  provider?: CloudProvider | { in: Array<CloudProvider> }
  resourceDataIds?: Array<number>
  cloudIds?: Array<string>
  category?: any
  fromDate?: Date
  toDate?: Date
  arrayCategory?: Array<string>
}

type RecommendationSummaryRow = {
  id: number
  potentialSaving: number | null
  state: PrismaRecommendationState
  subType: string | null
  jobInfo: {
    resourceType: {
      name: string
    } | null
  } | null
}

const PRISMA_EXCLUDED_RECOMMENDATION_STATES = [
  RecommendationState.DISMISSED,
  RecommendationState.DEPRECATED,
]

@Injectable()
export class RecommendationsService extends JobSyncBase {
  private readonly NUMBER_OF_DAYS_IN_CHART = 24
  private readonly NUMBER_OF_WEEKS_IN_CHART = 24
  private readonly NUMBER_OF_A_YEAR = 365
  private readonly RECOMMENDATION_ID_QUERY_CHUNK_SIZE = 10000

  constructor(
    protected readonly jobInfoService: JobInfoService,
    protected readonly prisma: PrismaService,
    protected readonly recommendationFactory: RecommendationFactory,
    protected readonly recommenderInsight: InsightsService,
    protected readonly dismissRecommendationService: DismissRecommendationService,
    protected readonly implementRecommendationService: ImplementRecommendService,
    protected readonly statisticsService: StatisticService,
    protected readonly dataFilterService: DataFilterService,
    protected readonly redisCacheService: RedisCacheService,
    protected readonly currencyService: CurrencyService,
  ) {
    super(prisma, jobInfoService, recommendationFactory, [
      ResourceCategoryEnum.RECOMMENDATION,
    ])
  }

  async SignApiKey(
    openApiSignApiKeyArgs: OpenApiSignApiKeyArgs,
  ): Promise<OpenApiResponseCommon> {
    const integration = await this.prisma.integration.findFirst({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(
          openApiSignApiKeyArgs.orgId,
        ),
        isDeleted: false,
      },
    })
    if (!integration)
      throw new BadRequestException(
        `Not sign Api-key to Get Recommendations ${ErrorMessage.INVALID_ORGANIZATION}`,
      )

    try {
      const randomApiKey = await StringUtils.generateRandomString(32)
      const hashPassword = await Password.hashPassword(randomApiKey)

      await this.prisma.recommendationApiKey.create({
        data: {
          apiKey: hashPassword,
          orgId: openApiSignApiKeyArgs.orgId,
        },
      })

      return {
        statusCode: 200,
        message: 'Success',
        data: { apiKey: randomApiKey },
        timestamp: new Date().toISOString(),
      }
    } catch (err) {
      throw new BadRequestException(
        `Not sign Api-key to Get Recommendations Because ${err}`,
      )
    }
  }

  async syncByIntegrationId(
    orgId: number,
    integrationId: number,
  ): Promise<JobOutput> {
    const integration = await this.prisma.integration.findFirst({
      where: {
        id: integrationId,
        orgId,
        isDeleted: false,
      },
    })
    if (!integration)
      throw new BadRequestException(
        `Recommendations Sync By IntegrationId ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${integrationId}`,
      )

    this.syncAll(integration)
      .then(async (jobsPromises) => {
        void Promise.all(jobsPromises).then(async () => {
          this.recommenderInsight
            .syncByIntegrationId(orgId, integrationId)
            .catch((e) => {
              this.logger.error(e.message, e.stack)
            })
        })
      })
      .catch((e) => this.logger.error(e))

    return {
      message: 'Job submitted',
    }
  }

  async syncToDb(
    orgId: number,
    jobInfoId: number,
    integration: Integration,
    recommendationData: RecommendationCreateInterface[],
  ) {
    this.logger.log(`Syncing ${recommendationData?.length} recommendations`)
    const dbInstances = await this.prisma.recommendation.findMany({
      where: {
        jobInfoId,
        isDeleted: false,
        jobInfo: {
          integration: {
            orgId,
          },
        },
      },
    })
    this.logger.log(`Found ${dbInstances?.length} recommendations in db`)

    const dbIds = dbInstances.map((i) => i.recommendationCloudId)

    const cloudRecIds = recommendationData.map((i) => i.recommendationCloudId)

    const deletedRecs = dbInstances.filter(
      (i) => !cloudRecIds.includes(i.recommendationCloudId),
    )

    const newRecs = recommendationData.filter(
      (i) => !dbIds.includes(i.recommendationCloudId),
    )
    const updateRecs = recommendationData
      .filter((i) => dbIds.includes(i.recommendationCloudId))
      .map((i) => {
        const id = dbInstances.find(
          (j) => j.recommendationCloudId === i.recommendationCloudId,
        )?.id
        return {
          ...i,
          id,
        }
      })

    for (const rec of deletedRecs) {
      this.update(orgId, {
        where: { id: rec.id },
        data: { isDeleted: { set: true } },
      }).catch((err) => this.logger.error(err))
    }
    this.logger.log(`Deleted ${deletedRecs?.length} recommendations`)

    for (const rec of updateRecs) {
      const dataUpdate: Prisma.RecommendationUpdateInput = {
        resourceData: rec.resourceDataId
          ? {
              connect: { id: rec.resourceDataId },
            }
          : undefined,
        variant: rec.variant,
        description: {
          set: rec.description,
        },
        potentialSaving: rec.potentialSaving,
        location: {
          set: rec.location ? rec.location : null,
        },
        state: {
          set: rec.state,
        },
        cloudState: {
          set: rec.cloudState,
        },
        currencyUnit: rec.currencyUnit,
        region: rec.regionId
          ? {
              connect: {
                UQ_RegionMapping_RegionId_Provider: {
                  provider: integration.provider,
                  regionId: rec.regionId,
                },
              },
            }
          : undefined,
        durationInSecond: {
          set: rec.durationInSecond ? rec.durationInSecond : null,
        },
        lastRefreshTime: {
          set: rec.lastRefreshTime ? rec.lastRefreshTime : null,
        },
        resourceConsoleUrl: {
          set: rec.resourceConsoleUrl ? rec.resourceConsoleUrl : null,
        },
        displayResourceConsoleUrl: {
          set: rec.displayResourceConsoleUrl
            ? rec.displayResourceConsoleUrl
            : null,
        },
      }
      this.update(orgId, {
        where: {
          id: rec.id,
        },
        data: dataUpdate,
      }).catch((err) => this.logger.error(err))
    }
    this.logger.log(`New Recs: ${newRecs?.length}`)
    try {
      await this.prisma.recommendation.createMany({
        data: newRecs,
      })
    } catch (e) {
      this.logger.error(e.message, e.stack)
    }

    this.logger.log(`Synced ${recommendationData.length} recommendations`)
    return null
  }

  async findOne(orgId: number, id: number): Promise<RecommendationEntity> {
    const orgScopeFilter = this.buildRecommendationOrgScope(orgId)
    const recommendation = await this.prisma.recommendation.findFirst({
      where: {
        id,
        isDeleted: false,
        ...orgScopeFilter,
      },
      include: {
        jobInfo: {
          include: {
            resourceType: true,
            integration: true,
          },
        },
        resourceData: true,
        recommenderInsight: true,
      },
    })

    if (!recommendation)
      throw new BadRequestException(ErrorMessage.RESOURCE_DATA_NOT_FOUND)
    const variant = this.normalizeVariant((recommendation as any).variant)
    const resourceId = this.getVariantResourceId(
      variant,
      recommendation.recommendationCloudId,
    )
    const resourceConsoleFallback = this.buildResourceConsoleUrlFallback(
      recommendation,
      resourceId,
    )
    const variantCurrentCost = this.getVariantCurrentCost(variant)
    const monthSpend =
      (recommendation as any).currentCost ?? variantCurrentCost ?? null

    return {
      ...recommendation,
      source: this.getRecommendationSource(recommendation),
      resourceData:
        recommendation.resourceData ||
        this.buildResourceDataFallback(recommendation),
      integration: recommendation?.jobInfo?.integrationId
        ? {
            id: recommendation.jobInfo.integrationId,
            name: recommendation.jobInfo.integration?.name,
          }
        : null,
      resourceConsoleUrl:
        recommendation.resourceConsoleUrl ||
        resourceConsoleFallback?.resourceConsoleUrl ||
        null,
      displayResourceConsoleUrl:
        recommendation.displayResourceConsoleUrl ||
        resourceConsoleFallback?.displayResourceConsoleUrl ||
        null,
      monthSpend,
      yearPotentialSaving: recommendation.potentialSaving
        ? recommendation.potentialSaving * 12
        : null,
      yearForecast: monthSpend ? monthSpend * 12 : null,
    }
  }

  //FIXME: DTO IS ANY
  async update(orgId: number, dto: any): Promise<Recommendation> {
    const {
      where: { id },
    } = dto
    await this.findOne(orgId, id)
    try {
      return await this.prisma.recommendation.update(dto)
    } catch (e) {
      this.logger.error(
        `recommendation :>> ${JSON.stringify(dto)}. orgId ${orgId}`,
      )
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async getRecommendationCountByPriority(
    orgId: number,
    args: RecommendationFilterByProviderInput,
  ): Promise<RecommendationCountByCategory[]> {
    const { provider, resourceType } = args

    let cloudIds = []
    if (resourceType) {
      const nodes = await this.prisma.containerNode.findMany({
        where: {
          isDeleted: false,
          container: {
            resourceData: {
              jobInfo: {
                resourceType: { name: resourceType.toString() },
                integration: {
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                  isDeleted: false,
                },
              },
            },
          },
        },
        select: { cloudId: true },
      })
      cloudIds = nodes.map((i) => i.cloudId)
    }

    const highRecommendations: RecommendationCountByCategory = {
      label: RecommendationPriority.HIGH,
      value: 0,
      potentialSavings: 0,
      currentSpend: 0,
      optimizedSpend: 0,
      currencyUnit: CurrencyUnit.USD,
    }
    const mediumRecommendations: RecommendationCountByCategory = {
      label: RecommendationPriority.MEDIUM,
      value: 0,
      potentialSavings: 0,
      currentSpend: 0,
      optimizedSpend: 0,
      currencyUnit: CurrencyUnit.USD,
    }
    const lowRecommendations: RecommendationCountByCategory = {
      label: RecommendationPriority.LOW,
      value: 0,
      potentialSavings: 0,
      currentSpend: 0,
      optimizedSpend: 0,
      currencyUnit: CurrencyUnit.USD,
    }

    let recommendations = []
    if (cloudIds?.length) {
      recommendations = await this.getAllRecommendations(orgId, {
        provider,
        cloudIds,
      })
    }

    // Loop through all recommendations and count them by priority
    // TODO: aggregate with the currency unit
    for (const recommendation of recommendations) {
      if (recommendation.priority === RecommendationPriority.HIGH) {
        highRecommendations.value += 1
        highRecommendations.potentialSavings += recommendation.potentialSaving
        highRecommendations.currentSpend += recommendation.currentCost || 0
      } else if (recommendation.priority === RecommendationPriority.MEDIUM) {
        mediumRecommendations.value += 1
        mediumRecommendations.potentialSavings += recommendation.potentialSaving
        mediumRecommendations.currentSpend += recommendation.currentCost || 0
      } else if (
        recommendation.priority === RecommendationPriority.LOW ||
        !recommendation.priority
      ) {
        lowRecommendations.value += 1
        lowRecommendations.potentialSavings += recommendation.potentialSaving
        lowRecommendations.currentSpend += recommendation.currentCost || 0
      }
    }

    // Calculate optimizedSpend for each priority
    // If potentialSavings > currentSpend, use potentialSavings as optimizedSpend
    highRecommendations.optimizedSpend =
      highRecommendations.potentialSavings > highRecommendations.currentSpend
        ? highRecommendations.potentialSavings
        : highRecommendations.currentSpend -
          highRecommendations.potentialSavings
    mediumRecommendations.optimizedSpend =
      mediumRecommendations.potentialSavings >
      mediumRecommendations.currentSpend
        ? mediumRecommendations.potentialSavings
        : mediumRecommendations.currentSpend -
          mediumRecommendations.potentialSavings
    lowRecommendations.optimizedSpend =
      lowRecommendations.potentialSavings > lowRecommendations.currentSpend
        ? lowRecommendations.potentialSavings
        : lowRecommendations.currentSpend - lowRecommendations.potentialSavings

    return [highRecommendations, mediumRecommendations, lowRecommendations]
  }

  private getFindManyRecommendationsArgs(
    orgId: number,
    query?: RecommendationSummaryQuery,
  ):
    | Prisma.RecommendationFindManyArgs
    | Prisma.SnapshotRecommendationFindManyArgs {
    const {
      provider,
      resourceDataIds = [],
      cloudIds = [],
      category,
      fromDate,
      toDate,
      arrayCategory,
    } = query || {}
    const categoryType = category
      ? RECOMMENDATION_CATEGORY_RESOURCE_MAPPING[category] || []
      : []
    const whereCategoryType = categoryType?.length
      ? {
          OR: [
            {
              jobInfo: {
                resourceType: {
                  name: {
                    in: categoryType,
                  },
                },
              },
            },
            {
              subType: {
                in: categoryType,
              },
            },
          ],
        }
      : undefined

    const categoryRest = []
    if (category === RECOMMENDATION_CATEGORY_RESOURCE.REST) {
      Object.values(RECOMMENDATION_CATEGORY_RESOURCE_MAPPING).forEach(
        (items) => {
          items.forEach((item) => {
            categoryRest.push(item)
          })
        },
      )
    }
    const whereCategoryRest = categoryRest?.length
      ? {
          AND: [
            {
              jobInfo: {
                resourceType: {
                  name: {
                    notIn: categoryRest,
                  },
                },
              },
            },
            {
              subType: {
                notIn: categoryRest,
              },
            },
          ],
        }
      : undefined

    const whereArrayCategory = arrayCategory?.length
      ? {
          OR: [
            {
              jobInfo: {
                resourceType: {
                  name: {
                    in: arrayCategory,
                  },
                },
              },
            },
            {
              subType: {
                in: arrayCategory,
              },
            },
          ],
        }
      : undefined
    const mtdRange: DateRange = {
      from: moment.utc(fromDate).startOf('day').toDate(),
      to: moment.utc(toDate).endOf('day').toDate(),
    }
    const orgScopeFilter = this.buildRecommendationOrgScope(orgId)
    const variantResourceFallback =
      this.buildVariantFallbackResourceCondition(orgId)

    const resourceDataOr: Prisma.RecommendationWhereInput[] = [
      {
        type: 'ACCOUNT',
        resourceDataId: null,
      },
      {
        type: 'ASSET',
        resourceData: {
          isDeleted: false,
          jobInfo: {
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              isDeleted: false,
            },
          },
        },
      },
      {
        type: 'LICENSING',
        resourceData: {
          isDeleted: false,
          jobInfo: {
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              isDeleted: false,
            },
          },
        },
      },
      {
        type: 'APP_SERVICE',
        resourceData: {
          isDeleted: false,
          jobInfo: {
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              isDeleted: false,
            },
          },
        },
      },
      variantResourceFallback,
    ]

    const where:
      | Prisma.RecommendationWhereInput
      | Prisma.SnapshotRecommendationWhereInput = {
      recommendationCloudId: cloudIds?.length
        ? { in: cloudIds, mode: 'insensitive' }
        : undefined,
      provider: provider,
      ...orgScopeFilter,
      resourceData: resourceDataIds?.length
        ? {
            id: {
              in: resourceDataIds,
            },
            isDeleted: false,
            jobInfo: {
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                isDeleted: false,
              },
            },
          }
        : undefined,
      isDeleted: false,
      state: {
        notIn: PRISMA_EXCLUDED_RECOMMENDATION_STATES,
      },
      AND: [
        resourceDataIds?.length
          ? undefined
          : {
              OR: resourceDataOr,
            },
        whereCategoryType,
        whereCategoryRest,
        whereArrayCategory,
      ],
      date:
        fromDate && toDate
          ? {
              gte: mtdRange.from,
              lte: mtdRange.to,
            }
          : undefined,
    }

    return {
      where,
      orderBy: {
        potentialSaving: {
          sort: OrderDirection.desc,
          nulls: 'last',
        },
      },
      include: {
        jobInfo: {
          include: {
            resourceType: true,
          },
        },
        resourceData: true,
      },
    }
  }

  async getAllRecommendations(
    orgId: number,
    query?: { [key: string]: any },
  ): Promise<Recommendation[]> {
    const { where, orderBy, include } = this.getFindManyRecommendationsArgs(
      orgId,
      query,
    )

    const data = await this.prisma.recommendation.findMany({
      where,
      orderBy,
      include,
    })

    return data
  }

  getRecommendationProviders = async (orgId) => {
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const providers = await this.prisma.$queryRaw<{ provider: string }[]>`
      SELECT provider
      FROM (
        SELECT DISTINCT r.provider
        FROM cloud_provider_driver.recommendation r
        LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = r."jobInfoId"
        LEFT JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
        ${orgQuery.join}
        WHERE i."isDeleted" = false AND ${orgQuery.where}

        UNION

        SELECT DISTINCT sr.provider
        FROM cloud_provider_driver.sku_region_recommendation sr
        LEFT JOIN cloud_provider_driver.integration i ON i.id = sr."integrationId"
        ${orgQuery.join}
        WHERE i."isDeleted" = false AND ${orgQuery.where}

        UNION

        SELECT DISTINCT sp."currentProvider" as provider
        FROM cloud_provider_driver.sku_provider_recommendation sp
        LEFT JOIN cloud_provider_driver.integration i ON i.id = sp."integrationId"
        ${orgQuery.join}
        WHERE i."isDeleted" = false AND ${orgQuery.where}
      ) combined_providers
      ORDER BY provider;
    `

    return providers.map((p) => p.provider)
  }

  async getSkuRecommendationCount(
    orgId: number,
    options?: {
      provider: CloudProvider | { in: CloudProvider[] }
    },
  ) {
    const { provider } = options || {}
    const skuQueries = ['skuRegion', 'skuProvider', 'skuPlatform'].map((type) =>
      this.prisma[`${type}Recommendation`].aggregate({
        where: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            provider,
            isDeleted: false,
          },
        },
        _sum: {
          savings: true,
          currentPrice: true,
        },
        _count: true,
      }),
    )

    return (await Promise.all(skuQueries)) as {
      _count: number | null
      _sum: { savings: number | null; currentPrice: number | null }
    }[]
  }

  async getRecommendationCountByType(
    orgId: number,
    provider?: CloudProvider,
    categoryResource?: RECOMMENDATION_CATEGORY_RESOURCE,
    order?: RecommendationSortOrder,
  ): Promise<RecommendationCountByCategory[]> {
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_KEY_RECOMMENDATION_COUNT_BY_TYPE,
      orgId,
      provider || 'ALL_PROVIDER',
      categoryResource,
    )

    try {
      const cachedValue = await this.redisCacheService.get(cacheKey)
      if (cachedValue) {
        return this.sortRecommendationCountByType(cachedValue, order)
      }
    } catch (e) {
      this.logger.error(
        `Cache get failed, falling back to database:  ${JSON.stringify(e)}`,
      )
    }

    // If no provider is specified, it means all providers will be included.
    const providers = provider ? [provider] : await this.getListProviders(orgId)

    // const listCategories = [
    //   RecommendationTypeLabelEnum.IDLE_RESOURCE,
    //   RecommendationTypeLabelEnum.LOAD_BALANCER,
    //   RecommendationTypeLabelEnum.SNAPSHOTS,
    //   RecommendationTypeLabelEnum.PUBLIC_IPS,
    //   RecommendationTypeLabelEnum.IDLE_VM,
    //   RecommendationTypeLabelEnum.RESERVED_INSTANCES,
    //   RecommendationTypeLabelEnum.SAVING_PLANS,
    //   RecommendationTypeLabelEnum.VM_RIGHTSIZING,
    //   RecommendationTypeLabelEnum.SPOT,
    //   RecommendationTypeLabelEnum.RIGHTSIZING,
    //   RecommendationTypeLabelEnum.SKU_ANALYSIS,
    //   RecommendationTypeLabelEnum.UNDERUTILIZED_PAAS,
    //   RecommendationTypeLabelEnum.LICENSING,
    //   RecommendationTypeLabelEnum.APP_SERVICE,
    //   RecommendationTypeLabelEnum.DATABASES,
    //   RecommendationTypeLabelEnum.KUBERNETES,
    //   RecommendationTypeLabelEnum.DATA_TRANSFER,
    //   RecommendationTypeLabelEnum.VOLUME,
    //   RecommendationTypeLabelEnum.NAT_GATEWAY,
    //   RecommendationTypeLabelEnum.OTHERS,
    // ]

    // Use service groups instead of hardcoded categories
    // Filter out 'sku-analysis' as it's handled separately (old approach)
    const serviceGroupIds = SERVICE_GROUPS.filter(
      (group) => group.groupId !== 'sku-analysis',
    ).map((group) => group.groupId)
    const serviceGroupMap = new Map(
      SERVICE_GROUPS.filter((group) => group.groupId !== 'sku-analysis').map(
        (group) => [group.groupId, group.groupName],
      ),
    )

    // Initialize response object with service groups
    const recommendationCountByType: {
      [key: string]: RecommendationCountByCategory
    } = {}
    for (const groupId of serviceGroupIds) {
      recommendationCountByType[groupId] = {
        label: serviceGroupMap.get(groupId) || groupId,
        serviceGroupId: groupId,
        value: 0,
        potentialSavings: 0,
        currentSpend: 0,
        optimizedSpend: 0,
        currencyUnit: CurrencyUnit.USD,
      }
    }

    // Handle SKU_ANALYSIS separately (old approach - not part of service groups)
    if (!categoryResource) {
      // Initialize SKU_ANALYSIS as a separate category using the old approach
      recommendationCountByType[RecommendationTypeLabelEnum.SKU_ANALYSIS] = {
        label: RecommendationTypeLabelEnum.SKU_ANALYSIS,
        serviceGroupId: null,
        value: 0,
        potentialSavings: 0,
        currentSpend: 0,
        optimizedSpend: 0,
        currencyUnit: CurrencyUnit.USD,
      }

      // Handle SKU_ANALYSIS recommendations using aggregation
      const [skuRegion, skuProvider, skuPlatform] =
        await this.getSkuRecommendationCount(orgId, {
          provider: { in: providers },
        })

      recommendationCountByType[
        RecommendationTypeLabelEnum.SKU_ANALYSIS
      ].value =
        (skuRegion?._count || 0) +
        (skuProvider?._count || 0) +
        (skuPlatform?._count || 0)

      recommendationCountByType[
        RecommendationTypeLabelEnum.SKU_ANALYSIS
      ].potentialSavings =
        (skuRegion?._sum?.savings || 0) +
        (skuProvider?._sum?.savings || 0) +
        (skuPlatform?._sum?.savings || 0)

      recommendationCountByType[
        RecommendationTypeLabelEnum.SKU_ANALYSIS
      ].currentSpend =
        (skuRegion?._sum?.currentPrice || 0) +
        (skuProvider?._sum?.currentPrice || 0) +
        (skuPlatform?._sum?.currentPrice || 0)
    }

    // Handle other recommendation types using aggregation
    const { where } = this.getFindManyRecommendationsArgs(orgId, {
      provider: { in: providers },
      category: categoryResource,
    })

    // Get recommendations with groupBy
    const recommendations = await this.prisma.recommendation.groupBy({
      by: ['type', 'subType', 'jobInfoId', 'category'],
      where,
      _sum: {
        potentialSaving: true,
        currentCost: true,
      },
      _count: {
        _all: true,
      },
    })

    // Get job info and resource types separately if needed
    const jobInfoIds = recommendations
      .map((rec) => rec.jobInfoId)
      .filter((id): id is number => id !== null && id !== undefined)
    const jobInfos = jobInfoIds.length
      ? await this.prisma.jobInfo.findMany({
          where: {
            id: {
              in: jobInfoIds,
            },
          },
          include: {
            resourceType: true,
          },
        })
      : []

    // Create lookup map for job info data
    const jobInfoMap = new Map(jobInfos.map((info) => [info.id, info]))

    // Process recommendations and update counts
    for (const rec of recommendations) {
      const jobInfo = jobInfoMap.get(rec.jobInfoId)
      let serviceGroupId: string | null = null

      // Handle LICENSING type recommendations - AHB recommendations go to compute
      if (rec.type === 'LICENSING') {
        // AHB_RECOMMENDATION subType belongs to compute group (VM service)
        if (
          rec.subType === CustomRecommendationSubTypeEnum.AHB_RECOMMENDATION
        ) {
          serviceGroupId = 'compute'
        } else {
          // Other licensing types - try to find service group
          serviceGroupId = getServiceGroupForSubType(
            rec.subType,
            jobInfo?.resourceType?.name,
          )
          if (!serviceGroupId && rec.category) {
            serviceGroupId = getServiceGroupForSubType(rec.category)
          }
        }
      }
      // Handle APP_SERVICE type recommendations - belongs to compute group
      else if (rec.type === 'APP_SERVICE') {
        serviceGroupId = 'compute'
      }
      // Handle other recommendations by subType
      else {
        serviceGroupId = getServiceGroupForSubType(
          rec.subType,
          jobInfo?.resourceType?.name,
        )
        if (!serviceGroupId && rec.category) {
          serviceGroupId = getServiceGroupForSubType(rec.category)
        }
      }

      // If we found a service group, add to it
      if (serviceGroupId && recommendationCountByType[serviceGroupId]) {
        recommendationCountByType[serviceGroupId].value += rec._count._all
        recommendationCountByType[serviceGroupId].potentialSavings +=
          rec._sum?.potentialSaving || 0
        recommendationCountByType[serviceGroupId].currentSpend +=
          rec._sum?.currentCost || 0
      }
      // If no service group found, skip (or could add to "others" if needed)
      // Note: Most recommendations should be mapped, but we skip unmapped ones
    }

    // Calculate optimizedSpend for each category
    // If potentialSavings > currentSpend, use potentialSavings as optimizedSpend
    const result = Object.values(recommendationCountByType).map((category) => ({
      ...category,
      optimizedSpend:
        category.potentialSavings > category.currentSpend
          ? category.potentialSavings
          : category.currentSpend - category.potentialSavings,
    }))

    try {
      await this.redisCacheService.set(cacheKey, result, {
        ttl: DURATION._5_MIN_S,
      })
    } catch (e) {
      this.logger.error(`Cache set failed:  ${JSON.stringify(e)}`)
    }

    return this.sortRecommendationCountByType(result, order)
  }

  /**
   * Get recommendation summary formatted for notifications
   * Returns top N services by potential savings
   */
  async getRecommendationSummaryForNotification(
    orgId: number,
    provider?: CloudProvider,
    topN: number = 3,
  ): Promise<{
    recommendationCount: number
    totalSavings: number
    currencyUnit: CurrencyUnit
    services: Array<{
      name: string
      recommendationCount: number
      savings: number
    }>
  }> {
    // Get all recommendations grouped by service groups
    const recommendations = await this.getRecommendationCountByType(
      orgId,
      provider,
      undefined, // category
      RecommendationSortOrder.HIGHEST_POTENTIAL_SAVINGS,
    )

    // Filter out entries with no recommendations and sort by potential savings
    const validRecommendations = recommendations
      .filter((rec) => rec.value > 0)
      .sort((a, b) => b.potentialSavings - a.potentialSavings)
      .slice(0, topN)

    // Calculate totals from all recommendations (not just top N)
    const recommendationCount = recommendations.reduce(
      (sum, rec) => sum + rec.value,
      0,
    )
    const totalSavings = recommendations.reduce(
      (sum, rec) => sum + rec.potentialSavings,
      0,
    )

    // Format services for notification
    const services = validRecommendations.map((rec) => ({
      name: rec.label,
      recommendationCount: rec.value,
      savings: rec.potentialSavings,
    }))

    // Get currency unit (from first recommendation or default to USD)
    const currencyUnit = recommendations[0]?.currencyUnit || CurrencyUnit.USD

    return {
      recommendationCount,
      totalSavings,
      currencyUnit,
      services,
    }
  }

  async getRecommendationOverview(
    orgId: number,
    provider: CloudProvider,
    resourceDataIds: number[] = [],
  ): Promise<RecommendationOverviewList[]> {
    const recommendations = await this.getAllRecommendations(orgId, {
      provider,
      resourceDataIds,
    })

    const listCategory = Object.keys(RECOMMENDATION_CATEGORY_MAPPING)

    const overviewSet = {} as RecommendationOverviewList
    listCategory.forEach((cate) => {
      overviewSet[cate] = {
        type: RecommendationTypeLabelEnum[cate],
        recommendations: [] as RecommendationOverview[],
        currencyUnit: CurrencyUnit.USD,
      }
    })

    const getActionAndPotentialSaving = (
      recommendation,
    ): RecommendationOverview => ({
      description: recommendation.description,
      potentialSaving: recommendation.potentialSaving || 0,
      currencyUnit: CurrencyUnit.USD,
    })

    recommendations.forEach((recommendation) => {
      const type = recommendation.jobInfo.resourceType.name
      const subType = recommendation.subType
      for (const cate of listCategory) {
        const item = {
          description: recommendation.description,
          potentialSaving: recommendation.potentialSaving || 0,
          currencyUnit: CurrencyUnit.USD,
        }
        if (
          RECOMMENDATION_CATEGORY_MAPPING[cate]?.includes(type) ||
          RECOMMENDATION_CATEGORY_MAPPING[cate]?.includes(subType)
        ) {
          overviewSet[cate].recommendations.push(
            getActionAndPotentialSaving(item),
          )
          break
        }
      }
    })

    return Object.values(overviewSet).filter(
      (item) => item.recommendations.length > 0,
    )
  }

  async getRecommendationsSummary(
    orgId: number,
    recommendationType: string[] = [],
    resourceDataIds: number[] = [],
  ): Promise<RecommendationSummary> {
    const hasTypeFilter = Boolean(recommendationType?.length)
    const recommendationSummary: RecommendationSummary = {
      potentialSavings: {
        value: 0,
        currencyUnit: CurrencyUnit.USD,
        total: 0,
      },
      recommendations: {
        value: 0,
        total: 0,
      },
      savedCostForThisMonth: {
        value: 0,
        currencyUnit: CurrencyUnit.USD,
        implemented: 0,
      },
      savedCostForThisYear: {
        value: 0,
        currencyUnit: CurrencyUnit.USD,
        implemented: 0,
      },
      statusSummary: undefined,
    }

    const { where } = this.getFindManyRecommendationsArgs(orgId, {
      resourceDataIds,
    })

    if (!hasTypeFilter) {
      const stats = await this.getRecommendationSummaryStats(
        orgId,
        resourceDataIds,
      )
      const summaryTotal = stats.total_count
      const percent = (value: number, total: number) =>
        total ? (value / total) * 100 : 0

      recommendationSummary.potentialSavings.total = stats.total_saving || 0
      recommendationSummary.recommendations.total = summaryTotal
      recommendationSummary.statusSummary = {
        total: summaryTotal,
        implemented: stats.implemented_count,
        approved: stats.approved_count,
        automated: stats.automated_count,
        implementedPercent: percent(stats.implemented_count, summaryTotal),
        approvedPercent: percent(stats.approved_count, summaryTotal),
        automatedPercent: percent(stats.automated_count, summaryTotal),
      }

      return recommendationSummary
    }

    const recommendations = await this.prisma.recommendation.findMany({
      where,
      select: {
        id: true,
        potentialSaving: true,
        state: true,
        subType: true,
        jobInfo: {
          select: {
            resourceType: {
              select: {
                name: true,
              },
            },
          },
        },
      },
    })
    const scopedRecommendations: RecommendationSummaryRow[] = []

    recommendationSummary.recommendations.total = recommendations.length

    const matchesTypeFilter = (resourceType?: string, subType?: string) => {
      if (!hasTypeFilter) {
        return false
      }

      for (const type of recommendationType) {
        if (type === resourceType || type === subType) {
          return true
        }
      }

      return false
    }

    recommendations.forEach((recommendation) => {
      const resourceType = recommendation.jobInfo?.resourceType?.name
        ? RevertRecommendationTypeEnum[recommendation.jobInfo.resourceType.name]
        : undefined
      const subType = recommendation.subType
      if (matchesTypeFilter(resourceType, subType)) {
        recommendationSummary.potentialSavings.value +=
          recommendation.potentialSaving || 0
        recommendationSummary.recommendations.value += 1
        scopedRecommendations.push(recommendation)
      }

      // Calculate total saving
      recommendationSummary.potentialSavings.total +=
        recommendation.potentialSaving || 0
    })

    const summaryRecommendations = hasTypeFilter
      ? scopedRecommendations
      : recommendations
    const summaryTotal = summaryRecommendations.length
    const implementedCount = summaryRecommendations.filter((recommendation) =>
      [
        RecommendationState.IMPLEMENTED,
        RecommendationState.IMPLEMENTED_BY_AUTOMATION,
      ].includes(recommendation.state),
    ).length
    const recommendationIds = summaryRecommendations.map(
      (recommendation) => recommendation.id,
    )
    const [approvedCount, automatedCount] = await Promise.all([
      this.getApprovedRecommendationCount(orgId, recommendationIds),
      this.getAutomatedRecommendationCount(orgId, recommendationIds),
    ])
    const percent = (value: number, total: number) =>
      total ? (value / total) * 100 : 0

    recommendationSummary.statusSummary = {
      total: summaryTotal,
      implemented: implementedCount,
      approved: approvedCount,
      automated: automatedCount,
      implementedPercent: percent(implementedCount, summaryTotal),
      approvedPercent: percent(approvedCount, summaryTotal),
      automatedPercent: percent(automatedCount, summaryTotal),
    }

    return recommendationSummary
  }

  private async getRecommendationSummaryStats(
    orgId: number,
    resourceDataIds: number[] = [],
  ): Promise<{
    total_count: number
    total_saving: number
    implemented_count: number
    approved_count: number
    automated_count: number
  }> {
    const orgIdString = String(orgId)
    const resourceDataFilter = resourceDataIds.length
      ? Prisma.sql`AND r."resourceDataId" IN (${Prisma.join(resourceDataIds)})`
      : Prisma.empty

    const baseRecommendations = Prisma.sql`
      WITH base_recommendations AS (
        SELECT
          r.id,
          COALESCE(r."potentialSaving", 0) AS potential_saving,
          r.state
        FROM cloud_provider_driver.recommendation r
        WHERE r."isDeleted" = false
          AND r.state NOT IN (
            'DISMISSED'::cloud_provider_driver."RecommendationState",
            'DEPRECATED'::cloud_provider_driver."RecommendationState",
            'SUPERSEDED'::cloud_provider_driver."RecommendationState"
          )
          ${resourceDataFilter}
          AND (r.variant->>'org_id') = ${orgIdString}
      )
      SELECT
        COUNT(*)::int AS total_count,
        COALESCE(SUM(br.potential_saving), 0)::float AS total_saving,
        COUNT(*) FILTER (
          WHERE br.state IN (
            'IMPLEMENTED'::cloud_provider_driver."RecommendationState",
            'IMPLEMENTED_BY_AUTOMATION'::cloud_provider_driver."RecommendationState"
          )
        )::int AS implemented_count,
        (
          SELECT COUNT(DISTINCT pd."recommendationId")::int
          FROM automation.policy_decisions pd
          INNER JOIN base_recommendations br_pd ON br_pd.id = pd."recommendationId"
          WHERE pd."orgId" = ${orgId}
            AND LOWER(pd.decision::text) IN ('approved', 'auto-approved')
        ) AS approved_count,
        (
          SELECT COUNT(DISTINCT aj.recommendation_id)::int
          FROM automation.automation_jobs aj
          INNER JOIN base_recommendations br_aj ON br_aj.id = aj.recommendation_id
          WHERE aj.org_id = ${orgId}
            AND LOWER(aj.status::text) = 'completed'
        ) AS automated_count
      FROM base_recommendations br
    `

    const [stats] = await this.prisma.$queryRaw<
      Array<{
        total_count: number
        total_saving: number
        implemented_count: number
        approved_count: number
        automated_count: number
      }>
    >(baseRecommendations)

    return (
      stats || {
        total_count: 0,
        total_saving: 0,
        implemented_count: 0,
        approved_count: 0,
        automated_count: 0,
      }
    )
  }

  private async getApprovedRecommendationCount(
    orgId: number,
    recommendationIds: number[],
  ): Promise<number> {
    if (!recommendationIds.length) {
      return 0
    }

    const idChunks = this.chunkRecommendationIds(recommendationIds)
    const counts = await Promise.all(
      idChunks.map(async (ids) => {
        const rows = await this.prisma.$queryRaw<{ count: number }[]>(
          Prisma.sql`
            SELECT COUNT(DISTINCT pd."recommendationId")::int AS count
            FROM automation.policy_decisions pd
            WHERE pd."orgId" = ${orgId}
              AND pd."recommendationId" IN (${Prisma.join(ids)})
              AND LOWER(pd.decision::text) IN ('approved', 'auto-approved')
          `,
        )

        return rows[0]?.count ?? 0
      }),
    )

    return counts.reduce((sum, count) => sum + count, 0)
  }

  private async getAutomatedRecommendationCount(
    orgId: number,
    recommendationIds: number[],
  ): Promise<number> {
    if (!recommendationIds.length) {
      return 0
    }

    const idChunks = this.chunkRecommendationIds(recommendationIds)
    const counts = await Promise.all(
      idChunks.map(async (ids) => {
        const rows = await this.prisma.$queryRaw<{ count: number }[]>(
          Prisma.sql`
            SELECT COUNT(DISTINCT aj.recommendation_id)::int AS count
            FROM automation.automation_jobs aj
            WHERE aj.org_id = ${orgId}
              AND aj.recommendation_id IN (${Prisma.join(ids)})
              AND LOWER(aj.status::text) = 'completed'
          `,
        )

        return rows[0]?.count ?? 0
      }),
    )

    return counts.reduce((sum, count) => sum + count, 0)
  }

  private chunkRecommendationIds(recommendationIds: number[]): number[][] {
    const chunks: number[][] = []

    for (
      let index = 0;
      index < recommendationIds.length;
      index += this.RECOMMENDATION_ID_QUERY_CHUNK_SIZE
    ) {
      chunks.push(
        recommendationIds.slice(
          index,
          index + this.RECOMMENDATION_ID_QUERY_CHUNK_SIZE,
        ),
      )
    }

    return chunks
  }

  async getRecommendationsSummaryPaasIaas(
    orgId: number,
    type: RecommendationTypePaasIaasEnum,
  ): Promise<RecommendationSummaryPaasIaas> {
    const cateIaas = RECOMMENDATION_CATEGORY_MAPPING_PAAS_IAAS[type].IAAS
    const iaasRecommendations = await this.getAllRecommendations(orgId, {
      arrayCategory: cateIaas,
    })
    const iaas: RecommendationSummaryPaasIaasItem = {
      potentialSavings: 0,
      recommendations: 0,
    }
    iaasRecommendations.forEach((item) => {
      iaas.potentialSavings += item.potentialSaving || 0
      iaas.recommendations += 1
    })

    const catePaas = RECOMMENDATION_CATEGORY_MAPPING_PAAS_IAAS[type].PAAS
    const paasRecommendations = await this.getAllRecommendations(orgId, {
      arrayCategory: catePaas,
    })
    const paas: RecommendationSummaryPaasIaasItem = {
      potentialSavings: 0,
      recommendations: 0,
    }
    paasRecommendations.forEach((item) => {
      paas.potentialSavings += item.potentialSaving || 0
      paas.recommendations += 1
    })

    return {
      iaas,
      paas,
    }
  }

  async getRecommendationDashboard(
    orgId: number,
    provider: CloudProvider,
    maxTopRecommendations = 5,
  ): Promise<RecommendationDashboard> {
    const recommendations = await this.getAllRecommendations(orgId, {
      provider,
    })

    const listCategories = Object.keys(RECOMMENDATION_CATEGORY_MAPPING)
    // Init group recommendation
    const groupReconmmendationsSet = {}
    listCategories.forEach((key) => {
      groupReconmmendationsSet[key] = {
        type: RecommendationTypeLabelEnum[key],
        potentialSavings: 0,
        currencyUnit: CurrencyUnit.USD,
      }
    })

    let totalCloudVersePotentialSavings = 0
    let totalCloudVerseRecommendations = 0
    let totalCspPotentialSavings = 0
    let totalCspRecommendations = 0

    recommendations.forEach((recommendation) => {
      // Sum up potential savings
      if (recommendation.isCustom) {
        totalCloudVerseRecommendations += 1
        totalCloudVersePotentialSavings += recommendation.potentialSaving
      } else {
        totalCspRecommendations += 1
        totalCspPotentialSavings += recommendation.potentialSaving
      }

      const type = recommendation.jobInfo.resourceType.name
      const subType = recommendation.subType
      for (const cate of listCategories) {
        if (
          RECOMMENDATION_CATEGORY_MAPPING[cate]?.includes(type) ||
          RECOMMENDATION_CATEGORY_MAPPING[cate]?.includes(subType)
        ) {
          groupReconmmendationsSet[cate].potentialSavings +=
            recommendation.potentialSaving
          break
        }
      }
    })

    // Create list of group recommendation from set then sort by potential savings and take top
    const topGroupRecommendations = Object.values(
      groupReconmmendationsSet,
    ) as TopGroupRecommendation[]

    return {
      currencyUnit: CurrencyUnit.USD,
      totalCloudVersePotentialSavings,
      totalCloudVerseRecommendations,
      totalCspPotentialSavings,
      totalCspRecommendations,
      topGroupRecommendations: topGroupRecommendations
        .sort((a, b) => b.potentialSavings - a.potentialSavings)
        .slice(0, maxTopRecommendations),
    }
  }

  async getProductRecommendationsOverview(orgId: number, productId: number) {
    const assetIds = await this.prisma.productMapping.findMany({
      where: {
        productId,
        isDeleted: false,
      },
      select: {
        resourceDataId: true,
      },
    })
    return this.getRecommendationOverview(
      orgId,
      null,
      assetIds.map((item) => item.resourceDataId),
    )
  }

  async getCommonServiceRecommendationsSummary(
    orgId: number,
    commonServiceId: number,
  ) {
    const assetIds = await this.prisma.commonServiceMapping.findMany({
      where: {
        commonServiceId,
        isDeleted: false,
      },
      select: {
        resourceDataId: true,
      },
    })

    return this.getRecommendationsSummary(
      orgId,
      null,
      assetIds.map((item) => item.resourceDataId),
    )
  }

  async getProductRecommendationsSummary(orgId: number, productId: number) {
    const assetIds = await this.prisma.productMapping.findMany({
      where: {
        productId,
        isDeleted: false,
      },
      select: {
        resourceDataId: true,
      },
    })

    return this.getRecommendationsSummary(
      orgId,
      null,
      assetIds.map((item) => item.resourceDataId),
    )
  }

  async getPerspectiveRecommendationsSummary(
    user: CurrentUserInterface,
    args: RecommendationSummaryArgs,
  ) {
    const { productId } = args

    const recommendation = (await this.findAll(user.orgId, {
      filter: { productIds: [productId] },
    })) as IPaginatedType<RecommendationEntity> & {
      totalSaving: number
    }

    const recommendationSummary = {
      potentialSavings: {
        value: 0,
        currencyUnit: CurrencyUnit.USD,
        total: recommendation?.totalSaving,
      },
      recommendations: {
        value: 0,
        total: recommendation.totalCount,
      },
      savedCostForThisMonth: {
        value: 0,
        currencyUnit: CurrencyUnit.USD,
        implemented: 0,
      },
      savedCostForThisYear: {
        value: 0,
        currencyUnit: CurrencyUnit.USD,
        implemented: 0,
      },
    }

    return recommendationSummary
  }

  getRecommendationChart(
    orgId: number,
    provider: CloudProvider,
    granularity: RecommendationChartGranularityEnum,
    startDateInput?: Date | string,
    endDateInput?: Date | string,
  ): Promise<RecommendationChart[]> {
    let startDate = moment().utc().subtract(this.NUMBER_OF_A_YEAR, 'days')
    if (startDateInput) {
      startDate = moment(new Date(startDateInput)).utc()
    }

    let endDate = moment().utc()
    if (endDateInput) {
      endDate = moment(new Date(endDateInput)).utc()
    }

    switch (granularity) {
      case RecommendationChartGranularityEnum.DAILY:
      case RecommendationChartGranularityEnum.CUSTOM: {
        return this.statisticsService.getStatisticsDaily(
          startDate,
          endDate,
          orgId,
          provider,
        )
      }
      case RecommendationChartGranularityEnum.WEEKLY: {
        return this.statisticsService.getStatisticsWeekly(
          startDate,
          endDate,
          orgId,
          provider,
        )
      }
      case RecommendationChartGranularityEnum.MONTHLY: {
        return this.statisticsService.getStatisticsMonthly(
          startDate,
          endDate,
          orgId,
          provider,
        )
      }
    }
  }

  async dismissRecommendation(
    orgId: number,
    dismissRecommendationDto: DismissRecommendationDto,
  ): Promise<JobOutput> {
    const { recommendationId, reason } = dismissRecommendationDto
    await this.dismissRecommendationService.dismiss(
      reason,
      orgId,
      recommendationId,
    )
    return {
      message: 'Recommendation dismissed',
    }
  }

  async implementRecommendation(id: number, orgId: number): Promise<JobOutput> {
    await this.implementRecommendationService.implement(id, orgId)

    return {
      message: 'Recommendation implemented',
    }
  }

  async retryErrorRecommendation(
    orgId: number,
    id: number,
  ): Promise<JobOutput> {
    const recommendation = await this.prisma.recommendation.findFirst({
      where: {
        id,
        isDeleted: false,
        state: RecommendationState.ERROR_PRONE,
        jobInfo: {
          integration: {
            isDeleted: false,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
        },
      },
    })

    if (!recommendation) {
      throw new BadRequestException('Recommendation not found')
    }

    switch (recommendation.errorState) {
      case RecommendationState.DISMISSED:
        return this.dismissRecommendation(orgId, {
          recommendationId: id,
          reason: 'retry',
        })

      case RecommendationState.IMPLEMENTED:
        return this.implementRecommendation(id, orgId)

      default:
        throw new InternalServerErrorException(
          `Unable to retry recommendation error state: ${recommendation.errorState}`,
        )
    }
  }

  async restoreDismissedRecommendation(
    orgId: number,
    recommendationId: number,
  ): Promise<JobOutput> {
    await this.dismissRecommendationService.restore(orgId, recommendationId)

    return {
      message: 'Recommendation restored',
    }
  }

  async findAll(
    orgId: number,
    findAllRecommendationsArgs?: FindAllRecommendationsArgs,
    options?: {
      includeCounts?: boolean
      includeTotalSaving?: boolean
    },
  ): Promise<IPaginatedType<RecommendationEntity>> {
    let nodes: Recommendation[]
    let aggregate
    let query:
      | Prisma.RecommendationFindManyArgs
      | Prisma.SnapshotRecommendationFindManyArgs
    const includeCounts = options?.includeCounts ?? true
    const includeTotalSaving = options?.includeTotalSaving ?? true
    const { fromDate, toDate } = findAllRecommendationsArgs
    const requiresManualConfidenceSort = this.hasConfidenceOrder(
      findAllRecommendationsArgs?.orderBy,
    )
    const requestedTake =
      findAllRecommendationsArgs?.take ?? PaginationConstant.DEFAULT_TAKE
    const requestedSkip =
      findAllRecommendationsArgs?.skip ?? PaginationConstant.DEFAULT_SKIP

    if (this.canUseRawSql(findAllRecommendationsArgs)) {
      return this.findAllRawSql(orgId, findAllRecommendationsArgs, {
        includeCounts,
        includeTotalSaving,
      })
    }

    const allowVariantFallback =
      !findAllRecommendationsArgs?.filter?.integrationIds?.length
    const useSnapshot = Boolean(fromDate && toDate && !allowVariantFallback)
    const hasCursor = Boolean(findAllRecommendationsArgs?.cursor)

    if (requiresManualConfidenceSort && hasCursor) {
      throw new BadRequestException(
        'Cursor pagination is not supported when ordering recommendations by confidence',
      )
    }

    if (useSnapshot || !allowVariantFallback || hasCursor) {
      query = await this.buildFindManyArgs(orgId, findAllRecommendationsArgs)

      if (!useSnapshot && fromDate && toDate) {
        const dateRange: DateRange = {
          from: moment.utc(fromDate).startOf('day').toDate(),
          to: moment.utc(toDate).endOf('day').toDate(),
        }
        const whereAny = query?.where as any
        if (whereAny?.AND?.date) {
          // replace snapshot date filter with createdAt for live recommendations
          delete whereAny.AND.date
        }
        if (whereAny) {
          whereAny.createdAt = {
            gte: dateRange.from,
            lte: dateRange.to,
          }
        }
      }

      if (requiresManualConfidenceSort) {
        query = {
          ...query,
          skip: 0,
          take: undefined,
        }
      }

      if (useSnapshot) {
        const result = await this.prisma.snapshotRecommendation.findMany({
          ...(query as Prisma.SnapshotRecommendationFindManyArgs),
          distinct: ['recommendationId'],
          orderBy: { date: 'desc' },
        })

        nodes = result.map((item) => ({
          ...item,
          id: item.recommendationId,
        }))

        aggregate = await this.prisma.snapshotRecommendation.aggregate({
          where: {
            ...query.where,
            date: {
              gte: moment.utc(toDate).startOf('day').toDate(),
              lte: moment.utc(toDate).endOf('day').toDate(),
            },
          },
          _sum: {
            potentialSaving: true,
          },
        })
      } else {
        nodes = await this.prisma.recommendation.findMany(
          query as Prisma.RecommendationFindManyArgs,
        )

        if (includeTotalSaving) {
          aggregate = await this.prisma.recommendation.aggregate({
            where: query.where,
            _sum: {
              potentialSaving: true,
            },
          })
        }
      }

      if (requiresManualConfidenceSort) {
        this.buildManualOrder(nodes, findAllRecommendationsArgs?.orderBy)
        nodes = nodes.slice(requestedSkip, requestedSkip + requestedTake)
      }
    } else {
      const primaryQuery = await this.buildFindManyArgs(
        orgId,
        findAllRecommendationsArgs,
        {
          orgScope: 'jobInfo',
          includeVariantResourceFallback: false,
        },
      )
      const variantQuery = await this.buildFindManyArgs(
        orgId,
        findAllRecommendationsArgs,
        {
          orgScope: 'variant',
          includeVariantResourceFallback: true,
        },
      )

      if (fromDate && toDate) {
        const dateRange: DateRange = {
          from: moment.utc(fromDate).startOf('day').toDate(),
          to: moment.utc(toDate).endOf('day').toDate(),
        }
        const wherePrimary = primaryQuery?.where as any
        if (wherePrimary?.AND?.date) {
          delete wherePrimary.AND.date
        }
        if (wherePrimary) {
          wherePrimary.createdAt = {
            gte: dateRange.from,
            lte: dateRange.to,
          }
        }

        const whereVariant = variantQuery?.where as any
        if (whereVariant?.AND?.date) {
          delete whereVariant.AND.date
        }
        if (whereVariant) {
          whereVariant.createdAt = {
            gte: dateRange.from,
            lte: dateRange.to,
          }
        }
      }

      const take = primaryQuery.take ?? PaginationConstant.DEFAULT_TAKE
      const skip = primaryQuery.skip ?? PaginationConstant.DEFAULT_SKIP
      const fetchLimit = take + skip

      primaryQuery.skip = 0
      primaryQuery.take = requiresManualConfidenceSort ? undefined : fetchLimit
      variantQuery.skip = 0
      variantQuery.take = requiresManualConfidenceSort ? undefined : fetchLimit

      const [primaryNodes, variantNodes] = await Promise.all([
        this.prisma.recommendation.findMany(
          primaryQuery as Prisma.RecommendationFindManyArgs,
        ),
        this.prisma.recommendation.findMany(
          variantQuery as Prisma.RecommendationFindManyArgs,
        ),
      ])

      nodes = [...primaryNodes, ...variantNodes]
      this.buildManualOrder(nodes, findAllRecommendationsArgs?.orderBy)
      nodes = nodes.slice(skip, skip + take)

      let totalCount = nodes.length
      let totalSavingValue: number | undefined

      if (includeCounts || includeTotalSaving) {
        const [counts, aggregates] = await Promise.all([
          includeCounts
            ? Promise.all([
                this.prisma.recommendation.count({
                  where: primaryQuery.where as Prisma.RecommendationWhereInput,
                }),
                this.prisma.recommendation.count({
                  where: variantQuery.where as Prisma.RecommendationWhereInput,
                }),
              ])
            : Promise.resolve([]),
          includeTotalSaving
            ? Promise.all([
                this.prisma.recommendation.aggregate({
                  where: primaryQuery.where as Prisma.RecommendationWhereInput,
                  _sum: {
                    potentialSaving: true,
                  },
                }),
                this.prisma.recommendation.aggregate({
                  where: variantQuery.where as Prisma.RecommendationWhereInput,
                  _sum: {
                    potentialSaving: true,
                  },
                }),
              ])
            : Promise.resolve([]),
        ])

        if (includeCounts) {
          totalCount = (counts[0] ?? 0) + (counts[1] ?? 0)
        }

        if (includeTotalSaving) {
          const primarySaving = aggregates[0]?._sum?.potentialSaving || 0
          const variantSaving = aggregates[1]?._sum?.potentialSaving || 0
          totalSavingValue = primarySaving + variantSaving
        }
      }

      const mappedNodes = this.mapRecommendationNodes(nodes)

      if (includeCounts) {
        const paginated = PaginationUtils.buildManualPaginated(
          mappedNodes,
          skip,
          take,
          totalCount,
          true,
        )

        return {
          ...paginated,
          ...(includeTotalSaving ? { totalSaving: totalSavingValue ?? 0 } : {}),
        }
      }

      const currentPage = ((skip / take) >> 0) + 1
      const nodeCount = mappedNodes.length

      return {
        pageInfo: {
          currentPage,
          hasNextPage: nodeCount === take,
          hasPrevPage: skip > 0,
          nodeCount,
        },
        nodes: mappedNodes,
        totalCount: nodeCount,
        ...(includeTotalSaving ? { totalSaving: totalSavingValue ?? 0 } : {}),
      }
    }

    const mappedNodes = this.mapRecommendationNodes(nodes)

    if (includeCounts) {
      return PaginationUtils.buildPaginated(
        useSnapshot
          ? this.prisma.snapshotRecommendation
          : this.prisma.recommendation,
        mappedNodes,
        query,
        {
          totalSaving: aggregate?._sum?.potentialSaving || 0,
        },
      )
    }

    const take = query.take ?? PaginationConstant.DEFAULT_TAKE
    const skip = query.skip ?? PaginationConstant.DEFAULT_SKIP
    const currentPage = ((skip / take) >> 0) + 1
    const nodeCount = mappedNodes.length

    return {
      pageInfo: {
        currentPage,
        hasNextPage: nodeCount === take,
        hasPrevPage: skip > 0,
        nodeCount,
      },
      nodes: mappedNodes,
      totalCount: nodeCount,
      totalSaving: aggregate?._sum?.potentialSaving || 0,
    }
  }

  private async findAllRawSql(
    orgId: number,
    findAllRecommendationsArgs?: FindAllRecommendationsArgs,
    options?: {
      includeCounts?: boolean
      includeTotalSaving?: boolean
    },
  ): Promise<IPaginatedType<RecommendationEntity>> {
    const includeCounts = options?.includeCounts ?? true
    const includeTotalSaving = options?.includeTotalSaving ?? true
    const args = findAllRecommendationsArgs || {}
    const filter = args.filter || {}
    const take = args.take ?? PaginationConstant.DEFAULT_TAKE
    const skip = args.skip ?? PaginationConstant.DEFAULT_SKIP

    const whereParts: Prisma.Sql[] = [Prisma.sql`r."isDeleted" = false`]

    if (filter.state?.length) {
      whereParts.push(Prisma.sql`r.state::text = ANY(${filter.state})`)
    } else {
      whereParts.push(
        Prisma.sql`r.state NOT IN ('DISMISSED','DEPRECATED','SUPERSEDED')`,
      )
    }

    if (filter.provider?.length) {
      whereParts.push(Prisma.sql`r.provider::text = ANY(${filter.provider})`)
    }
    if (filter.priority?.length) {
      whereParts.push(Prisma.sql`r.priority::text = ANY(${filter.priority})`)
    }
    if (filter.region?.length) {
      whereParts.push(
        Prisma.sql`COALESCE(NULLIF(r.variant->>'region', ''), NULLIF(r."regionId", '')) = ANY(${filter.region})`,
      )
    }
    if (filter.recommendationTypes?.length) {
      whereParts.push(
        Prisma.sql`r.type::text = ANY(${filter.recommendationTypes})`,
      )
    }
    if (filter.recommendationType?.length) {
      whereParts.push(
        Prisma.sql`r."subType" = ANY(${filter.recommendationType})`,
      )
    }
    if (filter.service?.length) {
      whereParts.push(
        Prisma.sql`NULLIF(r.variant->>'service', '') = ANY(${filter.service})`,
      )
    }
    if (filter.accountNames?.length) {
      whereParts.push(
        Prisma.sql`COALESCE(NULLIF(r.variant->>'account_name', ''), NULLIF(r.variant->'evidence'->>'account_name', '')) = ANY(${filter.accountNames})`,
      )
    }
    if (filter.generatedBy?.length === 1) {
      whereParts.push(Prisma.sql`r."isCustom" = ${filter.generatedBy[0]}`)
    }

    if (filter.search) {
      const like = `%${filter.search}%`
      whereParts.push(
        Prisma.sql`(r.title ILIKE ${like} OR r.description ILIKE ${like})`,
      )
    }

    const trimmedResourceCloudId = filter.resourceCloudId?.trim()
    const trimmedCloudName = filter.cloudName?.trim()
    if (trimmedResourceCloudId || trimmedCloudName) {
      const like = `%${trimmedResourceCloudId || trimmedCloudName}%`
      whereParts.push(Prisma.sql`r."recommendationCloudId" ILIKE ${like}`)
    }

    const trimmedResourceName = filter.resourceName?.trim()
    if (trimmedResourceName) {
      const hasWildcard = /[%*]/.test(trimmedResourceName)
      if (hasWildcard) {
        const like = trimmedResourceName.replace(/\*/g, '%')
        whereParts.push(
          Prisma.sql`(
            rd.name ILIKE ${like}
            OR r."recommendationCloudId" ILIKE ${like}
            OR r.variant->>'resource_name' ILIKE ${like}
            OR r.variant->>'resourceName' ILIKE ${like}
            OR r.variant->>'resource_id' ILIKE ${like}
            OR r.variant->>'resourceId' ILIKE ${like}
          )`,
        )
      } else {
        const lower = trimmedResourceName.toLowerCase()
        const suffix = trimmedResourceName.includes('/')
          ? trimmedResourceName
          : `/${trimmedResourceName}`
        const lowerSuffix = suffix.toLowerCase()
        whereParts.push(
          Prisma.sql`(
            lower(rd.name) = ${lower}
            OR lower(r."recommendationCloudId") = ${lower}
            OR right(lower(r."recommendationCloudId"), length(${lowerSuffix})) = ${lowerSuffix}
            OR lower(r.variant->>'resource_name') = ${lower}
            OR right(lower(r.variant->>'resource_name'), length(${lower})) = ${lower}
            OR lower(r.variant->>'resourceName') = ${lower}
            OR right(lower(r.variant->>'resourceName'), length(${lower})) = ${lower}
            OR lower(r.variant->>'resource_id') = ${lower}
            OR right(lower(r.variant->>'resource_id'), length(${lower})) = ${lower}
            OR lower(r.variant->>'resourceId') = ${lower}
            OR right(lower(r.variant->>'resourceId'), length(${lower})) = ${lower}
          )`,
        )
      }
    }

    const orgIdString = String(orgId)
    const variantOrgSql = Prisma.sql`((r.variant->>'org_id') = ${orgIdString} OR (r.variant->>'tenant_id') = ${orgIdString} OR (r.variant->>'orgId') = ${orgIdString})`
    const orgScopeSql = Prisma.sql`((i."orgId" = ${orgId} AND i."isDeleted" = false AND ji."isDeleted" = false) OR ${variantOrgSql})`
    const resourceDataOrgSql = Prisma.sql`(ri."orgId" = ${orgId} AND ri."isDeleted" = false AND rji."isDeleted" = false AND rd."isDeleted" = false)`
    const resourceDataOrSql = Prisma.sql`(
      (r.type = 'ACCOUNT'::cloud_provider_driver."RecommendationType" AND r."resourceDataId" IS NULL)
      OR (r.type IN ('ASSET','LICENSING','APP_SERVICE') AND ${resourceDataOrgSql})
      OR (r."resourceDataId" IS NULL AND ${variantOrgSql})
    )`

    whereParts.push(orgScopeSql, resourceDataOrSql)

    const whereSql = Prisma.sql`WHERE ${Prisma.join(whereParts, ' AND ')}`

    const baseFrom = Prisma.sql`
      FROM cloud_provider_driver.recommendation r
      LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = r."jobInfoId"
      LEFT JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
      LEFT JOIN cloud_provider_driver.resource_data rd ON rd.id = r."resourceDataId"
      LEFT JOIN cloud_provider_driver.job_info rji ON rji.id = rd."jobInfoId"
      LEFT JOIN cloud_provider_driver.integration ri ON ri.id = rji."integrationId"
      LEFT JOIN cloud_provider_driver.resource_type rt ON rt.id = ji."resourceTypeId"
    `

    const orderSql = this.buildRawOrderBySql(args.orderBy)

    const listQuery = Prisma.sql`
      SELECT
        r.*,
        ji.id AS "ji_id",
        ji."integrationId" AS "ji_integration_id",
        rt.name AS "rt_name",
        rt.label AS "rt_label",
        i.id AS "i_id",
        i.name AS "i_name",
        rd.id AS "rd_id",
        rd.name AS "rd_name",
        rd."regionId" AS "rd_region_id"
      ${baseFrom}
      ${whereSql}
      ${orderSql}
      LIMIT ${take} OFFSET ${skip}
    `

    const rows = await this.prisma.$queryRaw<any[]>(listQuery)

    let totalCount = rows.length
    let totalSavingValue = 0

    if (includeCounts || includeTotalSaving) {
      const statsQuery = Prisma.sql`
        SELECT COUNT(*)::int AS total_count,
               COALESCE(SUM(r."potentialSaving"), 0) AS total_saving
        ${baseFrom}
        ${whereSql}
      `
      const stats = await this.prisma.$queryRaw<
        Array<{ total_count: number; total_saving: number }>
      >(statsQuery)

      if (includeCounts) {
        totalCount = stats[0]?.total_count ?? 0
      }
      if (includeTotalSaving) {
        totalSavingValue = stats[0]?.total_saving ?? 0
      }
    }

    const ids = rows.map((row) => row.id)
    const insightMap = new Map<number, { description: string | null }[]>()

    if (ids.length) {
      const insightRows = await this.prisma.$queryRaw<
        Array<{ recommendation_id: number; description: string | null }>
      >(Prisma.sql`
        SELECT rti."A" AS recommendation_id, ri.description
        FROM cloud_provider_driver."_RecommendationToRecommenderInsight" rti
        JOIN cloud_provider_driver.recommender_insight ri ON ri.id = rti."B"
        WHERE rti."A" = ANY(${ids})
          AND ri."isDeleted" = false
      `)

      for (const row of insightRows) {
        const list = insightMap.get(row.recommendation_id) || []
        list.push({ description: row.description })
        insightMap.set(row.recommendation_id, list)
      }
    }

    const nodes: Recommendation[] = rows.map((row) => {
      const jobInfo = row.ji_id
        ? {
            id: row.ji_id,
            integrationId: row.ji_integration_id ?? null,
            integration: row.i_id
              ? {
                  id: row.i_id,
                  name: row.i_name,
                }
              : null,
            resourceType: row.rt_name
              ? {
                  name: row.rt_name,
                  label: row.rt_label,
                }
              : null,
          }
        : null

      const resourceData = row.rd_id
        ? {
            id: row.rd_id,
            name: row.rd_name ?? null,
            regionId: row.rd_region_id ?? null,
            isDeleted: false,
          }
        : null

      return {
        ...row,
        jobInfo,
        resourceData,
        recommenderInsight: insightMap.get(row.id) ?? [],
      }
    })

    const mappedNodes = this.mapRecommendationNodes(nodes)
    const currentPage = ((skip / take) >> 0) + 1
    const nodeCount = mappedNodes.length
    const hasPrevPage = skip > 0
    const hasNextPage = includeCounts
      ? skip + nodeCount < totalCount
      : nodeCount === take

    return {
      pageInfo: {
        currentPage,
        hasNextPage,
        hasPrevPage,
        nodeCount,
      },
      nodes: mappedNodes,
      totalCount: includeCounts ? totalCount : nodeCount,
      ...(includeTotalSaving ? { totalSaving: totalSavingValue } : {}),
    }
  }

  async findAllAndMapping(
    orgId: number,
    findAllRecommendationsArgs?: FindAllRecommendationsArgs,
  ): Promise<IPaginatedType<any>> {
    const recommendationPage = await this.findAll(
      orgId,
      findAllRecommendationsArgs,
    )

    const tempRecommendationPageResultMapping: any = {
      ...recommendationPage,
    }

    const recommendationPageResultMapping: any = {
      pageInfo: tempRecommendationPageResultMapping.pageInfo,
      nodes: tempRecommendationPageResultMapping.nodes.map((node) => ({
        id: node.id,
        title: node.title,
        description: node.description,
        provider: node.provider,
        cloudId: node.cloudId ?? null,
        resourceData: {
          id: node.resourceData?.id,
          name: node.resourceData?.name,
          regionId: node.resourceData?.regionId,
        },
        regionId: node.regionId,
        priority: node.priority,
        potentialSaving: node.potentialSaving,
        currencyUnit: node.currencyUnit,
        cloudState: node.cloudState,
        state: node.state,
        errorState: node.errorState,
        location: node.location,
        action: node.action,
        category: node.category,
        durationInSecond: node.durationInSecond,
        displayResourceConsoleUrl: node.displayResourceConsoleUrl,
        resourceConsoleUrl: node.resourceConsoleUrl,
        categoryResource: node.categoryResource,
        type: node.type,
        createdAt: node.createdAt,
        updatedAt: node.updatedAt,
        jobInfo: { resourceType: node.jobInfo?.resourceType },
        subType: node.subType,
        isCustom: node.isCustom,
        recommenderInsight: node.recommenderInsight,
        resourceType: node.resourceType,
        resourceSubtype: node.resourceSubtype,
        integration: node.integration,
      })),
      totalCount: tempRecommendationPageResultMapping.totalCount,
      totalSaving: tempRecommendationPageResultMapping.totalSaving,
    }

    return recommendationPageResultMapping
  }

  getCategoryResourceMapping() {
    const keys = Object.keys(RECOMMENDATION_CATEGORY_RESOURCE_MAPPING)
    const values = Object.values(RECOMMENDATION_CATEGORY_RESOURCE_MAPPING)
    const mapping = {}
    values.forEach((items, index) => {
      items.forEach((item) => {
        mapping[item] = keys[index]
      })
    })
    return mapping
  }

  getCategoryResource(mapping, node) {
    const resourceType = node.jobInfo?.resourceType?.name
    const subType = node.subType
    const category = node.category

    return (
      mapping[resourceType] ||
      mapping[subType] ||
      mapping[category] ||
      RECOMMENDATION_CATEGORY_RESOURCE.REST
    )
  }

  getRecommendationAging(node) {
    const today = moment().unix()
    const createdAt = moment(node.createdAt).unix()
    return today - createdAt
  }

  getRecommendationResourceSubTypeName(node) {
    const jobResourceTypeName = node.jobInfo?.resourceType?.name
    let resourceType = jobResourceTypeName
      ? RecommendationTypeEnumMapping[jobResourceTypeName]
      : undefined
    if (node.isCustom) {
      resourceType = node.subType
    }
    return resourceType
  }

  getRecommendationResourceType(node) {
    const rcSubtype = this.getRecommendationResourceSubTypeName(node)
    const rcType = Object.keys(RECOMMENDATION_CATEGORY_MAPPING).find((key) =>
      RECOMMENDATION_CATEGORY_MAPPING[key].includes(rcSubtype),
    )
    const label = RECOMMENDATION_TYPE_LABEL_MAPPING[rcType]
    return rcType && label
      ? {
          name: rcType,
          label,
        }
      : null
  }

  getRecommendationResourceSubtype(node) {
    const rcSubtype = this.getRecommendationResourceSubTypeName(node)
    const label = RECOMMENDATION_SUBTYPE_LABEL_MAPPING[rcSubtype]

    return rcSubtype && label
      ? {
          name: rcSubtype,
          label,
        }
      : null
  }

  private buildVariantOrgFilters(
    orgId: number,
  ): Prisma.RecommendationWhereInput[] {
    const orgIdString = String(orgId)
    const keys = ['org_id', 'tenant_id', 'orgId']
    const filters: Prisma.RecommendationWhereInput[] = []

    for (const key of keys) {
      filters.push({
        variant: {
          path: [key],
          equals: orgIdString,
        },
      })
      filters.push({
        variant: {
          path: [key],
          equals: orgId,
        },
      })
    }

    return filters
  }

  private normalizeVariant(variant: any): any | null {
    if (!variant) return null
    if (typeof variant === 'string') {
      try {
        return JSON.parse(variant)
      } catch {
        return null
      }
    }
    return variant
  }

  private getVariantCurrentCost(variant: any): number | null {
    const val = variant?.evidence?.details?.currentCost
    if (val === null || val === undefined) return null
    const num = Number(val)
    return Number.isFinite(num) ? num : null
  }

  private getVariantResourceId(variant: any, fallback?: string): string | null {
    return (
      variant?.resource_id ||
      variant?.resourceId ||
      variant?.resource_name ||
      variant?.resourceName ||
      variant?.mlItemId ||
      fallback ||
      null
    )
  }

  private extractNameFromResourceId(resourceId?: string): string | null {
    if (!resourceId) return null
    const parts = resourceId.split('/').filter(Boolean)
    return parts.length ? parts[parts.length - 1] : null
  }

  private buildResourceConsoleUrlFallback(
    node: Recommendation,
    resourceId?: string | null,
  ): { resourceConsoleUrl: string; displayResourceConsoleUrl: string } | null {
    if (!resourceId) return null
    if (node.provider === CloudProvider.AZURE) {
      return {
        resourceConsoleUrl: `https://portal.azure.com/#@/resource${resourceId}/overview`,
        displayResourceConsoleUrl: 'View resource',
      }
    }
    return null
  }

  private buildResourceDataFallback(node: Recommendation) {
    if (node.resourceDataId) return null
    const variant = this.normalizeVariant((node as any).variant)
    const resourceId = this.getVariantResourceId(
      variant,
      node.recommendationCloudId,
    )
    const name =
      variant?.resource_name ||
      variant?.resourceName ||
      this.extractNameFromResourceId(resourceId)
    const regionId = variant?.region || variant?.regionId || null

    return {
      id: node.resourceDataId ?? node.id,
      cloudId: resourceId || node.recommendationCloudId,
      name: name ?? null,
      jobInfoId: (node as any).jobInfoId ?? 0,
      variant: variant ?? null,
      isDeleted: false,
      resourceState: ResourceDataState.UNKNOWN,
      resourceCreatedTime: null,
      regionId,
      region: null,
      zoneId: null,
      createdBy: null,
      updatedBy: null,
      createdAt: node.createdAt ?? new Date(),
      updatedAt: node.updatedAt ?? new Date(),
      accruedCost: null,
      pricingMode: null,
    }
  }

  private getRecommendationSource(node: Recommendation): RecommendationSource {
    const variant = this.normalizeVariant((node as any).variant)
    const isMl =
      (variant?.evidence?.modelsUsed &&
        Array.isArray(variant.evidence.modelsUsed) &&
        variant.evidence.modelsUsed.length > 0) ||
      variant?.ml_confidence !== undefined ||
      variant?.evidence?.engine

    if (isMl) return RecommendationSource.CUSTOM_ML
    if (node.isCustom) return RecommendationSource.CUSTOM_RULE
    return RecommendationSource.PROVIDER
  }

  private buildVariantFallbackResourceCondition(
    orgId: number,
  ): Prisma.RecommendationWhereInput {
    return {
      AND: [
        { resourceDataId: null },
        { OR: this.buildVariantOrgFilters(orgId) },
      ],
    }
  }

  private buildRecommendationOrgScope(
    orgId: number,
    integrationIds?: number[],
    mode: 'combined' | 'jobInfo' | 'variant' = 'combined',
  ): Prisma.RecommendationWhereInput {
    if (mode === 'variant') {
      return {
        AND: [{ jobInfoId: null }, { OR: this.buildVariantOrgFilters(orgId) }],
      }
    }

    const orFilters: Prisma.RecommendationWhereInput[] = [
      {
        jobInfo: {
          integration: {
            id: integrationIds?.length ? { in: integrationIds } : undefined,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            isDeleted: false,
          },
          isDeleted: false,
        },
      },
    ]

    if (mode === 'combined') {
      orFilters.push(...this.buildVariantOrgFilters(orgId))
    }

    return { OR: orFilters }
  }

  private async buildFindManyArgs(
    orgId: number,
    findAllRecommendationsArgs: FindAllRecommendationsArgs,
    options?: {
      orgScope?: 'combined' | 'jobInfo' | 'variant'
      includeVariantResourceFallback?: boolean
    },
  ): Promise<
    | Prisma.RecommendationFindManyArgs
    | Prisma.SnapshotRecommendationFindManyArgs
  > {
    const { filter, orderBy, cursor, take, skip, distinct, fromDate, toDate } =
      findAllRecommendationsArgs || {}

    const {
      search,
      provider,
      priority,
      recommendationResourceType,
      recommendationResourceSubtype,
      group,
      region,
      integrationIds,
      accountNames,
      recommendationTypes,
      recommendationType,
      state,
      productIds,
      customerIds,
      commonServiceIds,
      generatedBy,
      category,
      serviceGroups,
      service,
      resourceCloudId,
      cloudName,
      resourceName,
    } = filter

    let { resourceDataIds } = filter

    const subTypeFromResourceType: string[] = []
    if (recommendationResourceType?.length) {
      recommendationResourceType.forEach((type) => {
        if (RECOMMENDATION_CATEGORY_MAPPING[type]) {
          subTypeFromResourceType.push(...RECOMMENDATION_CATEGORY_MAPPING[type])
        }
      })
    }

    const subtypeValues: string[] = recommendationResourceSubtype
      ? [...recommendationResourceSubtype]
      : []
    // Add more keys to get conditions for Job Info -> Resource Type
    // Eg: IDLE_VM has 2 values: IDLE_VM and IdleVmRecommender
    if (recommendationResourceSubtype?.length) {
      recommendationResourceSubtype.forEach((subtype) => {
        if (
          RecommendationTypeEnum[subtype] &&
          RecommendationTypeEnum[subtype] !== (subtype as string)
        ) {
          subtypeValues.push(RecommendationTypeEnum[subtype])
        }
      })
    }

    let convertGrouping: string[] = []
    if (group?.length) {
      group.forEach((type) => {
        convertGrouping = convertGrouping.concat(
          ...RECOMMENDATION_CATEGORY_MAPPING[type],
        )
      })
    }

    let categoryResource: string[] = []
    let categoryRest: string[] = []
    if (category?.length) {
      category.forEach((item) => {
        if (RECOMMENDATION_CATEGORY_RESOURCE_MAPPING[item]) {
          categoryResource = [
            ...categoryResource,
            ...RECOMMENDATION_CATEGORY_RESOURCE_MAPPING[item],
          ]
        }
      })

      if (category.includes(RECOMMENDATION_CATEGORY_RESOURCE.REST)) {
        const vals = Object.values(RECOMMENDATION_CATEGORY_RESOURCE_MAPPING)
        vals.forEach((items) =>
          items.forEach((item) => {
            categoryRest.push(item)
          }),
        )
      }

      if (categoryRest.length && categoryResource.length) {
        categoryRest = categoryRest.filter(
          (item) => !categoryResource.includes(item),
        )
      }
    }

    // Convert service groups to categories/subTypes
    let categoriesFromServiceGroups: string[] = []
    if (serviceGroups?.length) {
      categoriesFromServiceGroups =
        getCategoriesFromServiceGroups(serviceGroups)

      // Also expand to include alternative names (like RecommendationTypeEnum mappings)
      // Similar to how recommendationResourceSubtype is expanded
      const expandedCategories: string[] = [...categoriesFromServiceGroups]
      categoriesFromServiceGroups.forEach((category) => {
        if (
          RecommendationTypeEnum[category] &&
          RecommendationTypeEnum[category] !== (category as string)
        ) {
          expandedCategories.push(RecommendationTypeEnum[category])
        }
      })
      categoriesFromServiceGroups = expandedCategories
    }

    const isProductFilter = productIds && productIds.length
    const isCustomerFilter = customerIds && customerIds.length
    const isCommonServiceFilter = commonServiceIds && commonServiceIds.length
    const isFetchSnapshot = fromDate && toDate
    const trimmedResourceCloudId = resourceCloudId?.trim()
    const trimmedCloudName = cloudName?.trim()
    const trimmedResourceName = resourceName?.trim()
    const useRecommendationCloudIdOnly = Boolean(
      trimmedResourceCloudId || trimmedCloudName,
    )
    let resourceData
    const allowVariantFallback = !integrationIds?.length
    const orgScopeMode =
      options?.orgScope ?? (allowVariantFallback ? 'combined' : 'jobInfo')
    const includeVariantResourceFallback =
      options?.includeVariantResourceFallback ?? allowVariantFallback
    const orgScopeFilter = this.buildRecommendationOrgScope(
      orgId,
      integrationIds,
      orgScopeMode,
    )
    const variantResourceFallback = includeVariantResourceFallback
      ? this.buildVariantFallbackResourceCondition(orgId)
      : undefined

    const dateRange: DateRange = {
      from: moment.utc(fromDate).startOf('day').toDate(),
      to: moment.utc(toDate).endOf('day').toDate(),
    }

    if (isProductFilter || isCustomerFilter) {
      if (isFetchSnapshot) {
        resourceData = await this.prisma.snapshotProductMapping.findMany({
          distinct: ['resourceDataId'],
          where: {
            date: {
              gte: dateRange.from,
              lte: dateRange.to,
            },
            isDeleted: false,
            productId: {
              in: productIds ? productIds : customerIds,
            },
          },
          select: {
            resourceDataId: true,
          },
          orderBy: { date: 'desc' },
        })
      } else {
        resourceData = await this.prisma.productMapping.findMany({
          where: {
            isDeleted: false,
            orgId,
            productId: {
              in: productIds ? productIds : customerIds,
            },
          },
          select: {
            resourceDataId: true,
          },
        })
      }
      resourceDataIds = resourceData?.map(
        (productMapping) => productMapping.resourceDataId,
      )
    }

    if (isCommonServiceFilter) {
      if (isFetchSnapshot) {
        resourceData = await this.prisma.snapshotCommonService.findMany({
          distinct: ['resourceDataId'],
          where: {
            date: {
              gte: dateRange.from,
              lte: dateRange.to,
            },
            isDeleted: false,
            commonServiceId: { in: commonServiceIds },
          },
          select: {
            resourceDataId: true,
          },
          orderBy: { date: 'desc' },
        })
      } else {
        resourceData = await this.prisma.commonServiceMapping.findMany({
          where: {
            isDeleted: false,
            orgId,
            commonServiceId: { in: commonServiceIds },
          },
          select: {
            resourceDataId: true,
          },
        })
      }

      resourceDataIds = resourceData.map((item) => item.resourceDataId)
    }

    // When filtering by cloud ID, always use recommendationCloudId and ignore resourceDataIds.
    if (trimmedResourceCloudId || trimmedCloudName) {
      resourceDataIds = undefined
    }

    const recommendationCloudIdFilter:
      | Prisma.RecommendationWhereInput
      | undefined = trimmedResourceCloudId
      ? {
          recommendationCloudId: {
            contains: trimmedResourceCloudId,
            mode: Prisma.QueryMode.insensitive,
          },
        }
      : trimmedCloudName
      ? {
          recommendationCloudId: {
            contains: trimmedCloudName,
            mode: Prisma.QueryMode.insensitive,
          },
        }
      : undefined

    const resourceNameFilter:
      | Prisma.RecommendationWhereInput
      | Prisma.SnapshotRecommendationWhereInput
      | undefined = trimmedResourceName
      ? (() => {
          const hasWildcard = /[%*]/.test(trimmedResourceName)
          const wildcardValue = trimmedResourceName.replace(/[%*]/g, '')
          if (hasWildcard && !wildcardValue) return undefined

          if (hasWildcard) {
            return {
              OR: [
                {
                  resourceData: {
                    name: {
                      contains: wildcardValue,
                      mode: Prisma.QueryMode.insensitive,
                    },
                    isDeleted: false,
                  },
                },
                {
                  recommendationCloudId: {
                    contains: wildcardValue,
                    mode: Prisma.QueryMode.insensitive,
                  },
                },
                {
                  variant: {
                    path: ['resource_name'],
                    string_contains: wildcardValue,
                  },
                },
                {
                  variant: {
                    path: ['resourceName'],
                    string_contains: wildcardValue,
                  },
                },
                {
                  variant: {
                    path: ['resource_id'],
                    string_contains: wildcardValue,
                  },
                },
                {
                  variant: {
                    path: ['resourceId'],
                    string_contains: wildcardValue,
                  },
                },
              ],
            }
          }

          const suffix = trimmedResourceName.includes('/')
            ? trimmedResourceName
            : `/${trimmedResourceName}`

          return {
            OR: [
              {
                resourceData: {
                  name: {
                    equals: trimmedResourceName,
                    mode: Prisma.QueryMode.insensitive,
                  },
                  isDeleted: false,
                },
              },
              {
                recommendationCloudId: {
                  equals: trimmedResourceName,
                  mode: Prisma.QueryMode.insensitive,
                },
              },
              {
                recommendationCloudId: {
                  endsWith: suffix,
                  mode: Prisma.QueryMode.insensitive,
                },
              },
              {
                variant: {
                  path: ['resource_name'],
                  equals: trimmedResourceName,
                },
              },
              {
                variant: {
                  path: ['resource_name'],
                  string_ends_with: trimmedResourceName,
                },
              },
              {
                variant: {
                  path: ['resourceName'],
                  equals: trimmedResourceName,
                },
              },
              {
                variant: {
                  path: ['resourceName'],
                  string_ends_with: trimmedResourceName,
                },
              },
              {
                variant: {
                  path: ['resource_id'],
                  equals: trimmedResourceName,
                },
              },
              {
                variant: {
                  path: ['resource_id'],
                  string_ends_with: trimmedResourceName,
                },
              },
              {
                variant: {
                  path: ['resourceId'],
                  equals: trimmedResourceName,
                },
              },
              {
                variant: {
                  path: ['resourceId'],
                  string_ends_with: trimmedResourceName,
                },
              },
            ],
          }
        })()
      : undefined

    function buildResourceSubtypeCondition(
      values: string[],
    ):
      | Prisma.RecommendationWhereInput
      | Prisma.SnapshotRecommendationWhereInput {
      return {
        OR: [
          {
            jobInfo: {
              resourceType: {
                name: {
                  in: values,
                },
              },
            },
          },
          {
            subType: {
              in: values,
            },
          },
        ],
      }
    }
    function buildServiceGroupCondition(
      values: string[],
    ):
      | Prisma.RecommendationWhereInput
      | Prisma.SnapshotRecommendationWhereInput {
      return {
        OR: [
          {
            jobInfo: {
              resourceType: {
                name: {
                  in: values,
                },
              },
            },
          },
          {
            subType: {
              in: values,
            },
          },
          {
            category: {
              in: values,
            },
          },
        ],
      }
    }

    let resourceDataOr: Prisma.RecommendationWhereInput[] | undefined
    if (!useRecommendationCloudIdOnly) {
      resourceDataOr = [
        {
          type: 'ACCOUNT',
          resourceDataId: null,
        },
        {
          type: 'ASSET',
          resourceData: {
            isDeleted: false,
            jobInfo: {
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                isDeleted: false,
              },
            },
          },
        },
        {
          type: 'LICENSING',
          resourceData: {
            isDeleted: false,
            jobInfo: {
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                isDeleted: false,
              },
            },
          },
        },
        {
          type: 'APP_SERVICE',
          resourceData: {
            isDeleted: false,
            jobInfo: {
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                isDeleted: false,
              },
            },
          },
        },
      ]

      if (variantResourceFallback) {
        resourceDataOr.push(variantResourceFallback)
      }
    }

    const where:
      | Prisma.RecommendationWhereInput
      | Prisma.SnapshotRecommendationWhereInput = {
      OR: search
        ? [
            {
              description: {
                contains: search,
                mode: 'insensitive',
              },
            },
            {
              title: {
                contains: search,
                mode: 'insensitive',
              },
            },
          ]
        : undefined,
      AND: {
        ...orgScopeFilter,
        provider: {
          in: provider?.length ? provider : undefined,
        },
        priority: {
          in: priority?.length ? priority : undefined,
        },
        type: recommendationTypes?.length
          ? {
              in: recommendationTypes,
            }
          : undefined,
        resourceData: resourceDataIds?.length
          ? {
              id: {
                in: resourceDataIds,
              },
              isDeleted: false,
              jobInfo: {
                integration: {
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                  isDeleted: false,
                },
              },
            }
          : isProductFilter || isCustomerFilter
          ? { id: { in: [] } }
          : undefined,
        isDeleted: false,
        state: state?.length
          ? { in: state }
          : {
              notIn: PRISMA_EXCLUDED_RECOMMENDATION_STATES,
            },

        AND: [
          resourceDataIds?.length || !resourceDataOr?.length
            ? undefined
            : {
                OR: resourceDataOr,
              },
          recommendationCloudIdFilter,
          resourceNameFilter,

          region?.length
            ? {
                OR: [
                  {
                    regionId: {
                      in: region,
                    },
                  },
                  ...region.map((item) => ({
                    variant: {
                      path: ['region'],
                      equals: item,
                    },
                  })),
                ],
              }
            : undefined,

          accountNames?.length
            ? {
                OR: [
                  ...accountNames.map((item) => ({
                    variant: {
                      path: ['account_name'],
                      equals: item,
                    },
                  })),
                  ...accountNames.map((item) => ({
                    variant: {
                      path: ['evidence', 'account_name'],
                      equals: item,
                    },
                  })),
                ],
              }
            : undefined,

          recommendationType?.length
            ? {
                subType: {
                  in: recommendationType,
                },
              }
            : undefined,

          service?.length
            ? {
                OR: service.map((item) => ({
                  variant: {
                    path: ['service'],
                    equals: item,
                  },
                })),
              }
            : undefined,

          subTypeFromResourceType?.length
            ? buildResourceSubtypeCondition(subTypeFromResourceType)
            : undefined,

          subtypeValues?.length
            ? buildResourceSubtypeCondition(subtypeValues)
            : undefined,

          convertGrouping?.length
            ? buildResourceSubtypeCondition(convertGrouping)
            : undefined,

          categoriesFromServiceGroups?.length
            ? buildServiceGroupCondition(categoriesFromServiceGroups)
            : undefined,

          categoryResource?.length
            ? {
                OR: [
                  {
                    jobInfo: {
                      resourceType: {
                        name: {
                          in: categoryResource?.length
                            ? categoryResource
                            : undefined,
                        },
                      },
                    },
                  },
                  {
                    subType: {
                      in: categoryResource?.length
                        ? categoryResource
                        : undefined,
                    },
                  },
                  categoryRest?.length
                    ? {
                        AND: [
                          {
                            jobInfo: {
                              resourceType: {
                                name: {
                                  notIn: categoryRest,
                                },
                              },
                            },
                          },
                          {
                            subType: {
                              notIn: categoryRest,
                            },
                          },
                        ],
                      }
                    : undefined,
                ],
              }
            : undefined,
          !categoryResource?.length && categoryRest?.length
            ? buildResourceSubtypeCondition(categoryRest)
            : undefined,
        ],
        isCustom: generatedBy?.length
          ? generatedBy.length == 1
            ? generatedBy[0] // false or true
            : undefined
          : undefined,
        date:
          fromDate && toDate
            ? {
                gte: dateRange.from,
                lte: dateRange.to,
              }
            : undefined,
      },
    }

    return {
      where,
      include: {
        jobInfo: {
          include: {
            resourceType: true,
            integration: true,
          },
        },
        resourceData: true,
        recommenderInsight: true,
      },
      orderBy: this.buildOrderBy(orderBy),
      cursor: cursor ? cursor : undefined,
      take: take ? take : PaginationConstant.DEFAULT_TAKE,
      skip: skip ? skip : PaginationConstant.DEFAULT_SKIP,
      distinct: distinct ? distinct : undefined,
    }
  }

  private buildOrderBy(
    orderBy: Array<RecommendationOrder>,
  ):
    | Prisma.RecommendationOrderByWithRelationInput
    | Array<Prisma.RecommendationOrderByWithRelationInput> {
    if (!orderBy || orderBy.length === 0) {
      return {
        [RecommendationOrderField.potentialSaving]: {
          sort: OrderDirection.desc,
          nulls: 'last',
        },
      }
    }

    return orderBy.map((order) => {
      switch (order.field) {
        // Exception
        case RecommendationOrderField.assetName:
          return {
            resourceData: {
              name: order.direction,
            },
          }
        case RecommendationOrderField.accountName:
          return {
            jobInfo: {
              integration: {
                name: order.direction,
              },
            },
          }
        case RecommendationOrderField.confidence:
          // Confidence is derived from recommendation.variant, so ordering is
          // handled by raw SQL or post-fetch manual sorting.
          return {
            updatedAt: OrderDirection.desc,
          }
      }
      return {
        [order.field]: order.direction,
      }
    })
  }

  private buildManualOrder(
    nodes: Recommendation[],
    orderBy?: RecommendationOrder[],
  ): void {
    const orders =
      orderBy && orderBy.length
        ? orderBy
        : [
            {
              field: RecommendationOrderField.potentialSaving,
              direction: OrderDirection.desc,
            },
          ]

    nodes.sort((a, b) => {
      for (const order of orders) {
        const aValue = this.getRecommendationOrderValue(a, order.field)
        const bValue = this.getRecommendationOrderValue(b, order.field)
        const comparison = this.compareRecommendationOrderValues(
          aValue,
          bValue,
          order.direction,
          order.field,
        )
        if (comparison !== 0) {
          return comparison
        }
      }

      return 0
    })
  }

  private buildRawOrderBySql(orderBy?: RecommendationOrder[]): Prisma.Sql {
    const orders =
      orderBy && orderBy.length
        ? orderBy
        : [
            {
              field: RecommendationOrderField.potentialSaving,
              direction: OrderDirection.desc,
            },
          ]

    const fieldMap: Record<RecommendationOrderField, string> = {
      [RecommendationOrderField.id]: 'r.id',
      [RecommendationOrderField.createdAt]: 'r."createdAt"',
      [RecommendationOrderField.updatedAt]: 'r."updatedAt"',
      [RecommendationOrderField.description]: 'r.description',
      [RecommendationOrderField.confidence]:
        "CASE WHEN jsonb_typeof(r.variant->'ml_confidence') = 'number' THEN (r.variant->>'ml_confidence')::double precision * CASE WHEN (r.variant->>'ml_confidence')::double precision <= 1 THEN 100 ELSE 1 END ELSE NULL END",
      [RecommendationOrderField.provider]: 'r.provider',
      [RecommendationOrderField.priority]: 'r.priority',
      [RecommendationOrderField.state]: 'r.state',
      [RecommendationOrderField.region]: 'r."regionId"',
      [RecommendationOrderField.potentialSaving]: 'r."potentialSaving"',
      [RecommendationOrderField.assetName]: 'r."recommendationCloudId"',
      [RecommendationOrderField.accountName]: 'r."recommendationCloudId"',
    }

    const orderParts = orders.map((order) => {
      const column = fieldMap[order.field]
      const direction = order.direction === OrderDirection.asc ? 'ASC' : 'DESC'
      const nulls =
        order.field === RecommendationOrderField.potentialSaving ||
        order.field === RecommendationOrderField.confidence
          ? ' NULLS LAST'
          : ''
      return Prisma.sql`${Prisma.raw(column)} ${Prisma.raw(
        `${direction}${nulls}`,
      )}`
    })

    return Prisma.sql`ORDER BY ${Prisma.join(orderParts, ', ')}`
  }

  private canUseRawSql(args?: FindAllRecommendationsArgs): boolean {
    if (!args) return true

    const { fromDate, toDate, cursor, distinct } = args
    if (fromDate || toDate || cursor || distinct) return false

    const filter = args.filter || {}
    if (filter.integrationIds?.length) return false
    if (
      filter.recommendationResourceType?.length ||
      filter.recommendationResourceSubtype?.length ||
      filter.group?.length ||
      filter.category?.length ||
      filter.serviceGroups?.length ||
      filter.productIds?.length ||
      filter.customerIds?.length ||
      filter.commonServiceIds?.length ||
      filter.resourceDataIds?.length
    ) {
      return false
    }

    if (filter.generatedBy?.length && filter.generatedBy.length > 1) {
      return false
    }

    const allowedOrderFields = new Set<RecommendationOrderField>([
      RecommendationOrderField.id,
      RecommendationOrderField.createdAt,
      RecommendationOrderField.updatedAt,
      RecommendationOrderField.confidence,
      RecommendationOrderField.provider,
      RecommendationOrderField.priority,
      RecommendationOrderField.state,
      RecommendationOrderField.region,
      RecommendationOrderField.potentialSaving,
    ])

    if (args.orderBy?.some((order) => !allowedOrderFields.has(order.field))) {
      return false
    }

    return true
  }

  private mapRecommendationNodes(
    nodes: Recommendation[],
  ): RecommendationEntity[] {
    const cateResourceMapping = this.getCategoryResourceMapping()

    return nodes.map((node) => {
      const variant = this.normalizeVariant((node as any).variant)
      const resourceId = this.getVariantResourceId(
        variant,
        node.recommendationCloudId,
      )
      const resourceConsoleFallback = this.buildResourceConsoleUrlFallback(
        node,
        resourceId,
      )
      const variantCurrentCost = this.getVariantCurrentCost(variant)
      const confidence = this.getRecommendationConfidence(node)
      const monthSpend = (node as any).currentCost ?? variantCurrentCost ?? null
      const cloudId =
        node.provider === CloudProvider.AZURE
          ? this.extractNameFromResourceId(node.recommendationCloudId)
          : node.recommendationCloudId ?? null
      return {
        ...node,
        source: this.getRecommendationSource(node),
        resourceData: node.resourceData || this.buildResourceDataFallback(node),
        cloudId,
        ...(this.getRecommendationResourceType(node)
          ? {
              resourceType: this.getRecommendationResourceType(node),
            }
          : {}),
        ...(this.getRecommendationResourceSubtype(node)
          ? {
              resourceSubtype: this.getRecommendationResourceSubtype(node),
            }
          : {}),
        integration: node?.jobInfo?.integrationId
          ? {
              id: node.jobInfo.integrationId,
              name: node.jobInfo.integration?.name,
            }
          : null,
        resourceConsoleUrl:
          node.resourceConsoleUrl ||
          resourceConsoleFallback?.resourceConsoleUrl ||
          null,
        displayResourceConsoleUrl:
          node.displayResourceConsoleUrl ||
          resourceConsoleFallback?.displayResourceConsoleUrl ||
          null,
        durationInSecond: this.getRecommendationAging(node),
        categoryResource: this.getCategoryResource(cateResourceMapping, node),
        monthSpend,
        confidence,
        yearPotentialSaving: node.potentialSaving
          ? node.potentialSaving * 12
          : null,
        yearForecast: monthSpend ? monthSpend * 12 : null,
      }
    })
  }

  private getRecommendationOrderValue(
    node: Recommendation,
    field: RecommendationOrderField,
  ): string | number | Date | null {
    switch (field) {
      case RecommendationOrderField.assetName:
        return node.resourceData?.name ?? null
      case RecommendationOrderField.accountName:
        return node.jobInfo?.integration?.name ?? null
      case RecommendationOrderField.region:
        return node.regionId ?? null
      case RecommendationOrderField.confidence:
        return this.getRecommendationConfidence(node)
      case RecommendationOrderField.createdAt:
        return node.createdAt ?? null
      case RecommendationOrderField.updatedAt:
        return node.updatedAt ?? null
      default:
        return (node as any)[field] ?? null
    }
  }

  private compareRecommendationOrderValues(
    aValue: string | number | Date | null,
    bValue: string | number | Date | null,
    direction: OrderDirection,
    field: RecommendationOrderField,
  ): number {
    const aNull = aValue === null || aValue === undefined
    const bNull = bValue === null || bValue === undefined

    if (aNull || bNull) {
      if (aNull && bNull) return 0

      const nullsLast =
        field === RecommendationOrderField.potentialSaving ||
        field === RecommendationOrderField.confidence
          ? true
          : direction === OrderDirection.asc

      if (aNull) return nullsLast ? 1 : -1
      return nullsLast ? -1 : 1
    }

    const aComparable = aValue instanceof Date ? aValue.getTime() : aValue
    const bComparable = bValue instanceof Date ? bValue.getTime() : bValue

    if (typeof aComparable === 'string' || typeof bComparable === 'string') {
      const aStr = String(aComparable)
      const bStr = String(bComparable)
      const result = aStr.localeCompare(bStr)
      return direction === OrderDirection.asc ? result : -result
    }

    const result = Number(aComparable) - Number(bComparable)
    return direction === OrderDirection.asc ? result : -result
  }

  private hasConfidenceOrder(orderBy?: RecommendationOrder[]): boolean {
    return Boolean(
      orderBy?.some(
        (order) => order.field === RecommendationOrderField.confidence,
      ),
    )
  }

  private getRecommendationConfidence(node: Recommendation): number | null {
    const variant = this.normalizeVariant((node as any).variant)
    const rawConfidence = variant?.ml_confidence

    if (typeof rawConfidence !== 'number' || Number.isNaN(rawConfidence)) {
      return null
    }

    return rawConfidence <= 1 ? rawConfidence * 100 : rawConfidence
  }

  // ------------------- CONTAINER -------------------

  async describeContainerNodeRecommendations(
    user: CurrentUserInterface,
    args: DescribeContainerNodeRecommendationsArgs,
  ): Promise<IPaginatedType<RecommendationEntity>> {
    const {
      filter: { nodeId, clusterIds },
    } = args

    const containerNodes = await this.prisma.containerNode.findMany({
      where: {
        isDeleted: false,
        id: nodeId ?? undefined,
        container: {
          id: clusterIds?.length
            ? {
                in: clusterIds,
              }
            : undefined,
          resourceData: {
            jobInfo: {
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
                isDeleted: false,
              },
            },
          },
        },
      },
      include: {
        container: {
          include: {
            resourceData: {
              include: {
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
            },
          },
        },
      },
    })
    if (!containerNodes?.length) {
      throw new BadRequestException(ErrorMessage.CLUSTER_NODE_NOT_FOUND)
    }

    let recommendations: Recommendation[] = []
    let query: Prisma.RecommendationFindManyArgs = {}
    let totalSavingAggregated: Prisma.GetRecommendationAggregateType<{
      where: Prisma.RecommendationWhereInput
      _sum: {
        potentialSaving: true
      }
    }>

    // let nodes:

    const providers: CloudProvider[] = containerNodes.map(
      (cn) => cn.container.resourceData.jobInfo.integration.provider,
    )
    if (
      providers.every((p) =>
        [CloudProvider.AWS, CloudProvider.GCP, CloudProvider.AZURE].includes(p),
      )
    ) {
      const nodeCloudIds = containerNodes.map((cn) => cn.cloudId)
      const integrationIds = containerNodes.map(
        (cn) => cn.container.resourceData.jobInfo.integrationId,
      )

      const resourceData = await this.prisma
        .withExtension()
        .resourceData.findMany({
          where: {
            cloudId: {
              in: nodeCloudIds,
            },
            jobInfo: {
              integration: {
                id: { in: integrationIds },
                isDeleted: false,
              },
            },
            isDeleted: false,
          },
        })

      query = this.buildContainerNodeRecommendationFindManyArgs(user, {
        ...args,
        filter: {
          ...args?.filter,
          integrationIds,
          resourceDataIds: resourceData.map((rd) => rd.id),
        },
      })

      recommendations = await this.prisma.recommendation.findMany(query)

      totalSavingAggregated = await this.prisma.recommendation.aggregate({
        where: query.where,
        _sum: {
          potentialSaving: true,
        },
      })
    } else {
      recommendations = []
      query = {}
    }

    return PaginationUtils.buildPaginated(
      this.prisma.recommendation,
      recommendations.map((recommendation) => ({
        ...recommendation,
        resourceType: this.getRecommendationResourceType(recommendation),
        resourceSubtype: this.getRecommendationResourceSubtype(recommendation),
        integration: recommendation?.jobInfo?.integrationId
          ? {
              id: recommendation.jobInfo.integrationId,
              name: recommendation.jobInfo.integration?.name,
            }
          : null,
        durationInSecond: this.getRecommendationAging(recommendation),
      })),
      query,
      {
        totalSaving: totalSavingAggregated?._sum?.potentialSaving || 0,
      },
    )
  }

  private buildContainerNodeRecommendationFindManyArgs(
    user: CurrentUserInterface,
    args: DescribeContainerNodeRecommendationsArgs,
  ): Prisma.RecommendationFindManyArgs {
    const { filter, cursor, take, skip, distinct } = args || {}

    const { integrationId, integrationIds, resourceDataIds } = filter

    const where: Prisma.RecommendationWhereInput = {
      AND: {
        resourceDataId: resourceDataIds?.length
          ? {
              in: resourceDataIds,
            }
          : undefined,
        jobInfo: {
          integration: {
            id:
              integrationId ??
              (integrationIds?.length
                ? {
                    in: integrationId,
                  }
                : undefined),
            ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
            isDeleted: false,
          },
        },
        isDeleted: false,
        state: { notIn: [RecommendationState.DISMISSED] },
        AND: resourceDataIds?.length
          ? undefined
          : {
              OR: [
                {
                  type: 'ACCOUNT',
                  resourceDataId: null,
                },
                {
                  type: 'ASSET',
                  resourceData: {
                    isDeleted: false,
                    jobInfo: {
                      integration: {
                        ...IntegrationUtils.getPrismaOrgIdQueryInput(
                          user.orgId,
                        ),
                        isDeleted: false,
                      },
                    },
                  },
                },
                {
                  type: 'LICENSING',
                  resourceData: {
                    isDeleted: false,
                    jobInfo: {
                      integration: {
                        ...IntegrationUtils.getPrismaOrgIdQueryInput(
                          user.orgId,
                        ),
                        isDeleted: false,
                      },
                    },
                  },
                },
                {
                  type: 'APP_SERVICE',
                  resourceData: {
                    isDeleted: false,
                    jobInfo: {
                      integration: {
                        ...IntegrationUtils.getPrismaOrgIdQueryInput(
                          user.orgId,
                        ),
                        isDeleted: false,
                      },
                    },
                  },
                },
              ],
            },
      },
    }

    const include: Prisma.RecommendationFindManyArgs['include'] = {
      jobInfo: {
        include: {
          resourceType: true,
          integration: true,
        },
      },
      resourceData: true,
      recommenderInsight: true,
    }

    return {
      where,
      include,
      orderBy: {
        [RecommendationOrderField.potentialSaving]: {
          sort: OrderDirection.desc,
          nulls: 'last',
        },
      },
      cursor,
      take,
      skip,
      distinct,
    }
  }

  async potentialSavingSummaryReport(
    orgId: number,
  ): Promise<PotentitalSavingSummaryReport> {
    const data = await this.potentialSavingSummary(orgId)
    const dataForm = {
      data: JSON.stringify(data),
      type: ReportType.PDF,
      service: ReportServiceType.POTENTIAL_SAVING,
    }
    const response = await HttpUtils.postJson(
      `${process.env.REPORT_API_URI}/reports`,
      dataForm,
      {
        'x-user-id': process.env.USER_CALLBACK,
      },
    )

    return { url: response.url }
  }

  async potentialSavingSummary(
    orgId: number,
  ): Promise<PotentitalSavingSummary> {
    const averageCostLast15Days = await this.prisma.costBilling.aggregate({
      _avg: {
        amountInUsd: true,
      },
      where: {
        jobInfo: {
          integration: {
            isDeleted: false,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
        },
        date: {
          gte: moment().subtract(15, 'days').toDate(),
        },
      },
    })

    const categories = await this.getPotentialSavingCategories(orgId)

    return {
      monthlySpend: averageCostLast15Days._avg.amountInUsd * 30,
      categories,
    }
  }

  async potentialSavingByCategoryResource(
    orgId: number,
    provider: CloudProvider,
  ): Promise<PotentitalSavingCategoryResource[]> {
    const recommendations = await this.getAllRecommendations(orgId, {
      provider,
    })

    const categories = {}
    Object.keys(RECOMMENDATION_CATEGORY_RESOURCE_LABEL).forEach((cate) => {
      categories[cate] = {
        type: cate,
        potentialSavings: 0,
        count: 0,
      }
    })
    recommendations.forEach((recommendation: Recommendation) => {
      const type = recommendation.jobInfo.resourceType.name
      const subType = recommendation.subType
      let isRest = true
      for (const cate of Object.keys(
        RECOMMENDATION_CATEGORY_RESOURCE_MAPPING,
      )) {
        if (
          RECOMMENDATION_CATEGORY_RESOURCE_MAPPING[cate].includes(type) ||
          RECOMMENDATION_CATEGORY_RESOURCE_MAPPING[cate].includes(subType)
        ) {
          categories[cate].potentialSavings += recommendation.potentialSaving
          categories[cate].count++
          isRest = false
          break
        }
      }

      if (isRest) {
        categories[RECOMMENDATION_CATEGORY_RESOURCE.REST].count++
        categories[RECOMMENDATION_CATEGORY_RESOURCE.REST].potentialSavings +=
          recommendation.potentialSaving
      }
    })

    const skuCount = await this.getSkuRecommendationCount(orgId, { provider })

    categories['SKU'] = skuCount.reduce(
      (prev, cur) => ({
        ...prev,
        potentialSavings: prev.potentialSavings + cur._sum.savings,
        count: prev.count + cur._count,
      }),
      {
        type: 'SKU',
        potentialSavings: 0,
        count: 0,
      },
    )

    return Object.values(categories)
  }

  async getPotentialSavingCategories(
    orgId: number,
  ): Promise<PotentitalSavingCategory[]> {
    const recommendations = await this.prisma.recommendation.findMany({
      where: {
        jobInfo: {
          integration: {
            isDeleted: false,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
        },
        potentialSaving: {
          gt: 0,
        },
        isDeleted: false,
        state: {
          notIn: PRISMA_EXCLUDED_RECOMMENDATION_STATES,
        },
        AND: {
          OR: [
            {
              type: 'ACCOUNT',
              resourceDataId: null,
            },
            {
              type: 'ASSET',
              resourceData: {
                isDeleted: false,
                jobInfo: {
                  integration: {
                    ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                    isDeleted: false,
                  },
                },
              },
            },
            {
              type: 'LICENSING',
              resourceData: {
                isDeleted: false,
                jobInfo: {
                  integration: {
                    ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                    isDeleted: false,
                  },
                },
              },
            },
            {
              type: 'APP_SERVICE',
              resourceData: {
                isDeleted: false,
                jobInfo: {
                  integration: {
                    ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                    isDeleted: false,
                  },
                },
              },
            },
          ],
        },
      },
      orderBy: {
        potentialSaving: {
          sort: OrderDirection.desc,
          nulls: 'last',
        },
      },
      include: {
        jobInfo: {
          include: {
            resourceType: true,
          },
        },
      },
    })

    const categories = {}
    Object.keys(RECOMMENDATION_CATEGORY_MAPPING).forEach((cate) => {
      categories[cate] = {
        type: cate,
        monthly: 0,
        annual: 0,
        data: [],
      }
    })
    recommendations.forEach((recommendation: Recommendation) => {
      const type = recommendation.jobInfo.resourceType.name
      const subType = recommendation.subType
      for (const cate of Object.keys(RECOMMENDATION_CATEGORY_MAPPING)) {
        if (
          RECOMMENDATION_CATEGORY_MAPPING[cate].includes(type) ||
          RECOMMENDATION_CATEGORY_MAPPING[cate].includes(subType)
        ) {
          let potentialSavingMonthly = recommendation.potentialSaving
          if (
            subType === CustomRecommendationSubTypeEnum.PURCHASE_PLANNING_RI
          ) {
            // because potentialSaving for 3 year
            potentialSavingMonthly = recommendation.potentialSaving / (12 * 3)
          }
          categories[cate].data.push(recommendation)
          categories[cate].monthly += potentialSavingMonthly
          categories[cate].annual += potentialSavingMonthly * 12
          break
        }
      }
    })
    return Object.values(categories)
  }

  async overviewSummaryCard(
    orgId: number,
    provider?: CloudProvider,
  ): Promise<RecommendationOverviewSummaryCard> {
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_KEY_RECOMMENDATION_OVERVIEW_CARD,
      orgId,
      provider || 'ALL_PROVIDER',
    )

    try {
      const cachedValue = await this.redisCacheService.get(cacheKey)
      if (cachedValue) {
        return cachedValue
      }
    } catch (e) {
      this.logger.error(
        `Cache get failed, falling back to database:  ${JSON.stringify(e)}`,
      )
    }

    // If no provider is specified, it means all providers will be included.
    const providers = provider ? [provider] : await this.getListProviders(orgId)

    const { where } = this.getFindManyRecommendationsArgs(orgId, {
      provider: { in: providers },
    })

    let totalCount = 0,
      potentialSavings = 0,
      currentSpend = 0

    const metricAggregate = await this.prisma.recommendation.aggregate({
      where,
      _sum: {
        potentialSaving: true,
        currentCost: true,
      },
      _count: true,
    })

    const skuArgs = {
      where: {
        orgId,
        integration: {
          provider: { in: providers },
        },
      },
      _sum: {
        savings: true,
        currentPrice: true,
      },
      _count: true,
    } as any
    const skuAggregates = await Promise.all([
      this.prisma.skuProviderRecommendation.aggregate(skuArgs),
      this.prisma.skuPlatformRecommendation.aggregate(skuArgs),
      this.prisma.skuRegionRecommendation.aggregate(skuArgs),
    ])

    totalCount =
      metricAggregate._count +
      skuAggregates.reduce((acc, cur) => acc + (cur._count as number), 0)
    potentialSavings =
      (metricAggregate._sum.potentialSaving || 0) +
      skuAggregates.reduce((acc, cur) => acc + (cur._sum.savings || 0), 0)
    currentSpend =
      (metricAggregate._sum.currentCost || 0) +
      skuAggregates.reduce((acc, cur) => acc + (cur._sum.currentPrice || 0), 0)

    // Calculate realized savings from IMPLEMENTED recommendations
    const implementedWhere = {
      ...where,
      state: {
        in: [
          RecommendationState.IMPLEMENTED,
          RecommendationState.IMPLEMENTED_BY_AUTOMATION,
        ],
      },
    }

    const implementedAggregate = await this.prisma.recommendation.aggregate({
      where: implementedWhere,
      _sum: {
        potentialSaving: true,
      },
    })

    const realizedSavings = implementedAggregate._sum.potentialSaving || 0

    const averageMonthlyCost = await this.getAverageMonthlyCost(
      orgId,
      providers,
    )

    // Calculate optimizedSpend
    // If potentialSavings > currentSpend, use potentialSavings as optimizedSpend
    const optimizedSpend =
      potentialSavings > currentSpend
        ? potentialSavings
        : currentSpend - potentialSavings

    const result = {
      totalCount,
      potentialSavings,
      currentSpend,
      optimizedSpend,
      realizedSavings,
      averageMonthlyCost,
    }

    try {
      await this.redisCacheService.set(cacheKey, result, {
        ttl: DURATION._5_MIN_S,
      })
    } catch (e) {
      this.logger.error(`Cache set failed:  ${JSON.stringify(e)}`)
    }

    return result
  }

  async getAverageMonthlyCost(
    orgId: number,
    providers?: CloudProvider[],
  ): Promise<number> {
    // Use the materialized view for cost aggregation
    const startDate = moment()
      .utc()
      .startOf('month')
      .subtract(3, 'month')
      .toDate()
    const endDate = moment().utc().endOf('month').toDate()

    // Build where clause for providers
    const providerFilter = providers?.length
      ? Prisma.sql`AND provider IN (${Prisma.join(
          providers.map((p) => p.toString()),
        )})`
      : Prisma.empty

    // Query last 3 full months from the materialized view
    const monthlyCosts = await this.prisma.connectSlaveDB().$queryRaw<
      { cost: number; currency: string; date: Date }[]
    >(Prisma.sql`
      SELECT "cost", "currency", "date"
      FROM cloud_provider_driver.cost_overtime_monthly
      WHERE "orgId" = ${orgId}
        AND "date" >= ${startDate}
        AND "date" <= ${endDate}
        ${providerFilter}
      ORDER BY date DESC
    `)

    // Group by month
    const monthGroups: Record<string, { cost: number; currency: string }[]> = {}
    for (const row of monthlyCosts) {
      const monthKey = moment(row.date).format('YYYY-MM')
      if (!monthGroups[monthKey]) monthGroups[monthKey] = []
      monthGroups[monthKey].push({ cost: row.cost, currency: row.currency })
    }

    // Only take last 3 months
    const last3Months = Object.keys(monthGroups)
      .sort((a, b) => (a < b ? 1 : -1))
      .slice(0, 3)

    let totalUSD = 0
    for (const month of last3Months) {
      let monthUSD = 0
      for (const entry of monthGroups[month]) {
        monthUSD += await this.currencyService.convertToUSD(
          entry.cost,
          entry.currency,
        )
      }
      totalUSD += monthUSD
    }

    if (last3Months.length === 3) {
      return totalUSD / 3
    }

    // If less than 3 months, fallback to current month-to-date
    const mtdStart = moment().utc().startOf('month').toDate()
    const mtdEnd = moment().utc().endOf('day').toDate()
    const mtdCostResult = await this.prisma.$queryRaw<
      { cost: number; currency: string }[]
    >(Prisma.sql`
      SELECT "cost", "currency"
      FROM cloud_provider_driver.cost_overtime_monthly
      WHERE "orgId" = ${orgId}
        AND "date" >= ${mtdStart}
        AND "date" <= ${mtdEnd}
        ${providerFilter}
    `)

    let mtdTotalUSD = 0
    for (const row of mtdCostResult) {
      mtdTotalUSD += await this.currencyService.convertToUSD(
        row.cost,
        row.currency,
      )
    }
    return mtdTotalUSD
  }

  private sortRecommendationCountByType(
    recommendations: RecommendationCountByCategory[],
    order: RecommendationSortOrder,
  ) {
    return recommendations.sort((a, b) => {
      const aValue = a.potentialSavings ?? 0
      const bValue = b.potentialSavings ?? 0

      return order === RecommendationSortOrder.HIGHEST_POTENTIAL_SAVINGS
        ? bValue - aValue
        : order === RecommendationSortOrder.LOWEST_POTENTIAL_SAVINGS
        ? aValue - bValue
        : 0
    })
  }

  private async getListProviders(orgId: number): Promise<CloudProvider[]> {
    return (
      await this.dataFilterService.dataFilter(orgId, FilterTypeEnum.PROVIDER)
    ).map((p) => p.value) as unknown as CloudProvider[]
  }
}
