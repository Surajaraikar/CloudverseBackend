import { ProductMappingInterface } from '@common/interfaces/product-mapping.interface'
import { CloudCostService } from '@modules/cloud-cost/cloud-cost.service'
import { CloudResourcesService } from '@modules/cloud-resources/cloud-resources.service'
import { ModelNameEnum } from '@common/enums/model-name.enum'
import { ProductPerspectiveAnomaliesEntity } from '@modules/product-mapping/entities/product-perspective-anomalies.entity'
import { PerspectiveSummary } from './entities/perspective-summary.entity'
import { ProductInfoInterface } from '@common/interfaces/product/product.interface'
import { ProductAssetType } from '@generated/prisma-nestjs-graphql/prisma/product-asset-type.enum'
import {
  CloudProvider,
  PerspectiveType,
  Prisma,
  ReportGranularityType,
  TagType,
} from '@prisma/client'
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CreateOrUpdateManyProductMappingInput } from './dto/create-or-update-many-product-mapping.input'
import ProductMappingTransform from '@common/transforms/product-mapping/product-mapping.transform'
import {
  MarkSharedResourceInterface,
  NoOfAssetInterface,
  ProductMappingNoOfAssetsInterface,
} from '@common/interfaces/product-mark-shared-resource.interface'
import MarkSharedResourcesTransform from '@common/transforms/product-mapping/product-mark-shared-resource.transform'
import { BatchPayload } from '@common/interfaces/batch-payload.interface'
import { HelperService } from '../helper/helper.service'
import { PlatformIAMUtils, PrismaUtils, RedisCacheUtils, Time } from '@utils'
import { FindManyProductMappingDto } from './dto/find-many-product-mapping.dto'
import { ProductMappingCreateManyInput } from '@generated/prisma-nestjs-graphql/product-mapping/product-mapping-create-many.input'
import { FindManyProductMappingArgs } from '@generated/prisma-nestjs-graphql/product-mapping/find-many-product-mapping.args'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import ObjectUtils from '@utils/object.utils'
import {
  CACHE_KEY_PRODUCT_NO_OF_ASSET,
  CACHE_KEY_PRODUCT_REPORT,
  CACHE_PERSPECTIVE_ASSET_LIST,
  CACHE_PERSPECTIVE_ENTITY_SPEND_OVERTIME,
  CACHE_PERSPECTIVE_TOP_ORG_SPEND,
} from '@common/constants/redis-cache-key.constants'
import ProductUtils from '@utils/product.utils'
import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { RecommendationsService } from '@modules/recommendations/recommendations.service'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import { TopProductSpendAndSaving } from './entities/top-product-spend-and-saving.entity'
import {
  PerspectiveByIntegration,
  ProductReportDto,
  ProductReportGroupBy,
} from './dto/product-report.dto'
import { DateRange } from '@common/entities/date-range.entity'
import { ProductDashboardDetailEntity } from './entities/product-dashboard-detail.entity'

import moment from 'moment'
import { ProductSpendOverTimeEntity } from './entities/product-spend-over-time.entity'
import { TopProductSpendAnalysis } from './entities/top-product-spend-analysis.entity'
import { ProductTypeEnum } from '@common/enums/product-type.enum'
import { ScopeFilterType } from '@common/types/scope-filter'
import { ContainerType } from '@common/enums/container.enum'
import {
  AssetReport,
  PerspectiveReportEntity,
} from './entities/perspective-report.entity'
import { CostDailyService } from '@modules/cloud-cost/cost-daily/cost-daily.service'
import { CustomerPerspectiveAnomaliesEntity } from './entities/customer-perspective-anomalies.entity'
import { FindManyProductCommonServiceMappingDto } from './dto/find-many-product-common-service-mapping.dto'
import { PaginatedProductCommonServiceMapping } from './entities/paginated-product-common-service-mapping.entity'
import { ProductCommonServiceMappingEntity } from './entities/product-common-service-mapping.entity'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { CostProductCommonServiceEntity } from './entities/cost-product-common-service.entity'
import { CommonServiceMappingService } from '@modules/common-service-mapping/common-service-mapping.service'
import { TopProductSpendAndSavingDto } from './dto/top-product-spend-and-saving.dto'
import { CreateCommonServiceMappingEntity } from './entities/create-common-service-mapping.entity'
import { AddCommonServiceType } from '@common/enums/add-common-service.enum'
import { AnomalyPerspectiveEnum } from './dto/anomaly-perspective-type.dto'
import { ProductDashboardDetailDto } from './dto/product-dashboard-detail.dto'
import { CostProductCommonServiceDto } from './dto/cost-product-common-service.dto'
import { ProductHealthDto } from './dto/product-health.dto'
import { ProductSpendOverTimeDto } from './dto/product-spend-overtime.dto'
import { ProductSpendAndSavingDto } from './dto/product-spend-and-saving.dto'
import { SnapshotProductService } from '@modules/snapshot-product/snapshot-product.service'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { BaseProductDetailDto } from './dto/base-product-detail-dto'
import {
  ProductSavingsAllocationDetail,
  ProductSavingsAllocationSummaryEntity,
} from './entities/product-mapping-savings-allocation-summary'
import DateUtil from '@utils/date.util'
import { SavingsPlanService } from '@modules/savings-plan/savings-plan.service'
import { AllocatedUnit } from '@common/enums/savings-allocation.enum'
import { AssetFinancialAttribule } from '@common/types/asset-financial-attribute'
import { AssetUsageUnit } from '@common/enums/asset.enum'
import {
  PaginatedProductAssetEntity,
  ProductAssetEntity,
} from './entities/product-mapping-asset.entity'
import {
  FindManyProductAssetDto,
  ProductAssetOrderBy,
} from './dto/find-many-product-asset.dto'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import {
  HierarchyPerspectiveCost,
  PerspectiveCost,
} from './entities/asset-cost.entity'
import {
  PerspectiveBudgetQueryInput,
  ProductCostQueryInput,
} from './entities/product-costs-query-input.entity'
import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { ScopeOperatorEnum } from '@common/enums/scope-operator.enum'
import { UNTAGGED_VALUE } from '@common/constants/resource-data.constant'
import { ProductsSpendByProviderDto } from './dto/products-spend-by-provider.dto'
import { ProductsSpendByProviderEntity } from './entities/products-spend-by-provider.entity'
import { ProductsSpendByPerspectiveEntity } from './entities/products-spend-by-perspective.entity'
import { ProductsSpendByPerspectiveDto } from './dto/products-spend-by-perspective.dto'
import { CreditAllocationService } from '@modules/credit-allocation/credit-allocation.service'
import { FindManyAllocatedCommonServicesDto } from './dto/find-many-allocated-common-services.dto'
import { FindManyAllocatedCommonServicesEntity } from './entities/find-many-allocated-common-services.entity'
import { ScopePerspectiveHierarchyTypeEnum } from '@common/enums/scope-perspective-hierarchy-type.enum'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import { ProductMappingUtils } from './product-mapping.utils'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { CloudCostUtils } from '@modules/cloud-cost/cloud-cost.utils'
import { IntegrationCostDto } from '@modules/cloud-cost/cost-billing/dto/integration-cost.dto'
import { SharedService } from '@modules/shared/shared.service'
import { ReportAggregatedBy } from '@common/enums/report-type.enum'
import { BaseProductListDto } from './dto/base-product-list.dto'
import { PerspectiveEntitySpendOvertimeDto } from './dto/perspective-entity-spend-overtime.dto'
import {
  CachedPerspectiveEntitySpendOvertime,
  PerspectiveEntitySpendOvertime,
} from './entities/perspective-entity-spend-overtime.entity'
import { SavingsAllocationService } from '@modules/savings-allocation/savings-allocation.service'

@Injectable()
export class ProductMappingService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly helperService: HelperService,
    private readonly redisCacheService: RedisCacheService,
    private readonly cloudResourcesService: CloudResourcesService,
    private readonly cloudCostService: CloudCostService,
    private readonly recommendationsService: RecommendationsService,
    private readonly costDailyService: CostDailyService,
    private readonly commonServiceMappingService: CommonServiceMappingService,
    private readonly snapshotProductService: SnapshotProductService,
    private readonly savingsPlanService: SavingsPlanService,
    private readonly creditAllocationService: CreditAllocationService,
    private readonly productMappingUtils: ProductMappingUtils,
    private readonly cloudCostUtils: CloudCostUtils,
    private readonly shareService: SharedService,
    private readonly savingsAllocationService: SavingsAllocationService,
  ) {}

  private logger = new Logger(ProductMappingService.name)
  private TWO_WEEKS = 14

  /**
   * The function `queryGetPredictionsEndOfCurrentMonth` returns the sum of the predicted costs for a
   * given product ID from the current date until the end of the current month.
   * Include the percent value of the product mapping in the calculation.
   * @param {number} productIds - The `productId` parameter is a number that represents the ID of a
   * product.
   * @param date
   * @returns a SQL query that calculates the sum of the product of "amountInUsd" and "percentValue" for
   * a given productId. The query joins multiple tables ("cost_prediction_daily", "resource_data",
   * "job_info", "integration", and "product_mapping") and applies several conditions to filter the data.
   * The conditions include checking if "isDeleted" is false for "resource
   */
  queryGetPredictionsEndOfCurrentMonth(
    productIds: Array<number>,
    date?: Date,
  ): Prisma.Sql {
    const fromDate = date ? Prisma.sql`${date}` : Prisma.sql`NOW()::DATE`

    return Prisma.sql`
      SELECT SUM(cpd."amountInUsd" * pm."percentValue" / 100)
      FROM "cloud_provider_driver".cost_prediction_daily cpd
         JOIN "cloud_provider_driver".resource_data rd ON cpd."resourceDataId" = rd.id
         JOIN "cloud_provider_driver".job_info ji ON rd."jobInfoId" = ji.id
         JOIN "cloud_provider_driver".integration i ON ji."integrationId" = i.id
         JOIN "cloud_provider_driver".product_mapping pm ON pm."resourceDataId" = rd.id
      WHERE rd."isDeleted" = FALSE
        AND i."isDeleted" = FALSE
        AND "productId" IN (${Prisma.join(productIds)})
        AND cpd.date >= ${fromDate}
        AND cpd.date < date_trunc('month', ${fromDate} + INTERVAL '1 month');
    `
  }

  private async countByAssetType(orgId: number, productId: number) {
    try {
      const dataGroupByAssetTypePromise = this.prisma.productMapping.groupBy({
        by: ['assetType'],
        where: {
          orgId: {
            equals: orgId,
          },
          productId: {
            equals: productId,
          },
          isDeleted: {
            equals: false,
          },
          resourceData: {
            isDeleted: {
              equals: false,
            },
          },
        },
        _count: {
          id: true,
        },
      })

      const podMappingsCountPromise = this.prisma.productPodMapping.count({
        where: {
          orgId,
          productId,
          isDeleted: false,
          pod: {
            isDeleted: false,
          },
        },
      })

      const namespaceMappingsCountPromise =
        this.prisma.productNamespaceMapping.count({
          where: {
            orgId,
            productId,
            isDeleted: false,
            namespace: {
              isDeleted: false,
            },
          },
        })

      const [dataGroupByAssetType, podMappingsCount, namespaceMappingsCount] =
        await Promise.all([
          dataGroupByAssetTypePromise,
          podMappingsCountPromise,
          namespaceMappingsCountPromise,
        ])

      const result = dataGroupByAssetType.reduce((ac, a) => {
        return {
          ...ac,
          [`${a.assetType}`]: a?._count?.id,
        }
      }, {})

      result[ProductAssetType.AUTO_RULE] =
        (result[ProductAssetType.AUTO_RULE] || 0) +
        podMappingsCount +
        namespaceMappingsCount

      return result
    } catch (e) {
      throw new InternalServerErrorException(
        ErrorMessage.DATABASE_QUERY_ERROR,
        e,
      )
    }
  }

  async createProductMappings(
    orgId: number,
    dto: CreateOrUpdateManyProductMappingInput,
  ): Promise<{
    success: boolean
  }> {
    const {
      productId,
      productName,
      type,
      rules,
      perspectiveType,
      commonServices,
      accountIds,
    } = dto
    let pods = []
    let namespaces = []
    let resourceDataByRulesOrAccount = []

    // switch (type) {
    //   case ProductTypeEnum.RULE: {
    //     resourceDataByRulesOrAccount = await this.getResourceDataByRule(
    //       orgId,
    //       rules,
    //     )

    //     for (const item of resourceDataByRulesOrAccount) {
    //       // check if the resourceDataId is already exist in the data then set the percent value with data percent value else set with 100
    //       item.percentValue = 100
    //     }

    //     pods = await this.getPodsByRules(orgId, rules)
    //     namespaces = await this.getNamespacesByRules(orgId, rules)

    //     break
    //   }

    //   case ProductTypeEnum.ACCOUNT: {
    //     // By Account = Rule Is Account but not allocate percent
    //     const convertedToByRules = [
    //       {
    //         type: ScopeTypeEnum.ACCOUNT,
    //         operator: ScopeOperatorEnum.IS,
    //         values: accountIds,
    //       },
    //     ]

    //     resourceDataByRulesOrAccount = await this.getResourceDataByRule(
    //       orgId,
    //       convertedToByRules,
    //     )
    //     pods = await this.getPodsByRules(orgId, convertedToByRules)
    //     namespaces = await this.getNamespacesByRules(orgId, convertedToByRules)
    //     break
    //   }

    //   case ProductTypeEnum.MANUAL: {
    //     break
    //   }
    // }

    // const createManyProductMappings = ProductMappingTransform(
    //   orgId,
    //   productId,
    //   productName,
    //   perspectiveType,
    //   resourceDataByRulesOrAccount,
    // )

    // const createManyProductPodsMappings = pods.map(
    //   (i): Prisma.ProductPodMappingCreateManyInput => ({
    //     orgId,
    //     productId,
    //     perspectiveType,
    //     podId: i.id,
    //     assetType: ProductAssetType.AUTO_RULE,
    //     percentValue: 100,
    //   }),
    // )

    // const createManyProductNamespacesMappings = namespaces.map(
    //   (i): Prisma.ProductNamespaceMappingCreateManyInput => ({
    //     orgId,
    //     productId,
    //     perspectiveType,
    //     namespaceId: i.id,
    //     assetType: ProductAssetType.AUTO_RULE,
    //     percentValue: 100,
    //   }),
    // )

    // const createManyProductCommonServiceMappings = commonServices.map(
    //   (i): Prisma.ProductCommonServiceMappingCreateManyInput => ({
    //     orgId,
    //     productId,
    //     percentValue: i.percentValue,
    //     commonServiceId: i.commonServiceId,
    //     type: i.type,
    //     perspectiveType,
    //   }),
    // )

    // create product mappings
    // await this.createMany(
    //   createManyProductMappings,
    //   createManyProductPodsMappings,
    //   createManyProductNamespacesMappings,
    //   createManyProductCommonServiceMappings,
    // ).catch((e) => {
    //   this.logger.error(e.message)
    //   throw new InternalServerErrorException('Cannot create product mappings')
    // })

    // heavy running job - need to be async
    this.snapshotProductService
      .syncProductDailyCost(orgId, true, [productId])
      .catch((err: Error) =>
        this.logger.error(
          `Cannot sync product MTD cost for product: #${productId}: ${err.message}`,
          err.stack,
        ),
      )

    // const countDataByAssetType = await this.countByAssetType(orgId, productId)

    // const shared = countDataByAssetType?.[ProductAssetType.SHARED] || 0

    // const dedicated = countDataByAssetType?.[ProductAssetType.DEDICATED] || 0

    // const autoRule = countDataByAssetType?.[ProductAssetType.AUTO_RULE] || 0

    return {
      success: true,
    }
  }

  async syncCostProduct(orgId: number, productId: number) {
    await this.snapshotProductService
      .syncProductDailyCost(orgId, true, [productId])
      .catch((err: Error) =>
        this.logger.error(
          `Cannot sync product MTD cost for product: #${productId}: ${err.message}`,
          err.stack,
        ),
      )
  }

  async getContainersByProductId(
    orgId: number,
    productId: number,
    type: ContainerType,
  ) {
    const mappingQuery:
      | Prisma.ProductPodMappingFindManyArgs
      | Prisma.ProductNamespaceMappingFindManyArgs = {
      where: {
        isDeleted: false,
        productId,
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
        data = await this.prisma.productPodMapping.findMany(
          mappingQuery as Prisma.ProductPodMappingFindManyArgs,
        )

        break
      }
      case ContainerType.NAMESPACE: {
        data = await this.prisma.productNamespaceMapping.findMany(
          mappingQuery as Prisma.ProductNamespaceMappingFindManyArgs,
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

  async getPodsByRules(orgId: number, rules: ScopeFilterType[]) {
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

  async getNamespacesByRules(orgId: number, rules: ScopeFilterType[]) {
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

  async getResourceDataByRule(orgId: number, rules: ScopeFilterType[]) {
    let isIncludeUntagQuery = undefined
    let isIncludeTagQuery = false
    let convertedScopeFilter: ScopeFilterType[] = []

    if (rules?.length > 0) {
      convertedScopeFilter = await Promise.all(
        rules?.map(async (filter) => {
          if (filter.type === ScopeTypeEnum.TAG) {
            isIncludeTagQuery = true
            if ((filter.values as number[]).includes(UNTAGGED_VALUE)) {
              isIncludeUntagQuery = { operator: filter.operator }
            }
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
            false,
            [TagType.AUTO_DISCOVERY],
          )),
        ],
      }
    }

    const select: Prisma.ResourceDataSelect = {
      id: true,
      productMapping: {
        select: {
          resourceDataId: true,
          percentValue: true,
        },
      },

      tagMapping: {
        select: {
          tag: {
            select: {
              type: true,
            },
          },
        },
      },
    }

    // resource by discovery flow
    const discoveryResourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where,
        select,
      })

    //  DISCOVERY ASSETS
    const transformDiscoveryData = discoveryResourceData.map((item) => ({
      ...item,
      resourceDataId: item.id,
      assetType: ProductAssetType.AUTO_RULE,
      availablePercent: 0,
      percentValue: 100,
    }))

    if (isIncludeTagQuery) {
      const reAllocatedWhereQuery: Prisma.ResourceDataWhereInput = {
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

      const reAllocatedResourceData = await this.prisma
        .withExtension()
        .resourceData.findMany({
          where: reAllocatedWhereQuery,
          select,
        })

      // remove assets from allocated which already in discovery
      const removeDuplicateResourceData = reAllocatedResourceData.filter(
        (item) =>
          !discoveryResourceData.some(
            (item2) => item2.id === item.id && item2.id === item.id,
          ),
      )

      const transformReAllocatedData = removeDuplicateResourceData.map(
        (item) => ({
          ...item,
          resourceDataId: item.id,
          assetType: ProductAssetType.RE_ALLOCATED,
          availablePercent: 0,
          percentValue: 100,
        }),
      )

      const results = [...transformDiscoveryData, ...transformReAllocatedData]

      return results
    }

    return transformDiscoveryData
  }

  async getCommonServiceMappingUpdates(
    orgId: number,
    newProductCost: number,
    commonServiceIds: number[],
    perspectiveType: PerspectiveType = PerspectiveType.PRODUCT,
  ): Promise<Prisma.ProductCommonServiceMappingUpdateArgs[]> {
    const syncCommonServiceMappingRes =
      await this.commonServiceMappingService.calculateProductCommonServiceAllocation(
        orgId,
        newProductCost,
        { perspectiveType },
      )

    const mappingUpdates: Prisma.ProductCommonServiceMappingUpdateArgs[] = []

    for (const commonServiceId of Object.keys(syncCommonServiceMappingRes)) {
      if (!commonServiceIds.includes(Number(commonServiceId))) {
        continue
      }

      const updates = syncCommonServiceMappingRes[commonServiceId].update

      if (updates?.length) {
        for (const update of updates) {
          mappingUpdates.push({
            where: {
              commonServiceId_productId: {
                commonServiceId: Number(commonServiceId),
                productId: update.productId,
              },
            },
            data: {
              percentValue: update.percentage ?? 100,
            },
          })
        }
      }
    }

    return mappingUpdates
  }

  async createMany(
    createManyProductMappings: ProductMappingCreateManyInput[],
    createManyProductPodMappings?: Prisma.ProductPodMappingCreateManyInput[],
    createManyProductNamespaceMappings?: Prisma.ProductNamespaceMappingCreateManyInput[],
    createManyProductCommonServiceMappings?: Prisma.ProductCommonServiceMappingCreateManyInput[],
    updateMappings?: Prisma.ProductCommonServiceMappingUpdateArgs[],
  ): Promise<BatchPayload> {
    try {
      const createMappingPromises = [
        this.prisma.productMapping.createMany({
          data: createManyProductMappings,
          skipDuplicates: true,
        }),
      ]

      if (createManyProductNamespaceMappings?.length) {
        createMappingPromises.push(
          this.prisma.productNamespaceMapping.createMany({
            data: createManyProductNamespaceMappings,
            skipDuplicates: true,
          }),
        )
      }

      if (createManyProductPodMappings?.length) {
        createMappingPromises.push(
          this.prisma.productPodMapping.createMany({
            data: createManyProductPodMappings,
            skipDuplicates: true,
          }),
        )
      }

      if (createManyProductCommonServiceMappings?.length) {
        createMappingPromises.push(
          this.prisma.productCommonServiceMapping.createMany({
            data: createManyProductCommonServiceMappings,
            skipDuplicates: true,
          }),
        )
      }

      let updatePromises = []

      if (updateMappings?.length) {
        updatePromises = updateMappings.map((updateMapping) =>
          this.prisma.productCommonServiceMapping.update(updateMapping),
        )
      }

      await this.prisma.connectMasterDB().$transaction(updatePromises)
      const res = await this.prisma
        .connectMasterDB()
        .$transaction(createMappingPromises)

      return { count: res.reduce((c, i) => c + i.count, 0) }
    } catch (e) {
      throw new InternalServerErrorException(
        ErrorMessage.DATABASE_QUERY_ERROR,
        e,
      )
    }
  }

  private async findAll(orgId: number, dto: FindManyProductMappingArgs) {
    const { where } = dto
    try {
      return await this.prisma.productMapping.findMany({
        where: {
          ...where,
          orgId: {
            equals: orgId,
          },
          isDeleted: {
            equals: false,
          },
        },
        include: {
          resourceData: {
            select: {
              name: true,
              region: {
                select: {
                  name: true,
                },
              },
              zoneId: true,
              resourceState: true,
              jobInfo: {
                select: {
                  resourceType: {
                    select: {
                      name: true,
                      label: true,
                    },
                  },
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
      })
    } catch (e) {
      throw new InternalServerErrorException(
        ErrorMessage.DATABASE_QUERY_ERROR,
        e,
      )
    }
  }

  async getResourceDataByProductId(
    orgId: number,
    dto: FindManyProductMappingDto,
    cloudIds?: string[],
  ) {
    const { productId, fromDate, toDate } = dto

    if (fromDate && toDate && !cloudIds?.length) {
      return []
    }

    const resourceData = (
      await this.prisma.productMapping.findMany({
        where: {
          resourceData: {
            isDeleted: false,
            cloudId: cloudIds?.length ? { in: cloudIds } : undefined,
          },
          orgId,
          productId,
          isDeleted: false,
        },
        select: {
          assetType: true,
          percentValue: true,
          resourceData: {
            select: {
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
              createdAt: true,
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
    ).map((r) => ({
      ...r.resourceData,
      assetType: r.assetType,
      percentValue: r.percentValue,
    }))

    return resourceData
  }

  async getSubAssetByProductId(
    orgId: number,
    dto: FindManyProductMappingDto,
    cloudIds?: string[],
  ) {
    const { productId, fromDate, toDate } = dto
    const resourceData = await this.getResourceDataByProductId(
      orgId,
      dto,
      cloudIds,
    )

    const podsPromise = this.getContainersByProductId(
      orgId,
      productId,
      ContainerType.POD,
    )

    let startOfMonth = moment.utc().startOf('month').toDate()
    let endOfMonth = moment.utc().startOf('day').toDate()
    if (fromDate && toDate) {
      startOfMonth = moment.utc(fromDate).startOf('month').toDate()
      if (moment.utc(toDate).isSame(moment.utc().toDate(), 'day')) {
        endOfMonth = moment.utc(toDate).startOf('day').toDate()
      } else {
        endOfMonth = moment.utc(toDate).endOf('day').toDate()
      }
    }

    const mtdRange: DateRange = {
      from: startOfMonth,
      to: endOfMonth,
    }

    const assetMtdCosts = await this.costDailyService.aggregateProductAssetCost(
      orgId,
      productId,
      mtdRange,
    )

    const assetMtdCostMap: Map<number, AssetFinancialAttribule> = new Map(
      assetMtdCosts.map((assetMtdCost) => [
        assetMtdCost.resourceDataId,
        {
          trueCost: assetMtdCost.trueCost,
          onDemandCost: assetMtdCost.onDemandCost,
          usageQuantity: assetMtdCost.usageQuantity,
          usageUnit: assetMtdCost.usageUnit,
        },
      ]),
    )

    const namespacesPromise = this.getContainersByProductId(
      orgId,
      productId,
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
        resourceType: ContainerType.NAMESPACE,
      }
    })

    formatedPods = formatedPods.map((pod) => {
      return {
        ...pod,
        provider: pod.jobInfo?.integration?.provider,
        resourceType: ContainerType.POD,
      }
    })

    const formatedResourceData = resourceData.map((resource) => {
      const { jobInfo } = resource
      const accruedCost = assetMtdCostMap.get(resource.id)?.trueCost ?? 0
      const usageQuantity = assetMtdCostMap.get(resource.id)?.usageQuantity ?? 0

      const usageUnit =
        assetMtdCostMap.get(resource.id)?.usageUnit ?? AssetUsageUnit.HRS

      const onDemandCost =
        assetMtdCostMap.get(resource.id).onDemandCost ?? accruedCost

      return {
        ...resource,
        usageQuantity,
        usageUnit,
        accruedCost,
        onDemandCost,
        provider: jobInfo?.integration?.provider,
        resourceType: jobInfo?.resourceType.label,
      }
    })

    return { formatedPods, formatedNamespaces, formatedResourceData }
  }

  async findAllByDefaultPagination(
    orgId: number,
    dto: FindManyProductAssetDto,
  ): Promise<PaginatedProductAssetEntity> {
    try {
      const cacheKey = RedisCacheUtils.buildKey(
        CACHE_PERSPECTIVE_ASSET_LIST,
        orgId,
        JSON.stringify(dto),
      )

      const cachedResult = await this.redisCacheService.get(cacheKey)

      if (cachedResult) {
        return cachedResult
      }

      const { order, productId, take, skip, period, filter } = dto

      const { filterQuery, orderQuery, paginationQuery } =
        PaginationUtils.buildRawPaginationQuery<
          ProductAssetOrderBy,
          Record<string, string>
        >({
          skip,
          take,
          order,
          filter: filter ? { 'rd.name': filter.name } : null,
        })

      const filterQueryRaw = PrismaUtils.converPrismaSQLToQueryRaw(filterQuery)
      const rawOrderQuery = PrismaUtils.converPrismaSQLToQueryRaw(orderQuery)

      const rawPaginationQuery =
        PrismaUtils.converPrismaSQLToQueryRaw(paginationQuery)

      const fromDate = period.from.toISOString()
      const toDate = period.to.toISOString()

      /* NOTE: due to resource_data and cost_daily do not have direct relationship, so we need to use aggregate(max) function to
          percentValue, trueCost, onDemandCost, savingsApplied, usageQuantity... to avoid duplicated asset
      */
      const allAssetsQuery = `
        SELECT
          rd.id,
          rd."name",
          avg(spm."percentValue") AS "percentValue",
          max(rdi.provider) AS provider,
          max(rc.label) AS category,
          max(rdi.name) AS account,
          lower(rd."cloudId") AS cid,
          max(rdi.id) AS "integrationId",
          CASE
            WHEN rd."regionId" IS NULL THEN '-'
            ELSE CONCAT(max(rm.name), ' - ', max(rm.city))
          END AS region,
          max(spm.date) AS date
        FROM
          cloud_provider_driver.snapshot_product_mapping spm
        LEFT JOIN cloud_provider_driver.resource_data rd ON spm."resourceDataId" = rd.id
        LEFT JOIN cloud_provider_driver.job_info rdji ON rdji.id = rd."jobInfoId"
        LEFT JOIN cloud_provider_driver.integration rdi ON rdi.id = rdji."integrationId"
        LEFT JOIN cloud_provider_driver.resource_type rt ON rdji."resourceTypeId" = rt.id
        LEFT JOIN cloud_provider_driver.resource_category rc ON rt."categoryId" = rc.id
        LEFT JOIN
          cloud_provider_driver.region_mapping rm ON rm."regionId" = rd."regionId"
        WHERE
          ${filterQueryRaw}
          AND spm."productId" = ${productId}
          AND rdi."isDeleted" = FALSE
          AND spm."isDeleted" = FALSE
          AND spm."date" >= '${fromDate}'
          AND spm."date" < '${toDate}'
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
        'percentValue',
        'provider',
        'category',
        'account',
        'region',
      ]

      let paginatedAssetsQuery = `
        ${allAssetsQuery},
        spm.date
      `

      const orderKeys = Object.keys(order)

      const requireManualOrder = orderKeys.some(
        (key) => !assetOrders.includes(key),
      )

      let assets: ProductAssetEntity[] = []

      if (!requireManualOrder) {
        paginatedAssetsQuery = `
          ${allAssetsQuery}
          ${rawOrderQuery}
          ${rawPaginationQuery}
        `
      }

      assets = await this.prisma
        .connectSlaveDB()
        .$queryRawUnsafe<ProductAssetEntity[]>(paginatedAssetsQuery)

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

      const cloudIdFilterQuery = `AND lower(cd."cloudId") IN (${cloudIds.join(
        ',',
      )})`

      /* NOTE: currently, only support for usageUnit Hrs, need update for other usageUnits
       */
      const costQuery = `
        SELECT
          coalesce(max(cd."usageUnit"), 'Hrs') AS "usageUnit",
          coalesce(
            max(
              CASE
                WHEN cd."usageUnit" IS NOT NULL THEN cd."usageQuantity"
                ELSE 0
              END
            ),
            0
          ) AS "usageQuantity",
          max(cd."amountInUsd") as "trueCost",
          max(
            CASE
              WHEN cd."isSavingsApplied" IS TRUE THEN cd."onDemandCost"
              ELSE cd."amountInUsd"
            END
          ) as "onDemandCost",
          max(
            CASE
              WHEN cd."isSavingsApplied" IS TRUE THEN cd."onDemandCost" - cd."amountInUsd"
              ELSE 0
            END
          ) as "savingsApplied",
          lower(cd."cloudId") AS cid,
          cd."startDate"
        FROM
          cloud_provider_driver.cost_daily cd
        LEFT JOIN cloud_provider_driver.job_info cdji ON
          cdji.id = cd."jobInfoId"
        LEFT JOIN cloud_provider_driver.integration cdi ON
          cdi.id = cdji."integrationId"
        WHERE
          cdi."orgId" = ${orgId}
          AND cd."startDate" >= '${fromDate}'
          AND cd."startDate" < '${toDate}'
          AND cdi."isDeleted" = FALSE
          ${cloudIdFilterQuery}
        GROUP BY
          cid,
          cd."startDate"
      `

      const costs = await this.prisma
        .connectSlaveDB()
        .$queryRawUnsafe<ProductAssetEntity[]>(costQuery)

      assets.forEach((asset) => {
        const cost = costs.find(
          (c) =>
            c.cid === asset.cid &&
            moment.utc(c.startDate).isSame(asset.date, 'day'),
        )

        asset.trueCost = cost?.trueCost ?? 0
        asset.onDemandCost = cost?.onDemandCost ?? 0
        asset.savingsApplied = cost?.savingsApplied ?? 0
        asset.usageQuantity = cost?.usageQuantity ?? 0
        asset.usageUnit = cost?.usageUnit ?? AssetUsageUnit.HRS
      })

      const cids = Array.from(new Set(assets.map((asset) => asset.cid)))

      const formattedAssets = cids.map((cloudId): ProductAssetEntity => {
        const groupedAssets = assets.filter((asset) => asset.cid === cloudId)
        let trueCost = 0
        let onDemandCost = 0
        let savingsApplied = 0
        let usageQuantity = 0

        groupedAssets.forEach((asset) => {
          trueCost += asset.trueCost
          onDemandCost += asset.onDemandCost
          savingsApplied += asset.savingsApplied
          usageQuantity += asset.usageQuantity
        })

        return {
          id: groupedAssets[0]?.id,
          name: groupedAssets[0]?.name,
          provider: groupedAssets[0]?.provider,
          account: groupedAssets[0]?.account,
          region: groupedAssets[0]?.region,
          percentValue: groupedAssets[0]?.percentValue,
          category: groupedAssets[0]?.category,
          trueCost,
          onDemandCost,
          savingsApplied,
          usageQuantity,
          usageUnit: assets[0]?.usageUnit,
        }
      })

      if (requireManualOrder) {
        PaginationUtils.buildManualOrder<ProductAssetEntity>(
          formattedAssets,
          order as Record<string, SortOrder>,
        )
      }

      const results = PaginationUtils.buildManualPaginated<ProductAssetEntity>(
        formattedAssets,
        skip,
        take,
        Number(totalAssetCount[0]?.count ?? 0),
        !requireManualOrder,
      )

      this.redisCacheService.set(cacheKey, results).catch((err) => {
        this.logger.error(`Cannot set cache ${cacheKey}: ${err.message}`)
      })

      return results
    } catch (e) {
      throw new InternalServerErrorException(
        ErrorMessage.DATABASE_QUERY_ERROR,
        e,
      )
    }
  }

  async markSharedResources(
    orgId: number,
    productId: number,
    resourceIds: number[],
  ): Promise<MarkSharedResourceInterface[]> {
    //TODO:check resource data in org

    const productMappings = await this.prisma.productMapping.findMany({
      where: {
        resourceDataId: {
          in: resourceIds,
        },
        orgId: {
          equals: orgId,
        },
        isDeleted: {
          equals: false,
        },
      },
    })

    return MarkSharedResourcesTransform(productId, resourceIds, productMappings)
  }

  async getSavingsAllocationByPerspectiveIdFromPeriod(
    orgId: number,
    period: DateRange,
    productId: number,
  ): Promise<number> {
    let allocationCost = 0

    const periodSplitToMonths = DateUtil.splitPeriodByMonth(period)

    for (let i = 0; i < periodSplitToMonths.length; i++) {
      const daysInCurrentPeriod =
        moment
          .utc(periodSplitToMonths[i].to)
          .diff(moment.utc(periodSplitToMonths[i].from), 'days') + 1

      const totalDaysInCurrentSplittedMonth = moment
        .utc(periodSplitToMonths[i].to)
        .daysInMonth()

      const savingsAllocationCost =
        await this.savingsAllocationService.getSavingAllocationByPerspectiveId(
          orgId,
          periodSplitToMonths[i],
          productId,
        )

      const avgCreditAllocationCost =
        savingsAllocationCost / totalDaysInCurrentSplittedMonth

      allocationCost += avgCreditAllocationCost * daysInCurrentPeriod
    }
    return allocationCost
  }

  async getCreditAllocationByPerspectiveIdFromPeriod(
    orgId: number,
    period: DateRange,
    productId: number,
  ): Promise<number> {
    let allocationCost = 0

    const periodSplitToMonths = DateUtil.splitPeriodByMonth(period)
    // getCreditAllocationByPerspectiveId is build to sum total credit allocation cost of a perspective by period
    // So we need to equally divide into each day of the month :cry:
    // TODO: discuss with team to find a better solution
    for (let i = 0; i < periodSplitToMonths.length; i++) {
      const daysInCurrentPeriod =
        moment
          .utc(periodSplitToMonths[i].to)
          .diff(moment.utc(periodSplitToMonths[i].from), 'days') + 1

      const totalDaysInCurrentSplittedMonth = moment
        .utc(periodSplitToMonths[i].to)
        .daysInMonth()

      // credit is totalCredit of that period so we need to recalculate credit allocation cost
      const creditAllocationCost =
        await this.creditAllocationService.getCreditAllocationByPerspectiveId(
          orgId,
          periodSplitToMonths[i],
          productId,
        )

      const avgCreditAllocationCost =
        creditAllocationCost / totalDaysInCurrentSplittedMonth

      allocationCost += avgCreditAllocationCost * daysInCurrentPeriod
    }
    return allocationCost
  }

  async getCommonAllocatedCost(
    orgId: number,
    productId: number,
    period: DateRange,
  ): Promise<number> {
    const formattedPeriod = {
      from: moment.utc(period.from).startOf('month').toDate(),
      to: moment.utc(period.to).endOf('month').toDate(),
    }
    const query = Prisma.sql`
    SELECT
    COALESCE (sum(ptcca."amountInUsd") ,0) AS "cost"
    FROM
      cloud_provider_driver.perspective_to_common_cost_allocation ptcca
    LEFT JOIN cloud_provider_driver.common_cost_allocation cca
    ON
      cca.id = ptcca."commonCostAllocationId"
    WHERE
      ptcca."perspectiveId" = ${productId}
      AND cca."isApplied" = TRUE
      AND cca."isDeleted" = FALSE
      AND cca."date" >= ${formattedPeriod.from}
      AND cca."date" < ${formattedPeriod.to}
    `
    const cost = await this.prisma.connectSlaveDB().$queryRaw<
      {
        cost: number
      }[]
    >(query)

    return cost[0].cost
  }

  async getCommonAllocationByPerspectiveIdFromPeriod(
    orgId: number,
    period: DateRange,
    productId: number,
  ): Promise<number> {
    let allocationCost = 0

    const periodSplitToMonths = DateUtil.splitPeriodByMonth(period)

    // TODO: discuss with team to find a better solution
    for (let i = 0; i < periodSplitToMonths.length; i++) {
      const currentMonth = moment.utc().month() + 1
      const splittedFromMonth =
        moment.utc(periodSplitToMonths[i].from).month() + 1
      let totalDaysInCurrentSplittedMonth = moment
        .utc(periodSplitToMonths[i].to)
        .daysInMonth()

      if (currentMonth === splittedFromMonth) {
        totalDaysInCurrentSplittedMonth = moment
          .utc(periodSplitToMonths[i].to)
          .date()
      }

      const daysInCurrentPeriod =
        moment
          .utc(periodSplitToMonths[i].to)
          .diff(moment.utc(periodSplitToMonths[i].from), 'days') + 1

      const commonAllocation = await this.getCommonAllocatedCost(
        orgId,
        productId,
        periodSplitToMonths[i],
      )

      const avgCommonAllocationCost =
        commonAllocation / totalDaysInCurrentSplittedMonth

      allocationCost += avgCommonAllocationCost * daysInCurrentPeriod
    }
    return allocationCost
  }

  async getProductDashboardDetail(
    user: Partial<CurrentUserInterface>,
    args: ProductDashboardDetailDto,
  ): Promise<ProductDashboardDetailEntity> {
    const { orgId } = user
    const { productId, fromDate, toDate } = args

    const currentPeriod: DateRange = {
      from: fromDate,
      to: toDate,
    }

    const prevPeriod = DateUtil.getPrevDateRange(currentPeriod)

    const currentCostPromise = this.sumSavingsCost(orgId, {
      ids: [productId],
      period: currentPeriod,
    })

    const prevCostPromise = this.sumSavingsCost(orgId, {
      ids: [productId],
      period: prevPeriod,
    })

    const [currentCost, prevCost] = await Promise.all([
      currentCostPromise,
      prevCostPromise,
    ])

    // If prediction is not exist, totalOfCurrentPrediction will be equal to totalOfCurrent
    // else totalOfCurrentPrediction will be equal to monthToYesterdayCost + prediction
    let prediction = [{ sum: 0 }]
    let totalOfCurrentPrediction = 0
    const canRunPrediction =
      currentPeriod.from &&
      currentPeriod.to &&
      moment.utc().isSame(currentPeriod.to, 'month')
    if (canRunPrediction) {
      const query = this.queryGetPredictionsEndOfCurrentMonth([productId])

      prediction = await this.prisma.connectSlaveDB().$queryRaw(query)
      totalOfCurrentPrediction = prediction[0].sum
        ? currentCost.onDemandCost + prediction[0].sum
        : currentCost.onDemandCost
    }

    const budgetAmount = await PlatformIAMUtils.getBudgetByPerspective({
      orgId,
      perspectiveId: productId,
    })

    const [
      currentAllocationCost,
      prevAllocationCost,
      currentCreditAllocationCost,
      prevCreditAllocationCost,
      currentSavingsAllocationCost,
      prevSavingsAllocationCost,
    ] = await Promise.allSettled([
      this.getCommonAllocationByPerspectiveIdFromPeriod(
        orgId,
        currentPeriod,
        productId,
      ),
      this.getCommonAllocationByPerspectiveIdFromPeriod(
        orgId,
        prevPeriod,
        productId,
      ),
      this.getCreditAllocationByPerspectiveIdFromPeriod(
        orgId,
        currentPeriod,
        productId,
      ),
      this.getCreditAllocationByPerspectiveIdFromPeriod(
        orgId,
        prevPeriod,
        productId,
      ),
      this.getSavingsAllocationByPerspectiveIdFromPeriod(
        orgId,
        currentPeriod,
        productId,
      ),
      this.getSavingsAllocationByPerspectiveIdFromPeriod(
        orgId,
        prevPeriod,
        productId,
      ),
    ])

    const currentAllocationCostValue =
      currentAllocationCost.status === 'fulfilled'
        ? currentAllocationCost.value
        : 0
    const prevAllocationCostValue =
      prevAllocationCost.status === 'fulfilled' ? prevAllocationCost.value : 0
    const currentCreditAllocationCostValue =
      currentCreditAllocationCost.status === 'fulfilled'
        ? currentCreditAllocationCost.value
        : 0
    const prevCreditAllocationCostValue =
      prevCreditAllocationCost.status === 'fulfilled'
        ? prevCreditAllocationCost.value
        : 0
    const currentSavingsAllocationCostValue =
      currentSavingsAllocationCost.status === 'fulfilled'
        ? currentSavingsAllocationCost.value
        : 0
    const prevSavingsAllocationCostValue =
      prevSavingsAllocationCost.status === 'fulfilled'
        ? prevSavingsAllocationCost.value
        : 0

    const finalCurrentTrueCost =
      currentCost.onDemandCost +
      currentAllocationCostValue -
      currentCreditAllocationCostValue -
      currentSavingsAllocationCostValue

    const finalPrevTrueCost =
      prevCost.onDemandCost +
      prevAllocationCostValue -
      prevCreditAllocationCostValue -
      prevSavingsAllocationCostValue

    let forecastTotal = 0
    const canCalculateForecast =
      currentPeriod.from &&
      currentPeriod.to &&
      moment.utc().isSame(currentPeriod.to, 'month')
    
    if (canCalculateForecast && productId) {
      forecastTotal = await this.calculateForecastForProducts(orgId, [
        productId,
      ])
    }

    return {
      trueCost: {
        totalOfCurrent: finalCurrentTrueCost,
        totalOfLastMonth: finalPrevTrueCost,
        totalOfLastMonthPrediction: prevCost.onDemandCost,
        totalOfCurrentPrediction,
        forecast: forecastTotal,
        currencyUnit: CurrencyUnit.USD,
      },
      onDemandCost: {
        totalOfCurrent: currentCost.onDemandCost,
        totalOfLastMonth: prevCost.onDemandCost,
        totalOfLastMonthPrediction: prevCost.onDemandCost,
        totalOfCurrentPrediction,
        forecast: forecastTotal,
        currencyUnit: CurrencyUnit.USD,
      },
      budgetAmount,
      currentTax: currentCost.tax,
      prevTax: prevCost.tax,
    }
  }

  private async calculateForecastForProducts(
    orgId: number,
    productIds: number[],
  ): Promise<number> {
    if (!productIds || productIds.length === 0) return 0

    try {
      const currentMonthStart = moment.utc().startOf('month').toDate()
      const currentMonthEnd = moment.utc().endOf('month').toDate()
      const today = moment.utc().startOf('day').toDate()
      const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()

      const actualSpendQuery = Prisma.sql`
        SELECT COALESCE(SUM(COALESCE("actualCostInUsd", "onDemandCostInUsd")), 0) as "total_cost"
        FROM cloud_provider_driver.cost_daily_by_product
        WHERE "orgId" = ${orgId}
          AND "productId" IN (${Prisma.join(productIds)})
          AND date >= ${currentMonthStart}
          AND date <= ${yesterday}
      `

      const forecastQuery = Prisma.sql`
        SELECT COALESCE(SUM("forecastInUsd"), 0) as "total_cost"
        FROM cloud_provider_driver.cost_daily_by_product
        WHERE "orgId" = ${orgId}
          AND "productId" IN (${Prisma.join(productIds)})
          AND date >= ${today}
          AND date <= ${currentMonthEnd}
      `

      const [actualSpendResult, forecastResult] = await Promise.allSettled([
        this.prisma.connectSlaveDB().$queryRaw<{ total_cost: number }[]>(
          actualSpendQuery,
        ),
        this.prisma.connectSlaveDB().$queryRaw<{ total_cost: number }[]>(
          forecastQuery,
        ),
      ])

      const actualSpendTotal =
        actualSpendResult.status === 'fulfilled' &&
        actualSpendResult.value &&
        actualSpendResult.value.length > 0
          ? actualSpendResult.value[0].total_cost || 0
          : 0

      const forecastSpendTotal =
        forecastResult.status === 'fulfilled' &&
        forecastResult.value &&
        forecastResult.value.length > 0
          ? forecastResult.value[0].total_cost || 0
          : 0

      return actualSpendTotal + forecastSpendTotal
    } catch (error) {
      this.logger.error(
        'calculateForecastForProducts_error',
        error instanceof Error ? error.stack : undefined,
      )
      return 0
    }
  }

  async update(productId: number, data: ProductMappingInterface) {
    try {
      const { resourceDataId, productName, assetType, percentValue } = data
      return await this.prisma.productMapping.update({
        where: {
          resourceDataId_productId: {
            productId: productId,
            resourceDataId: resourceDataId,
          },
        },
        data: {
          productName: {
            set: productName,
          },
          assetType: {
            set: assetType,
          },
          percentValue: {
            set: percentValue,
          },
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        ErrorMessage.DATABASE_QUERY_ERROR,
        e,
      )
    }
  }

  async getReAllocatedAssetByProductId(
    orgId: number,
    productId: number,
  ): Promise<number[]> {
    const query = Prisma.sql`
      SELECT
        DISTINCT (pm."resourceDataId") AS "resourceId"
      FROM
        cloud_provider_driver.product_mapping pm
      WHERE
        pm."orgId" = ${orgId}
        AND pm."productId" = ${productId}
        AND pm."assetType" = 'RE_ALLOCATED'
    `

    const result = await this.prisma
      .connectSlaveDB()
      .$queryRaw<{ resourceId: number }[]>(query)
      .catch((e) => {
        this.logger.error('getAllocatedAssetByProductId: ', e)
        throw new InternalServerErrorException(ErrorMessage.SOMETHINGS_WRONG, e)
      })
    return result.map((e) => e.resourceId) || []
  }

  async updateProductMappingData(
    orgId: number,
    dto: CreateOrUpdateManyProductMappingInput,
  ): Promise<ProductMappingNoOfAssetsInterface> {
    const {
      productId,
      productName,
      data,
      type,
      rules,
      perspectiveType,
      commonServices,
      updateData,
      updateCommonServices,
      prevProd,
      accountIds,
    } = dto

    let resourceData = []
    let pods = []
    let namespaces = []
    let newProductMappings = []
    let excludeAssets = []

    switch (type) {
      case ProductTypeEnum.RULE: {
        const reAllocatedAssets = await this.getReAllocatedAssetByProductId(
          orgId,
          productId,
        )

        excludeAssets = reAllocatedAssets.map((resourceDataId) => ({
          resourceDataId,
        }))

        const previousConfiguredMappingAssets =
          await this.prisma.productMapping.findMany({
            select: {
              id: true,
              percentValue: true,
              resourceDataId: true,
            },
            where: {
              productId,
              percentValue: {
                lt: 100,
              },
            },
          })

        pods = await this.getPodsByRules(orgId, rules)
        namespaces = await this.getNamespacesByRules(orgId, rules)
        resourceData = await this.getResourceDataByRule(orgId, rules)
        this.logger.log(`Total resource data: ${resourceData.length}`)
        newProductMappings = resourceData.map((item) => {
          const isUpdateFromData = data?.find(
            (configItem) => configItem.resourceDataId === item.resourceDataId,
          )

          const havingPrevData = previousConfiguredMappingAssets.find(
            (prev) => prev.resourceDataId === item.resourceDataId,
          )

          let newResourceMapping: any

          if (isUpdateFromData) {
            newResourceMapping = {
              resourceDataId: isUpdateFromData.resourceDataId,
              assetType: isUpdateFromData.assetType,
              percentValue: isUpdateFromData.percentValue,
            }
          } else if (havingPrevData) {
            newResourceMapping = {
              resourceDataId: havingPrevData.resourceDataId,
              assetType: ProductAssetType.SHARED,
              percentValue: havingPrevData.percentValue,
            }
          } else {
            newResourceMapping = {
              resourceDataId: item.resourceDataId,
              assetType: ProductAssetType.AUTO_RULE,
              percentValue: 100,
            }
          }

          return newResourceMapping
        })
        break
      }

      case ProductTypeEnum.ACCOUNT: {
        // By Account = Rule Is Account but not allocate percent
        const convertedToByRules = [
          {
            type: ScopeTypeEnum.ACCOUNT,
            operator: ScopeOperatorEnum.IS,
            values: accountIds,
          },
        ]
        const previousConfiguredMappingAssets =
          await this.prisma.productMapping.findMany({
            select: {
              id: true,
              percentValue: true,
              resourceDataId: true,
            },
            where: {
              productId,
              percentValue: {
                lt: 100,
              },
            },
          })

        // pods = await this.getPodsByRules(orgId, convertedToByRules)
        // namespaces = await this.getNamespacesByRules(orgId, convertedToByRules)
        resourceData = await this.getResourceDataByRule(
          orgId,
          convertedToByRules,
        )
        newProductMappings = resourceData.map((item) => {
          const isUpdateFromData = data.find(
            (configItem) => configItem.resourceDataId === item.resourceDataId,
          )

          const havingPrevData = previousConfiguredMappingAssets.find(
            (prev) => prev.resourceDataId === item.resourceDataId,
          )

          let newResourceMapping: any

          if (isUpdateFromData) {
            newResourceMapping = {
              resourceDataId: isUpdateFromData.resourceDataId,
              assetType: isUpdateFromData.assetType,
              percentValue: isUpdateFromData.percentValue,
            }
          } else if (havingPrevData) {
            newResourceMapping = {
              resourceDataId: havingPrevData.resourceDataId,
              assetType: ProductAssetType.SHARED,
              percentValue: havingPrevData.percentValue,
            }
          } else {
            newResourceMapping = {
              resourceDataId: item.resourceDataId,
              assetType: ProductAssetType.AUTO_RULE,
              percentValue: 100,
            }
          }

          return newResourceMapping
        })

        break
      }

      case ProductTypeEnum.MANUAL: {
        const isSwitchCategoryFromRules =
          prevProd?.type === ProductTypeEnum.RULE

        if (isSwitchCategoryFromRules) {
          // remove all old 'by rules' assets
          try {
            await this.prisma.productMapping.deleteMany({
              where: {
                productId,
              },
            })
          } catch (error) {
            throw new InternalServerErrorException(
              error,
              'Failed to delete old assets that created from rules',
            )
          }
        }
        resourceData = data
        // newProductMappings = updateData?.added || []
        break
      }
    }

    if (type === ProductTypeEnum.MANUAL) {
      const productMappingsDb = await this.findAll(orgId, {
        where: { productId: { equals: productId } },
      })

      //Remove assets
      if (updateData?.removed?.length) {
        const removeIds = updateData.removed.map((item) => item.resourceDataId)
        const productMappingToDeleteIds = productMappingsDb
          .filter((item) => removeIds.includes(item.id))
          .map((item) => item.id)
        await this.removeProductMappingById(orgId, productMappingToDeleteIds)
      }

      const dataUpdates =
        resourceData?.filter(
          (item) =>
            productMappingsDb.findIndex(
              (a) =>
                a.productId === productId &&
                a.resourceDataId === item.resourceDataId,
            ) > -1,
        ) || []

      const updateProductMappingInput = ProductMappingTransform(
        orgId,
        productId,
        productName,
        perspectiveType,
        dataUpdates,
      )

      // Update
      for (const productDataUpdate of updateProductMappingInput) {
        try {
          await this.update(productId, productDataUpdate)
        } catch (e) {
          this.logger.error(
            `Update product mapping failed productId: ${productId} resourceDataId: ${productDataUpdate?.resourceDataId}`,
            e,
          )
        }
      }
    }

    // Update product common services mapping
    if (commonServices?.length > 0) {
      await Promise.all(
        commonServices.map((needUpdateCommonService) => {
          const { type, percentValue, commonServiceId } =
            needUpdateCommonService
          return this.prisma.productCommonServiceMapping.update({
            where: {
              commonServiceId_productId: {
                commonServiceId,
                productId,
              },
            },
            data: {
              type,
              percentValue,
              perspectiveType,
            },
          })
        }),
      )
    }

    const countDataByAssetType = await this.countByAssetType(orgId, productId)

    const shared = countDataByAssetType?.[ProductAssetType.SHARED] || 0

    const dedicated = countDataByAssetType?.[ProductAssetType.DEDICATED] || 0

    const autoRule = countDataByAssetType?.[ProductAssetType.AUTO_RULE] || 0

    // Clear cache after update product mapping to get new data
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_KEY_PRODUCT_NO_OF_ASSET,
      orgId,
      productId,
    )

    this.redisCacheService.del(cacheKey).catch((e) => {
      this.logger.warn(
        `Remove cache Product No Of Asset By productId: ${productId} ${e}`,
      )
    })

    const updatedCommonServiceMappingIds = commonServices
      .filter((cs) => cs.type === AddCommonServiceType.COST_SHARE)
      .map((cs) => cs.commonServiceId)

    const deletedCommonServiceMappings =
      await this.prisma.productCommonServiceMapping.findMany({
        where: {
          orgId,
          productId,
        },
        select: { commonServiceId: true },
      })

    const deletedCommonServiceMappingIds = deletedCommonServiceMappings.map(
      (dcsm) => dcsm.commonServiceId,
    )

    const costShareCommonServiceIds = new Set([
      ...updatedCommonServiceMappingIds,
      ...deletedCommonServiceMappingIds,
    ])

    // re-allocate product common service mapping after changes
    this.commonServiceMappingService
      .reAllocateCommonServiceMappings(
        orgId,
        Array.from(costShareCommonServiceIds.values()),
      )
      .catch((err) => {
        throw new InternalServerErrorException(
          ErrorMessage.DATABASE_QUERY_ERROR,
          err,
        )
      })

    // Sync product daily cost
    // heavy running job - need to be async
    this.snapshotProductService
      .syncProductDailyCost(orgId, true, [productId])
      .catch((err: Error) =>
        this.logger.error(
          `Cannot sync product MTD cost for product: #${productId}: ${err.message}`,
          err.stack,
        ),
      )

    return {
      noOfAssets: {
        dedicated: autoRule + dedicated,
        shared,
      },
    }
  }

  async deleteAll(orgId: number, productId: number): Promise<BatchPayload> {
    try {
      const mappingQuery = {
        where: {
          productId,
          orgId,
        },
      }

      const snapshotQuery = {
        where: {
          productId,
        },
      }

      const costShareServiceMappings =
        await this.prisma.productCommonServiceMapping.findMany({
          where: {
            orgId,
            productId,
            type: AddCommonServiceType.COST_SHARE,
          },
          select: {
            commonServiceId: true,
          },
        })

      const costShareCommonServiceIds = costShareServiceMappings.map(
        (cs) => cs.commonServiceId,
      )

      // remove pod mappings and namespace mappings and cost daily also
      const [podMapping, nsMapping, rdMapping] = await this.prisma
        .connectMasterDB()
        .$transaction([
          this.prisma.productPodMapping.deleteMany(mappingQuery),
          this.prisma.productNamespaceMapping.deleteMany(mappingQuery),
          this.prisma.productMapping.deleteMany(mappingQuery),
          this.prisma.productCommonServiceMapping.deleteMany(mappingQuery),
          this.prisma.costDailyByProduct.deleteMany(mappingQuery),
          this.prisma.snapshotProductMapping.deleteMany(snapshotQuery),
          this.prisma.snapshotProductNamespaceMapping.deleteMany(snapshotQuery),
          this.prisma.snapshotProductPodMapping.deleteMany(snapshotQuery),
        ])

      // re-allocate product common service mapping after changes
      this.commonServiceMappingService
        .reAllocateCommonServiceMappings(orgId, costShareCommonServiceIds)
        .catch((err) => {
          throw new InternalServerErrorException(
            ErrorMessage.DATABASE_QUERY_ERROR,
            err,
          )
        })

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

  async getTotalAndCountByAssetState(orgId: number, productIds: number[]) {
    const results = []
    for (const productId of productIds) {
      const countByAssetState =
        await this.cloudResourcesService.countProductAssetByStatus(
          orgId,
          productId,
        )

      const totalOfAssets =
        countByAssetState.reduce((sum, { count }) => sum + count, 0) || 0

      results.push({
        productId,
        total: totalOfAssets,
        countByAssetState: totalOfAssets > 0 ? countByAssetState : [],
      })
    }
    return {
      data:
        results.sort((a, b) =>
          a?.total < b?.total ? 1 : b?.total < a?.total ? -1 : 0,
        ) || [],
    }
  }

  private async getNoOfAssetById(
    orgId: number,
    productId: number,
  ): Promise<NoOfAssetInterface> {
    try {
      let countDataByAssetType: any
      // Get data from cache
      const cacheKey = RedisCacheUtils.buildKey(
        CACHE_KEY_PRODUCT_NO_OF_ASSET,
        orgId,
        productId,
      )

      try {
        countDataByAssetType = await this.redisCacheService.get(cacheKey)
      } catch (e) {
        this.logger.error(e.message, e.stack)
      }

      if (!countDataByAssetType || ObjectUtils.isEmpty(countDataByAssetType)) {
        // Get from DB
        countDataByAssetType = await this.countByAssetType(orgId, productId)
        // Update cache data
        await this.redisCacheService.set(cacheKey, countDataByAssetType)
      }

      const shared = countDataByAssetType?.[ProductAssetType.SHARED] || 0

      const dedicated = countDataByAssetType?.[ProductAssetType.DEDICATED] || 0

      const autoRule = countDataByAssetType?.[ProductAssetType.AUTO_RULE] || 0

      return {
        dedicated: autoRule + dedicated,
        shared,
      }
    } catch (e) {
      this.logger.error(`getNoOfAssetById productId: ${productId} ${e}`)
      return null
    }
  }

  async getNoOfAssets(
    user: CurrentUserInterface,
    productIds: number[],
    perspectiveType: PerspectiveType = PerspectiveType.PRODUCT,
  ): Promise<any> {
    const { orgId } = user
    try {
      const results: ProductMappingNoOfAssetsInterface[] = await Promise.all(
        productIds.map(async (productId) => {
          const noOfAssetsPromise = this.getNoOfAssetById(orgId, productId)

          const costAndAssetsPromise = this.getProductDashboardDetail(user, {
            productId,
          })

          const recommendationsPromise =
            this.recommendationsService.getProductRecommendationsSummary(
              orgId,
              productId,
            )

          const currentMtd: DateRange = {
            from: moment.utc().startOf('month').toDate(),
            to: moment.utc().endOf('day').toDate(),
          }

          let commonServiceCostPromise: Promise<number>

          if (perspectiveType === PerspectiveType.PRODUCT) {
            commonServiceCostPromise =
              this.commonServiceMappingService.getCommonServiceCostByProductId(
                orgId,
                productId,
                currentMtd,
              )
          }

          const [
            noOfAssets,
            costAndAssets,
            recommendations,
            commonServiceCost,
          ] = await Promise.all([
            noOfAssetsPromise,
            costAndAssetsPromise,
            recommendationsPromise,
            commonServiceCostPromise,
          ])

          return {
            id: productId,
            noOfAssets: noOfAssets,
            health: ProductUtils.getProductHealthStatus(costAndAssets?.asset),
            cost: {
              currencyUnit: CurrencyUnit.USD,
              value: costAndAssets?.trueCost?.totalOfCurrent || 0,
            },
            commonServiceCost: {
              currencyUnit: CurrencyUnit.USD,
              value: commonServiceCost || 0,
            },
            potentialSavings: recommendations?.potentialSavings,
          }
        }),
      )

      return {
        data: results,
      }
    } catch (e) {
      throw new BadRequestException(e)
    }
  }

  private async removeProductMappingById(
    orgId: number,
    productMappingId: number[],
  ): Promise<any> {
    try {
      return await this.prisma.productMapping.deleteMany({
        where: {
          orgId: {
            equals: orgId,
          },
          id: {
            in: productMappingId,
          },
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        ErrorMessage.DATABASE_QUERY_ERROR,
        e,
      )
    }
  }

  async updateRuleProductMapping(
    orgId: number,
    perspectiveType?: PerspectiveType,
  ) {
    const products = await PlatformIAMUtils.getActiveProducts(
      orgId,
      perspectiveType,
    )

    await Promise.allSettled(
      products.map(async (product) => {
        return this.updateProductMappingData(orgId, {
          productId: product.id,
          productName: product.name,
          type: product.type,
          rules: product.rules,
          perspectiveType,
          commonServices: [],
        }).catch((e) => {
          this.logger.warn(
            `Error while updating perspective data id: ${product.id}, err: ${e}`,
          )
        })
      }),
    )
  }

  async getSpendAndSavingForProduct(
    orgId: number,
    product: ProductInfoInterface,
  ) {
    const spendPromise = this.getProductSpendById(orgId, product)

    const recommendationsSummary =
      this.recommendationsService.getProductRecommendationsSummary(
        orgId,
        product.id,
      )

    const listPromises = await Promise.all([
      spendPromise,
      recommendationsSummary,
    ])

    const productSpend = listPromises[0]
    const recommendationData = listPromises[1]

    return {
      id: product.id,
      name: product.name,
      spend: productSpend,
      potentialSaving: recommendationData?.potentialSavings?.total,
      currencyUnit: CurrencyUnit.USD,
    }
  }

  async getCommonServiceByProduct(
    orgId: number,
    productId: number,
  ): Promise<CreateCommonServiceMappingEntity[]> {
    return this.prisma.productCommonServiceMapping.findMany({
      where: {
        orgId,
        productId,
      },
      select: {
        commonServiceId: true,
        percentValue: true,
        type: true,
        id: true,
      },
    })
  }

  async perspectiveSummary(orgId: number): Promise<PerspectiveSummary> {
    const result: PerspectiveSummary = {}
    const period = Time.getCurrentMtd()

    for (const perspectiveType in PerspectiveType) {
      const query = this.getCostsQuery(orgId, {
        perspectiveType: perspectiveType as PerspectiveType,
        period,
      })

      const perspectives = await this.prisma
        .connectSlaveDB()
        .$queryRaw<PerspectiveCost[]>(query)

      result[perspectiveType] = {
        total: perspectives.length,
        details: perspectives.map(
          (perspective): TopProductSpendAndSaving => ({
            id: perspective.id,
            name: perspective.name,
            spend: perspective.trueCost,
            commonServiceSpend: perspective.commonServiceTrueCost,
            potentialSaving: perspective.potentialSavings,
            currencyUnit: CurrencyUnit.USD,
          }),
        ),
      }
    }

    return result
  }

  /**
   * Retrieves the perspective anomalies for a given organization and perspective type.
   *
   * @param {number} orgId - The ID of the organization.
   * @param {AnomalyPerspectiveEnum} perspectiveType - The type of perspective.
   * @return {Promise<ProductPerspectiveAnomaliesEntity[]>} A promise that resolves to an array of perspective anomalies.
   */
  async getPerspectiveAnomalies(
    orgId: number,
    perspectiveType: AnomalyPerspectiveEnum,
  ): Promise<ProductPerspectiveAnomaliesEntity[]> {
    if (perspectiveType === AnomalyPerspectiveEnum.COMMON_SERVICE) {
      return this.getCommonServicePerspectiveAnomalies(orgId)
    }
    return this.getProductPerspectiveAnomalies(orgId, perspectiveType)
  }

  /**
   * Retrieves the perspective anomalies for a given organization and perspective type.
   *
   * @param {number} orgId - The ID of the organization.
   * @param {PerspectiveType} perspectiveType - The type of perspective.
   * @return {Promise<ProductPerspectiveAnomaliesEntity[]>} A promise that resolves to an array of perspective anomalies.
   */
  async getProductPerspectiveAnomalies(
    orgId: number,
    perspectiveType: PerspectiveType,
  ): Promise<ProductPerspectiveAnomaliesEntity[]> {
    const result: ProductPerspectiveAnomaliesEntity[] = []

    const products = await PlatformIAMUtils.getActiveProducts(
      orgId,
      perspectiveType,
    )

    const productIds = products.map((product) => product.id)

    const lastThreeMonthsCostsPromise = this.prisma.costDailyByProduct.groupBy({
      by: ['productId'],
      _sum: { actualCostInUsd: true },
      where: {
        productId: {
          in: productIds,
        },
        date: {
          gte: moment().subtract(3, 'months').startOf('day').toDate(),
        },
      },
    })

    const mtdCostsPromise = this.prisma.costDailyByProduct.groupBy({
      by: ['productId'],
      _sum: { actualCostInUsd: true },
      where: {
        productId: {
          in: productIds,
        },
        date: {
          gte: moment().startOf('month').toDate(),
        },
      },
    })

    const last7DaysAnomaliesCountsPromise =
      this.prisma.costDailyByProduct.groupBy({
        by: ['productId'],
        _count: true,
        _max: {
          actualCostInUsd: true,
          averageInUsd: true,
        },
        where: {
          isAnomaly: true,
          productId: {
            in: productIds,
          },
          date: {
            gte: moment().subtract(30, 'days').startOf('day').toDate(),
          },
        },
      })

    const [lastThreeMonthsCosts, mtdCosts, last7DaysAnomaliesCounts] =
      await Promise.all([
        lastThreeMonthsCostsPromise,
        mtdCostsPromise,
        last7DaysAnomaliesCountsPromise,
      ])

    for (const anomaly of last7DaysAnomaliesCounts) {
      const product = products.find(
        (product) => product.id === anomaly.productId,
      )
      const mtdCost = mtdCosts.find(
        (mtdCost) => mtdCost.productId === anomaly.productId,
      )
      const ltmCost = lastThreeMonthsCosts.find(
        (ltmCost) => ltmCost.productId === anomaly.productId,
      )

      const mtdCostInUsd = mtdCost?._sum?.actualCostInUsd || 0
      const avgCostInUsd = (ltmCost?._sum?.actualCostInUsd || 0) / 3

      result.push({
        id: product.id,
        name: product.name,
        count: anomaly._count,
        mtdCostInUsd,
        avgCostInUsd,
      })
    }

    return result.sort((a, b) => b.count - a.count)
  }

  /**
   * Retrieves the perspective anomalies for a given organization and perspective type.
   *
   * @param {number} orgId - The ID of the organization.
   * @param {PerspectiveType} perspectiveType - The type of perspective.
   * @return {Promise<ProductPerspectiveAnomaliesEntity[]>} A promise that resolves to an array of perspective anomalies.
   */
  async getCommonServicePerspectiveAnomalies(
    orgId: number,
  ): Promise<ProductPerspectiveAnomaliesEntity[]> {
    const result: ProductPerspectiveAnomaliesEntity[] = []

    const commonServices = await PlatformIAMUtils.getActiveCommonServices(orgId)

    const commonServiceIds = commonServices.map((item) => item.id)

    const lastThreeMonthsCostsPromise =
      this.prisma.costDailyByCommonService.groupBy({
        by: ['commonServiceId'],
        _sum: { onDemandCostInUsd: true },
        where: {
          commonServiceId: {
            in: commonServiceIds,
          },
          date: {
            gte: moment().subtract(3, 'months').startOf('day').toDate(),
          },
        },
      })

    const mtdCostsPromise = this.prisma.costDailyByCommonService.groupBy({
      by: ['commonServiceId'],
      _sum: { onDemandCostInUsd: true },
      where: {
        commonServiceId: {
          in: commonServiceIds,
        },
        date: {
          gte: moment().startOf('month').toDate(),
        },
      },
    })

    const last7DaysAnomaliesCountsPromise =
      this.prisma.costDailyByCommonService.groupBy({
        by: ['commonServiceId'],
        _count: true,
        _max: {
          onDemandCostInUsd: true,
          averageInUsd: true,
        },
        where: {
          isAnomaly: true,
          commonServiceId: {
            in: commonServiceIds,
          },
          date: {
            gte: moment().subtract(30, 'days').startOf('day').toDate(),
          },
        },
      })

    const [lastThreeMonthsCosts, mtdCosts, last7DaysAnomaliesCounts] =
      await Promise.all([
        lastThreeMonthsCostsPromise,
        mtdCostsPromise,
        last7DaysAnomaliesCountsPromise,
      ])

    for (const anomaly of last7DaysAnomaliesCounts) {
      const commonService = commonServices.find(
        (item) => item.id === anomaly.commonServiceId,
      )
      const mtdCost = mtdCosts.find(
        (mtdCost) => mtdCost.commonServiceId === anomaly.commonServiceId,
      )
      const ltmCost = lastThreeMonthsCosts.find(
        (ltmCost) => ltmCost.commonServiceId === anomaly.commonServiceId,
      )

      const mtdCostInUsd = mtdCost?._sum?.onDemandCostInUsd || 0
      const avgCostInUsd = (ltmCost?._sum?.onDemandCostInUsd || 0) / 3

      result.push({
        id: commonService.id,
        name: commonService.name,
        count: anomaly._count,
        mtdCostInUsd,
        avgCostInUsd,
      })
    }

    return result.sort((a, b) => b.count - a.count)
  }

  async getCustomerPerspectiveAnomaliesOverview(
    orgId: number,
  ): Promise<CustomerPerspectiveAnomaliesEntity[]> {
    const products = await PlatformIAMUtils.getActiveProducts(
      orgId,
      PerspectiveType.CUSTOMER,
    )

    const perspectiveIds = products.map((product) => product.id)
    const yesterdayMoment = moment.utc().subtract(1, 'days').endOf('day')
    const last7DaysMoment = moment
      .utc(yesterdayMoment)
      .subtract(7, 'days')
      .startOf('day')
    const last7DaysWhere: Prisma.CostDailyByProductGroupByArgs['where']['date'] =
      {
        gte: last7DaysMoment.toDate(),
        lte: yesterdayMoment.toDate(),
      }
    const monthToDateWhere: Prisma.CostDailyByProductGroupByArgs['where']['date'] =
      {
        gte: moment.utc().startOf('month').toDate(),
        lte: yesterdayMoment.toDate(),
      }

    const last7daysCostPromise = this.prisma.costDailyByProduct.groupBy({
      by: ['productId'],
      _sum: { actualCostInUsd: true },
      where: {
        productId: {
          in: perspectiveIds,
        },
        date: last7DaysWhere,
      },
    })

    const anomaliesCountsPromise = this.prisma.costDailyByProduct.groupBy({
      by: ['productId'],
      _count: true,
      where: {
        isAnomaly: true,
        productId: {
          in: perspectiveIds,
        },
        date: last7DaysWhere,
      },
    })

    const [last7daysCosts, anomaliesCounts] = await Promise.all([
      last7daysCostPromise,
      anomaliesCountsPromise,
    ])

    const result: CustomerPerspectiveAnomaliesEntity[] = await Promise.all(
      anomaliesCounts.map(async (anomaly) => {
        const product = products.find(
          (product) => product.id === anomaly.productId,
        )

        const last7daysCost = last7daysCosts.find(
          (record) => record.productId === anomaly.productId,
        )

        const anomalies = await this.prisma.costDailyByProduct.findMany({
          where: {
            isAnomaly: true,
            date: monthToDateWhere,
            productId: product.id,
          },
          select: {
            averageInUsd: true,
            actualCostInUsd: true,
          },
        })

        const costImpact = anomalies.reduce(
          (result, anomaly) => {
            const { actualCostInUsd, averageInUsd } = anomaly

            if (!actualCostInUsd || !averageInUsd) {
              return result
            }
            const dailyCostImpact = actualCostInUsd - averageInUsd
            if (dailyCostImpact > 0) {
              result.positive += dailyCostImpact
            } else {
              result.negative += dailyCostImpact
            }
            return result
          },
          { positive: 0, negative: 0 },
        )

        const totalCostImpact =
          costImpact.positive + Math.abs(costImpact.negative)

        return {
          id: product.id,
          name: product.name,
          count: anomaly._count, // ? last 7 days value
          totalCost: last7daysCost?._sum.actualCostInUsd || 0, // ? Last 7 days costs
          totalCostImpact, // ? Month-to-date cost
        }
      }),
    )

    return result.sort((a, b) => b.count - a.count)
  }

  async getTopProductsBySpendAndSaving(
    orgId: number,
    args: TopProductSpendAndSavingDto,
  ): Promise<TopProductSpendAndSaving[]> {
    const { numberOfNodes, perspectiveType, fromDate, toDate } = args
    const period: DateRange = { from: fromDate, to: toDate }

    const query = this.getCostsQuery(orgId, {
      period,
      limit: numberOfNodes,
      perspectiveType,
    })

    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)

    const results = costs.map(
      (cost): TopProductSpendAndSaving => ({
        id: cost.id,
        name: cost.name,
        spend: cost.trueCost,
        potentialSaving: cost.potentialSavings,
        commonServiceSpend: cost.commonServiceTrueCost,
        currencyUnit: CurrencyUnit.USD,
      }),
    )

    return results
  }

  private async getProductSpendById(
    orgId: number,
    product: ProductInfoInterface,
  ): Promise<number> {
    try {
      const startOfMonth = moment().startOf('month').utc().toDate()
      const endOfToday = moment.utc().endOf('day').toDate()

      const productSpendMdtPromise = this.prisma.costDailyByProduct.aggregate({
        _sum: {
          actualCostInUsd: true,
        },
        where: {
          orgId,
          productId: product.id,
          date: {
            gte: startOfMonth,
          },
        },
      })

      if (product.perspectiveType !== PerspectiveType.PRODUCT) {
        const spend = await productSpendMdtPromise
        return spend._sum.actualCostInUsd
      }

      const commonServiceCostPromise =
        this.commonServiceMappingService.getCommonServiceCostByProductId(
          orgId,
          product.id,
          { from: startOfMonth, to: endOfToday },
        )

      const [productSpendMdt, commonServiceCost] = await Promise.all([
        productSpendMdtPromise,
        commonServiceCostPromise,
      ])

      // TODO: will split product cost and common service cost in next sprint
      return productSpendMdt._sum.actualCostInUsd + commonServiceCost
    } catch (e) {
      throw new InternalServerErrorException(
        ErrorMessage.DATABASE_QUERY_ERROR,
        e,
      )
    }
  }

  async getProductSpendOverTime(
    orgId: number,
    dto: ProductSpendOverTimeDto,
  ): Promise<ProductSpendOverTimeEntity[]> {
    const {
      perspectiveType,
      fromDate,
      toDate,
      frequency,
      numberOfNodes,
      productIds,
    } = dto
    const period: DateRange = { from: fromDate, to: toDate }

    const queryInput: ProductCostQueryInput = {
      period,
      perspectiveType,
      ids: productIds,
    }

    const topProductsQuery = this.getCostsQuery(orgId, {
      ...queryInput,
      limit: numberOfNodes,
    })

    const topProducts = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(topProductsQuery)

    if (!topProducts.length) {
      return []
    }

    const topProductIds = topProducts.map((topCost) => topCost.id)

    const topProductsSpendOvertimeQuery = this.getCostsQuery(orgId, {
      ...queryInput,
      groupBy: frequency,
      ids: topProductIds,
    })

    const rawTopProductsSpendOvertime = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(topProductsSpendOvertimeQuery)

    const spendOvertimeMap = new Map<number, ProductSpendOverTimeEntity>()

    for (const rawProductSpendOvertime of rawTopProductsSpendOvertime) {
      const { id, name, date, trueCost, potentialSavings } =
        rawProductSpendOvertime

      const newSpendOvertime = {
        date,
        value: trueCost,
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

    const results: ProductSpendOverTimeEntity[] = topProductIds.map((id) =>
      spendOvertimeMap.get(id),
    )

    return results
  }

  async resetAllCacheProductNoOfAssetsByOrg(orgId: number) {
    try {
      // Get distinct product id from DB
      const productIds =
        (
          await this.prisma.productMapping.findMany({
            distinct: 'productId',
            where: {
              orgId: {
                equals: orgId,
              },
              isDeleted: false,
            },
            select: {
              productId: true,
            },
          })
        ).map((item) => item.productId) || []

      for (const id of productIds) {
        // Get data from cache
        const cacheKey = RedisCacheUtils.buildKey(
          CACHE_KEY_PRODUCT_NO_OF_ASSET,
          orgId,
          id,
        )

        // Update cache data
        this.redisCacheService.set(cacheKey, {}).catch((e) => {
          this.logger.warn(
            `Remove cache Product No Of Asset By productId: ${id} ${e}`,
          )
        })
      }
    } catch (error) {
      this.logger.error(
        `Remove cache Product No Of Asset By OrgId: ${orgId} ${error}`,
      )
    }
  }

  async getAssetReportDetail(
    orgId: number,
    productId: number,
    currentPeriod: DateRange,
    prevPeriod: DateRange,
  ): Promise<AssetReport[]> {
    const resourceDataPromise = this.getResourceDataByProductId(orgId, {
      productId,
    })

    const podsPromise = this.getContainersByProductId(
      orgId,
      productId,
      ContainerType.POD,
    )

    const namespacesPromise = this.getContainersByProductId(
      orgId,
      productId,
      ContainerType.NAMESPACE,
    )

    const [resourceData, pods, namespaces] = await Promise.all([
      resourceDataPromise,
      podsPromise,
      namespacesPromise,
    ])

    const [currentPods, currentNamespaces] = await Promise.all([
      this.cloudResourcesService.formatContainer(
        orgId,
        pods,
        ContainerType.POD,
        currentPeriod,
      ),
      this.cloudResourcesService.formatContainer(
        orgId,
        namespaces,
        ContainerType.NAMESPACE,
        currentPeriod,
      ),
    ])

    const [prevPods, prevNamespaces] = await Promise.all([
      this.cloudResourcesService.formatContainer(
        orgId,
        pods,
        ContainerType.POD,
        prevPeriod,
      ),
      this.cloudResourcesService.formatContainer(
        orgId,
        namespaces,
        ContainerType.NAMESPACE,
        prevPeriod,
      ),
    ])

    const assets: AssetReport[] = []
    const resourceDataCloudIds = resourceData.map((rd) => rd.cloudId)

    const currentResourceDataCostsPromise =
      this.cloudCostService.queryCostByCloudIds(
        orgId,
        resourceDataCloudIds,
        currentPeriod.from,
        currentPeriod.to,
      )

    const prevResourceDataCostsPromise =
      this.cloudCostService.queryCostByCloudIds(
        orgId,
        resourceDataCloudIds,
        prevPeriod.from,
        prevPeriod.to,
      )

    const [currentResourceDataCosts, prevResourceDataCosts] = await Promise.all(
      [currentResourceDataCostsPromise, prevResourceDataCostsPromise],
    )

    for (const rd of resourceData) {
      const currentRawCost = currentResourceDataCosts.find(
        (rdCost) => rdCost.cloudId === rd.cloudId,
      )

      const prevRawCost = prevResourceDataCosts.find(
        (rdCost) => rdCost.cloudId === rd.cloudId,
      )

      const allocationPercent = rd.percentValue

      const totalCurrentCost = currentRawCost
        ? currentRawCost._sum.amountInUsd
        : 0

      const totalPrevCost = prevRawCost ? prevRawCost._sum.amountInUsd : 0
      const currentCost = (totalCurrentCost * allocationPercent) / 100
      const prevCost = (totalPrevCost * allocationPercent) / 100

      const asset: AssetReport = {
        region: rd.region?.name ? `${rd.region.name} - ${rd.region.city}` : '',
        name: rd.name || '',
        account: rd.jobInfo?.integration?.name || '',
        provider: rd.jobInfo?.integration?.provider || 'UNKNOWN',
        status: rd.resourceState || 'UNKNOWN',
        category: rd.jobInfo?.resourceType?.label || 'UNKNOWN',
        costAllocation: allocationPercent,
        cost: currentCost,
        prevCost: prevCost,
        createdAt: rd.createdAt,
      }

      assets.push(asset)
    }

    const containers = [...currentPods, ...currentNamespaces]

    for (const container of containers) {
      const allocationPercent = container.percentValue
      let prevContainer = prevPods.find((pod) => pod.name === container.name)

      if (!prevContainer) {
        prevContainer = prevNamespaces.find((ns) => ns.name === container.name)
      }

      const totalCurrentCost = container.accruedCost
      const totalPrevCost = prevContainer?.accruedCost || 0
      const currentCost = (totalCurrentCost * allocationPercent) / 100
      const prevCost = (totalPrevCost * allocationPercent) / 100

      const region = container.region?.name
        ? `${container.region.name} - ${container.region.city}`
        : ''

      const asset: AssetReport = {
        region,
        name: container.name,
        account: container.jobInfo?.integration?.name,
        provider: container.jobInfo?.integration?.provider,
        status: container.resourceState,
        category: container.jobInfo?.resourceType?.label,
        costAllocation: allocationPercent,
        cost: currentCost,
        prevCost,
        createdAt: container.createdAt,
      }

      assets.push(asset)
    }

    return assets
  }

  private async getAssetReportCountInPeriod(
    orgId: number,
    productId: number,
    period: DateRange,
  ): Promise<number> {
    const baseWhereSnapshotQuery = {
      date: {
        gte: period.from,
        lt: period.to,
      },
    }
    const productMappings = await this.prisma.productMapping.findMany({
      where: {
        productId,
        isDeleted: false,
        resourceData: {
          jobInfo: {
            integration: {
              orgId,
            },
          },
        },
      },
      select: {
        resourceData: {
          select: {
            id: true,
          },
        },
      },
    })
    const resourceDataIds = productMappings.map(
      ({ resourceData }) => resourceData.id,
    )
    // Find all the snapshotted resource data in the given period
    const rdSnapshotGroupByRdId = await this.prisma.snapshotResource.groupBy({
      by: ['resourceDataId'],
      where: {
        ...baseWhereSnapshotQuery,
        orgId,
        resourceDataId: {
          in: resourceDataIds,
        },
      },
      _count: {
        id: true,
      },
    })
    // Find all the snapshotted k8s pods in the given period
    const snapshotPods = await this.prisma.snapshotProductPodMapping.groupBy({
      by: ['podId'],
      where: {
        ...baseWhereSnapshotQuery,
        isDeleted: false,
      },
      _count: {
        id: true,
      },
    })

    // Find all the snapshotted k8s namespaces in the given period
    const snapshotNamespaces =
      await this.prisma.snapshotProductNamespaceMapping.groupBy({
        by: ['namespaceId'],
        where: {
          ...baseWhereSnapshotQuery,
          isDeleted: false,
        },
        _count: {
          id: true,
        },
      })

    const rdCount = rdSnapshotGroupByRdId.length
    const k8sPodsCount = snapshotPods.length // TODO: Calculate
    const k8sNamespaceCount = snapshotNamespaces.length // TODO: Calculate

    return rdCount + k8sPodsCount + k8sNamespaceCount
  }

  private getReportPreviousPeriod(currentPeriod: DateRange): DateRange {
    const { from, to } = currentPeriod
    const fromMonth = from.getUTCMonth()
    const fromDay = from.getUTCDate()
    const fromYear = from.getUTCFullYear()
    const toYear = to.getUTCFullYear()
    const toMonth = to.getUTCMonth()

    const isSameMonth = fromMonth === toMonth && toYear === fromYear
    const isMtd = isSameMonth && fromDay === 1

    if (isMtd) {
      return {
        from: moment(from).subtract(1, 'months').toDate(),
        to: moment(to).subtract(1, 'months').toDate(),
      }
    }

    if (isSameMonth) {
      const dayDiff = moment(to).diff(moment(from), 'days')

      return {
        from: moment(from)
          .subtract(dayDiff + 1, 'days')
          .toDate(),
        to: moment(from).subtract(1, 'days').toDate(),
      }
    }

    const monthDiff = moment(to).diff(moment(from), 'months')

    return {
      from: moment(from)
        .subtract(monthDiff + 1, 'months')
        .toDate(),
      to: moment(to)
        .subtract(monthDiff + 1, 'months')
        .toDate(),
    }
  }

  private getReportCurrentPeriod({ from, to }: DateRange): DateRange {
    return {
      from: moment(from).utc().startOf('day').toDate(),
      to: moment(to).utc().startOf('day').toDate(),
    }
  }

  async getProductReport(
    orgId: number,
    productReportDto: ProductReportDto,
  ): Promise<PerspectiveReportEntity> {
    let cachedResult: PerspectiveReportEntity
    const { productId, fromDate, toDate, groupBy, frequency } = productReportDto

    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_KEY_PRODUCT_REPORT,
      orgId,
      productId,
      fromDate,
      toDate,
      groupBy,
      frequency,
    )

    try {
      cachedResult = await this.redisCacheService.get(cacheKey)
      if (cachedResult) return cachedResult
    } catch (e) {
      this.logger.error(e.message, e.stack)
    }

    const product = await PlatformIAMUtils.getActiveProductById(
      orgId,
      productId,
    )

    if (!product) {
      throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
    }

    const user = { orgId }

    const currentPeriod: DateRange = {
      from: fromDate,
      to: toDate,
    }

    const prevPeriod = DateUtil.getPrevDateRange(currentPeriod)

    const assetsPromise = this.getAssetReportDetail(
      orgId,
      productId,
      currentPeriod,
      prevPeriod,
    )

    const costPromise: ProductDashboardDetailEntity =
      await this.getProductDashboardDetail(user, {
        productId,
        fromDate,
        toDate,
      })

    const prevAssetsCountPromise = this.getAssetReportCountInPeriod(
      orgId,
      productId,
      prevPeriod,
    )

    const [assets, cost, prevAssetsCount] = await Promise.all([
      assetsPromise,
      costPromise,
      prevAssetsCountPromise,
    ])

    // always sort by cost in desc order
    assets.sort((current, prev) => {
      const currentIdx = current.cost - current.prevCost
      const prevIdx = prev.cost - prev.prevCost

      return prevIdx - currentIdx
    })

    // if group by other fields, sort by field in asc order
    if (groupBy !== ProductReportGroupBy.COST) {
      const groupByKey = groupBy.toLowerCase()

      assets.sort((current, prev) => {
        const currentIdx: string = current[groupByKey]
        const prevIdx: string = prev[groupBy.toLowerCase()]
        return currentIdx.localeCompare(prevIdx)
      })

      if (assets.length) {
        // reorder keys by groupBy fields
        assets[0] = {
          [groupByKey]: assets[0][groupByKey],
          ...assets[0],
        }
      }
    }

    const result: PerspectiveReportEntity = {
      totalCost: cost?.trueCost?.totalOfCurrent || 0,
      prevAssetsCount,
      prevTotalCost: cost?.trueCost?.totalOfLastMonth || 0,
      perspectiveType: product.perspectiveType,
      id: product.id,
      name: product.name,
      description: product.description,
      businessOwners: product.businessOwners.map((user) => user.name),
      technicalOwners: product.technicalOwners.map((user) => user.name),
      assets,
      currencyUnit: CurrencyUnit.USD,
    }

    void this.redisCacheService.set(cacheKey, result)

    return result
  }

  /**
   * Get top products by spend and saving
   * @deprecated
   * @param {number} orgId - The organization ID.
   * @param {TopProductSpendAndSavingDto} args - The arguments to get top products by spend and saving.
   * @returns {Promise<TopProductSpendAndSaving[]>} - The top products by spend and saving.
   * @throws {InternalServerErrorException} - The internal server exception.
   * @throws {BadRequestException} - The bad request exception.
   * @throws {Error} - The error.
   */
  async getTopProductsSpendAnalysis(
    orgId: number,
    dto: ProductHealthDto,
  ): Promise<TopProductSpendAnalysis[]> {
    const { fromDate, toDate, perspectiveType, numberOfNodes } = dto
    const dayDiff = moment(toDate).diff(fromDate, 'day') || 1
    const period: DateRange = { from: fromDate, to: toDate }

    const query = this.getCostsQuery(orgId, {
      period,
      limit: numberOfNodes,
      perspectiveType,
    })

    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)

    const results = costs.map(
      (cost): TopProductSpendAnalysis => ({
        id: cost.id,
        name: cost.name,
        totalCost: cost.trueCost / dayDiff,
        commonServiceCost: cost.commonServiceTrueCost / dayDiff,
        compute: 0,
        storage: 0,
        network: 0,
        paas: 0,
        rest: cost.trueCost / dayDiff,
      }),
    )

    return results
  }

  async findAllAllocatedCommonServices(
    orgId: number,
    dto: FindManyAllocatedCommonServicesDto,
  ): Promise<FindManyAllocatedCommonServicesEntity[]> {
    const { productId, period } = dto
    const query = Prisma.sql`
    SELECT
      cs.id ,
      cs."name" ,
      cca."type",
      ptcca."amountInUsd" AS "allocatedCost"
    FROM
      cloud_provider_driver.perspective_to_common_cost_allocation ptcca
    LEFT JOIN cloud_provider_driver.common_cost_allocation cca
    ON
      ptcca."commonCostAllocationId" = cca.id
    LEFT JOIN platform_iam."CommonService" cs
    ON
      cs.id = cca."commonServiceId"
    WHERE
      ptcca."perspectiveId" = ${productId}
      AND cca."isDeleted" = FALSE
      AND cca."date" >= ${period.from}
      AND cca."date" <= ${period.to}
    `

    const result = await this.prisma
      .connectSlaveDB()
      .$queryRaw<FindManyAllocatedCommonServicesEntity[]>(query)
      .catch((e) => {
        Logger.error('findAllAllocatedCommonServices: ', e)
      })

    return result || []
  }

  // TODO: out date from feature common allocated, consider to remove
  async findAllProductCommonServicePagination(
    orgId: number,
    dto: FindManyProductCommonServiceMappingDto,
  ): Promise<PaginatedProductCommonServiceMapping> {
    const { productId, skip, take, orderBy, fromDate, toDate } = dto
    const where: Prisma.ProductCommonServiceMappingWhereInput = {
      productId,
      orgId,
      SnapshotProductCommonServiceMapping:
        fromDate && toDate
          ? {
              some: {
                date: {
                  gte: moment.utc(fromDate).startOf('day').toDate(),
                  lt: moment.utc(toDate).endOf('day').toDate(),
                },
              },
            }
          : undefined,
    }

    try {
      const mapping = await this.prisma.productCommonServiceMapping.findMany({
        where,
        skip,
        take,
      })

      const commonServiceMapAllocation = mapping.reduce(
        (result, current) => ({
          ...result,
          [current.commonServiceId]: current.percentValue,
        }),
        {},
      )

      const commonServiceIds = mapping.map((i) => i.commonServiceId)

      const assetCategories = await this.getAssetCategoryFromCommonServiceIds(
        orgId,
        commonServiceIds,
        fromDate,
        toDate,
      )

      let nodes: ProductCommonServiceMappingEntity[] = Object.values(
        assetCategories,
      ).map((i) => {
        const percentage = commonServiceMapAllocation[i.id] || 0
        return {
          ...i,
          totalCost: (i.totalCost * percentage) / 100,
          compute: (i.compute * percentage) / 100,
          storage: (i.storage * percentage) / 100,
          network: (i.network * percentage) / 100,
          paas: (i.paas * percentage) / 100,
          rest: (i.rest * percentage) / 100,
          costAllocation: percentage,
        }
      })

      for (const key in orderBy) {
        if (key === 'name') {
          nodes = nodes.sort((a, b) =>
            orderBy.name === SortOrder.asc
              ? a.name.localeCompare(b.name)
              : b.name.localeCompare(a.name),
          )
        } else {
          nodes = nodes.sort((a, b) =>
            orderBy[key] === SortOrder.asc ? a[key] - b[key] : b[key] - a[key],
          )
        }
      }

      return this.helperService.paginated<PaginatedProductCommonServiceMapping>(
        ModelNameEnum.productCommonServiceMapping,
        where,
        nodes,
        skip,
        take,
      )
    } catch (e) {
      throw new InternalServerErrorException(
        ErrorMessage.DATABASE_QUERY_ERROR,
        e,
      )
    }
  }

  public async getAssetCategoryFromCommonServiceIds(
    orgId: number,
    commonServiceIds: number[],
    fromDate?: Date,
    toDate?: Date,
  ): Promise<{
    [key: number]: ProductCommonServiceMappingEntity
  }> {
    let commonServices = []
    let startOfDay = moment.utc().startOf('month').toDate()
    let endOfDay = moment.utc().endOf('day').toDate()
    const isFromSnapshot = fromDate && toDate

    if (isFromSnapshot) {
      startOfDay = moment.utc(fromDate).startOf('day').toDate()
      endOfDay = moment.utc(toDate).endOf('day').toDate()
    }

    const dateRange: DateRange = {
      from: startOfDay,
      to: endOfDay,
    }

    try {
      if (isFromSnapshot) {
        commonServices = await this.prisma.snapshotCommonService.findMany({
          distinct: ['commonServiceId'],
          where: {
            commonServiceId: { in: commonServiceIds },
            orgId,
            date: {
              gte: dateRange.from,
              lt: dateRange.to,
            },
          },
        })
      } else {
        commonServices = await PlatformIAMUtils.getActiveCommonServices(
          orgId,
          commonServiceIds,
        )
      }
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
            gte: dateRange.from,
            lt: dateRange.to,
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
      const commonServiceId = isFromSnapshot
        ? current.commonServiceId
        : current.id
      return {
        ...result,
        [commonServiceId]: {
          id: commonServiceId,
          name: isFromSnapshot ? current.commonServiceName : current.name,
          numberOfServices: numberOfServiceMapping[commonServiceId] || 0,
          compute: commonServiceMapCost[commonServiceId]?.computeCost || 0,
          storage: commonServiceMapCost[commonServiceId]?.storageCost || 0,
          network: commonServiceMapCost[commonServiceId]?.networkCost || 0,
          paas: commonServiceMapCost[commonServiceId]?.paasCost || 0,
          rest: commonServiceMapCost[commonServiceId]?.restCost || 0,
          totalCost:
            commonServiceMapCost[commonServiceId]?.actualCostInUsd || 0,
        },
      }
    }, {})
  }

  async getCostCommonServiceByProductId(
    orgId: number,
    args: CostProductCommonServiceDto,
  ): Promise<CostProductCommonServiceEntity> {
    const { productId, fromDate, toDate } = args
    let startOfMonth = moment.utc().startOf('month').toDate()
    let endOfMonth = moment.utc().toDate()

    if (fromDate && toDate) {
      startOfMonth = moment.utc(fromDate).startOf('day').toDate()
      endOfMonth = moment.utc(toDate).toDate()
    }
    const dateRange: DateRange = {
      from: startOfMonth,
      to: endOfMonth,
    }

    const commonServices =
      await this.prisma.productCommonServiceMapping.findMany({
        where: {
          orgId,
          productId,
          isDeleted: false,
          SnapshotProductCommonServiceMapping: {
            some: {
              date: {
                gte: dateRange.from,
                lte: dateRange.to,
              },
            },
          },
        },
        select: {
          commonServiceId: true,
          percentValue: true,
        },
      })

    const commonServiceIds = commonServices.map((i) => i.commonServiceId)

    const preDateRange: DateRange = {
      from: moment.utc(dateRange.from).subtract(1, 'month').toDate(),
      to: moment.utc(dateRange.to).subtract(1, 'month').toDate(),
    }

    const commonServiceMapPercent = commonServices.reduce(
      (result, current) => ({
        ...result,
        [current.commonServiceId]: current.percentValue,
      }),
      {},
    )

    const cost = await this.prisma.costDailyByCommonService.groupBy({
      by: ['commonServiceId'],
      where: {
        commonServiceId: {
          in: commonServiceIds,
        },
        date: { gte: dateRange.from, lte: dateRange.to },
      },
      _sum: { onDemandCostInUsd: true },
    })

    const costLastMonth = await this.prisma.costDailyByCommonService.groupBy({
      by: ['commonServiceId'],
      where: {
        commonServiceId: {
          in: commonServiceIds,
        },
        date: { gte: preDateRange.from, lte: preDateRange.to },
      },
      _sum: { onDemandCostInUsd: true },
    })

    const totalOfCurrentAmount =
      cost.reduce(
        (result, current) =>
          result +
          (current._sum.onDemandCostInUsd *
            commonServiceMapPercent[current.commonServiceId]) /
            100,
        0,
      ) || 0

    const totalOfLastMonthAmount =
      costLastMonth.reduce(
        (result, current) =>
          result +
          (current._sum.onDemandCostInUsd *
            commonServiceMapPercent[current.commonServiceId]) /
            100,
        0,
      ) || 0

    return {
      totalOfCurrent: {
        total: totalOfCurrentAmount,
        currencyUnit: CurrencyUnit.USD,
      },
      totalOfLastMonth: {
        total: totalOfLastMonthAmount,
        currencyUnit: CurrencyUnit.USD,
      },
    }
  }

  /**
   * Get cost spend over time by product
   * @param orgId
   * @param dto ProductSpendAndSavingDto
   * @returns Promise<ProductSpendOverTimeEntity>
   */
  async getProductSpend(
    orgId: number,
    dto: ProductSpendAndSavingDto,
  ): Promise<ProductSpendOverTimeEntity> {
    const { productId, granularity, period } = dto

    const query = this.getCostsQuery(orgId, {
      ids: [productId],
      period,
      groupBy: granularity,
    })

    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)

    const results: ProductSpendOverTimeEntity = {
      id: productId,
      spendOverTime: costs.map((cost) => ({
        value: cost.trueCost,
        date: cost.date,
      })),
    }

    return results
  }

  getRecursivePerspectiveHierarchyCost(
    orgId: number,
    input: ProductCostQueryInput,
  ): Promise<HierarchyPerspectiveCost[]> {
    const { period, hierarchyIds, hierarchyLevel, limit, orderBy } = input
    const productCostQuery = this.getCostsQuery(orgId, input)

    if (hierarchyLevel > 1) {
      throw new Error(`Unsupported hierarchy level ${hierarchyLevel}`)
    }

    const limitQuery = limit ? Prisma.sql`LIMIT ${limit}` : Prisma.empty

    const idsFilter = input.hierarchyIds?.length
      ? Prisma.sql`AND ph.id IN (${Prisma.join(hierarchyIds)})`
      : Prisma.empty

    const orderByQuery = orderBy
      ? Prisma.sql([`ORDER BY "${orderBy.key}" ${orderBy.direction}`])
      : Prisma.sql`ORDER BY "usageCost" DESC`

    const ownerQuery = Prisma.sql`
      SELECT
        STRING_AGG(u.name, ','),
        bop."A",
        CONCAT(',', STRING_AGG(u.id::VARCHAR, ','), ',')
      FROM
        platform_iam."_hierarchyOwners" bop
      LEFT JOIN
        platform_iam."User" u
        ON u.id = bop."B"
      WHERE u."organizationId" = ${orgId}
      GROUP BY bop."A"
    `

    const hierarchyDirectCostQuery = Prisma.sql`
      SELECT
        ph.id,
        ph.name,
        ph.path,
        coalesce(sum(p."perspectiveTrueCost"), 0) AS "totalCost",
        coalesce(sum(p."onDemandCost"), 0) AS "usageCost",
        COALESCE(
          p.date,
          ${period.from}
        ) AS date
      FROM platform_iam."PerspectiveHierarchy" ph
        LEFT JOIN product p ON p."hierarchyId" = ph.id
      WHERE
        ph."isDeleted" = FALSE
        ${idsFilter}
        AND ph."organizationId" = ${orgId}
        AND PATH SIMILAR TO '[0-9]+'
      GROUP BY
        ph.id,
        date
    `

    const hierarchyIndirectCostQuery = Prisma.sql`
      SELECT
        (regexp_matches("hierarchyPath", '[0-9]+', 'g'))[${hierarchyLevel}] AS hierarchy_id,
        sum("perspectiveTrueCost") AS "totalCost",
        sum("onDemandCost") AS "usageCost",
        date
      FROM product p
      GROUP BY
        hierarchy_id,
        date
    `

    const query = Prisma.sql`
      WITH
        product AS (${productCostQuery}),
        hierarchy_direct_cost AS (${hierarchyDirectCostQuery}),
        hierarchy_indirect_cost AS (${hierarchyIndirectCostQuery}),
        owner(names, hid, ids) AS (${ownerQuery})
      SELECT
        dc.id,
        dc.name,
        dc.path,
        COALESCE(names, '') AS OWNER,
        dc."totalCost" + coalesce(idc."totalCost", 0) AS "totalCost",
        dc."usageCost" + coalesce(idc."usageCost", 0) AS "usageCost",
        dc.date
      FROM
        hierarchy_direct_cost dc
        LEFT JOIN hierarchy_indirect_cost idc ON dc.id = idc.hierarchy_id::integer
        LEFT JOIN OWNER o ON o.hid = dc.id
      ${orderByQuery}
      ${limitQuery}
    `

    return this.prisma
      .connectSlaveDB()
      .$queryRaw<HierarchyPerspectiveCost[]>(query)
  }

  async getPerspectiveEntityCost(
    orgId: number,
    input: ProductCostQueryInput,
  ): Promise<PerspectiveCost[]> {
    const query = this.getCostsQuery(orgId, input)

    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)

    return costs
  }

  async getPerspectiveCostByIntegration(
    orgId: number,
    input: ProductCostQueryInput,
  ): Promise<PerspectiveCost[]> {
    const { ids, period, groupBy: granularity } = input

    this.logger.log({
      name: 'get perspective cost by integration',
      ids,
      period,
      granularity,
    })

    const perspectiveIdsFromAws = []
    const integrationCostFromAWS: IntegrationCostDto[] = []
    const perspectiveIdsFromDB: number[] = []
    const results: PerspectiveCost[] = []

    for (const perspectiveId of ids) {
      const perspectiveFilterRules =
        await this.cloudCostUtils.getPerspectiveFilterRules(
          orgId,
          perspectiveId,
        )

      if (!perspectiveFilterRules?.length) {
        perspectiveIdsFromDB.push(perspectiveId)
        continue
      }

      const { shouldGetDataAwsFromDb } =
        await this.cloudCostUtils.getIntegrations(
          orgId,
          perspectiveId,
          false,
          perspectiveFilterRules,
        )

      this.logger.log({
        name: 'check perspective can get data from DB',
        shouldGetDataAwsFromDb,
        perspectiveId,
      })

      if (shouldGetDataAwsFromDb) {
        !perspectiveIdsFromDB.includes(perspectiveId) &&
          perspectiveIdsFromDB.push(perspectiveId)
        continue
      }

      perspectiveIdsFromAws.push(perspectiveId)

      const awsPeriod: DateRange = {
        from: period.from,
        to: moment.utc(period.to).add(1, 'days').toDate(),
      }

      const awsData = await this.cloudCostService.getIntegrationCostFromAWS(
        orgId,
        awsPeriod,
        granularity as ReportGranularityType,
        perspectiveFilterRules,
        perspectiveId,
      )

      this.logger.log({
        name: `awsData for perspective ${perspectiveId}`,
        count: awsData.length,
      })

      integrationCostFromAWS.push(...awsData)

      const perspectivesByIntegrations =
        await this.getPerspectivesByIntegrations(orgId, [perspectiveId])

      const assetIntegrationIds: number[] = []
      const billingIntegrationIds: number[] = []

      const awsIntegrationIds = Array.from(
        new Set(awsData.map((rec) => rec.id)),
      )

      perspectivesByIntegrations.forEach((integration) => {
        const { integrationId, canFetchFromBillingTable } = integration

        const integrationCoveredByAWS = integrationCostFromAWS.some(
          (rec) => rec.id === integrationId,
        )

        if (integrationCoveredByAWS) {
          return
        }

        if (canFetchFromBillingTable) {
          return billingIntegrationIds.push(integrationId)
        }

        return assetIntegrationIds.push(integrationId)
      })

      const assetDbDataPromise = assetIntegrationIds?.length
        ? this.groupPerspectiveAssetCost(
            orgId,
            period,
            ReportAggregatedBy.ACCOUNT,
            granularity as ReportGranularityType,
            assetIntegrationIds,
            [perspectiveId],
            true,
          )
        : []

      const billingDataPromise = billingIntegrationIds?.length
        ? this.groupPerspectiveBillingCost(
            perspectiveId,
            orgId,
            period,
            granularity as ReportGranularityType,
            billingIntegrationIds,
            true,
          )
        : []

      const [assetDbData, billingData] = await Promise.all([
        assetDbDataPromise,
        billingDataPromise,
      ])

      this.logger.log({
        name: `dbData for perspective ${perspectiveId}`,
        count: assetDbData.length,
        assetIntegrationIds,
        billingIntegrationIds,
        awsIntegrationIds,
      })

      const formattedDbData = [...assetDbData, ...billingData].map(
        (dbRec): PerspectiveCost => ({
          id: dbRec.id,
          name: dbRec.name,
          date: dbRec.date,
          perspectiveTrueCost: dbRec.perspectiveTrueCost,
          hierarchyOwner: dbRec.hierarchyOwner,
          integrationName: dbRec.integrationName,
        }),
      )

      results.push(...formattedDbData)
    }

    const perspectivesByIntegrationsFromDB = perspectiveIdsFromDB?.length
      ? await this.getPerspectivesByIntegrations(orgId, perspectiveIdsFromDB)
      : []

    const dbIntegrationIds = Array.from(
      new Set(perspectivesByIntegrationsFromDB.map((rec) => rec.integrationId)),
    )

    this.logger.log({
      name: 'get perspective integration cost from db',
      orgId,
      perspectiveIdsFromDB,
      dbIntegrationIds,
      period,
      granularity,
    })

    const integrationCostFromDB = perspectiveIdsFromDB?.length
      ? await this.groupPerspectiveAssetCost(
          orgId,
          period,
          ReportAggregatedBy.ACCOUNT,
          granularity as ReportGranularityType,
          dbIntegrationIds,
          perspectiveIdsFromDB,
        )
      : []

    this.logger.log({
      name: `integrationCostFromDB for perspectives: ${perspectiveIdsFromDB.join(
        ',',
      )}`,
      count: integrationCostFromDB.length,
    })

    const formatedRecs = integrationCostFromDB.map(
      (rec): PerspectiveCost => ({
        id: rec.id,
        name: rec.name,
        date: rec.date,
        perspectiveTrueCost: rec.perspectiveTrueCost,
        hierarchyOwner: rec.hierarchyOwner,
        integrationName: rec.integrationName,
      }),
    )

    results.push(...formatedRecs)

    const formatedAWSData = await this.formatCostFromAWS(
      integrationCostFromAWS,
      perspectiveIdsFromAws,
      orgId,
      ReportAggregatedBy.ACCOUNT,
    )

    results.push(...formatedAWSData)

    return results
  }

  async getPerspectiveCostByService(
    orgId: number,
    input: ProductCostQueryInput,
  ): Promise<PerspectiveCost[]> {
    const { ids, period, groupBy } = input

    this.logger.log({
      name: 'get perspective cost by service',
      ids,
      period,
      groupBy,
    })

    const serviceCostFromAWS: IntegrationCostDto[] = []
    const perspectiveIdsFromDB: number[] = []
    const perspectiveIdsFromAws: number[] = []
    const results: PerspectiveCost[] = []

    for (const perspectiveId of ids) {
      const perspectiveFilterRules =
        await this.cloudCostUtils.getPerspectiveFilterRules(
          orgId,
          perspectiveId,
        )

      if (!perspectiveFilterRules?.length) {
        perspectiveIdsFromDB.push(perspectiveId)
        continue
      }

      const { shouldGetDataAwsFromDb } =
        await this.cloudCostUtils.getIntegrations(
          orgId,
          perspectiveId,
          false,
          perspectiveFilterRules,
        )

      this.logger.log({
        name: 'check perspective can get data from DB',
        shouldGetDataAwsFromDb,
        perspectiveId,
      })

      if (shouldGetDataAwsFromDb) {
        !perspectiveIdsFromDB.includes(perspectiveId) &&
          perspectiveIdsFromDB.push(perspectiveId)
        continue
      }

      perspectiveIdsFromAws.push(perspectiveId)

      const awsPeriod: DateRange = {
        from: period.from,
        to: moment.utc(period.to).add(1, 'days').toDate(),
      }

      const awsData = await this.cloudCostService.getServiceCostFromAWS(
        orgId,
        awsPeriod,
        groupBy as ReportGranularityType,
        perspectiveFilterRules,
        perspectiveId,
      )

      this.logger.log({
        name: `awsData for perspective ${perspectiveId}`,
        count: awsData.length,
      })

      serviceCostFromAWS.push(...awsData)

      const dbData = await this.groupPerspectiveAssetCost(
        orgId,
        period,
        ReportAggregatedBy.SERVICE,
        groupBy as ReportGranularityType,
        undefined,
        [perspectiveId],
        true,
      )

      this.logger.log({
        name: `dbData for perspective ${perspectiveId}`,
        count: dbData.length,
      })

      const formattedDbData = dbData.map(
        (dbRec): PerspectiveCost => ({
          id: dbRec.id,
          name: dbRec.name,
          date: dbRec.date,
          perspectiveTrueCost: dbRec.perspectiveTrueCost,
          hierarchyOwner: dbRec.hierarchyOwner,
          category: dbRec.category,
        }),
      )

      results.push(...formattedDbData)
    }

    const formatedAWSData = await this.formatCostFromAWS(
      serviceCostFromAWS,
      perspectiveIdsFromAws,
      orgId,
      ReportAggregatedBy.SERVICE,
    )

    results.push(...formatedAWSData)

    this.logger.log({
      name: 'get perspective service cost from db',
      orgId,
      perspectiveIdsFromDB,
      groupBy,
      period,
    })

    const serviceCostFromDB = perspectiveIdsFromDB?.length
      ? await this.groupPerspectiveAssetCost(
          orgId,
          period,
          ReportAggregatedBy.SERVICE,
          groupBy as ReportGranularityType,
          undefined,
          perspectiveIdsFromDB,
        )
      : []

    this.logger.log({
      name: `serviceCostFromDB for perspectives: ${perspectiveIdsFromDB.join(
        ',',
      )}`,
      count: serviceCostFromDB.length,
    })

    const formatedDbData = serviceCostFromDB.map(
      (dbRec): PerspectiveCost => ({
        id: dbRec.id,
        name: dbRec.name,
        date: dbRec.date,
        perspectiveTrueCost: dbRec.perspectiveTrueCost,
        hierarchyOwner: dbRec.hierarchyOwner,
        category: dbRec.category,
      }),
    )

    results.push(...formatedDbData)

    return results
  }

  async formatCostFromAWS(
    serviceCostFromAWS: IntegrationCostDto[],
    perspectiveIdsFromAws: number[],
    orgId: number,
    aggregatedBy?: ReportAggregatedBy,
  ): Promise<PerspectiveCost[]> {
    const perspectivesDetailMap = new Map<number, PerspectiveByIntegration>()
    const results: PerspectiveCost[] = []

    const perspectivesByIntegrationsFromAWs = perspectiveIdsFromAws?.length
      ? await this.getPerspectivesByIntegrations(orgId, perspectiveIdsFromAws)
      : []

    for (const awsRec of serviceCostFromAWS) {
      let perspective = perspectivesByIntegrationsFromAWs.find(
        (perspective) => awsRec.perspectiveId === perspective.id,
      )

      if (!perspective) {
        perspective = perspectivesDetailMap.get(awsRec.perspectiveId)

        if (!perspective) {
          const perspectives: PerspectiveByIntegration[] =
            await this.getPerspectiveDetail(orgId, [awsRec.perspectiveId])

          perspective = {
            canFetchFromBillingTable: false,
            id: 0,
            integrationId: 0,
            integrationName: '',
            name: perspectives[0]?.name,
            owner: perspectives[0]?.owner,
          }

          perspectivesDetailMap.set(awsRec.perspectiveId, perspective)
        }
      }

      const data: PerspectiveCost = {
        id: awsRec.perspectiveId,
        name: perspective?.name ?? '',
        date: awsRec.granularity,
        perspectiveTrueCost: awsRec.sum,
        hierarchyOwner: perspective?.owner ?? '',
      }

      switch (aggregatedBy) {
        case ReportAggregatedBy.ASSET:
          data.assetName = awsRec?.name ?? ''
          break

        case ReportAggregatedBy.SERVICE:
          data.category = awsRec?.name ?? ''
          break

        case ReportAggregatedBy.ACCOUNT:
          data.integrationName = awsRec?.name ?? ''
          break

        default:
          this.logger.error(`Invalid aggregatedBy: ${aggregatedBy}`)
      }

      results.push(data)
    }

    return results
  }

  async getPerspectiveDetail(
    orgId: number,
    perspectiveIds: number[],
  ): Promise<PerspectiveByIntegration[]> {
    const ownerQuery = Prisma.sql`
      SELECT
        STRING_AGG(u.name, ',') AS names,
        bop."A" AS pid,
        CONCAT(',', STRING_AGG(u.id::VARCHAR, ','), ',')
      FROM platform_iam."_BusinessOwnersProducts" bop
        LEFT JOIN platform_iam."User" u ON u.id = bop."B"
      WHERE
        u."organizationId" = ${orgId}
      GROUP BY
        bop."A"
    `

    const perspectiveQuery = Prisma.sql`
      SELECT
        p.id,
        p.name
      FROM platform_iam."Product" p
      WHERE
        p."organizationId" = ${orgId}
        AND p."isDeleted" = FALSE
        AND p.id IN (${Prisma.join(perspectiveIds)})
    `

    const query = Prisma.sql`
      WITH
        perspective AS (${perspectiveQuery}),
        OWNER AS (${ownerQuery})
      SELECT
        p.id,
        p.name,
        o.names AS OWNER
      FROM perspective p
        LEFT JOIN OWNER o ON o.pid = p.id
    `

    const results = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveByIntegration[]>(query)

    return results
  }

  async getPerspectiveCostByAsset(
    orgId: number,
    input: ProductCostQueryInput,
  ): Promise<PerspectiveCost[]> {
    const { ids, period, groupBy } = input

    this.logger.log({
      name: 'get perspective cost by asset',
      ids,
      period,
      groupBy,
    })

    const perspectiveIdsFromAws = []

    const assetCostFromAWS: IntegrationCostDto[] = []
    const perspectiveIdsFromDB: number[] = []
    const results: PerspectiveCost[] = []

    for (const perspectiveId of ids) {
      const perspectiveFilterRules =
        await this.cloudCostUtils.getPerspectiveFilterRules(
          orgId,
          perspectiveId,
        )

      if (!perspectiveFilterRules?.length) {
        perspectiveIdsFromDB.push(perspectiveId)
        continue
      }

      const { shouldGetDataAwsFromDb, listIntegrations } =
        await this.cloudCostUtils.getIntegrations(
          orgId,
          perspectiveId,
          false,
          perspectiveFilterRules,
        )

      this.logger.log({
        name: 'check perspective can get data from DB',
        shouldGetDataAwsFromDb,
        perspectiveId,
      })

      if (shouldGetDataAwsFromDb) {
        !perspectiveIdsFromDB.includes(perspectiveId) &&
          perspectiveIdsFromDB.push(perspectiveId)
        continue
      }

      if (moment.utc(period.to).diff(period.from, 'days') > this.TWO_WEEKS) {
        continue
      }

      perspectiveIdsFromAws.push(perspectiveId)

      const awsPeriod: DateRange = {
        from: period.from,
        to: moment.utc(period.to).add(1, 'days').toDate(),
      }

      const awsData = await this.cloudCostService.getAssetCostFromAWS(
        orgId,
        awsPeriod,
        groupBy as ReportGranularityType,
        perspectiveFilterRules,
        perspectiveId,
        listIntegrations,
      )

      this.logger.log({
        name: `awsData for perspective ${perspectiveId}`,
        count: awsData.length,
      })

      assetCostFromAWS.push(...awsData)

      const dbData = await this.groupPerspectiveAssetCost(
        orgId,
        period,
        ReportAggregatedBy.ASSET,
        groupBy as ReportGranularityType,
        undefined,
        [perspectiveId],
        true,
      )

      this.logger.log({
        name: `dbData for perspective ${perspectiveId}`,
        count: dbData.length,
      })

      const formattedDbData = dbData.map(
        (dbRec): PerspectiveCost => ({
          id: dbRec.id,
          assetId: dbRec.assetId,
          name: dbRec.name,
          assetName: dbRec.assetName,
          date: dbRec.date,
          perspectiveTrueCost: dbRec.perspectiveTrueCost,
          hierarchyOwner: dbRec.hierarchyOwner,
        }),
      )

      results.push(...formattedDbData)
    }

    this.logger.log({
      name: 'get perspective asset cost from db',
      orgId,
      perspectiveIdsFromDB,
      groupBy,
      period,
    })

    const assetCostFromDB = perspectiveIdsFromDB?.length
      ? await this.groupPerspectiveAssetCost(
          orgId,
          period,
          ReportAggregatedBy.ASSET,
          groupBy as ReportGranularityType,
          undefined,
          perspectiveIdsFromDB,
        )
      : []

    this.logger.log({
      name: `assetFromDB for perspectives: ${perspectiveIdsFromDB.join(',')}`,
      count: assetCostFromDB.length,
    })

    const formatedRecs = assetCostFromDB.map(
      (dbRec): PerspectiveCost => ({
        id: dbRec.id,
        name: dbRec.name,
        assetName: dbRec.assetName,
        assetId: dbRec.assetId,
        date: dbRec.date,
        perspectiveTrueCost: dbRec.perspectiveTrueCost,
        hierarchyOwner: dbRec.hierarchyOwner,
      }),
    )

    results.push(...formatedRecs)

    const formatedAWSData = await this.formatCostFromAWS(
      assetCostFromAWS,
      perspectiveIdsFromAws,
      orgId,
      ReportAggregatedBy.ASSET,
    )

    results.push(...formatedAWSData)

    return results
  }

  async groupPerspectiveBillingCost(
    perspectiveId: number,
    orgId: number,
    period: DateRange,
    frequency?: ReportGranularityType,
    integrationIds?: number[],
    excludeAWS = false,
  ): Promise<PerspectiveCost[]> {
    const ownerQuery = Prisma.sql`
      SELECT
        STRING_AGG(u.name, ',') AS names,
        bop."A" AS pid,
        CONCAT(',', STRING_AGG(u.id::VARCHAR, ','), ',')
      FROM platform_iam."_BusinessOwnersProducts" bop
        LEFT JOIN platform_iam."User" u ON u.id = bop."B"
      WHERE
        u."organizationId" = ${orgId}
      GROUP BY
        bop."A"
    `

    const providerFilter = excludeAWS
      ? Prisma.sql`AND i.provider <> ${CloudProvider.AWS}::"CloudProvider"`
      : Prisma.empty

    const integrationFilterQuery = integrationIds?.length
      ? Prisma.sql`AND i.id IN (${Prisma.join(integrationIds)})`
      : Prisma.empty

    const granularityQuery = DateUtil.getCustomGroupByQuery(
      frequency,
      'cb.date',
      period,
    )

    const perspectiveQuery = Prisma.sql`
      SELECT
        ${granularityQuery}
        i.id AS "integrationId",
        i.name AS "integrationName",
        p.id,
        p.name,
        sum(cb."amountInUsd") AS "perspectiveTrueCost"
      FROM cloud_provider_driver.cost_billing cb
        RIGHT JOIN cloud_provider_driver.job_info ji ON cb."jobInfoId" = ji.id
        RIGHT JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
        JOIN platform_iam."Product" p ON p.id = ${perspectiveId}
      WHERE
        i.status = 'ACTIVE'
        ${providerFilter}
        ${integrationFilterQuery}
        AND (
          cb IS NULL
          OR (
            cb."date" >= ${period.from}
            AND cb."date" < ${period.to}
          )
        )
      GROUP BY
        p.id,
        i.id,
        granularity
      ORDER BY i.name, granularity
    `

    const query = Prisma.sql`
      WITH
        perspective AS (${perspectiveQuery}),
        OWNER AS (${ownerQuery})
      SELECT
        p."integrationId",
        p."integrationName",
        COALESCE(p.granularity, ${period.from}) AS date,
        p.id,
        p.name,
        COALESCE(p."perspectiveTrueCost", 0) AS "perspectiveTrueCost",
        o.names AS OWNER
      FROM perspective p
        LEFT JOIN OWNER o ON o.pid = p.id
    `

    const results = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)

    return results
  }

  async groupPerspectiveAssetCost(
    orgId: number,
    period: DateRange,
    by:
      | ReportAggregatedBy.ACCOUNT
      | ReportAggregatedBy.SERVICE
      | ReportAggregatedBy.ASSET,
    frequency?: ReportGranularityType,
    integrationIds?: number[],
    perspectiveIds?: number[],
    excludeAWS = false,
  ): Promise<PerspectiveCost[]> {
    const integrationFilterQuery = integrationIds?.length
      ? Prisma.sql`AND i.id IN (${Prisma.join(integrationIds)})`
      : Prisma.empty

    const providerFilter = excludeAWS
      ? Prisma.sql`AND i.provider <> ${CloudProvider.AWS}::"CloudProvider"`
      : Prisma.empty

    const perspectiveFilter = perspectiveIds?.length
      ? Prisma.sql`AND pm."productId" IN (${Prisma.join(perspectiveIds)})`
      : Prisma.empty

    const granularityQuery = DateUtil.getCustomGroupByQuery(
      frequency,
      'cd."startDate"',
      period,
    )

    let groupBy: Prisma.Sql = Prisma.empty
    let select: Prisma.Sql = Prisma.empty
    let orderBy: Prisma.Sql = Prisma.empty
    let rdSelect: Prisma.Sql = Prisma.empty
    let rdGroupBy: Prisma.Sql = Prisma.empty

    switch (by) {
      case ReportAggregatedBy.ACCOUNT:
        select = Prisma.sql`
          r.iname AS "integrationName",
          r.iid AS "integrationId",
        `

        orderBy = Prisma.sql`r.iname,`
        groupBy = Prisma.sql`r.iid, r.iname,`
        rdSelect = Prisma.sql`i.id AS iid, i."name" AS iname`
        rdGroupBy = Prisma.sql`i.id,`
        break

      case ReportAggregatedBy.SERVICE:
        select = Prisma.sql`r.category,`
        groupBy = select
        orderBy = select
        rdSelect = this.shareService.assetCategoryQuery(true)
        rdGroupBy = Prisma.sql`rt.name, category,`
        break

      case ReportAggregatedBy.ASSET:
        select = Prisma.sql`r.id AS "assetId", r.name AS "assetName",`

        rdSelect = Prisma.sql`rd.name`
        orderBy = Prisma.sql`r.name,`
        groupBy = Prisma.sql`r.id, r.name,`
        break

      default:
        throw new Error('Invalid aggregation type')
    }

    const resourceQuery = Prisma.sql`
      SELECT
        p.id AS pid,
        p.name AS pname,
        rd.id,
        rd."cloudId",
        ${rdSelect}
      FROM
        cloud_provider_driver.product_mapping pm
        JOIN cloud_provider_driver.resource_data rd ON pm."resourceDataId" = rd.id
        JOIN cloud_provider_driver.job_info rdji ON rdji.id = rd."jobInfoId"
        LEFT JOIN cloud_provider_driver.resource_type rt ON rt.id = rdji."resourceTypeId"
        JOIN cloud_provider_driver.integration i ON i.id = rdji."integrationId"
        JOIN platform_iam."Product" p ON pm."productId" = p.id
      WHERE
        i."orgId" = ${orgId}
        AND i."isDeleted" = FALSE
        AND i.status = 'ACTIVE'
        ${integrationFilterQuery}
        ${perspectiveFilter}
        ${providerFilter}
        AND p."isDeleted" = FALSE
      GROUP BY
        p.id,
        ${rdGroupBy}
        rd.id
    `

    const resourceCostQuery = Prisma.sql`
      SELECT
        ${granularityQuery}
        cd."amountInUsd",
        cd."cloudId"
      FROM cloud_provider_driver.cost_daily cd
        LEFT JOIN cloud_provider_driver.job_info cdji ON cdji.id = cd."jobInfoId"
        LEFT JOIN cloud_provider_driver.integration cdi ON cdi.id = cdji."integrationId"
      WHERE
        cdi."orgId" = ${orgId}
        AND cdi."isDeleted" = FALSE
        AND cdi.status = 'ACTIVE'
        AND cd."startDate" >= ${period.from}
        AND cd."startDate" < ${period.to}
        AND lower(cd."cloudId") IN (
          SELECT lower("cloudId")
          FROM resource
        )
    `

    const categoryFilter =
      by === ReportAggregatedBy.SERVICE
        ? Prisma.sql`WHERE category <> 'UNKNOWN'`
        : Prisma.empty

    const ownerQuery = Prisma.sql`
      SELECT
        STRING_AGG(u.name, ',') AS names,
        bop."A" AS pid,
        CONCAT(',', STRING_AGG(u.id::VARCHAR, ','), ',')
      FROM platform_iam."_BusinessOwnersProducts" bop
        LEFT JOIN platform_iam."User" u ON u.id = bop."B"
      WHERE
        u."organizationId" = ${orgId}
      GROUP BY
        bop."A"
    `

    const query = Prisma.sql`
      WITH
        resource AS (${resourceQuery}),
        resource_cost AS (${resourceCostQuery}),
        owner AS (${ownerQuery})
      SELECT
        ${select}
        r.pname AS name,
        r.pid AS id,
        COALESCE(sum(rc."amountInUsd"), 0) AS "perspectiveTrueCost",
        CASE
          WHEN rc.granularity < ${period.from} THEN ${period.from}
          ELSE COALESCE(
            rc.granularity,
            ${period.from}
          )
        END AS date,
        o.names AS "hierarchyOwner"
      FROM resource r
        LEFT JOIN OWNER o ON o.pid = r.pid
        LEFT JOIN resource_cost rc ON lower(rc."cloudId") = lower(r."cloudId")
      ${categoryFilter}
      GROUP BY
        r.pid,
        r.pname,
        o.names,
        ${groupBy}
        rc.granularity
      ORDER BY
      r.pname,
      ${orderBy}
      date;
    `

    const results = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)

    return results
  }

  getPerspectiveBudgetQuery(
    orgId: number,
    input: PerspectiveBudgetQueryInput,
  ): Prisma.Sql {
    const { period } = input
    const pidQuery = Prisma.sql`cast((bsf.values ->> 0) AS integer)`
    const perspectiveIdFilter = Prisma.sql`AND ${pidQuery} IN (SELECT id FROM product)`

    const planedBudgetQuery = Prisma.sql`
      SELECT
        b.id,
        ${pidQuery} AS pid,
        bp."date",
        CASE b.frequency::TEXT
          WHEN 'DAILY' THEN bp.date + interval '1 DAY'
          WHEN 'WEEKLY' THEN bp.date + interval '1 WEEK'
          WHEN 'MONTHLY' THEN bp.date + interval '1 MONTH'
          WHEN 'QUARTERLY' THEN bp.date + interval '3 MONTH'
          WHEN 'YEARLY' THEN bp.date + interval '1 YEAR'
        END,
        bp.amount,
        b.frequency
      FROM
        platform_budget."Budget" b
        JOIN platform_budget."BudgetScope" bs ON bs."budgetId" = b.id
        JOIN platform_budget."BudgetScopeFilter" bsf ON bsf."scopeId" = bs.id
        LEFT JOIN platform_budget."BudgetPlan" bp ON bp."budgetId" = b.id
      WHERE
        b."orgId" = ${orgId}
        AND bsf.type::TEXT = 'PERSPECTIVE'
        AND bsf.operator::TEXT = 'IS'
        AND b."isDeleted" = FALSE
        AND b."type"::TEXT = 'PLANNED'
        AND bp.amount IS NOT NULL
        AND bp.amount <> 0
        ${perspectiveIdFilter}
    `

    const budgetAmountAllocationQuery = Prisma.sql`
      CASE
        WHEN b.frequency::TEXT = 'WEEKLY' THEN b.amount / 7
        WHEN b.frequency::TEXT = 'QUARTERLY' THEN b.amount / 3
        WHEN b.frequency::TEXT = 'YEARLY' THEN b.amount / 12
        ELSE b."amount"
      END AS amount
    `

    const dailyPlanedBudgetQuery = Prisma.sql`
      SELECT
        id,
        pid,
        generate_series(
          GREATEST(b.start_date, ${period.from}),
          date_trunc(
            'DAY',
            LEAST(
              b.end_date - interval '1 DAY',
              ${period.to}
            )
          ),
          interval '1 DAY'
        ) AS date,
        ${budgetAmountAllocationQuery},
        frequency
      FROM planed_budget b
    `

    const fixedBudgetQuery = Prisma.sql`
      SELECT
        b.id,
        ${pidQuery} AS pid,
        generate_series(
          GREATEST(b."startDate", ${period.from}),
          date_trunc('DAY', LEAST(b."expiryDate", ${period.to})),
          interval '1 DAY'
        ) AS date,
        ${budgetAmountAllocationQuery},
        b.frequency
      FROM platform_budget."Budget" b
        JOIN platform_budget."BudgetScope" bs ON bs."budgetId" = b.id
        JOIN platform_budget."BudgetScopeFilter" bsf ON bsf."scopeId" = bs.id
      WHERE
        b."orgId" = ${orgId}
        AND bsf.type::TEXT = 'PERSPECTIVE'
        AND bsf.operator::TEXT = 'IS'
        AND b."isDeleted" = FALSE
        AND b."type"::TEXT = 'FIXED'
        AND b."expiryDate" >= ${period.from}
        AND b."startDate" < ${period.to}
        AND b.amount IS NOT NULL
        AND b.amount <> 0
        ${perspectiveIdFilter}
    `

    const dayCountForMonthQuery = Prisma.sql`
        EXTRACT(
          DAY
          FROM (
            date_trunc('MONTH', date)
            + INTERVAL '1 MONTH - 1 day'
          )
        )
      `

    const dailyBudgetAmountQuery = Prisma.sql`
      CASE
        WHEN frequency::text = 'MONTHLY'
        OR frequency::text = 'QUARTERLY'
        OR frequency::text = 'YEARLY' THEN amount / ${dayCountForMonthQuery}
        ELSE amount
      END
    `

    const budgetQuery = Prisma.sql`
      WITH
        planed_budget (
          id,
          pid,
          start_date,
          end_date,
          amount,
          frequency
        ) AS (${planedBudgetQuery}),
        daily_planed_budget (id, pid, date, amount, frequency) AS (${dailyPlanedBudgetQuery}),
        fixed_budget (id, pid, date, amount) AS (${fixedBudgetQuery}),
        budget AS (
          SELECT
            pid,
            ${dailyBudgetAmountQuery},
            date
          FROM daily_planed_budget

          UNION ALL

          SELECT
            pid,
            ${dailyBudgetAmountQuery},
            date
          FROM fixed_budget
        )
      SELECT
        b.pid,
        b.date,
        SUM(b.amount) AS amount
      FROM
        budget b
      GROUP BY
        b.pid,
        b.date
    `

    return budgetQuery
  }

  getCommonCostAllocationQuery(
    orgId: number,
    period: DateRange,
    isTax = false,
  ): Prisma.Sql {
    const allocationTypeQuery = isTax
      ? Prisma.sql`cs."type" = 'TAX'`
      : Prisma.sql`cs."type" <> 'TAX'`

    return Prisma.sql`
      SELECT
        ptcca."perspectiveId",
        sum(ptcca."amountInUsd"),
        generate_series(
          GREATEST(cca.date, ${period.from}),
          LEAST(cca.date + interval '1 MONTH - 1 DAY', ${period.to}),
          interval '1 DAY'
        ) AS date
      FROM
        cloud_provider_driver.perspective_to_common_cost_allocation ptcca
        JOIN cloud_provider_driver.common_cost_allocation cca ON ptcca."commonCostAllocationId" = cca.id
        JOIN platform_iam."CommonService" cs ON
          ${allocationTypeQuery}
          AND cs.id = cca."commonServiceId"
          AND cs."organizationId" = ${orgId}
      WHERE
        ptcca."isDeleted" = FALSE
        AND cca."isDeleted" = FALSE
        AND cca."isDeleted" = FALSE
        AND cca."isApplied" = TRUE
        AND ptcca."amountInUsd" IS NOT NULL
        AND cca."date" >= DATE_TRUNC('MONTH', ${period.from})
        AND cca."date" <= DATE_TRUNC('MONTH', ${period.to})
        AND ptcca."amountInUsd" <> 0
        AND ptcca."perspectiveId" IN (SELECT id FROM product)
      GROUP BY
        ptcca."perspectiveId",
        cca.date
    `
  }

  /**
   * Retrieves the cost query for a given organization and input.
   *
   * @param {number} orgId - The ID of the organization.
   * @param {ProductCostQueryInput} input - The input for the cost query.
   * @return {Prisma.Sql} - The SQL query for retrieving the costs.
   */
  getCostsQuery(orgId: number, input: ProductCostQueryInput): Prisma.Sql {
    const { ids, period, groupBy, limit, perspectiveType, include } = input

    const perspectiveTypeFilter = perspectiveType
      ? Prisma.sql`AND p."perspectiveType" = ${perspectiveType}::platform_iam."PerspectiveType"`
      : Prisma.empty

    const productCostFilter = ids?.length
      ? Prisma.sql`AND cdbp."productId" IN (${Prisma.join(ids)})`
      : Prisma.empty

    const productFilter = ids?.length
      ? Prisma.sql`AND p.id IN (${Prisma.join(ids)})`
      : Prisma.empty

    const groupByQuery = groupBy ? Prisma.sql`, granularity` : Prisma.empty
    const duplicatedGroupByQuery = groupBy ? Prisma.sql`, date` : Prisma.empty

    const periodFilter = {
      product: Prisma.sql`AND cdbp."date" >= ${period.from} AND cdbp."date" < ${period.to}`,
      commonService: Prisma.sql`AND spcsm."date" >= ${period.from} AND spcsm."date" < ${period.to}`,
    }

    const productGranularityQuery = DateUtil.getCustomGroupByQuery(
      groupBy,
      'cdbp.date',
      period,
    )

    const duplicatedGranularityQuery = DateUtil.getCustomGroupByQuery(
      groupBy,
      'dp._date',
      period,
      'date',
      true,
    )

    // take unblended as true cost

    const productCostQuery = Prisma.sql`
      SELECT
        ${productGranularityQuery}
        cdbp."productId",
        COALESCE(SUM(cdbp."onDemandCostInUsd"), 0),
        SUM(cdbp."onDemandCostInUsd"),
        AVG(cdbp."potentialSaving")
      FROM
        cloud_provider_driver.cost_daily_by_product cdbp
      WHERE
        TRUE
        ${productCostFilter}
        ${periodFilter.product}
        AND cdbp."orgId" = ${orgId}
      GROUP BY
        cdbp."productId"
        ${groupByQuery}
    `

    const commonCostAllocationQuery = this.getCommonCostAllocationQuery(
      orgId,
      period,
    )

    const creditAllocationQuery = Prisma.sql`
      SELECT
        cdc."perspectiveId",
        sum(cdc."amountInUsd"),
        generate_series(
          GREATEST(cdc.date, ${period.from}),
          LEAST(cdc.date + interval '1 MONTH - 1 DAY', ${period.to}),
          interval '1 DAY'
        ) AS date
      FROM
        cloud_provider_driver.credit_discount cd
        JOIN cloud_provider_driver.credit_discount_config cdc ON cdc."creditDiscountId" = cd.id
      WHERE
        cdc."amountInUsd" IS NOT NULL
        AND cdc."date" >= DATE_TRUNC('MONTH', ${period.from})
        AND cdc."date" <= DATE_TRUNC('MONTH', ${period.to})
        AND cdc."amountInUsd" <> 0
        AND cdc."perspectiveId" IN (SELECT id FROM product)
      GROUP BY
        cdc."perspectiveId",
        cdc."date"
    `

    const orderByQuery = groupBy
      ? Prisma.sql`ORDER BY name ASC, date ASC`
      : Prisma.sql`ORDER BY "onDemandCost" DESC, id DESC`

    const limitQuery = limit ? Prisma.sql`LIMIT ${limit}` : Prisma.empty

    const ownerQuery = Prisma.sql`
      SELECT
        STRING_AGG(u.name, ','),
        bop."A",
        CONCAT(',', STRING_AGG(u.id::VARCHAR, ','), ',')
      FROM
        platform_iam."_BusinessOwnersProducts" bop
      LEFT JOIN
        platform_iam."User" u
        ON u.id = bop."B"
      WHERE u."organizationId" = ${orgId}
      GROUP BY bop."A"
    `

    const taxQuery = this.getCommonCostAllocationQuery(orgId, period, true)

    const productQuery = Prisma.sql`
      SELECT
        COALESCE(pc.date, ${period.from}),
        p.id,
        p.name,
        ph.id AS "hierarchyId",
        COALESCE(ph.name, '') AS "hierarchyName",
        COALESCE(o.names, '') AS "hierarchyOwner",
        ph.path,
        0 AS "commonServiceTrueCost",
        COALESCE(pc.true_cost, 0) AS "trueCost",
        COALESCE(pc.on_demand_cost, 0) AS "onDemandCost",
        COALESCE(pc.potential_savings, 0) AS "potentialSavings",
        0 AS budget,
        0 AS tax,
        0 AS "commonCostAllocation",
        0 AS "creditAllocation"
      FROM
        platform_iam."Product" p
        LEFT JOIN platform_iam."PerspectiveHierarchy" ph ON p."hierarchyId" = ph.id
        LEFT JOIN product_cost pc ON p.id = pc.pid
        LEFT JOIN OWNER o ON o.pid = p.id
      WHERE
        TRUE
        AND p."isDeleted" = FALSE
        AND p."status"::TEXT = 'ACTIVE'
        AND p."organizationId" = ${orgId}
        ${productFilter}
        ${perspectiveTypeFilter}
    `

    const dayCountForMonthQuery = Prisma.sql([
      `
        EXTRACT(
          DAY
          FROM (
            date_trunc('MONTH', date)
            + INTERVAL '1 MONTH - 1 day'
          )
        )
      `,
    ])

    const unionBudgetQuery = Prisma.sql`
      SELECT
        CASE
          WHEN date < ${period.from} THEN ${period.from}
          ELSE date
        END AS date,
        pid AS id,
        NULL AS name,
        NULL AS "hierarchyId",
        NULL AS "hierarchyName",
        NULL AS "hierarchyOwner",
        NULL AS "path",
        0 AS "commonServiceTrueCost",
        0 AS "trueCost",
        0 AS "onDemandCost",
        0 AS "potentialSavings",
        amount AS budget,
        0 AS tax,
        0 AS "commonCostAllocation",
        0 AS "creditAllocation"
      FROM budget
    `

    const unionTaxQuery = Prisma.sql`
      SELECT
        date,
        pid AS id,
        NULL AS name,
        NULL AS "hierarchyId",
        NULL AS "hierarchyName",
        NULL AS "hierarchyOwner",
        NULL AS path,
        0 AS "commonServiceTrueCost",
        0 AS "trueCost",
        0 AS "onDemandCost",
        0 AS "potentialSavings",
        0 AS budget,
        amount / ${dayCountForMonthQuery} AS tax,
        0 AS "commonCostAllocation",
        0 AS "creditAllocation"
      FROM tax
    `

    const unionCreditAllocationQuery = Prisma.sql`
      SELECT
        date,
        pid AS id,
        NULL AS name,
        NULL AS "hierarchyId",
        NULL AS "hierarchyName",
        NULL AS "hierarchyOwner",
        NULL AS path,
        0 AS "commonServiceTrueCost",
        0 AS "trueCost",
        0 AS "onDemandCost",
        0 AS "potentialSavings",
        0 AS budget,
        0 AS tax,
        0 AS "commonCostAllocation",
        amount / ${dayCountForMonthQuery} AS "creditAllocation"
      FROM credit_allocation
    `

    const unionCommonCostAllocationQuery = Prisma.sql`
      SELECT
        date,
        pid AS id,
        NULL AS name,
        NULL AS "hierarchyId",
        NULL AS "hierarchyName",
        NULL AS "hierarchyOwner",
        NULL AS path,
        0 AS "commonServiceTrueCost",
        0 AS "trueCost",
        0 AS "onDemandCost",
        0 AS "potentialSavings",
        0 AS budget,
        0 AS tax,
        amount / ${dayCountForMonthQuery} AS "commonCostAllocation",
        0 AS "creditAllocation"
      FROM common_cost_allocation
    `

    const duplicatedProductQuery = Prisma.sql`
      SELECT * FROM product
      UNION ALL ${unionBudgetQuery}
      UNION ALL ${unionTaxQuery}
      UNION ALL ${unionCreditAllocationQuery}
      UNION ALL ${unionCommonCostAllocationQuery}
    `

    const budgetQuery = include?.budget
      ? this.getPerspectiveBudgetQuery(orgId, { period, ids })
      : Prisma.sql`SELECT NULL::integer, NULL::date, NULL::integer WHERE FALSE`

    const query = Prisma.sql`
      WITH
        product_cost (
          date,
          pid,
          on_demand_cost,
          true_cost,
          potential_savings
        ) AS (${productCostQuery}),
        owner(names, pid, ids) AS (${ownerQuery}),
        product(
          date,
          id,
          name,
          "hierarchyId",
          "hierarchyName",
          "hierarchyOwner",
          path,
          "commonServiceTrueCost",
          "trueCost",
          "onDemandCost",
          "potentialSavings",
          budget,
          tax,
          "commonCostAllocation",
          "creditAllocation"
        ) AS (${productQuery}),
        budget(pid, date, amount) AS (${budgetQuery}),
        tax(pid, amount, date) AS (${taxQuery}),
        common_cost_allocation(pid, amount, date) AS (${commonCostAllocationQuery}),
        credit_allocation(pid, amount, date) AS (${creditAllocationQuery}),
        duplicated_product(
          _date,
          id,
          name,
          "hierarchyId",
          "hierarchyName",
          "hierarchyOwner",
          path,
          "commonServiceTrueCost",
          "trueCost",
          "onDemandCost",
          "potentialSavings",
          budget,
          tax,
          "commonCostAllocation",
          "creditAllocation"
        ) AS (${duplicatedProductQuery})
      SELECT
        ${duplicatedGranularityQuery},
        id,
        MAX(name) AS name,
        MAX("hierarchyId") AS "hierarchyId",
        MAX("hierarchyName") AS "hierarchyName",
        MAX("hierarchyOwner") AS "hierarchyOwner",
        MAX(path) AS "hierarchyPath",
        SUM("commonServiceTrueCost") AS "commonServiceTrueCost",
        SUM("trueCost") AS "trueCost",
        SUM("trueCost") + SUM("commonCostAllocation") - SUM("creditAllocation") AS "perspectiveTrueCost",
        SUM("onDemandCost") AS "onDemandCost",
        SUM("potentialSavings") AS "potentialSavings",
        SUM(budget) AS budget,
        SUM(tax) AS tax,
        SUM("commonCostAllocation") AS "commonCostAllocation",
        SUM("creditAllocation") AS "creditAllocation"
      FROM duplicated_product dp
      GROUP BY
        id
        ${duplicatedGroupByQuery}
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

  async getSavingsApplied(
    orgId: number,
    id: number,
    period: DateRange,
  ): Promise<number> {
    const savingsAllocation =
      await this.prisma.savingsAllocationMonthly.findFirst({
        where: {
          orgId,
          perspectiveId: id,
          date: { gte: period.from, lt: period.to },
          perspectiveType: {
            in: [PerspectiveType.PRODUCT, PerspectiveType.CUSTOMER],
          },
        },
        orderBy: { date: 'desc' },
        select: { allocatedValue: true, allocatedUnit: true },
      })

    const creditAllocation =
      await this.creditAllocationService.getCreditAllocationByPerspectiveId(
        orgId,
        period,
        id,
      )

    if (savingsAllocation?.allocatedUnit === AllocatedUnit.PERCENT) {
      const totalNetSavings = await this.savingsPlanService.getTotalNetSavings(
        orgId,
        period,
      )

      return (totalNetSavings * savingsAllocation.allocatedValue) / 100
    }

    return creditAllocation + (savingsAllocation?.allocatedValue || 0)
  }

  async getSavingAllocationById(
    orgId: number,
    dto: BaseProductDetailDto,
  ): Promise<ProductSavingsAllocationDetail> {
    const { id, period } = dto

    const [currentCost, savingsApplied] = await Promise.all([
      this.sumSavingsCost(orgId, { ids: [id], period }),
      this.getSavingsApplied(orgId, id, period),
    ])

    const defaultSavingsApplied = currentCost
      ? currentCost.onDemandCost - currentCost.trueCost
      : 0

    const onDemandCost = currentCost?.onDemandCost || currentCost?.trueCost
    return {
      onDemandCost,
      savingsAllocated: savingsApplied || defaultSavingsApplied,
    }
  }

  async getCurrentAndPrevSavingsAllocation(
    orgId: number,
    dto: BaseProductDetailDto,
  ): Promise<ProductSavingsAllocationSummaryEntity> {
    const { id, period } = dto
    const prevPeriod = DateUtil.getPrevDateRange(period)

    const [currentAllocation, prevAllocation] = await Promise.all([
      this.getSavingAllocationById(orgId, dto),
      this.getSavingAllocationById(orgId, { id, period: prevPeriod }),
    ])

    const savingsAllocationSummary: ProductSavingsAllocationSummaryEntity = {
      current: currentAllocation,
      prev: prevAllocation,
    }

    return savingsAllocationSummary
  }

  async getProductIdsByHierarchyId(
    orgId: number,
    hierarchyId: number,
  ): Promise<number[]> {
    const query = `
      with
        leaf_hierarchy as (
          select
            id
          from
            platform_iam."PerspectiveHierarchy" PH
          where
            "isDeleted" = false
            and "organizationId" = ${orgId}
            and (
              "path" = '${hierarchyId}'
              or "path" like '${hierarchyId}/%'
              or "path" like '%/${hierarchyId}'
              or "path" like '%/${hierarchyId}/%'
              or ph.id = ${hierarchyId}
            )
        )
      select
        p.id as "productId"
      from
        platform_iam."Product" p
      where
        "isDeleted" = false
        and "organizationId" = ${orgId}
        and "hierarchyId" in (
          select
            id
          from
            leaf_hierarchy
        )
    `

    const data = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<{ productId: number }[]>(query)
    return data.map((rec) => rec.productId)
  }

  async getProductSpends(
    orgId: number,
    dto: ProductsSpendByPerspectiveDto,
  ): Promise<ProductsSpendByPerspectiveEntity[]> {
    const { hierarchyId, period } = dto
    const productIds = await this.getProductIdsByHierarchyId(orgId, hierarchyId)

    if (!productIds.length) {
      return []
    }

    const productCostQuery = Prisma.sql`
      select
        cdbp."productId" as pid,
        coalesce(
          sum(cdbp."onDemandCostInUsd"),
          coalesce(sum(cdbp."actualCostInUsd"), 0)
        ) as on_demand_cost,
        sum(cdbp."actualCostInUsd") as true_cost
      from
        cloud_provider_driver.cost_daily_by_product cdbp
      where
        cdbp."productId" in (${Prisma.join(productIds)})
        and cdbp."orgId" = ${orgId}
        and cdbp."date" >= ${period.from}
        and cdbp."date" < ${period.to}
      group by
        cdbp."productId"
    `

    const commonServiceCostQuery = Prisma.sql`
      select
        pcsm."productId" as pid,
        coalesce(
          sum(cdbcs."onDemandCostInUsd" * spcsm."percentValue" / 100),
          coalesce(sum(cdbcs."actualCostInUsd" * spcsm."percentValue" / 100), 0)
        ) as on_demand_cost,
        coalesce(sum(cdbcs."actualCostInUsd" * spcsm."percentValue" / 100), 0) as true_cost
      from
        cloud_provider_driver.snapshot_product_common_service_mapping spcsm
        join cloud_provider_driver.product_common_service_mapping pcsm on pcsm.id = spcsm."mappingId"
        join cloud_provider_driver.cost_daily_by_common_service cdbcs on cdbcs."commonServiceId" = pcsm."commonServiceId"
        and cdbcs.date = spcsm."date"
      where
        pcsm."productId" in (${Prisma.join(productIds)})
        and spcsm."isDeleted" = false
        and pcsm."orgId" = ${orgId}
        and spcsm."date" >= ${period.from}
        and spcsm."date" < ${period.to}
      group by
        pcsm."productId"
    `

    const query = Prisma.sql`
      with
        product_cost as (${productCostQuery}),
        common_service_cost as (${commonServiceCostQuery})
      select
        p.id,
        p.name,
        coalesce(pc.true_cost, 0) + coalesce(csc.true_cost, 0) as "trueCost",
        coalesce(pc.on_demand_cost, 0) + coalesce(csc.on_demand_cost, 0) as "onDemandCost"
      from
        platform_iam."Product" p
        left join product_cost pc on p.id = pc.pid
        full join common_service_cost csc on pc.pid = csc.pid
      where
        p.id in (${Prisma.join(productIds)})
        and p."isDeleted" = false
        and p."organizationId" = ${orgId}
      order by "onDemandCost" desc
      limit 5
    `
    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)

    return costs.map((cost) => ({
      id: cost.id,
      spend: cost.onDemandCost,
      name: cost.name,
    }))
  }

  async getProductsSpendByProvider(
    orgId: number,
    dto: ProductsSpendByProviderDto,
  ): Promise<ProductsSpendByProviderEntity[]> {
    const { parentDrilldownId, period, ids, hierarchyId } = dto

    let productIds = ids || []

    if (hierarchyId) {
      productIds = await this.getProductIdsByHierarchyId(orgId, hierarchyId)
    }

    if (!parentDrilldownId) {
      const rawProductsSpendByProvider =
        await this.prisma.costDailyByProduct.groupBy({
          by: ['provider'],
          where: {
            productId: { in: productIds },
            provider: { not: null },
            orgId,
            date: {
              gte: period.from,
              lt: period.to,
            },
          },
          _sum: { onDemandCostInUsd: true },
        })

      const productsSpendByProvider = rawProductsSpendByProvider.map((rec) => ({
        provider: rec.provider,
        cost: rec._sum.onDemandCostInUsd,
      }))

      return productsSpendByProvider
    }
  }

  async calculateTotalCost(
    orgId: number,
    perspectiveIds: number[],
    period: DateRange,
  ) {
    if (perspectiveIds.length === 0) {
      return {
        value: 0,
        currency: 'USD',
        forecast: 0,
      }
    }
    const query = this.getCostsQuery(orgId, {
      ids: perspectiveIds,
      period,
    })
    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)
    const value = costs?.[0]?.trueCost || 0

    // Get forecast from cost_daily_by_product.forecastInUsd
    let forecast = 0
    try {
      const forecastQuery = Prisma.sql`
        SELECT 
          COALESCE(SUM(
            CASE 
              WHEN "forecastInUsd" IS NULL OR "forecastInUsd"::text = 'NaN' 
              THEN 0 
              ELSE "forecastInUsd" 
            END
          ), 0) as forecast
        FROM cloud_provider_driver.cost_daily_by_product
        WHERE "orgId" = ${orgId}
          AND "productId" IN (${Prisma.join(perspectiveIds)})
          AND date >= ${period.from}
          AND date <= ${period.to}
      `

      const forecastResult = await this.prisma
        .connectSlaveDB()
        .$queryRaw<{ forecast: number }[]>(forecastQuery)

      forecast = forecastResult[0]?.forecast || 0
    } catch (error) {
      this.logger.error(
        'Error querying forecast from cost_daily_by_product',
        error instanceof Error ? error.stack : undefined,
      )
      forecast = 0
    }

    const data = {
      value: value,
      currency: 'USD',
      forecast: forecast,
    }
    return data
  }

  async getPerspectiveEntitySpendOvertime(
    orgId: number,
    input: PerspectiveEntitySpendOvertimeDto,
  ): Promise<PerspectiveEntitySpendOvertime[]> {
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_PERSPECTIVE_ENTITY_SPEND_OVERTIME,
      orgId,
      JSON.stringify(input),
    )

    const rawCachedResult = await this.redisCacheService.get<
      CachedPerspectiveEntitySpendOvertime[]
    >(cacheKey)

    if (rawCachedResult) {
      const cachedResult = rawCachedResult.map(
        (result): PerspectiveEntitySpendOvertime => ({
          ...result,
          date: moment.utc(result.date).toDate(),
        }),
      )

      return cachedResult
    }

    const { granularity, period, ids, includeBudget } = input

    const query = this.getCostsQuery(orgId, {
      ids,
      period,
      groupBy: granularity,
      include: {
        budget: includeBudget,
      },
    })

    const costMap: Map<string, PerspectiveEntitySpendOvertime> = new Map()

    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveCost[]>(query)

    costs.forEach((cost) => {
      const key = moment.utc(cost.date).format(DATE_FORMAT.FULL_JS)

      if (costMap.has(key)) {
        const current = costMap.get(key)
        current.trueCost += cost.perspectiveTrueCost
        current.budget += Number(cost.budget)
        current.onDemandCost += cost.onDemandCost
        current.credit += cost.creditAllocation
        current.commonCost += cost.commonCostAllocation
        current.tax += cost.tax
        return
      }

      costMap.set(key, {
        onDemandCost: cost.onDemandCost ?? 0,
        trueCost: cost.perspectiveTrueCost ?? 0,
        date: cost.date,
        budget: Number(cost.budget) ?? 0,
        credit: cost.creditAllocation ?? 0,
        commonCost: cost.commonCostAllocation ?? 0,
        tax: cost.tax ?? 0,
      })
    })

    const results: PerspectiveEntitySpendOvertime[] = Array.from(
      costMap.values(),
    )

    results.sort((a, b) => a.date.getTime() - b.date.getTime())

    this.redisCacheService.set(cacheKey, results).catch((err) => {
      this.logger.error(`Cannot set cache ${cacheKey}: ${err.message}`)
    })

    return results
  }

  async getTopOrgSpends(
    orgId: number,
    input: BaseProductListDto,
  ): Promise<TopProductSpendAndSaving[]> {
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_PERSPECTIVE_TOP_ORG_SPEND,
      orgId,
      JSON.stringify(input),
    )

    const cachedResult = await this.redisCacheService.get<
      TopProductSpendAndSaving[]
    >(cacheKey)

    if (cachedResult) {
      return cachedResult
    }

    const { ids, period } = input

    const topOrgInput: ProductCostQueryInput = {
      hierarchyIds: ids,
      hierarchyLevel: 1,
      period,
      orderBy: {
        key: 'usageCost',
        direction: SortOrder.desc,
      },
    }

    const topOrgs = await this.getRecursivePerspectiveHierarchyCost(
      orgId,
      topOrgInput,
    )

    const results = topOrgs.map(
      (org): TopProductSpendAndSaving => ({
        id: org.id,
        name: org.name,
        spend: org.usageCost,
        currencyUnit: CurrencyUnit.USD,
      }),
    )

    this.redisCacheService.set(cacheKey, results).catch((err) => {
      this.logger.error(`Cannot set cache ${cacheKey}: ${err.message}`)
    })

    return results
  }

  async totalCostByPerspective(
    orgId: number,
    perspectiveId: number,
    period: DateRange,
  ) {
    return await this.calculateTotalCost(orgId, [perspectiveId], period)
  }

  async totalCostByPerspectiveHierachy(
    orgId: number,
    hierarchyVal: string,
    period: DateRange,
  ) {
    const splitedValue = hierarchyVal.split('#')
    const hierarchyId = Number.parseInt(splitedValue[0])
    const hierarchyType = splitedValue[1]
    if (hierarchyType !== ScopePerspectiveHierarchyTypeEnum.ENTITY) {
      const perspectiveIds =
        await PlatformIAMUtils.getActiveProductIdsByHierarchy(
          orgId,
          hierarchyId,
        )
      return await this.calculateTotalCost(orgId, perspectiveIds, period)
    }

    return await this.calculateTotalCost(orgId, [hierarchyId], period)
  }

  async totalCostByLastPeriodPerspectiveHierachy(
    orgId: number,
    filters: ScopeFilterDto[],
    frequency: string,
  ) {
    const hierarchyVal = filters
      ?.find((item) => item.type === ScopeTypeEnum.PERSPECTIVE_HIERARCHY)
      ?.values[0].toString()
    const period = this.productMappingUtils.getLastPeriodByFrequency(frequency)
    return await this.totalCostByPerspectiveHierachy(
      orgId,
      hierarchyVal,
      period,
    )
  }

  async getPerspectivesByIntegrations(
    orgId: number,
    perspectiveIds?: number[],
  ): Promise<PerspectiveByIntegration[]> {
    const perspectiveFilterQuery = perspectiveIds?.length
      ? Prisma.sql`AND p.id IN (${Prisma.join(perspectiveIds)})`
      : Prisma.empty

    const ownerQuery = Prisma.sql`
      SELECT
        STRING_AGG(u.name, ',') AS names,
        bop."A" AS pid,
        CONCAT(',', STRING_AGG(u.id::VARCHAR, ','), ',')
      FROM platform_iam."_BusinessOwnersProducts" bop
        LEFT JOIN platform_iam."User" u ON u.id = bop."B"
      WHERE
        u."organizationId" = ${orgId}
      GROUP BY
        bop."A"
    `

    const productQuery = Prisma.sql`
      SELECT
        i.id AS "integrationId",
        CASE
          WHEN pfr.type IN ('ACCOUNT', 'PROVIDER') THEN TRUE
          ELSE FALSE
        END AS "canFetchFromBillingTable",
          i.name AS "integrationName",
          p.id,
          p.name
      FROM
        cloud_provider_driver.product_mapping pm
        JOIN cloud_provider_driver.resource_data rd ON rd.id = pm."resourceDataId"
        JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
        JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
        RIGHT JOIN platform_iam."Product" p ON p.id = pm."productId"
        LEFT JOIN platform_iam."ProductFilterScope" pfs ON pfs."productId" = p.id
        LEFT JOIN platform_iam."ProductFilterRule" pfr ON pfr."productFilterScopeId" = pfs.id
      WHERE
        p."organizationId" = ${orgId}
        AND i."status" = 'ACTIVE'
        ${perspectiveFilterQuery}
        AND p."isDeleted" = FALSE
        AND (
          pfs IS NULL
          OR pfs."isDeleted" = FALSE
        )
        AND (
          pfr IS NULL
          OR pfr."isDeleted" = FALSE
        )
      GROUP BY
        p.id,
        pfr.id,
        i.id
    `

    const query = Prisma.sql`
      WITH
        bowner AS (${ownerQuery}),
        product AS (${productQuery})
      SELECT
        p.id,
        p.name,
        p."integrationId",
        p."integrationName",
        p."canFetchFromBillingTable",
        bo.names AS owner
      FROM product p
        LEFT JOIN bowner bo ON bo.pid = p.id
      GROUP BY
        p.id,
        p.name,
        p."integrationId",
        p."integrationName",
        p."canFetchFromBillingTable",
        bo.names
      `

    const results = await this.prisma
      .connectSlaveDB()
      .$queryRaw<PerspectiveByIntegration[]>(query)

    return results
  }
}
