import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import moment from 'moment'

import { CloudProvider, Prisma, ProductAssetType } from '@prisma/client'
import { DateRange } from '@common/entities/date-range.entity'
import { ResourceDrilldownTypeEnum } from '@common/constants/resource-drilldown-seed.constant'
import { ErrorMessage } from '@common/constants/error-message.constant'

import { PrismaService } from '@modules/prisma/prisma.service'
import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'

import {
  PRODUCT_COMMON_SERVICE_MAPPING_MODEL,
  PRODUCT_MAPPING_MODEL,
  PRODUCT_NAMESPACE_MAPPING_MODEL,
  PRODUCT_POD_MAPPING_MODEL,
  SharedService,
} from '@modules/shared/shared.service'
import { ProductCostDailyEntity } from './entities/product.entity'
import { ProductPodCostDailyEntity } from './entities/product-pod.entity'
import { ProductRecommendationEntity } from './entities/product-recommendation.entity'
import { ProductNamespaceCostDailyEntity } from './entities/product-namespace.entity'
import { ProductAvgAndStandardDeviationEntity } from './entities/product-avg-and-standard-deviation.entity'
import { DATE_FORMAT } from '@common/constants/time.constant'

import { ScopeFilterType } from '@common/types/scope-filter'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { Time } from '../../utils'
import ProductUtils from '@utils/product.utils'
import _ from 'lodash'
import { ENV_DEPLOY } from '@common/enums/utils.enum'
import { ScopeOperatorEnum } from '@common/enums/scope-operator.enum'
import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { SyncManyProductOracleType } from '@common/constants/cost-oracle'
import { CostAndUsageService } from '@modules/cost-and-usage/cost-and-usage.service'
import { CurrencyService } from '@modules/currency/currency.service'

import DateUtil from '@utils/date.util'
import { GetPerspectiveCostOverviewEntity } from './entities/perspective-cost-overview.entity'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
@Injectable()
export class SnapshotProductService {
  private readonly DEFAULT_DELTA_CONTROL_LIMIT = 3
  private readonly COST_ANOMALIES_MIN_WINDOW_SIZE = 7
  private readonly COST_ANOMALIES_MAX_WINDOW_SIZE = 30
  private readonly COST_MAX_MONTH_WINDOW_SIZE = 6
  private readonly COST_DAY_WINDOW_SIZE = 4
  private readonly QUERIES_PER_TRANSACTION = 400
  private readonly CHUNK_PERSPECTIVE_SIZE = 40
  private readonly logger = new Logger(SnapshotProductService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly sharedModuleService: SharedService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
    private readonly redisCacheService: RedisCacheService,
    private readonly costAndUsageService: CostAndUsageService,
    private readonly currencyService: CurrencyService,
  ) {}

  /** SYNC PRODUCT DAILY COST */
  /**
   * Asynchronous to calculate product daily cost
   * also calculate product anomaly cost
   * also sync cost for last 4 days
   * @param orgId : Ogranization ID
   * @param isSyncHistory : Sync historical cost (in 6 months)
   * @param productIds : Common Service Ids
   * @param dateRange : From and to date
   */
  async syncProductDailyCost(
    orgId: number,
    isSyncHistory = false,
    productIds?: number[],
    dateRange?: DateRange,
    isGetFromConsole?: boolean,
  ) {
    if (!dateRange) {
      dateRange = {
        from: moment
          .utc()
          .subtract(this.COST_DAY_WINDOW_SIZE, 'day')
          .startOf('day')
          .toDate(),
        to: moment.utc().subtract(1, 'day').endOf('day').toDate(),
      }
    }

    if (isSyncHistory) {
      dateRange = {
        from: moment
          .utc()
          .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
          .startOf('month')
          .toDate(),
        to: moment.utc().subtract(1, 'day').endOf('day').toDate(),
      }
    }

    if (!productIds?.length) {
      const productIdsQuery = Prisma.sql`
      SELECT p.id
      FROM platform_iam."Product" p
      WHERE p."isDeleted" = FALSE
      AND p."organizationId" = ${orgId}
      `
      const productIdsQueryRes = await this.prisma.connectSlaveDB().$queryRaw<
        {
          id: number
        }[]
      >(productIdsQuery)
      productIds = productIdsQueryRes.map((item) => item.id)
    }
    const formatProductWithRules = await this.getListRulePerspective(
      orgId,
      productIds,
    )

    // chunked handle 40 productIds per transaction
    const chunkedProductIds = _.chunk(productIds, this.CHUNK_PERSPECTIVE_SIZE)
    for (const chunkedProductId of chunkedProductIds) {
      await Promise.all(
        chunkedProductId.map(async (productId) => {
          try {
            const productRules = formatProductWithRules[productId]
            const costProduct =
              await this.costAndUsageService.getRawCostByPerspective(
                orgId,
                dateRange,
                productRules,
              )
            if (!costProduct?.length) {
              return
            }

            const data: Prisma.CostDailyByProductCreateManyInput[] =
              await Promise.all(
                costProduct.map(async (item) => {
                  return {
                    productId,
                    orgId,
                    actualCostInUsd: await this.currencyService.convertToUSD(
                      item.actualCostInUsd,
                      item.currency,
                    ),
                    onDemandCostInUsd: await this.currencyService.convertToUSD(
                      item.onDemandCostInUsd,
                      item.currency,
                    ),
                    date: item.date,
                    provider: item.provider as CloudProvider,
                  }
                }),
              )
            const queryDelete = this.prisma.costDailyByProduct.deleteMany({
              where: {
                productId,
                orgId,
                date: {
                  gte: dateRange.from,
                  lte: dateRange.to,
                },
              },
            })
            const createMany = this.prisma.costDailyByProduct.createMany({
              data: data,
            })
            await this.prisma.$transaction([queryDelete, createMany])
          } catch (e) {
            this.logger.error(
              `Error syncProductDailyCost ~ productId: ${productId} ~ Err: ${e}`,
            )
          }
        }),
      )
    }

    // await Promise.all(
    //   productIds.map(async (productId) => {
    //     const productIdWithRulesQuery = Prisma.sql`
    //   SELECT
    //     pfs."productId",
    //     pfr."values" ,
    //     pfr."type" ,
    //     pfr."operator"
    //   FROM platform_iam."ProductFilterScope" pfs
    //   LEFT JOIN platform_iam."ProductFilterRule" pfr ON
    //     pfr."productFilterScopeId" = pfs.id
    //   WHERE pfs."productId" = ${productId}
    //   `
    //     const productIdWithRulesQueryRes = await this.prisma
    //       .connectSlaveDB()
    //       .$queryRaw<
    //         {
    //           productId: number
    //           values: number[]
    //           type: ScopeTypeEnum
    //           operator: ScopeOperatorEnum
    //         }[]
    //       >(productIdWithRulesQuery)
    //     console.log(
    //       '🚀 ~ SnapshotProductService ~ productIds.map ~ productIdWithRulesQueryRes:',
    //       productIdWithRulesQueryRes,
    //     )
    //     const mapping = {
    //       productId: productId,
    //       rules: [],
    //     }
    //     productIdWithRulesQueryRes.forEach((item) => {
    //       mapping.rules.push({
    //         type: item.type,
    //         values: item.values,
    //         operator: item.operator,
    //       })
    //     })
    //     console.log('mapping', mapping)
    //   }),
    // )

    // productsIds =
    // aws console highest priority
    // await this.createManyProductOnlyAWS(
    //   orgId,
    //   isSyncHistory,
    //   productIds,
    //   dateRange,
    //   isGetFromConsole,
    // ).catch((err) => {
    //   this.logger.error(
    //     `Error _createManyProductOnlyAWSConsole:>> ${err}`,
    //     err?.stack,
    //   )
    // })
    // await this.createManyProductOnlyAli(
    //   orgId,
    //   isSyncHistory,
    //   productIds,
    //   dateRange,
    // ).catch((err) => {
    //   this.logger.error(`Error _createManyProductOnlyAli:>> ${err}`, err?.stack)
    // })
    // await this.createManyProductOnlyDatabricks(
    //   orgId,
    //   isSyncHistory,
    //   productIds,
    //   dateRange,
    // ).catch((err) => {
    //   this.logger.error(
    //     `Error _createManyProductOnlyDatabricks:>> ${err}`,
    //     err?.stack,
    //   )
    // })
    // await this.syncManyOracleProducts({
    //   orgId,
    //   isSyncHistory,
    //   productIds,
    //   dateRange,
    //   isUpdate: undefined,
    // }).catch((err) => {
    //   this.logger.error(`Error _syncManyOracleProducts:>> ${err}`, err?.stack)
    // })
    // await this.createManyProductDailyCostV2(
    //   orgId,
    //   isSyncHistory,
    //   productIds,
    //   dateRange,
    // ).catch((err) => {
    //   this.logger.warn(`Error product cost daily:>> ${err}`, err?.stack)
    // })
    await this.calculateProductAnomaly(orgId).catch((err) =>
      this.logger.warn(`Error product anomaly daily:>> ${err}`, err?.stack),
    )
  }

  async refreshViewSpendTrend() {
    const monthlyQuery = Prisma.sql`
      REFRESH MATERIALIZED VIEW cloud_provider_driver.drl_perspective_spend_trend_monthly_mv;
    `
    const weeklyQuery = Prisma.sql`
      REFRESH MATERIALIZED VIEW cloud_provider_driver.drl_perspective_spend_trend_weekly_mv;
    `
    await this.prisma.connectMasterDB().$queryRaw(monthlyQuery)
    await this.prisma.connectMasterDB().$queryRaw(weeklyQuery)
  }

  private async snapshotProductMappingDaily(
    orgId: number,
    isSyncHistory = false,
    productIds?: number[],
    dateRange?: DateRange,
  ) {
    await this.sharedModuleService.snapshotPerspectiveMappingDaily(
      orgId,
      PRODUCT_MAPPING_MODEL,
      isSyncHistory,
      productIds,
      dateRange,
    )
  }

  private async snapshotProductNamespaceMappingDaily(
    orgId: number,
    isSyncHistory = false,
    productIds?: number[],
    dateRange?: DateRange,
  ) {
    await this.sharedModuleService.snapshotPerspectiveMappingDaily(
      orgId,
      PRODUCT_NAMESPACE_MAPPING_MODEL,
      isSyncHistory,
      productIds,
      dateRange,
    )
  }

  private async snapshotProductPodMappingDaily(
    orgId: number,
    isSyncHistory = false,
    productIds?: number[],
    dateRange?: DateRange,
  ) {
    await this.sharedModuleService.snapshotPerspectiveMappingDaily(
      orgId,
      PRODUCT_POD_MAPPING_MODEL,
      isSyncHistory,
      productIds,
      dateRange,
    )
  }

  private async snapshotProductCommonServiceMappingDaily(
    orgId: number,
    isSyncHistory = false,
    productIds?: number[],
  ) {
    await this.sharedModuleService.snapshotPerspectiveMappingDaily(
      orgId,
      PRODUCT_COMMON_SERVICE_MAPPING_MODEL,
      isSyncHistory,
      productIds,
    )
  }

  async getListRulePerspective(
    orgId: number,
    ids?: number[],
  ): Promise<{ [key: string]: ScopeFilterType[] }> {
    const perspectiveIdsQuery = ids?.length
      ? Prisma.sql`AND p.id IN (${Prisma.join(ids)})`
      : Prisma.empty
    const query = Prisma.sql`
      SELECT
        pfr."type" AS "type",
        pfr."operator",
        pfr."values" AS "values",
        p.id
      FROM
        platform_iam."Product" p
      LEFT JOIN platform_iam."ProductFilterScope" pfs
      ON
        pfs."productId" = p.id
      LEFT JOIN platform_iam."ProductFilterRule" pfr
      ON
        pfs.id = pfr."productFilterScopeId"
      WHERE
        p."organizationId" = ${orgId}
        ${perspectiveIdsQuery}
    `

    // Delete AND p."isDeleted" = FALSE because of the flow in IAM run parallel with this flow
    // cause issue that this query run first then the data saved in IAM, that will make this query return empty
    const result = await this.prisma
      .connectSlaveDB()
      .$queryRaw<ScopeFilterType[]>(query)
    const mapping = {}

    result.forEach((rule) => {
      if (!mapping[rule.id]) {
        mapping[rule.id] = []
      }
      mapping[rule.id].push(rule)
    })

    return mapping
  }

  // This is support only for Indosat which product created by Rule = Ali and Account
  // this will calculate the cost based on cost_service table
  // which is cost fetched from Ali console and group by services
  // async createManyProductOnlyAli(
  //   orgId: number,
  //   isSyncHistory = false,
  //   productIds?: number[],
  //   dateRange?: DateRange,
  // ): Promise<void> {
  //   // get the first day of current month because TAX of AWS change every day in the current month
  //   let fromDate = moment.utc().startOf('month').toDate()
  //   if (moment.utc().date() === 1) {
  //     fromDate = moment.utc().subtract(1, 'day').startOf('month').toDate()
  //   }
  //   let productIdsAli: number[] = []
  //   const listRule = await this.getListRulePerspective(orgId, productIds)
  //   const perspectiveIds = Object.keys(listRule).map((item) =>
  //     Number.parseInt(item),
  //   )
  //   for (let i = 0; i < perspectiveIds.length; i++) {
  //     const perspectiveId = perspectiveIds[i]
  //     const rules = listRule[perspectiveId]
  //     const isOnlyAli = await ProductUtils.onlyCallAli(
  //       orgId,
  //       this.prisma,
  //       rules,
  //     )
  //     if (isOnlyAli) {
  //       productIdsAli.push(perspectiveId)
  //     }
  //   }
  //   productIdsAli = _.uniq(productIdsAli)
  //   if (!productIdsAli?.length) {
  //     return
  //   }

  //   const isSyncFirstTime = !(await this.prisma.costDailyByProduct.findFirst({
  //     where: {
  //       orgId,
  //       productId: {
  //         in: productIdsAli,
  //       },
  //     },
  //   }))

  //   if (isSyncHistory || isSyncFirstTime) {
  //     fromDate = moment
  //       .utc()
  //       .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
  //       .startOf('month')
  //       .toDate()
  //   }

  //   const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()
  //   const startDate = dateRange?.from || fromDate
  //   const endDate =
  //     dateRange?.to && dateRange?.to < yesterday ? dateRange?.to : yesterday

  //   for (const productId of productIdsAli) {
  //     const integrations: number[] = []
  //     const productRules = listRule[productId]

  //     productRules.forEach((rule) => {
  //       if (rule.type === ScopeTypeEnum.ACCOUNT) {
  //         integrations.push(...(rule.values as number[]))
  //       }
  //     })

  //     const where: Prisma.CostServiceWhereInput = {
  //       AND: [
  //         {
  //           integration: {
  //             isDeleted: false,
  //             provider: CloudProvider.ALC,
  //             orgId,
  //           },
  //         },
  //         {
  //           integrationId:
  //             integrations.length > 0
  //               ? {
  //                   in: integrations,
  //                 }
  //               : undefined,
  //         },
  //         {
  //           date: {
  //             gte: startDate,
  //             lte: endDate,
  //           },
  //         },
  //       ],
  //     }

  //     const productCost = await this.prisma.costService.groupBy({
  //       by: ['date'],
  //       where,
  //       _sum: {
  //         amountInUsd: true,
  //         onDemandCostInUsd: true,
  //         discount: true,
  //       },
  //     })

  //     const productObj = productCost.map((item) => {
  //       return {
  //         orgId,
  //         productId,
  //         actualCost: item._sum.amountInUsd - item._sum.discount,
  //         actualCostInUsd: item._sum.amountInUsd - item._sum.discount,
  //         onDemandCostInUsd: item._sum.amountInUsd,
  //         date: item.date,
  //         tax: 0, // TODO: will udpate after we get the tax from ali
  //         potentialSaving: 0,
  //         computeCost: 0,
  //         storageCost: 0,
  //         networkCost: 0,
  //         paasCost: 0,
  //         restCost: 0,
  //         currencyUnit: CurrencyUnit.USD,
  //       }
  //     })
  //     this.logger.log({
  //       describe: '_aliProductObj',
  //       productId,
  //       integrations,
  //       productRules: productRules,
  //       productCostLength: productCost.length,
  //     })
  //     for (const costProductByDate of productObj) {
  //       await this.prisma.costDailyByProduct.upsert({
  //         where: {
  //           UQ_CostDailyProduct_ProductId_Datetime: {
  //             productId: costProductByDate.productId,
  //             date: costProductByDate.date,
  //           },
  //         },
  //         create: costProductByDate,
  //         update: {
  //           actualCostInUsd: costProductByDate.actualCostInUsd,
  //           tax: costProductByDate.tax,
  //           onDemandCostInUsd: costProductByDate.onDemandCostInUsd,
  //           potentialSaving: costProductByDate.potentialSaving,
  //           computeCost: costProductByDate.computeCost,
  //           storageCost: costProductByDate.storageCost,
  //           networkCost: costProductByDate.networkCost,
  //           paasCost: costProductByDate.paasCost,
  //           restCost: costProductByDate.restCost,
  //         },
  //       })
  //     }
  //   }
  // }

  // async createManyProductOnlyDatabricks(
  //   orgId: number,
  //   isSyncHistory = false,
  //   productIds?: number[],
  //   dateRange?: DateRange,
  // ): Promise<void> {
  //   let fromDate = moment.utc().startOf('month').toDate()
  //   if (moment.utc().date() === 1) {
  //     fromDate = moment.utc().subtract(1, 'day').startOf('month').toDate()
  //   }
  //   let productIdsDatabricks: number[] = []
  //   const listRule = await this.getListRulePerspective(orgId, productIds)
  //   const perspectiveIds = Object.keys(listRule).map((item) =>
  //     Number.parseInt(item),
  //   )
  //   for (let i = 0; i < perspectiveIds.length; i++) {
  //     const perspectiveId = perspectiveIds[i]
  //     const rules = listRule[perspectiveId]
  //     const isOnlyDatabricks = await ProductUtils.onlyCallDatabricks(
  //       orgId,
  //       this.prisma,
  //       rules,
  //     )
  //     if (isOnlyDatabricks) {
  //       productIdsDatabricks.push(perspectiveId)
  //     }
  //   }
  //   productIdsDatabricks = _.uniq(productIdsDatabricks)
  //   if (!productIdsDatabricks?.length) {
  //     return
  //   }

  //   const isSyncFirstTime = !(await this.prisma.costDailyByProduct.findFirst({
  //     where: {
  //       orgId,
  //       productId: {
  //         in: productIdsDatabricks,
  //       },
  //     },
  //   }))

  //   if (isSyncHistory || isSyncFirstTime) {
  //     fromDate = moment
  //       .utc()
  //       .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
  //       .startOf('month')
  //       .toDate()
  //   }

  //   const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()
  //   const startDate = dateRange?.from || fromDate
  //   const endDate =
  //     dateRange?.to && dateRange?.to < yesterday ? dateRange?.to : yesterday

  //   for (const productId of productIdsDatabricks) {
  //     const integrations: number[] = []
  //     const productRules = listRule[productId]
  //     let tagIds: number[] = []
  //     productRules.forEach((rule) => {
  //       if (rule.type === ScopeTypeEnum.ACCOUNT) {
  //         integrations.push(...(rule.values as number[]))
  //       }
  //       if (rule.type === ScopeTypeEnum.TAG) {
  //         tagIds = rule.values as number[]
  //       }
  //     })

  //     const tags = await this.prisma.tag.findMany({
  //       where: {
  //         id: {
  //           in: tagIds,
  //         },
  //       },
  //       select: {
  //         key: true,
  //         value: true,
  //       },
  //     })

  //     const where: Prisma.DatabricksCostAndUsageWhereInput = {
  //       AND: [
  //         {
  //           pullFromIntegration: {
  //             isDeleted: false,
  //             provider: CloudProvider.DATABRICKS,
  //             orgId,
  //           },
  //         },
  //         {
  //           integrationId:
  //             integrations.length > 0
  //               ? {
  //                   in: integrations,
  //                 }
  //               : undefined,
  //         },
  //         {
  //           date: {
  //             gte: startDate,
  //             lte: endDate,
  //           },
  //         },
  //         {
  //           OR: [
  //             ...tags.map((tag) => {
  //               return {
  //                 tags: {
  //                   path: tag.key,
  //                   equals: tag.value,
  //                 },
  //               }
  //             }),
  //           ],
  //         },
  //       ],
  //     }

  //     const productCost = await this.prisma.databricksCostAndUsage.groupBy({
  //       by: ['date'],
  //       where,
  //       _sum: {
  //         amountInUsd: true,
  //       },
  //     })

  //     const productObj = productCost.map((item) => {
  //       return {
  //         orgId,
  //         productId,
  //         actualCost: item._sum.amountInUsd,
  //         actualCostInUsd: item._sum.amountInUsd,
  //         onDemandCostInUsd: item._sum.amountInUsd,
  //         date: item.date,
  //         tax: 0, // TODO: will udpate after we get the tax from DataBricks
  //         potentialSaving: 0,
  //         computeCost: 0,
  //         storageCost: 0,
  //         networkCost: 0,
  //         paasCost: 0,
  //         restCost: 0,
  //         currencyUnit: CurrencyUnit.USD,
  //       }
  //     })
  //     this.logger.log({
  //       describe: '_databricksProductObj',
  //       productId,
  //       integrations,
  //       productRules: productRules,
  //       productCostLength: productCost.length,
  //     })
  //     for (const costProductByDate of productObj) {
  //       await this.prisma.costDailyByProduct.upsert({
  //         where: {
  //           UQ_CostDailyProduct_ProductId_Datetime: {
  //             productId: costProductByDate.productId,
  //             date: costProductByDate.date,
  //           },
  //         },
  //         create: costProductByDate,
  //         update: {
  //           actualCostInUsd: costProductByDate.actualCostInUsd,
  //           tax: costProductByDate.tax,
  //           onDemandCostInUsd: costProductByDate.onDemandCostInUsd,
  //           potentialSaving: costProductByDate.potentialSaving,
  //           computeCost: costProductByDate.computeCost,
  //           storageCost: costProductByDate.storageCost,
  //           networkCost: costProductByDate.networkCost,
  //           paasCost: costProductByDate.paasCost,
  //           restCost: costProductByDate.restCost,
  //         },
  //       })
  //     }
  //   }
  // }

  // async syncManyOracleProducts(
  //   input: SyncManyProductOracleType,
  // ): Promise<void> {
  //   const { orgId, productIds, isSyncHistory, dateRange, isUpdate } = input
  //   let fromDate = moment.utc().startOf('month').toDate()
  //   if (moment.utc().date() === 1) {
  //     fromDate = moment.utc().subtract(1, 'day').startOf('month').toDate()
  //   }
  //   let productIdsOracle: number[] = []
  //   const listRule = await this.getListRulePerspective(orgId, productIds)
  //   const perspectiveIds = Object.keys(listRule).map((item) =>
  //     Number.parseInt(item),
  //   )
  //   for (let i = 0; i < perspectiveIds.length; i++) {
  //     const perspectiveId = perspectiveIds[i]
  //     const rules = listRule[perspectiveId]
  //     const isOnlyOracle = await ProductUtils.onlyCallOracle(
  //       orgId,
  //       this.prisma,
  //       rules,
  //     )
  //     if (isOnlyOracle) {
  //       productIdsOracle.push(perspectiveId)
  //     }
  //   }
  //   productIdsOracle = _.uniq(productIdsOracle)
  //   if (!productIdsOracle?.length) {
  //     return
  //   }

  //   const isSyncFirstTime = !(await this.prisma.costDailyByProduct.findFirst({
  //     where: {
  //       orgId,
  //       productId: {
  //         in: productIdsOracle,
  //       },
  //     },
  //   }))

  //   if (isSyncHistory || isSyncFirstTime) {
  //     fromDate = moment
  //       .utc()
  //       .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
  //       .startOf('month')
  //       .toDate()
  //   }

  //   const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()
  //   const startDate = dateRange?.from || fromDate
  //   const endDate =
  //     dateRange?.to && dateRange?.to < yesterday ? dateRange?.to : yesterday

  //   for (const productId of productIdsOracle) {
  //     const integrations: number[] = []
  //     const productRules = listRule[productId]
  //     let tagIds: number[] = []
  //     productRules.forEach((rule) => {
  //       if (rule.type === ScopeTypeEnum.ACCOUNT) {
  //         integrations.push(...(rule.values as number[]))
  //       }
  //       if (rule.type === ScopeTypeEnum.TAG) {
  //         tagIds = rule.values as number[]
  //       }
  //     })

  //     const tags = await this.prisma.tag.findMany({
  //       where: {
  //         id: {
  //           in: tagIds,
  //         },
  //       },
  //       select: {
  //         key: true,
  //         value: true,
  //       },
  //     })

  //     const where: Prisma.OracleCostAndUsageWhereInput = {
  //       AND: [
  //         {
  //           integration: {
  //             isDeleted: false,
  //             provider: CloudProvider.ORACLE,
  //             orgId,
  //           },
  //         },
  //         {
  //           integrationId:
  //             integrations.length > 0
  //               ? {
  //                   in: integrations,
  //                 }
  //               : undefined,
  //         },
  //         {
  //           chargePeriodStart: {
  //             gte: startDate,
  //             lte: endDate,
  //           },
  //         },
  //         {
  //           OR: [
  //             ...tags.map((tag) => {
  //               return {
  //                 tags: {
  //                   path: tag.key,
  //                   equals: tag.value,
  //                 },
  //               }
  //             }),
  //           ],
  //         },
  //       ],
  //     }

  //     const productCost = await this.prisma.oracleCostAndUsage.groupBy({
  //       by: ['chargePeriodStart'],
  //       where,
  //       _sum: {
  //         billedCost: true,
  //         billedCostInUsd: true,
  //       },
  //     })

  //     const productObj = productCost.map((item) => {
  //       return {
  //         orgId,
  //         productId,
  //         actualCost: item._sum.billedCost,
  //         actualCostInUsd: item._sum.billedCostInUsd,
  //         onDemandCostInUsd: item._sum.billedCostInUsd,
  //         date: item.chargePeriodStart,
  //         tax: 0, // TODO: will udpate after we get the tax from Oracle
  //         potentialSaving: 0,
  //         computeCost: 0,
  //         storageCost: 0,
  //         networkCost: 0,
  //         paasCost: 0,
  //         restCost: 0,
  //         currencyUnit: CurrencyUnit.USD,
  //       }
  //     })
  //     this.logger.log({
  //       describe: '_oracleProductObj',
  //       productId,
  //       integrations,
  //       productRules: productRules,
  //       productCostLength: productCost.length,
  //     })
  //     if (isUpdate) {
  //       const conditions = productObj.map((record) => ({
  //         orgId: record.orgId,
  //         productId: record.productId,
  //       }))
  //       await this.prisma.$transaction([
  //         this.prisma.costDailyByProduct.deleteMany({
  //           where: { OR: conditions },
  //         }),
  //         this.prisma.costDailyByProduct.createMany({
  //           data: productObj,
  //           skipDuplicates: true,
  //         }),
  //       ])
  //     } else {
  //       for (const costProductByDate of productObj) {
  //         await this.prisma.costDailyByProduct.upsert({
  //           where: {
  //             UQ_CostDailyProduct_ProductId_Datetime: {
  //               productId: costProductByDate.productId,
  //               date: costProductByDate.date,
  //             },
  //           },
  //           create: costProductByDate,
  //           update: {
  //             actualCostInUsd: costProductByDate.actualCostInUsd,
  //             tax: costProductByDate.tax,
  //             onDemandCostInUsd: costProductByDate.onDemandCostInUsd,
  //             potentialSaving: costProductByDate.potentialSaving,
  //             computeCost: costProductByDate.computeCost,
  //             storageCost: costProductByDate.storageCost,
  //             networkCost: costProductByDate.networkCost,
  //             paasCost: costProductByDate.paasCost,
  //             restCost: costProductByDate.restCost,
  //           },
  //         })
  //       }
  //     }
  //   }
  // }

  async getProductIdsAws(
    orgId: number,
    productIds?: number[],
    dateRange?: DateRange,
  ): Promise<number[]> {
    // get the first day of current month because TAX of AWS change every day in the current month
    let fromDate = moment.utc().startOf('month').toDate()
    if (moment.utc().date() === 1) {
      fromDate = moment.utc().subtract(1, 'day').startOf('month').toDate()
    }
    let productIdsAws: number[] = []
    const listRule = await this.getListRulePerspective(orgId, productIds)
    const perspectiveIds = Object.keys(listRule).map((item) => parseInt(item))
    for (let i = 0; i < perspectiveIds.length; i++) {
      const perspectiveId = perspectiveIds[i]
      const rules = listRule[perspectiveId]
      const isOnlyAws = await ProductUtils.isAwsAndTagRule(rules)
      if (isOnlyAws) {
        productIdsAws.push(perspectiveId)
      }
    }
    productIdsAws = _.uniq(productIdsAws)
    return productIdsAws
  }

  async getDateTimeRange(
    orgId: number,
    productIdsAws: number[],
    isSyncHistorical: boolean = false,
    dateRange?: DateRange,
  ): Promise<{ startDate: Date; endDate: Date }> {
    let fromDate = moment.utc().subtract(3, 'day').startOf('day').toDate()

    const today = moment.utc().startOf('day').toDate()

    const endDate =
      dateRange?.to && dateRange?.to < today ? dateRange?.to : today

    const isSyncFirstTime = !(await this.prisma.costDailyByProduct.findFirst({
      where: {
        orgId,
        productId: {
          in: productIdsAws,
        },
      },
    }))

    if (isSyncHistorical || isSyncFirstTime) {
      fromDate = moment
        .utc()
        .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
        .startOf('month')
        .toDate()
    }

    const startDate = dateRange.from || fromDate

    return {
      startDate: startDate,
      endDate,
    }
  }

  async getCostProductByDateFromAwsServicesCost(
    productId: number,
    rules: ScopeFilterType[],
    startDate: Date,
    endDate: Date,
  ): Promise<
    {
      date: Date
      productId: number
      netUnblendedCost: number
      unblendedCost: number
    }[]
  > {
    let filterQuery = ''
    rules.forEach((rule) => {
      const operator = rule.operator === ScopeOperatorEnum.IS ? 'IN' : 'NOT IN'
      switch (rule.type) {
        case ScopeTypeEnum.ACCOUNT: {
          filterQuery += ` AND art."integrationId" ${operator} (${rule.values.join(
            ',',
          )})`
          break
        }
        case ScopeTypeEnum.TAG: {
          filterQuery += ` AND arttt."B" ${operator} (${rule.values.join(',')})`
          break
        }
        default: {
          break
        }
      }
    })
    const formatedStartDate = moment
      .utc(startDate)
      .format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')
    const formatedEndDate = moment
      .utc(endDate)
      .format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')
    const costProductByDateQuery = `
    WITH date_range AS (
      SELECT
        generate_series('${formatedStartDate}'::date,'${formatedEndDate}'::date,'1 day'::INTERVAL) AS date
      )
      SELECT
        dr.date,
        COALESCE(SUM(CASE WHEN (TRUE ${filterQuery}) THEN art."amountInUSD" ELSE 0 END),
        0) AS "netUnblendedCost",
        COALESCE(SUM(CASE WHEN (TRUE ${filterQuery}) THEN art."unblendedCost" ELSE 0 END),
        0) AS "unblendedCost"
      FROM
        date_range dr
      LEFT JOIN cloud_provider_driver.aws_resource_tag art ON
        dr.date = art."date"
      LEFT JOIN cloud_provider_driver."_AwsResourceTagToTag" arttt ON
        art.id = arttt."A"
      GROUP BY
        dr.date`

    const costProductByDateResult = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<
        {
          date: Date
          netUnblendedCost: number
          unblendedCost: number
        }[]
      >(costProductByDateQuery)

    return costProductByDateResult.map((item) => {
      return {
        date: item.date,
        productId,
        netUnblendedCost: item.netUnblendedCost,
        unblendedCost: item.unblendedCost,
      }
    })
  }

  // async createProductDailyCostByAwsServicesCost(
  //   orgId: number,
  //   costProductByDateResult: {
  //     date: Date
  //     productId: number
  //     netUnblendedCost: number
  //     unblendedCost: number
  //   }[],
  // ) {
  //   let batchOperations = []
  //   const allTransactions = []

  //   costProductByDateResult.map((item) => {
  //     const productCost = {
  //       productId: item.productId,
  //       orgId,
  //       actualCostInUsd: item.netUnblendedCost,
  //       onDemandCostInUsd: item.unblendedCost,
  //       date: moment.utc(item.date).startOf('day').toDate(),
  //       currencyUnit: CurrencyUnit.USD,
  //     }
  //     const upsertQuery = this.prisma.costDailyByProduct.upsert({
  //       where: {
  //         UQ_CostDailyProduct_ProductId_Datetime: {
  //           productId: item.productId,
  //           date: item.date,
  //         },
  //       },
  //       create: productCost,
  //       update: {
  //         actualCostInUsd: productCost.actualCostInUsd,
  //         onDemandCostInUsd: productCost.onDemandCostInUsd,
  //       },
  //     })
  //     // I seperate the transaction to 300 queries per transaction
  //     // then push to allTransactions to execute async once
  //     batchOperations.push(upsertQuery)

  //     if (batchOperations.length > this.QUERIES_PER_TRANSACTION) {
  //       allTransactions.push(
  //         this.prisma.connectMasterDB().$transaction(batchOperations),
  //       )
  //       batchOperations = []
  //     }
  //   })

  //   if (batchOperations.length > 0) {
  //     allTransactions.push(
  //       this.prisma.connectMasterDB().$transaction(batchOperations),
  //     )
  //   }
  //   await Promise.all(allTransactions)
  // }

  // async createManyProductCostByAwsServicesCost(
  //   orgId: number,
  //   productIds?: number[],
  //   dateRange?: DateRange,
  // ) {
  //   const listRule = await this.getListRulePerspective(orgId, productIds)

  //   // run 30 product at a time
  //   const chunkedKeyListRule = _.chunk(Object.keys(listRule), 30)

  //   for (const chunkedData of chunkedKeyListRule) {
  //     const costProductChunked = await Promise.all(
  //       chunkedData.map(async (listRuleKey) => {
  //         const productId = Number(listRuleKey)

  //         const productRules = listRule[listRuleKey]

  //         return await this.getCostProductByDateFromAwsServicesCost(
  //           productId,
  //           productRules,
  //           dateRange.from,
  //           dateRange.to,
  //         )
  //       }),
  //     )
  //     const costProductList = Array.prototype.concat.apply(
  //       [],
  //       costProductChunked,
  //     )
  //     await this.createProductDailyCostByAwsServicesCost(orgId, costProductList)
  //   }
  // }

  // async createManyProductOnlyAWS(
  //   orgId: number,
  //   isSyncHistorical: boolean = false,
  //   productIds?: number[],
  //   dateRange?: DateRange,
  //   isGetFromConsole?: boolean,
  // ): Promise<void> {
  //   const pulledAwsServiceCostTenant =
  //     await this.prisma.awsCostByServices.findFirst({
  //       select: {
  //         id: true,
  //       },
  //       where: {
  //         orgId: orgId,
  //       },
  //     })

  //   // because we are not pulled all tenant yet
  //   if (
  //     !_.isEmpty(pulledAwsServiceCostTenant) &&
  //     !isSyncHistorical &&
  //     !isGetFromConsole
  //   ) {
  //     await this.createManyProductCostByAwsServicesCost(
  //       orgId,
  //       productIds,
  //       dateRange,
  //     )
  //   } else {
  //     await this.createManyProductFromAWSConsole(
  //       orgId,
  //       isSyncHistorical,
  //       productIds,
  //       dateRange,
  //     )
  //   }
  // }

  // async createManyProductFromAWSConsole(
  //   orgId: number,
  //   isSyncHistory = false,
  //   productIds?: number[],
  //   dateRange?: DateRange,
  // ): Promise<void> {
  //   // get the first day of current month because TAX of AWS change every day in the current month

  //   let fromDate = moment.utc().startOf('month').toDate()
  //   if (moment.utc().date() === 1) {
  //     fromDate = moment.utc().subtract(1, 'day').startOf('month').toDate()
  //   }
  //   let productIdsAws: number[] = []
  //   const listRule = await this.getListRulePerspective(orgId, productIds)
  //   const perspectiveIds = Object.keys(listRule).map((item) =>
  //     Number.parseInt(item),
  //   )
  //   for (let i = 0; i < perspectiveIds.length; i++) {
  //     const perspectiveId = perspectiveIds[i]
  //     const rules = listRule[perspectiveId]
  //     const isOnlyAws = await ProductUtils.isAwsAndTagRule(rules)
  //     if (isOnlyAws) {
  //       productIdsAws.push(perspectiveId)
  //     }
  //   }
  //   productIdsAws = _.uniq(productIdsAws)
  //   if (!productIdsAws?.length) {
  //     return
  //   }

  //   const isSyncFirstTime = !(await this.prisma.costDailyByProduct.findFirst({
  //     where: {
  //       orgId,
  //       productId: {
  //         in: productIdsAws,
  //       },
  //     },
  //   }))

  //   if (isSyncHistory || isSyncFirstTime) {
  //     fromDate = moment
  //       .utc()
  //       .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
  //       .startOf('month')
  //       .toDate()
  //   }

  //   const chuckData: {
  //     [key: string]: number[]
  //   } = productIdsAws.reduce((resultArray, item, index) => {
  //     const chunkIndex = Math.floor(index / this.CHUNK_PERSPECTIVE_SIZE)
  //     if (!resultArray[chunkIndex]) {
  //       resultArray[chunkIndex] = []
  //     }
  //     resultArray[chunkIndex].push(item)
  //     return resultArray
  //   }, {})

  //   const arrayChunk = Object.values(chuckData)
  //   for (let i = 0; i < arrayChunk.length; i++) {
  //     const chunkProductIds = arrayChunk[i]
  //     if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
  //       this.logger.debug({
  //         describe: '_chunkProductIds',
  //         index: i,
  //         total: arrayChunk.length,
  //         chunkProductIds: JSON.stringify(chunkProductIds),
  //       })
  //     }

  //     const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()
  //     const startDate = dateRange?.from || fromDate
  //     const endDate =
  //       dateRange?.to && dateRange?.to < yesterday ? dateRange?.to : yesterday

  //     const costProductFetchFromAWS =
  //       (await ProductUtils.calculateCostFromAWSConsoleFromProducts(
  //         orgId,
  //         chunkProductIds,
  //         {
  //           from: startDate,
  //           to: endDate,
  //         },
  //         this.prisma,
  //         this.redisCacheService,
  //         this.logger,
  //         this.cloudAuthAwsService,
  //       )) as ProductCostDailyEntity[]

  //     const reAllocatedCost = await this.calculateReAllocatedAssets(
  //       orgId,
  //       chunkProductIds,
  //       {
  //         from: startDate,
  //         to: endDate,
  //       },
  //     )

  //     const resourceCosts = [...costProductFetchFromAWS, ...reAllocatedCost]
  //     const costDailyByProductDrilldowns: Prisma.CostDailyByProductDrilldownCreateManyInput[] =
  //       []

  //     const resourceObj: Record<string, Prisma.CostDailyByProductCreateInput> =
  //       resourceCosts.reduce((result, resourceCost) => {
  //         const key = `${resourceCost.productId}${moment
  //           .utc(resourceCost.date)
  //           .format(DATE_FORMAT.DATE)}`

  //         costDailyByProductDrilldowns.push({
  //           productId: resourceCost.productId,
  //           actualCostInUsd: resourceCost.cost,
  //           provider: resourceCost.provider,
  //           drilldownId: resourceCost.resourceDrilldownId,
  //           orgId,
  //           date: resourceCost.date,
  //         })

  //         let computeCost = result[key]?.computeCost || 0
  //         let storageCost = result[key]?.storageCost || 0
  //         let networkCost = result[key]?.networkCost || 0
  //         let paasCost = result[key]?.paasCost || 0
  //         let restCost = result[key]?.restCost || 0

  //         const currentResourceTrueCost = resourceCost?.cost || 0
  //         const existedResourceTrueCost = result[key]?.actualCostInUsd || 0
  //         const containerTrueCost = 0

  //         const actualCostInUsd =
  //           currentResourceTrueCost + existedResourceTrueCost

  //         const currentResourceOnDemandCost =
  //           resourceCost?.onDemandCost || currentResourceTrueCost

  //         const taxCost = resourceCost?.tax || 0

  //         const existedResourceOnDemandCost =
  //           result[key]?.onDemandCostInUsd || 0

  //         const onDemandCostInUsd =
  //           currentResourceOnDemandCost + existedResourceOnDemandCost

  //         switch (resourceCost.resourceDrilldownType) {
  //           case ResourceDrilldownTypeEnum.COMPUTE:
  //             computeCost += currentResourceTrueCost
  //             break

  //           case ResourceDrilldownTypeEnum.STORAGE:
  //             storageCost += currentResourceTrueCost
  //             break

  //           case ResourceDrilldownTypeEnum.NETWORK:
  //             networkCost += currentResourceTrueCost
  //             break

  //           case ResourceDrilldownTypeEnum.PAAS:
  //             paasCost += currentResourceTrueCost
  //             break

  //           default:
  //             restCost += currentResourceTrueCost
  //         }

  //         const newRecord: Record<
  //           string,
  //           Prisma.CostDailyByProductCreateManyInput
  //         > = {
  //           [key]: {
  //             orgId,
  //             productId: resourceCost.productId,
  //             actualCostInUsd,
  //             onDemandCostInUsd,
  //             tax: taxCost,
  //             potentialSaving: 0,
  //             computeCost,
  //             storageCost,
  //             networkCost,
  //             paasCost,
  //             restCost,
  //             date: moment.utc(resourceCost.date).toDate(),
  //             currencyUnit: CurrencyUnit.USD,
  //           },
  //         }

  //         result = {
  //           ...result,
  //           ...newRecord,
  //         }

  //         return result
  //       }, {} as Record<string, Prisma.CostDailyByProductCreateInput>)

  //     const productObj = { ...resourceObj }
  //     let batchOperations: Prisma.PrismaPromise<any>[] = []
  //     const allTransactions = []

  //     batchOperations.push(
  //       this.prisma.costDailyByProductDrilldown.deleteMany({
  //         where: {
  //           productId: { in: chunkProductIds },
  //           orgId,
  //           date: { gte: startDate, lte: endDate },
  //         },
  //       }),
  //       this.prisma.costDailyByProductDrilldown.createMany({
  //         data: costDailyByProductDrilldowns,
  //       }),
  //     )

  //     for (const product of Object.values(productObj)) {
  //       // ? 14. Insert or update cost daily by product
  //       const upsertQuery = this.prisma.costDailyByProduct.upsert({
  //         where: {
  //           UQ_CostDailyProduct_ProductId_Datetime: {
  //             productId: product.productId,
  //             date: product.date,
  //           },
  //         },
  //         create: product,
  //         update: {
  //           actualCostInUsd: product.actualCostInUsd,
  //           tax: product.tax,
  //           onDemandCostInUsd: product.onDemandCostInUsd,
  //           potentialSaving: product.potentialSaving,
  //           computeCost: product.computeCost,
  //           storageCost: product.storageCost,
  //           networkCost: product.networkCost,
  //           paasCost: product.paasCost,
  //           restCost: product.restCost,
  //         },
  //       })

  //       batchOperations.push(upsertQuery)
  //       if (batchOperations.length > this.QUERIES_PER_TRANSACTION) {
  //         allTransactions.push(
  //           this.prisma.connectMasterDB().$transaction(batchOperations),
  //         )
  //         batchOperations = []
  //       }
  //     }
  //     if (batchOperations.length > 0) {
  //       allTransactions.push(
  //         this.prisma.connectMasterDB().$transaction(batchOperations),
  //       )
  //     }

  //     await Promise.all(allTransactions)
  //   }
  // }

  // // // clone from createManyProductDailyCost
  // async createManyProductDailyCostV2(
  //   orgId: number,
  //   isSyncHistory = false,
  //   productIds?: number[],
  //   dateRange?: DateRange,
  // ): Promise<void> {
  //   // get the first day of current month because TAX of AWS change every day in the current month
  //   let fromDate = moment.utc().startOf('month').toDate()

  //   if (moment.utc().date() === 1) {
  //     fromDate = moment.utc().subtract(1, 'day').startOf('month').toDate()
  //   }

  //   let productIdsCalByAssets: number[] = []
  //   let productIdsCalByAWSConsole: number[] = []
  //   const productIdsAws: number[] = []
  //   const productIdsAli: number[] = []
  //   const productIdsDatabrick: number[] = []
  //   const productIdsOracle: number[] = []
  //   const listRule = await this.getListRulePerspective(orgId, productIds)

  //   let perspectiveIds = Object.keys(listRule).map((item) =>
  //     Number.parseInt(item),
  //   )

  //   for (let i = 0; i < perspectiveIds.length; i++) {
  //     const perspectiveId = perspectiveIds[i]
  //     const rules = listRule[perspectiveId]
  //     const isOnlyAws = await ProductUtils.isAwsAndTagRule(rules)
  //     const isOnlyAli = await ProductUtils.onlyCallAli(
  //       orgId,
  //       this.prisma,
  //       rules,
  //     )
  //     const isOnlyDatabricks = await ProductUtils.onlyCallDatabricks(
  //       orgId,
  //       this.prisma,
  //       rules,
  //     )
  //     const isOnlyOracle = await ProductUtils.onlyCallOracle(
  //       orgId,
  //       this.prisma,
  //       rules,
  //     )
  //     switch (true) {
  //       case isOnlyAws:
  //         productIdsAws.push(perspectiveId)
  //         break
  //       case isOnlyAli:
  //         productIdsAli.push(perspectiveId)
  //         break
  //       case isOnlyDatabricks:
  //         productIdsDatabrick.push(perspectiveId)
  //         break
  //       case isOnlyOracle:
  //         productIdsOracle.push(perspectiveId)
  //         break
  //       default:
  //         // Handle the case where none of the conditions are true, if needed
  //         break
  //     }
  //   }

  //   // exclude Perspective which only call aws console
  //   perspectiveIds = perspectiveIds.filter(
  //     (item) => !productIdsAws.includes(item),
  //   )
  //   // exclude Perspectives which only call ali
  //   perspectiveIds = perspectiveIds.filter(
  //     (item) => !productIdsAli.includes(item),
  //   )
  //   // exclude Perspectives which only call databricks
  //   perspectiveIds = perspectiveIds.filter(
  //     (item) => !productIdsDatabrick.includes(item),
  //   )
  //   // exclude Perspectives which only call oracle
  //   perspectiveIds = perspectiveIds.filter(
  //     (item) => !productIdsOracle.includes(item),
  //   )

  //   for (let i = 0; i < perspectiveIds.length; i++) {
  //     const perspectiveId = perspectiveIds[i]
  //     const rules = listRule[perspectiveId]
  //     const isAssetLevel = await ProductUtils.isCalculatedByAssetsLevel(
  //       rules,
  //       orgId,
  //       this.prisma,
  //     )
  //     if (isAssetLevel) {
  //       productIdsCalByAssets.push(perspectiveId)
  //     } else {
  //       productIdsCalByAWSConsole.push(perspectiveId)
  //     }
  //   }

  //   productIdsCalByAssets = _.uniq(productIdsCalByAssets)
  //   productIdsCalByAWSConsole = _.uniq(productIdsCalByAWSConsole)
  //   if (!perspectiveIds?.length) {
  //     return
  //   }

  //   if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
  //     this.logger.debug({
  //       describe: '_productIdsCalByAWSConsole',
  //       productIdsCalByAWSConsole: JSON.stringify(productIdsCalByAWSConsole),
  //       productIdsCalByAssets: JSON.stringify(productIdsCalByAssets),
  //     })
  //   }

  //   // Common queries
  //   const productIdQuery = productIds?.length
  //     ? Prisma.sql`
  //           AND spm."productId" IN (${Prisma.join(productIds)})
  //         `
  //     : Prisma.empty

  //   // ? 1. Sync history on first time
  //   const isSyncFirstTime = !(await this.prisma.costDailyByProduct.findFirst({
  //     where: {
  //       orgId,
  //       productId: {
  //         in: productIds?.length ? productIds : undefined,
  //       },
  //     },
  //   }))

  //   if (isSyncHistory || isSyncFirstTime) {
  //     fromDate = moment
  //       .utc()
  //       .subtract(this.COST_MAX_MONTH_WINDOW_SIZE, 'months')
  //       .startOf('month')
  //       .toDate()
  //   }

  //   const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()
  //   const startDate = dateRange?.from || fromDate

  //   let endDate =
  //     dateRange?.to && dateRange?.to < yesterday ? dateRange?.to : yesterday

  //   const costProductFetchFromAWS =
  //     (await ProductUtils.calculateCostFromAWSConsoleFromProducts(
  //       orgId,
  //       productIdsCalByAWSConsole,
  //       {
  //         from: startDate,
  //         to: endDate,
  //       },
  //       this.prisma,
  //       this.redisCacheService,
  //       this.logger,
  //       this.cloudAuthAwsService,
  //     )) as ProductCostDailyEntity[]

  //   //while same day
  //   while (
  //     moment
  //       .utc(startDate)
  //       .startOf('day')
  //       .isBefore(moment.utc(endDate).startOf('day'))
  //   ) {
  //     const startDateTraveler = Time.getBackwardDate(
  //       endDate,
  //       startDate,
  //       this.COST_DAY_WINDOW_SIZE,
  //     )

  //     dateRange = {
  //       from: startDateTraveler,
  //       to: endDate,
  //     }
  //     // cost from aws truncated by date
  //     const costFromAWS = costProductFetchFromAWS.filter(
  //       (item) => item.date >= dateRange.from && item.date <= dateRange.to,
  //     )

  //     const fromDateQuery = Prisma.sql`
  //       AND spm."date" >= ${dateRange?.from || fromDate}
  //     `

  //     const toDateQuery = dateRange?.to
  //       ? Prisma.sql`AND spm."date" <= ${dateRange?.to} `
  //       : Prisma.empty

  //     // ? 2.1 make query get product by assets cost
  //     const resourceIncludeAWSQuery =
  //       productIdsCalByAssets.length > 0
  //         ? Prisma.sql`
  //             SELECT
  //               "productId",
  //               "orgId",
  //               "date",
  //               "percentValue",
  //               NULL AS "resourceDrilldownId",
  //               'REST' AS "resourceDrilldownType",
  //               i.provider,
  //               "cloudId"
  //             FROM
  //               cloud_provider_driver.snapshot_product_mapping spm
  //               JOIN cloud_provider_driver.resource_data rd ON spm."resourceDataId" = rd.id
  //               JOIN cloud_provider_driver.job_info ji ON rd."jobInfoId" = ji.id
  //               JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
  //             WHERE "orgId" = ${orgId}
  //               AND spm."productId" IN (${Prisma.join(productIdsCalByAssets)})
  //               ${fromDateQuery}
  //               ${toDateQuery}
  //             GROUP BY
  //               "productId",
  //               "cloudId",
  //               "orgId",
  //               "date",
  //               i.provider,
  //               "percentValue"
  //           `
  //         : Prisma.empty

  //     const resourceExcludeAWSQuery =
  //       productIdsCalByAWSConsole.length > 0
  //         ? Prisma.sql`
  //             SELECT
  //               "productId",
  //               "orgId",
  //               "date",
  //               "percentValue",
  //               NULL AS "resourceDrilldownId",
  //               'REST' AS "resourceDrilldownType",
  //               i.provider,
  //               "cloudId"
  //             FROM
  //               cloud_provider_driver.snapshot_product_mapping spm
  //               JOIN cloud_provider_driver.resource_data rd ON spm."resourceDataId" = rd.id
  //               JOIN cloud_provider_driver.job_info ji ON rd."jobInfoId" = ji.id
  //               JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
  //             WHERE "orgId" = ${orgId}
  //               AND spm."productId" IN (${Prisma.join(
  //                 productIdsCalByAWSConsole,
  //               )})
  //               ${fromDateQuery}
  //               ${toDateQuery}
  //               AND i."provider" != 'AWS'
  //             GROUP BY
  //               "productId",
  //               "cloudId",
  //               "orgId",
  //               "date",
  //               i.provider,
  //               "percentValue"
  //           `
  //         : Prisma.empty

  //     // ? 2.2 all resource data
  //     const allResourceDataQuery = Prisma.sql`
  //       SELECT
  //         "productId",
  //         "orgId",
  //         "date",
  //         "percentValue",
  //         NULL AS "resourceDrilldownId",
  //         'REST' AS "resourceDrilldownType",
  //         i.provider,
  //         "cloudId"
  //       FROM
  //         cloud_provider_driver.snapshot_product_mapping spm
  //         JOIN cloud_provider_driver.resource_data rd ON spm."resourceDataId" = rd.id
  //         JOIN cloud_provider_driver.job_info ji ON rd."jobInfoId" = ji.id
  //         JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
  //       WHERE "orgId" = ${orgId}
  //         ${productIdQuery}
  //         ${fromDateQuery}
  //         ${toDateQuery}
  //       GROUP BY
  //         "productId",
  //         "cloudId",
  //         "orgId",
  //         "date",
  //         i.provider,
  //         "percentValue"
  //     `

  //     // ? 3. Make query get product namespace
  //     const namespaceQuery = Prisma.sql`
  //       SELECT
  //         "productId",
  //         "namespaceId",
  //         "orgId",
  //         ns."name",
  //         "percentValue",
  //         "date"
  //       FROM snapshot_product_namespace_mapping spm
  //       JOIN
  //         container_namespace ns
  //         ON spm."namespaceId" = ns.id
  //       JOIN
  //         container c
  //         ON ns."containerId" = c.id
  //       JOIN
  //         resource_data rd
  //         ON c."resourceDataId" = rd.id
  //       JOIN
  //         job_info ji
  //         ON rd."jobInfoId" = ji.id
  //       JOIN
  //         integration i
  //         ON ji."integrationId" = i.id
  //       WHERE
  //         "orgId" = ${orgId}
  //         AND spm."isDeleted" = FALSE
  //         ${productIdQuery}
  //         ${fromDateQuery}
  //         ${toDateQuery}
  //       GROUP BY
  //         "productId",
  //         "namespaceId",
  //         "orgId",
  //         ns."name",
  //         "percentValue",
  //         "date"
  //     `

  //     // ? 4. Make query get product pod
  //     const podQuery = Prisma.sql`
  //       SELECT
  //         "productId",
  //         "podId",
  //         "orgId",
  //         po."name",
  //         "percentValue",
  //         "date"
  //       FROM snapshot_product_pod_mapping spm
  //       JOIN
  //         container_pod po
  //         ON spm."podId" = po.id
  //       JOIN
  //         container c
  //         ON po."containerId" = c.id
  //       JOIN
  //         resource_data rd
  //         ON c."resourceDataId" = rd.id
  //       JOIN
  //         job_info ji
  //         ON rd."jobInfoId" = ji.id
  //       JOIN
  //         integration i
  //         ON ji."integrationId" = i.id
  //       WHERE "orgId" = ${orgId}
  //         AND spm."isDeleted" = FALSE
  //         ${productIdQuery}
  //         ${fromDateQuery}
  //         ${toDateQuery}
  //       GROUP BY
  //         "productId",
  //         "podId",
  //         "orgId",
  //         po."name",
  //         "percentValue",
  //         "date"
  //     `

  //     // ? 6.1 Make query get cost to product resource data
  //     const resourceCostIncludeAWSQuery =
  //       productIdsCalByAssets.length > 0
  //         ? Prisma.sql`
  //             WITH product_resource AS (
  //               ${resourceIncludeAWSQuery}
  //             )
  //             SELECT
  //               "productId",
  //               pr."resourceDrilldownId",
  //               pr."resourceDrilldownType",
  //               pr.provider,
  //               "startDate" AS "date",
  //               SUM(cd."amountInUsd") * "percentValue" / 100 AS "cost",
  //               SUM(
  //                 CASE
  //                   WHEN cd."isSavingsApplied" IS TRUE THEN cd."onDemandCost"
  //                   ELSE cd."amountInUsd"
  //                 END
  //               ) * "percentValue" / 100 AS "onDemandCost"
  //             FROM
  //               product_resource pr
  //               JOIN cloud_provider_driver.cost_daily cd ON LOWER(pr."cloudId") = LOWER(cd."cloudId")
  //                 AND "startDate" = "date"
  //               JOIN cloud_provider_driver.job_info ji ON cd."jobInfoId" = ji.id
  //               JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
  //                 AND i."orgId" = pr."orgId"
  //             WHERE
  //               ji."isDeleted" = FALSE
  //               AND "startDate" >= ${dateRange.from}
  //               AND "startDate" <= ${dateRange.to}
  //             GROUP BY
  //               "productId",
  //               pr."resourceDrilldownId",
  //               pr."resourceDrilldownType",
  //               "startDate",
  //               pr.provider,
  //               "percentValue"
  //           `
  //         : Prisma.empty

  //     // ? 6.2 Make query get cost to product resource data exclude AWS
  //     const resourceCostExcludeAWSQuery =
  //       productIdsCalByAWSConsole.length > 0
  //         ? Prisma.sql`
  //             WITH product_resource AS (
  //               ${resourceExcludeAWSQuery}
  //             )
  //             SELECT
  //               "productId",
  //               pr."resourceDrilldownId",
  //               pr."resourceDrilldownType",
  //               pr.provider,
  //               "startDate" AS "date",
  //               SUM(cd."amountInUsd") * "percentValue" / 100 AS "cost",
  //               SUM(
  //                 CASE
  //                   WHEN cd."isSavingsApplied" IS TRUE THEN cd."onDemandCost"
  //                   ELSE cd."amountInUsd"
  //                 END
  //               ) * "percentValue" / 100 AS "onDemandCost"
  //             FROM
  //               product_resource pr
  //               JOIN cloud_provider_driver.cost_daily cd ON LOWER(pr."cloudId") = LOWER(cd."cloudId")
  //                 AND "startDate" = "date"
  //               JOIN cloud_provider_driver.job_info ji ON cd."jobInfoId" = ji.id
  //               JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
  //                 AND i."orgId" = pr."orgId"
  //             WHERE
  //               ji."isDeleted" = FALSE
  //               AND "startDate" >= ${dateRange.from}
  //               AND "startDate" <= ${dateRange.to}
  //             GROUP BY
  //               "productId",
  //               pr."resourceDrilldownId",
  //               pr."resourceDrilldownType",
  //               "startDate",
  //               pr.provider,
  //               "percentValue"
  //           `
  //         : Prisma.empty

  //     const getResourceCostIncludeAWSPromise = this.prisma
  //       .connectSlaveDB()
  //       .$queryRaw<ProductCostDailyEntity[]>(resourceCostIncludeAWSQuery)

  //     const getResourceCostExcludeAWSPromise = this.prisma
  //       .connectSlaveDB()
  //       .$queryRaw<ProductCostDailyEntity[]>(resourceCostExcludeAWSQuery)

  //     // ? 7. Make query get cost to product namespace
  //     const getNamespaceCostQuery = Prisma.sql`
  //       WITH product_namespace AS (
  //         ${namespaceQuery}
  //       )
  //       SELECT
  //         "productId",
  //         pns."namespaceId" AS "namespaceId",
  //         DATE_TRUNC('day', knc."startTime") AS "date",
  //         SUM(knc."totalCost") * "percentValue" / 100 AS "cost"
  //       FROM product_namespace pns
  //       JOIN
  //         k8s_external_endpoint."K8sCluster" kc
  //         ON pns."orgId" = kc."orgId"
  //       JOIN
  //         k8s_external_endpoint."K8sNamespace" kn
  //         ON kc."id" = kn."clusterId"
  //         AND pns."name" = kn."name"
  //       JOIN
  //         k8s_external_endpoint."K8sNamespaceCost" knc
  //         ON kn.id = knc."namespaceId"
  //         AND DATE_TRUNC('day', knc."startTime") = "date"
  //       WHERE
  //         "startTime" >= ${dateRange.from}
  //         AND "startTime" <= ${dateRange.to}
  //       GROUP BY
  //         "productId",
  //         pns."namespaceId",
  //         "percentValue",
  //         DATE_TRUNC('day', knc."startTime")
  //     `

  //     const getNamespaceCostPromise = this.prisma
  //       .connectSlaveDB()
  //       .$queryRaw<ProductNamespaceCostDailyEntity[]>(getNamespaceCostQuery)

  //     // ? 8. Make query get cost to product pod
  //     const getPodCostQuery = Prisma.sql`
  //       WITH product_pod AS (
  //         ${podQuery}
  //       )
  //       SELECT
  //         "productId",
  //         pp."podId" AS "podId",
  //         DATE_TRUNC('day', kpc."startTime") AS "date",
  //         SUM(kpc."totalCost") * "percentValue" / 100 AS "cost"
  //       FROM product_pod pp
  //       JOIN
  //         k8s_external_endpoint."K8sCluster" kc
  //         ON pp."orgId" = kc."orgId"
  //       JOIN
  //         k8s_external_endpoint."K8sPod" kp
  //         ON kc."id" = kp."clusterId"
  //         AND pp."name" = kp."name"
  //       JOIN
  //         k8s_external_endpoint."K8sPodCost" kpc
  //         ON kp.id = kpc."podId"
  //         AND DATE_TRUNC('day', kpc."startTime") = "date"
  //       WHERE
  //         "startTime" >= ${dateRange.from}
  //         AND "startTime" <= ${dateRange.to}
  //       GROUP BY
  //         "productId",
  //         pp."podId",
  //         "percentValue",
  //         DATE_TRUNC('day', kpc."startTime")
  //     `

  //     const getPodCostPromise = this.prisma
  //       .connectSlaveDB()
  //       .$queryRaw<ProductPodCostDailyEntity[]>(getPodCostQuery)

  //     // ? 9. Make query get potential saving to product
  //     const getPotentialSavingQuery = Prisma.sql`
  //       WITH product_resource AS (
  //         ${allResourceDataQuery}
  //       )
  //       SELECT
  //         "productId" AS "productId",
  //         DATE_TRUNC('day', re."createdAt") AS "date",
  //         SUM(re."potentialSaving") as "potentialSaving"
  //       FROM product_resource pr
  //       JOIN
  //         cloud_provider_driver.recommendation re
  //         ON LOWER(re."recommendationCloudId") = LOWER(pr."cloudId")
  //         AND DATE_TRUNC('day', re."createdAt") = "date"
  //       JOIN
  //         cloud_provider_driver.job_info ji
  //         ON re."jobInfoId" = ji.id
  //       JOIN
  //         cloud_provider_driver.integration i
  //         ON ji."integrationId" = i.id
  //         AND i."orgId" = pr."orgId"
  //       WHERE
  //         i."isDeleted" = FALSE
  //         AND re."createdAt" >= ${dateRange.from}
  //         AND re."createdAt" <= ${dateRange.to}
  //         AND re.state NOT IN ('DISMISSED', 'DEPRECATED')
  //         AND re."isDeleted" = FALSE
  //       GROUP BY
  //         "productId",
  //         DATE_TRUNC('day', re."createdAt")
  //     `

  //     const getPotentialSavingPromise = this.prisma
  //       .connectSlaveDB()
  //       .$queryRaw<ProductRecommendationEntity[]>(getPotentialSavingQuery)

  //     const reAllocatedCost = await this.calculateReAllocatedAssets(
  //       orgId,
  //       productIds,
  //       dateRange,
  //     )

  //     const [
  //       resourceCostInCludeAWS,
  //       resourceCostExcludeAWS,
  //       namespaceCosts,
  //       podCosts,
  //       potentialSavings,
  //     ] = await Promise.all([
  //       getResourceCostIncludeAWSPromise,
  //       getResourceCostExcludeAWSPromise,
  //       getNamespaceCostPromise,
  //       getPodCostPromise,
  //       getPotentialSavingPromise,
  //     ]).catch((e) => {
  //       this.logger.warn(`Error product snapshot raw sql:>> ${e}`)
  //       throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
  //     })

  //     if (
  //       !resourceCostInCludeAWS?.length &&
  //       !resourceCostExcludeAWS?.length &&
  //       !namespaceCosts?.length &&
  //       !podCosts?.length &&
  //       !potentialSavings?.length &&
  //       !costFromAWS.length
  //     ) {
  //       endDate = startDateTraveler
  //       continue
  //     }

  //     const resourceCosts = [
  //       ...resourceCostInCludeAWS,
  //       ...resourceCostExcludeAWS,
  //       ...costFromAWS,
  //       ...reAllocatedCost,
  //     ]

  //     if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
  //       this.logger.debug({
  //         describe: '_resourceCosts',
  //         resourceCostInCludeAWS: resourceCostInCludeAWS.length,
  //         resourceCostExcludeAWS: resourceCostExcludeAWS.length,
  //         costProductFetchFromAWS: costFromAWS.length,
  //         resourceCosts: resourceCosts.length,
  //       })
  //     }

  //     // ? 10. Make product id and date mapping with the cost daily by product namespace
  //     const namespaceObj: Record<string, Prisma.CostDailyByProductCreateInput> =
  //       namespaceCosts.reduce((result, namespaceCost) => {
  //         const key = `${namespaceCost.productId}${moment
  //           .utc(namespaceCost.date)
  //           .format(DATE_FORMAT.DATE)}`

  //         const currentNsTrueCost = namespaceCost?.cost || 0
  //         const existedNsTrueCost = result[key]?.actualCostInUsd || 0
  //         const actualCostInUsd = currentNsTrueCost + existedNsTrueCost

  //         const currentNsOnDemandCost =
  //           namespaceCost?.onDemandCost || currentNsTrueCost

  //         const existedNsOnDemandCost = result[key]?.onDemandCostInUsd || 0

  //         const onDemandCostInUsd =
  //           currentNsOnDemandCost + existedNsOnDemandCost || actualCostInUsd

  //         const newRecord: Record<
  //           string,
  //           Prisma.CostDailyByProductCreateInput
  //         > = {
  //           [key]: {
  //             orgId,
  //             productId: namespaceCost.productId,
  //             actualCostInUsd,
  //             onDemandCostInUsd,
  //             potentialSaving: 0,
  //             computeCost: 0,
  //             storageCost: 0,
  //             networkCost: 0,
  //             paasCost: 0,
  //             restCost: actualCostInUsd,
  //             date: moment.utc(namespaceCost.date).toDate(),
  //             currencyUnit: CurrencyUnit.USD,
  //           },
  //         }

  //         result = {
  //           ...result,
  //           ...newRecord,
  //         }

  //         return result
  //       }, {} as Record<string, Prisma.CostDailyByProductCreateInput>)

  //     // ? 11. Make product id and date mapping with the cost daily by product pod
  //     const podObj: Record<string, Prisma.CostDailyByProductCreateInput> =
  //       podCosts.reduce((result, podCost) => {
  //         const key = `${podCost.productId}${moment
  //           .utc(podCost.date)
  //           .format(DATE_FORMAT.DATE)}`

  //         const currentPodTrueCost = podCost.cost || 0
  //         const existedPodTrueCost = result[key]?.actualCostInUsd || 0
  //         const nsTrueCost = namespaceObj[key]?.actualCostInUsd || 0

  //         const currentPodOnDemandCost =
  //           podCost.onDemandCost || currentPodTrueCost

  //         const existedPodOnDemandCost = result[key]?.onDemandCostInUsd || 0
  //         const nsOnDemandCost = namespaceObj[key]?.onDemandCostInUsd || 0

  //         const actualCostInUsd =
  //           currentPodTrueCost + existedPodTrueCost + nsTrueCost

  //         const onDemandCostInUsd =
  //           currentPodOnDemandCost + existedPodOnDemandCost + nsOnDemandCost ||
  //           actualCostInUsd

  //         const newRecord: Record<
  //           string,
  //           Prisma.CostDailyByProductCreateManyInput
  //         > = {
  //           [key]: {
  //             orgId,
  //             productId: podCost.productId,
  //             actualCostInUsd,
  //             onDemandCostInUsd,
  //             potentialSaving: 0,
  //             computeCost: 0,
  //             storageCost: 0,
  //             networkCost: 0,
  //             paasCost: 0,
  //             restCost: actualCostInUsd,
  //             date: moment.utc(podCost.date).toDate(),
  //             currencyUnit: CurrencyUnit.USD,
  //           },
  //         }

  //         result = {
  //           ...result,
  //           ...newRecord,
  //         }

  //         return result
  //       }, {} as Record<string, Prisma.CostDailyByProductCreateInput>)

  //     const containerObj = { ...namespaceObj, ...podObj }

  //     const costDailyByProductDrilldowns: Prisma.CostDailyByProductDrilldownCreateManyInput[] =
  //       []

  //     // ? 12. Make product id and date mapping with the cost daily by product
  //     const resourceObj: Record<string, Prisma.CostDailyByProductCreateInput> =
  //       resourceCosts.reduce((result, resourceCost) => {
  //         const key = `${resourceCost.productId}${moment
  //           .utc(resourceCost.date)
  //           .format(DATE_FORMAT.DATE)}`

  //         costDailyByProductDrilldowns.push({
  //           productId: resourceCost.productId,
  //           actualCostInUsd: resourceCost.cost,
  //           provider: resourceCost.provider,
  //           drilldownId: resourceCost.resourceDrilldownId,
  //           orgId,
  //           date: resourceCost.date,
  //         })

  //         let computeCost = result[key]?.computeCost || 0
  //         let storageCost = result[key]?.storageCost || 0
  //         let networkCost = result[key]?.networkCost || 0
  //         let paasCost = result[key]?.paasCost || 0
  //         let restCost = result[key]?.restCost || 0

  //         const currentResourceTrueCost = resourceCost?.cost || 0
  //         const existedResourceTrueCost = result[key]?.actualCostInUsd || 0
  //         const containerTrueCost = containerObj[key]?.actualCostInUsd || 0

  //         const actualCostInUsd =
  //           currentResourceTrueCost +
  //           existedResourceTrueCost +
  //           containerTrueCost

  //         const currentResourceOnDemandCost =
  //           resourceCost?.onDemandCost || currentResourceTrueCost

  //         const taxCost = resourceCost?.tax || 0

  //         const existedResourceOnDemandCost =
  //           result[key]?.onDemandCostInUsd || 0
  //         const containerOnDemandCost =
  //           containerObj[key]?.onDemandCostInUsd || 0

  //         const onDemandCostInUsd =
  //           currentResourceOnDemandCost +
  //             existedResourceOnDemandCost +
  //             containerOnDemandCost || actualCostInUsd

  //         switch (resourceCost.resourceDrilldownType) {
  //           case ResourceDrilldownTypeEnum.COMPUTE:
  //             computeCost += currentResourceTrueCost
  //             break

  //           case ResourceDrilldownTypeEnum.STORAGE:
  //             storageCost += currentResourceTrueCost
  //             break

  //           case ResourceDrilldownTypeEnum.NETWORK:
  //             networkCost += currentResourceTrueCost
  //             break

  //           case ResourceDrilldownTypeEnum.PAAS:
  //             paasCost += currentResourceTrueCost
  //             break

  //           default:
  //             restCost += currentResourceTrueCost
  //         }

  //         const newRecord: Record<
  //           string,
  //           Prisma.CostDailyByProductCreateManyInput
  //         > = {
  //           [key]: {
  //             orgId,
  //             productId: resourceCost.productId,
  //             actualCostInUsd,
  //             onDemandCostInUsd,
  //             tax: taxCost,
  //             potentialSaving: 0,
  //             computeCost,
  //             storageCost,
  //             networkCost,
  //             paasCost,
  //             restCost,
  //             date: moment.utc(resourceCost.date).toDate(),
  //             currencyUnit: CurrencyUnit.USD,
  //           },
  //         }

  //         result = {
  //           ...result,
  //           ...newRecord,
  //         }

  //         return result
  //       }, {} as Record<string, Prisma.CostDailyByProductCreateInput>)

  //     let productObj = { ...containerObj, ...resourceObj }

  //     // ? 13. Make cloudId and date mapping with USD amount
  //     const potentialSavingsObj: Record<
  //       string,
  //       Prisma.CostDailyByProductCreateInput
  //     > = potentialSavings.reduce((result, potentialSaving) => {
  //       const key = `${potentialSaving.productId}${moment
  //         .utc(potentialSaving.date)
  //         .format(DATE_FORMAT.DATE)}`

  //       const currentProduct = productObj[key]

  //       const computeCost = currentProduct?.computeCost || 0
  //       const storageCost = currentProduct?.storageCost || 0
  //       const networkCost = currentProduct?.networkCost || 0
  //       const paasCost = currentProduct?.paasCost || 0
  //       const restCost = currentProduct?.restCost || 0
  //       const actualCostInUsd = currentProduct?.actualCostInUsd || 0

  //       const onDemandCostInUsd =
  //         currentProduct?.onDemandCostInUsd || actualCostInUsd

  //       const currentSavings =
  //         (result[key]?.potentialSaving || 0) +
  //         (potentialSaving.potentialSaving || 0)

  //       const newRecord: Record<
  //         string,
  //         Prisma.CostDailyByProductCreateManyInput
  //       > = {
  //         [key]: {
  //           orgId,
  //           productId: potentialSaving.productId,
  //           actualCostInUsd,
  //           onDemandCostInUsd,
  //           potentialSaving: currentSavings,
  //           computeCost,
  //           storageCost,
  //           networkCost,
  //           paasCost,
  //           restCost,
  //           date: moment.utc(potentialSaving.date).toDate(),
  //           currencyUnit: CurrencyUnit.USD,
  //         },
  //       }

  //       result = {
  //         ...result,
  //         ...newRecord,
  //       }

  //       return result
  //     }, {} as Record<string, Prisma.CostDailyByProductCreateInput>)

  //     productObj = { ...productObj, ...potentialSavingsObj }

  //     const batchOperations: Prisma.PrismaPromise<any>[] = []

  //     // TODO: Will uncomment later
  //     batchOperations.push(
  //       this.prisma.costDailyByProductDrilldown.deleteMany({
  //         where: {
  //           productId: { in: productIds },
  //           orgId,
  //           date: { gte: dateRange.from, lte: dateRange.to },
  //         },
  //       }),
  //       this.prisma.costDailyByProductDrilldown.createMany({
  //         data: costDailyByProductDrilldowns,
  //       }),
  //     )

  //     for (const product of Object.values(productObj)) {
  //       // ? 14. Insert or update cost daily by product
  //       const upsertQuery = this.prisma.costDailyByProduct.upsert({
  //         where: {
  //           UQ_CostDailyProduct_ProductId_Datetime: {
  //             productId: product.productId,
  //             date: product.date,
  //           },
  //         },
  //         create: product,
  //         update: {
  //           actualCostInUsd: product.actualCostInUsd,
  //           tax: product.tax,
  //           onDemandCostInUsd: product.onDemandCostInUsd,
  //           potentialSaving: product.potentialSaving,
  //           computeCost: product.computeCost,
  //           storageCost: product.storageCost,
  //           networkCost: product.networkCost,
  //           paasCost: product.paasCost,
  //           restCost: product.restCost,
  //         },
  //       })

  //       batchOperations.push(upsertQuery)
  //     }

  //     await this.prisma.$transaction(batchOperations)
  //     endDate = startDateTraveler
  //   }
  // }

  /**
   * Asynchronous to calculate product anomaly cost
   * @param orgId : Ogranization ID
   */
  private async calculateProductAnomaly(orgId: number) {
    const yesterday = moment.utc().subtract(1, 'day').startOf('day').toDate()
    const fromDate = moment
      .utc(yesterday)
      .subtract(this.COST_ANOMALIES_MAX_WINDOW_SIZE, 'day')
      .toDate()

    const yesterdayCostPromise = this.prisma.costDailyByProduct.findMany({
      where: {
        orgId,
        date: yesterday,
      },
    })

    const sampleCountPromise = this.prisma.costDailyByProduct.groupBy({
      by: ['productId'],
      _count: true,
      where: {
        orgId,
        date: {
          gte: fromDate,
          lte: yesterday,
        },
      },
    })

    const [yesterdayCost, sampleCount] = await Promise.all([
      yesterdayCostPromise,
      sampleCountPromise,
    ])

    const productMapYesterdayCost = yesterdayCost.reduce(
      (result, current) => ({
        ...result,
        [current.productId]: current?.actualCostInUsd || 0,
      }),
      {},
    )

    const productMapSampleSize = sampleCount.reduce((result, current) => {
      const key = current.productId
      const cost = productMapYesterdayCost[key]
      let sampleSize = this.COST_ANOMALIES_MAX_WINDOW_SIZE
      if (current._count < this.COST_ANOMALIES_MIN_WINDOW_SIZE || !cost) {
        return result
      }

      if (current._count < this.COST_ANOMALIES_MAX_WINDOW_SIZE) {
        sampleSize = this.COST_ANOMALIES_MIN_WINDOW_SIZE
      }
      return {
        ...result,
        [key]: sampleSize,
      }
    }, {})

    const agvAndStddevQuery = Prisma.sql`
      SELECT
        "productId" AS "productId",
        AVG("actualCostInUsd") AS "avgInUsd",
        stddev("actualCostInUsd") AS "stddevInUsd",
         provider
      FROM
      cloud_provider_driver.cost_daily_by_product
      WHERE "orgId" = ${orgId}
        AND date BETWEEN ${fromDate} AND ${yesterday}
      GROUP BY "productId",provider;
    `

    const avgAndStddev = await this.prisma
      .connectSlaveDB()
      .$queryRaw<ProductAvgAndStandardDeviationEntity[]>(agvAndStddevQuery)

    for (const item of avgAndStddev) {
      const { productId, stddevInUsd, avgInUsd, provider } = item

      const upperControlLimit =
        avgInUsd + stddevInUsd * this.DEFAULT_DELTA_CONTROL_LIMIT

      const lowerControlLimit =
        avgInUsd - stddevInUsd * this.DEFAULT_DELTA_CONTROL_LIMIT

      const cost = productMapYesterdayCost[productId]
      const sampleSize = productMapSampleSize[productId]

      if (cost !== undefined && sampleSize !== undefined) {
        const isAnomaly = cost < lowerControlLimit || cost > upperControlLimit
        const isExisted = await this.prisma.costDailyByProduct.findFirst({
          where: {
            productId: productId,
            date: yesterday,
            provider,
          },
        })
        if (isExisted) {
          const idToUpdate = await this.prisma.costDailyByProduct.findFirst({
            where: {
              productId,
              date: yesterday,
              provider,
            },
            select: {
              id: true,
            },
          })
          await this.prisma.costDailyByProduct.update({
            where: {
              id: idToUpdate.id,
            },
            data: {
              averageInUsd: Number(avgInUsd.toFixed(4)),
              standardDeviation: Number(stddevInUsd.toFixed(4)),
              isAnomaly,
              upperControlLimit,
              lowerControlLimit,
              sampleSize,
            },
          })
        }
      }
    }
  }

  private async calculateReAllocatedAssets(
    orgId: number,
    productIds: number[],
    dateRange: DateRange,
  ): Promise<ProductCostDailyEntity[]> {
    const productIdsQuery =
      productIds.length > 0
        ? Prisma.sql`AND spm."productId" IN (${Prisma.join(productIds)})`
        : Prisma.empty

    const reAllocatedAssetFromProductsQuery = Prisma.sql`
    SELECT
      spm."productId",
      pm."orgId",
      spm."date" ,
      i.provider,
      "cloudId"
    FROM
        cloud_provider_driver.snapshot_product_mapping spm
    LEFT JOIN cloud_provider_driver.product_mapping pm
    ON spm."productId" = pm."productId"
    JOIN cloud_provider_driver.resource_data rd ON
        spm."resourceDataId" = rd.id
    JOIN cloud_provider_driver.job_info ji ON
        rd."jobInfoId" = ji.id
    JOIN cloud_provider_driver.integration i ON
        ji."integrationId" = i.id
    WHERE
        pm."orgId" = ${orgId}
      AND pm."assetType"::TEXT = ${ProductAssetType.RE_ALLOCATED}
      AND spm."date" >= ${dateRange.from}
      AND spm."date" <= ${dateRange.to}
      ${productIdsQuery}
    GROUP BY
        spm."productId",
        "cloudId",
        pm."orgId",
        spm."date",
        i.provider
    `

    const reAllocatedCostFromProductsQuery = Prisma.sql`
    WITH product_resource AS (
      ${reAllocatedAssetFromProductsQuery}
      )
      SELECT
        "productId",
        pr.provider,
        "startDate" AS "date",
        sum(cd."amountInUsd") AS "cost",
        sum(cd."onDemandCost") AS "onDemandCost"
      FROM
        product_resource pr
      JOIN cloud_provider_driver.cost_daily cd ON
        LOWER(pr."cloudId") = LOWER(cd."cloudId")
        AND "startDate" = "date"
      JOIN cloud_provider_driver.job_info ji ON
        cd."jobInfoId" = ji.id
      JOIN cloud_provider_driver.integration i ON
        ji."integrationId" = i.id
        AND i."orgId" = pr."orgId"
      WHERE
        ji."isDeleted" = FALSE
        AND "startDate" >= ${dateRange.from}
        AND "startDate" <= ${dateRange.to}
      GROUP BY
        "productId",
        "startDate",
        pr.provider
    `

    const reAllocatedCostFromProduct = await this.prisma
      .connectSlaveDB()
      .$queryRaw<ProductCostDailyEntity[]>(reAllocatedCostFromProductsQuery)
      .catch((e) => {
        this.logger.warn(`Error calculateReAllocatedAssets :>> ${e}`)
        return []
      })

    return reAllocatedCostFromProduct
  }

  private async perspectiveUserCostByDateRange(
    user: CurrentUserInterface,
    dateRange: DateRange,
  ): Promise<number> {
    const { orgId, id } = user
    const iamUserIdQuery = Prisma.sql`
        SELECT u.id
        FROM platform_iam."User" u
        WHERE u."organizationId" = ${orgId}
        AND u."userId" = ${id}
        `

    const userIdRes = await this.prisma.$queryRaw<{ id: number }[]>(
      iamUserIdQuery,
    )
    const iamUserId = userIdRes[0]?.id
    if (!iamUserId) {
      return 0
    }
    const query = Prisma.sql`
    WITH filter_perspective_by_ov AS (select p.id as "product_id"
                                      from platform_iam."Product" p
                                              left join platform_iam."_organizationalViewer" o
                                                        on o."A" = p."hierarchyId"
                                      where p."organizationId" = ${orgId}
                                        and p."isDeleted" = false
                                        and o."B" = ${iamUserId}),
        filter_perspective_by_ev AS (select ev."A" as "product_id"
                                      from platform_iam."_entityViewer" ev
                                      where ev."B" = ${iamUserId}),
        common_allocation_daily AS (SELECT "perspectiveId",
                                            date_trunc('day',
                                                      vdcawt."date") AS "date",
                                            vdcawt.dailyamountinusd   AS "common_allocation_amount"
                                    FROM cloud_provider_driver.view_daily_common_allocation_without_tax vdcawt
                                    where (
                                              vdcawt."perspectiveId" in (select fpbo.product_id
                                                                          from filter_perspective_by_ov fpbo)
                                                  or vdcawt."perspectiveId" in
                                                      (select fpbe.product_id from filter_perspective_by_ev fpbe)
                                              ))
    SELECT (COALESCE(sum(cdbp."onDemandCostInUsd"),
                    0)
        + COALESCE(sum(cad.common_allocation_amount),
                  0)
              ) AS "actual_cost"
    FROM platform_iam."Product" p
            LEFT JOIN cloud_provider_driver.cost_daily_by_product cdbp
                      ON
                          cdbp."productId" = p.id
            LEFT JOIN common_allocation_daily cad
                      ON
                          cad."perspectiveId" = p.id
                              AND cad."date" = cdbp."date"
    WHERE p."organizationId" = ${orgId}
      AND p."isDeleted" = FALSE
      AND cdbp.date >= ${dateRange.from}
      AND cdbp.date <= ${dateRange.to}
      AND (
        p.id in (select fpbo.product_id
                from filter_perspective_by_ov fpbo)
            or p.id in
              (select fpbe.product_id from filter_perspective_by_ev fpbe)
        )
    `
    const result = await this.prisma.connectSlaveDB().$queryRaw<
      {
        actual_cost: number
      }[]
    >(query)
    return result[0]?.actual_cost || 0
  }

  async perspectiveUserCostOverview(
    user: CurrentUserInterface,
    dateRange: DateRange,
  ): Promise<GetPerspectiveCostOverviewEntity> {
    const prevPeriod = DateUtil.getPrevDateRange(dateRange)
    const currentCost = await this.perspectiveUserCostByDateRange(
      user,
      dateRange,
    )
    const prevCost = await this.perspectiveUserCostByDateRange(user, prevPeriod)
    return {
      currentCost,
      prevCost,
      currency: 'USD', // default
      prevPeriod: prevPeriod,
    }
  }
}
