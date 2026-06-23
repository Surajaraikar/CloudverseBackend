import { Injectable, Logger } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import {
  CostAndUsageInstance,
  CostAndUsageLineItem,
  PaginatedCostAndUsageLineItems,
} from './entities/cost-and-usage.entity'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import ProductUtils from '@utils/product.utils'
import {
  CloudProvider,
  CurrencyUnit,
  IntegrationStatus,
  Prisma,
} from '@prisma/client'
import {
  FindManyLineItemByTenantInput,
  FindManyLineItemInput,
  FindManyLineItemQuery,
  FindManyLineItemSpendAnalyticsInput,
  getSummaryFromLineItemInput,
  LineItemFilter,
  LineItemOrderBy,
  SpendAnalyticByPerspectiveInput,
} from '@modules/cost-and-usage/dto/find-many-line-item-input'
import { ScopeFilterType } from '@common/types/scope-filter'
import DateUtil from '@utils/date.util'
import { COMPARISON_UNIT } from '@common/enums/utils.enum'
import { CostAnalyticSummary } from '@modules/cloud-cost/entities/cost-analytic-summary.entity'
import { BaseCostAnalyticDetail } from '@modules/cloud-cost/entities/cost-analytic-detail.entity'
import { BigQuery } from '@google-cloud/bigquery'
import Time from '../../utils/time.utils'
import { DATE_FORMAT, DURATION } from '../../common/constants/time.constant'
import { DateRange } from '../../common/entities/date-range.entity'
import {
  COST_AND_USAGE_COLUMN_MAPPING,
  COST_AND_USAGE_TABLE_MAPPING,
} from './constants/cost-and-usage.constant'
import { ScopeOperatorEnum } from '../../common/enums/scope-operator.enum'
import { CostAndUsageLineItemColumn } from '../../common/enums/cost-and-usage-lineitem-column.enum'
import StringUtils from '../../utils/string.utils'
import { PerspectiveRulesInput } from './dto/perspective-rules-input'
import { SQLUtils } from '@utils/sql.utils'
import { PaginatedAssetCostCardView } from '@modules/cloud-cost/entities/asset-cost-card-view-by-integration.entity'
import { PaginatedCostAnalyticByIntegration } from '@modules/cloud-cost/entities/paginated-cost-analytic-by-integration.entity'
import { isEmpty } from 'lodash'
import { DataFilterType } from '../../common/types/data-filter'
import Direction = SQLUtils.Direction
import {
  HttpUtils,
  IntegrationUtils,
  PrismaUtils,
  RedisCacheUtils,
} from '@utils'
import { PaginationConstant } from '../../common/constants/pagination.constant'
import { CostAndUsageFactory } from './factory/cost-and-usage.factory'
import { ConfigureCurInput } from './dto/configure-cur.input'
import { UpdateCurConfigInput } from './dto/update-cur-config.input'
import { CurrencyService } from '@modules/currency/currency.service'
import { CUR_DISCOVERY_URL } from '@common/constants/url.constant'
import { JobScheduleService } from '@modules/job-schedule/job-schedule.service'
import { ScheduleJobType } from '@common/enums/schedule-job-types.enum'
import { PluginEnum } from '@modules/job-schedule/enums/plugin.enum'
import moment from 'moment'
import { SharedService } from '@modules/shared/shared.service'
import { SpecificProviderLineItemWhereArgs } from './dto/specific-provider-lineitem-where-args'
import { RedisCacheService } from '../redis-cache/redis-cache.service'

@Injectable()
export class CostAndUsageService {
  private readonly logger = new Logger(CostAndUsageService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly costAndUsageFactory: CostAndUsageFactory,
    private readonly jobScheduleService: JobScheduleService,
    private readonly currencyService: CurrencyService,
    private readonly sharedService: SharedService,
    private readonly redisCacheService: RedisCacheService,
  ) {}

  // add enum for  provider
  private readonly ApiType = {
    BY_ACCOUNT: 'BY_ACCOUNT',
    BY_SERVICE: 'BY_SERVICE',
  }

  /**
   *
   * @param input FindManyLineItemInput
   * @param orgId The organization id
   * @returns an object containing LineItems and pagination info
   */
  async getLineItemsByPerspectivePagination(
    input: FindManyLineItemInput | FindManyLineItemQuery,
    orgId: number,
  ): Promise<PaginatedCostAndUsageLineItems> {
    const { perspectiveId, skip, take, order } = input
    const perspectiveFilterRules: ScopeFilterType[] =
      await ProductUtils.getProductFilterRules(
        orgId,
        perspectiveId,
        this.prisma,
      )

    // Get providers from filter
    const filterProviders = ProductUtils.getProviderFromFilter(input.filter)

    // Get providers from persepective rules
    // We will get the intersection of the providers from the filter and the perspective rules
    const providers = ProductUtils.getProvider(perspectiveFilterRules).filter(
      (provider) =>
        (filterProviders.length === 0 || filterProviders.includes(provider)) &&
        COST_AND_USAGE_TABLE_MAPPING[provider],
    )

    // We will loop through the providers and build the sub query for each provider
    // Then we will union all the sub query and pagination on it
    const subQuery: string[] = []
    for (const provider of providers) {
      try {
        const where = await this.buildSpecificProviderLineItemWhere(
          orgId,
          provider,
          input,
          perspectiveFilterRules,
        )
        // TODO: Check if we need to check integration is deleted
        subQuery.push(`(
      ${this.buildSpecificProviderLineItemSelect(provider, orgId)}
      ${where}
      )`)
      } catch (error) {
        this.logger.warn(
          `Error while building the sub query for provider ${provider}, perspectiveId ${perspectiveId}`,
          error,
        )
      }
    }

    // This is the main query this will be used in the pagination
    // The main query won't include the limit and offset due to calculate the total count
    const query = `SELECT * FROM (${subQuery.join(
      ' UNION ALL ',
    )}) AS lineItems ${this.buildOrderBy(order)}`

    try {
      let lineItems = []
      // Get the line items base on the take and skip
      if (skip >= 0 && take > 0) {
        lineItems = (await this.prisma
          .connectSlaveDB()
          .$queryRawUnsafe(`${query} LIMIT ${take} OFFSET ${skip} `)) as any[]
      } else {
        lineItems = (await this.prisma
          .connectSlaveDB()
          .$queryRawUnsafe(
            `${query} LIMIT ${PaginationConstant.DEFAULT_TAKE} OFFSET ${PaginationConstant.DEFAULT_SKIP} `,
          )) as any[]
      }

      return PaginationUtils.buildRawPaginated<CostAndUsageLineItem>(
        this.prisma,
        lineItems.map((lineItem) => {
          return {
            id: lineItem.id,
            accountId: lineItem.account_id,
            resourceId: lineItem.resource_id,
            serviceName: lineItem.service_name,
            operation: lineItem.operation,
            type: lineItem.type,
            region: lineItem.region,
            usageAmount: lineItem.usage_amount,
            usageUnit: lineItem.usage_unit,
            rawCost: lineItem.raw_cost,
            netUnblendedCost: lineItem.net_unblended_cost,
            currency: lineItem.currency,
            startDate: lineItem.start_date,
            endDate: lineItem.end_date,
            provider: lineItem.provider,
          }
        }),
        query,
        skip,
        take,
      )
    } catch (error) {
      this.logger.warn(
        `Error while getting the line items for perspectiveId ${perspectiveId}`,
        error,
      )
      return {
        pageInfo: {
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
          nodeCount: 0,
        },
        nodes: [],
        totalCount: 0,
      }
    }
  }
  async getInstanceByPerspectivePagination(
    input: FindManyLineItemInput | FindManyLineItemQuery,
    orgId: number,
  ) {
    const { perspectiveId, skip, take, order } = input

    const perspectiveFilterRules: ScopeFilterType[] =
      await ProductUtils.getProductFilterRules(
        orgId,
        perspectiveId,
        this.prisma,
      )

    // Get providers from filter
    const filterProviders = ProductUtils.getProviderFromFilter(input.filter)

    // Get providers from persepective rules
    // We will get the intersection of the providers from the filter and the perspective rules
    let providers: CloudProvider[] = [
      CloudProvider.AWS,
      CloudProvider.AZURE,
      CloudProvider.GCP,
    ]
    if (perspectiveFilterRules.length > 0) {
      providers = ProductUtils.getProvider(perspectiveFilterRules).filter(
        (provider) =>
          (filterProviders.length === 0 ||
            filterProviders.includes(provider)) &&
          COST_AND_USAGE_TABLE_MAPPING[provider],
      )
    }

    // We will loop through the providers and build the sub query for each provider
    // Then we will union all the sub query and pagination on it
    const subQuery: string[] = []
    for (const provider of providers) {
      try {
        const where = await this.buildSpecificProviderLineItemWhere(
          orgId,
          provider,
          input,
          perspectiveFilterRules,
          {
            customFilterBuilder: this.instancesFilterBuilder(provider),
          },
        )
        // TODO: Check if we need to check integration is deleted
        subQuery.push(`(
      ${this.buildSpecificProviderInstanceSelect(provider, orgId)}
      ${where}
        group by account_id, resource_id, resource_name, service_name, region, ${this.selectZone(
          provider,
        )}, provider
      )`)
      } catch (error) {
        this.logger.warn(
          `Error while building the sub query for provider ${provider}, perspectiveId ${perspectiveId}`,
          error,
        )
      }
    }

    // This is the main query this will be used in the pagination
    // The main query won't include the limit and offset due to calculate the total count
    const query = `SELECT * FROM (${subQuery.join(
      ' UNION ALL ',
    )}) AS lineItems ${this.buildOrderBy(order)}`
    const cacheKey = RedisCacheUtils.buildKey(query, orgId, skip, take)
    try {
      const cachedResult = await this.redisCacheService.get(cacheKey)
      if (cachedResult) {
        return JSON.parse(cachedResult)
      }
    } catch (error) {
      this.logger.warn(
        `Error while getting the cached result for perspectiveId ${perspectiveId}`,
        error,
      )
    }
    try {
      let lineItems = []
      // Get the line items base on the take and skip
      if (skip >= 0 && take > 0) {
        lineItems = (await this.prisma
          .connectSlaveDB()
          .$queryRawUnsafe(`${query} LIMIT ${take} OFFSET ${skip} `)) as any[]
      } else {
        lineItems = (await this.prisma
          .connectSlaveDB()
          .$queryRawUnsafe(
            `${query} LIMIT ${PaginationConstant.DEFAULT_TAKE} OFFSET ${PaginationConstant.DEFAULT_SKIP} `,
          )) as any[]
      }

      const returnData =
        await PaginationUtils.buildRawPaginated<CostAndUsageInstance>(
          this.prisma,
          lineItems.map((lineItem) => {
            return {
              cloud_identity: lineItem.account_id,
              resourceId: lineItem.resource_id,
              resourceName: lineItem.resource_name,
              serviceName: lineItem.service_name,
              zone: lineItem.zone,
              region: lineItem.region,
              provider: lineItem.provider,
            }
          }),
          query,
          skip,
          take,
        )
      // Cache the result
      this.redisCacheService
        .set(cacheKey, JSON.stringify(returnData), {
          ttl: DURATION._5_MIN_S,
        })
        .catch((error) => {
          this.logger.warn(
            `Error while setting the cache for perspectiveId ${perspectiveId}`,
            error,
          )
        })

      return returnData
    } catch (error) {
      this.logger.warn(
        `Error while getting the line items for perspectiveId ${perspectiveId}`,
        error,
      )
      return {
        pageInfo: {
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
          nodeCount: 0,
        },
        nodes: [],
        totalCount: 0,
      }
    }
  }

  instancesFilterBuilder(provider: CloudProvider) {
    switch (provider) {
      case CloudProvider.AWS:
        return ` AND "line_item_product_code" = 'AmazonEC2' and "line_item_operation" = 'Hourly'`
      case CloudProvider.GCP:
        return ` AND "serviceDescription" = 'Compute Engine' and "priceUnit" = 'hour' and "resourceName" not like 'projects/%'  and "skuDescription" not like 'Commitment%'`
      case CloudProvider.AZURE:
        return ` AND "consumedService" = 'Microsoft.Compute' and "meterCategory" = 'Virtual Machines'`
      default:
        return ''
    }
  }
  /**
   *
   * @param input FindManyLineItemSpendAnalyticsInput
   * @param orgId The organization id
   * @returns an object containing LineItems and pagination info
   */
  async getLineItemsSpendAnalyticsPagination(
    input: FindManyLineItemSpendAnalyticsInput,
    orgId: number,
  ): Promise<PaginatedCostAndUsageLineItems> {
    const { provider, skip, take } = input

    try {
      const where = await this.buildSpecificProviderLineItemWhere(
        orgId,
        provider as CloudProvider,
        input,
      )
      // TODO: Check if we need to check integration is deleted
      const query = `(
      ${this.buildSpecificProviderLineItemSelect(
        provider as CloudProvider,
        orgId,
      )}
      ${where}
      )`

      const lineItems = (await this.prisma
        .connectSlaveDB()
        .$queryRawUnsafe(`${query} LIMIT ${take} OFFSET ${skip} `)) as any[]

      return PaginationUtils.buildRawPaginated<CostAndUsageLineItem>(
        this.prisma,
        lineItems.map((lineItem) => {
          return {
            id: lineItem.id,
            accountId: lineItem.account_id,
            resourceId: lineItem.resource_id,
            serviceName: lineItem.service_name,
            operation: lineItem.operation,
            type: lineItem.type,
            region: lineItem.region,
            usageAmount: lineItem.usage_amount,
            usageUnit: lineItem.usage_unit,
            rawCost: lineItem.raw_cost,
            netUnblendedCost: lineItem.net_unblended_cost,
            currency: lineItem.currency,
            startDate: lineItem.start_date,
            endDate: lineItem.end_date,
          }
        }),
        query,
        skip,
        take,
      )
    } catch (error) {
      this.logger.warn('Error while getting the line items', error)
      return {
        pageInfo: {
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
          nodeCount: 0,
        },
        nodes: [],
        totalCount: 0,
      }
    }
  }

  /**
   *
   * @param input
   * @param orgId The organization id
   * @returns an object containing LineItems and pagination info
   */
  async getLineItemsByTenantPagination(
    input: FindManyLineItemByTenantInput,
    orgId: number,
  ): Promise<PaginatedCostAndUsageLineItems> {
    const { skip, take, order } = input

    try {
      const providers = await this.prisma.integration.findMany({
        where: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        select: {
          provider: true,
        },
        distinct: ['provider'],
      })

      const subQuery: string[] = []
      for (const provider of providers) {
        try {
          const where = await this.buildSpecificProviderLineItemWhere(
            orgId,
            provider.provider as CloudProvider,
            input,
          )
          // TODO: Check if we need to check integration is deleted
          subQuery.push(`(
        ${this.buildSpecificProviderLineItemSelect(
          provider.provider as CloudProvider,
          orgId,
        )}
        ${where}
        )`)
        } catch (error) {
          this.logger.warn(
            `Error while building the sub query for provider ${provider}`,
            error,
          )
        }
      }

      const query = `SELECT * FROM (${subQuery.join(
        ' UNION ALL ',
      )}) AS lineItems ${this.buildOrderBy(order)}`

      const lineItems = (await this.prisma
        .connectSlaveDB()
        .$queryRawUnsafe(`${query} LIMIT ${take} OFFSET ${skip} `)) as any[]

      return PaginationUtils.buildRawPaginated<CostAndUsageLineItem>(
        this.prisma,
        lineItems.map((lineItem) => {
          return {
            id: lineItem.id,
            accountId: lineItem.account_id,
            resourceId: lineItem.resource_id,
            serviceName: lineItem.service_name,
            operation: lineItem.operation,
            type: lineItem.type,
            region: lineItem.region,
            usageAmount: lineItem.usage_amount,
            usageUnit: lineItem.usage_unit,
            rawCost: lineItem.raw_cost,
            netUnblendedCost: lineItem.net_unblended_cost,
            currency: lineItem.currency,
            startDate: lineItem.start_date,
            endDate: lineItem.end_date,
          }
        }),
        query,
        skip,
        take,
      )
    } catch (error) {
      this.logger.warn('Error while getting the line items', error)
      return {
        pageInfo: {
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
          nodeCount: 0,
        },
        nodes: [],
        totalCount: 0,
      }
    }
  }

  async getRawCostByPerspective(
    orgId: number,
    period: DateRange,
    perspectiveFilterRules: ScopeFilterType[],
  ): Promise<
    {
      date: string
      onDemandCostInUsd: number
      actualCostInUsd: number
      currency: string
      provider: string
    }[]
  > {
    const providers = ProductUtils.getProvider(perspectiveFilterRules)

    const subQuery: string[] = []
    for (const provider of providers) {
      try {
        const where = await this.buildSpecificProviderLineItemWhere(
          orgId,
          provider,
          {
            period,
          },
          perspectiveFilterRules,
        )
        subQuery.push(`(
        ${this.buildSpecificProviderRawCostSelect(provider, orgId)}
        ${where}
        ${ProductUtils.buildSpecificProviderRawCostCondition(provider)}
        GROUP BY currency,
        "date"
        )`)
      } catch (error) {
        this.logger.warn(
          `Error while building the sub query for provider ${provider}`,
          error,
        )
      }
    }

    const query = `SELECT * FROM (${subQuery.join(' UNION ALL ')}) as rawCost`

    const result = await this.prisma.connectSlaveDB().$queryRawUnsafe<
      {
        date: string
        onDemandCostInUsd: number
        actualCostInUsd: number
        currency: string
        provider: string
      }[]
    >(query)

    // TODO:
    // Map the result to the correct format
    // Handle try catch here
    return result
  }

  async getDistincColumnByPerspective(
    orgId: number,
    column: CostAndUsageLineItemColumn,
    period: DateRange,
    perspectiveFilterRules?: ScopeFilterType[],
    filter?: LineItemFilter,
    specificProvider?: CloudProvider,
  ): Promise<DataFilterType[]> {
    let query = ''
    let providers: CloudProvider[] = []
    if (perspectiveFilterRules.length > 0) {
      const filterProviders = ProductUtils.getProviderFromFilter(filter)

      // Get providers from persepective rules
      // We will get the intersection of the providers from the filter and the perspective rules
      providers = ProductUtils.getProvider(perspectiveFilterRules).filter(
        (provider) =>
          (filterProviders.length === 0 ||
            filterProviders.includes(provider)) &&
          COST_AND_USAGE_TABLE_MAPPING[provider],
      )
      if (specificProvider) {
        providers = [specificProvider]
      }
    } else if (specificProvider) {
      try {
        const where = await this.buildSpecificProviderLineItemWhere(
          orgId,
          specificProvider,
          {
            period,
            filter,
          },
        )
        query = `
      (SELECT
      pcau."${COST_AND_USAGE_COLUMN_MAPPING[specificProvider][column]}" as "value",
      '${specificProvider}' as "provider"
      FROM cloud_provider_driver.${COST_AND_USAGE_TABLE_MAPPING[specificProvider]} as pcau
      LEFT JOIN cloud_provider_driver.sub_org_account_mapping soam
      ON soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}
      ${where}
      AND pcau."${COST_AND_USAGE_COLUMN_MAPPING[specificProvider][column]}" IS NOT NULL
      GROUP BY pcau."${COST_AND_USAGE_COLUMN_MAPPING[specificProvider][column]}", "provider")
      `
      } catch (error) {
        this.logger.warn(
          `Error while building the sub query for provider ${specificProvider}`,
          error,
        )
      }
    } else {
      providers = Object.keys(COST_AND_USAGE_TABLE_MAPPING) as CloudProvider[]
    }

    if (providers.length > 0 && !specificProvider) {
      const subQuery: string[] = []
      for (const provider of providers) {
        try {
          const where = await this.buildSpecificProviderLineItemWhere(
            orgId,
            provider,
            {
              period,
              filter,
            },
            perspectiveFilterRules,
          )
          subQuery.push(`
        (SELECT
        pcau."${COST_AND_USAGE_COLUMN_MAPPING[provider][column]}" as "value",
        '${provider}' as "provider"
        FROM cloud_provider_driver.${COST_AND_USAGE_TABLE_MAPPING[provider]} as pcau
        LEFT JOIN cloud_provider_driver.sub_org_account_mapping soam
        ON soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}
        ${where}
        AND pcau."${COST_AND_USAGE_COLUMN_MAPPING[provider][column]}" IS NOT NULL
        GROUP BY pcau."${COST_AND_USAGE_COLUMN_MAPPING[provider][column]}", "provider"
          )`)
        } catch (error) {
          this.logger.warn(
            `Error while building the sub query for provider ${provider}`,
            error,
          )
        }
      }
      query = `SELECT * FROM (${subQuery.join(
        ' UNION ALL ',
      )}) as distinctColumn`
    } else if (specificProvider) {
      try {
        const where = await this.buildSpecificProviderLineItemWhere(
          orgId,
          specificProvider,
          {
            period,
            filter,
          },
        )
        query = `
      (SELECT
      pcau."${COST_AND_USAGE_COLUMN_MAPPING[specificProvider][column]}" as "value",
      '${specificProvider}' as "provider"
      FROM cloud_provider_driver.${COST_AND_USAGE_TABLE_MAPPING[specificProvider]} as pcau
      LEFT JOIN cloud_provider_driver.sub_org_account_mapping soam
      ON soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}
      ${where}
      AND pcau."${COST_AND_USAGE_COLUMN_MAPPING[specificProvider][column]}" IS NOT NULL
      GROUP BY pcau."${COST_AND_USAGE_COLUMN_MAPPING[specificProvider][column]}", "provider")
      `
      } catch (error) {
        this.logger.warn(
          `Error while building the sub query for provider ${specificProvider}`,
          error,
        )
      }
    }

    try {
      const result = await this.prisma.$queryRawUnsafe<
        Array<{ value: string; provider: CloudProvider }>
      >(query)
      return result.map((item) => {
        return {
          label: item.value,
          value: item.value,
          variant: {
            provider: item.provider,
          },
        }
      })
    } catch (error) {
      this.logger.warn(
        `Error while getting the line items for column ${column}`,
        error,
      )
      return []
    }
  }

  /**
   *
   * @param input SpendAnalyticByPerspectiveInput
   * @param orgId The organization id
   * @returns an object containing LineItems and pagination info
   */
  async getSpendAnalyticLineItemByService(
    input: SpendAnalyticByPerspectiveInput,
    orgId: number,
  ): Promise<PaginatedAssetCostCardView> {
    const { perspectiveId, skip, take, filter } = input || {}
    const { providers: filterProviders } = filter || {}
    let providers = []
    let perspectiveFilterRules: ScopeFilterType[] = []
    if (perspectiveId) {
      perspectiveFilterRules = await ProductUtils.getProductFilterRules(
        orgId,
        perspectiveId,
        this.prisma,
      )
    }

    if (!isEmpty(filterProviders)) {
      // We just support the provider that we have in the mapping
      providers = filterProviders.filter(
        (provider) => COST_AND_USAGE_TABLE_MAPPING[provider],
      )
    } else {
      if (perspectiveFilterRules.length > 0) {
        providers = ProductUtils.getProvider(perspectiveFilterRules)
      } else {
        const allProvidersInOrgQuery = Prisma.sql`
            select distinct provider
            from cloud_provider_driver.integration i
            where i."orgId" = ${orgId}
            and i."isDeleted" =false
          `
        const allProvidersInOrg = await this.prisma
          .connectSlaveDB()
          .$queryRaw<{ provider: CloudProvider }[]>(allProvidersInOrgQuery)
          .catch((e) => {
            this.logger.warn('Error when get all providers in org', e)
            const defaultProviders = Object.keys(
              COST_AND_USAGE_TABLE_MAPPING,
            ).map((provider) => {
              return { provider }
            })
            return defaultProviders
          })

        // filter provider support CUR
        providers = allProvidersInOrg
          .filter((x) =>
            Object.keys(COST_AND_USAGE_TABLE_MAPPING).includes(x.provider),
          )
          .map((x) => x.provider)
      }
    }

    if (providers?.length === 0) {
      this.logger.warn(
        `Error while getting the line items for perspectiveId ${perspectiveId}: Providers is empty`,
      )
      return {
        pageInfo: {
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
          nodeCount: 0,
        },
        nodes: [],
        totalCount: 0,
      }
    }

    // We will loop through the providers and build the sub query for each provider
    // Then we will union all the sub query and pagination on it
    const subQuery: string[] = []
    for (const provider of providers) {
      try {
        let query = ''
        if (perspectiveId) {
          query = await this.buildAnalyticsByPerspectiveQuery(
            orgId,
            provider,
            input,
            perspectiveFilterRules,
            this.ApiType.BY_SERVICE,
          )
        } else {
          query = await this.buildAnalyticsQuery(
            orgId,
            provider,
            input,
            this.ApiType.BY_SERVICE,
          )
        }

        subQuery.push(`(${query})`)
      } catch (error) {
        this.logger.warn(
          `Error while building the sub query for provider ${provider}, perspectiveId ${perspectiveId}`,
          error,
        )
      }
    }

    // This is the main query this will be used in the pagination
    // The main query won't include the limit and offset due to calculate the total count
    const query = `SELECT * FROM (${subQuery.join(' UNION ALL ')}) AS lineItems`

    try {
      let lineItems = []

      // if exportAll is true, we don't care to skip, take and always return all data
      if (input.exportAll) {
        lineItems = (await this.prisma.$queryRawUnsafe(`${query}`)) as any[]
      } else {
        // Get the line items base on the take and skip
        if (skip >= 0 && take > 0) {
          lineItems = (await this.prisma.$queryRawUnsafe(
            `${query} LIMIT ${take} OFFSET ${skip} `,
          )) as any[]
        } else {
          lineItems = (await this.prisma.$queryRawUnsafe(
            `${query} LIMIT ${PaginationConstant.DEFAULT_TAKE} OFFSET ${PaginationConstant.DEFAULT_SKIP} `,
          )) as any[]
        }
      }

      const lineItemFormatted = await Promise.all(
        lineItems?.map(async (lineItem) => {
          const {
            service_code,
            service_name,
            current_cost,
            previous_cost,
            provider,
            currency,
          } = lineItem

          let currentConvertedCost = current_cost
          let previousConvertedCost = previous_cost

          if (currency !== CurrencyUnit.USD) {
            currentConvertedCost = await this.currencyService.convertToUSD(
              current_cost,
              currency,
            )
            previousConvertedCost = await this.currencyService.convertToUSD(
              previous_cost,
              currency,
            )
          }

          return {
            category: service_code,
            clickable: !!COST_AND_USAGE_TABLE_MAPPING[provider],
            currencyUnit: CurrencyUnit.USD,
            currentCost: currentConvertedCost,
            definition: null,
            name: !isEmpty(service_name)
              ? StringUtils.convertSnakeToCapitalized(service_name)
              : '',
            prevCost: previousConvertedCost,
            provider: provider,
          }
        }),
      )

      if (input.exportAll) {
        return {
          pageInfo: {
            currentPage: 1,
            hasNextPage: false,
            hasPrevPage: false,
            nodeCount: lineItemFormatted.length,
          },
          nodes: lineItemFormatted,
          totalCount: lineItemFormatted.length,
        }
      }
      return PaginationUtils.buildRawPaginated<any>(
        this.prisma,
        lineItemFormatted,
        query,
        skip,
        take,
      )
    } catch (error) {
      this.logger.warn(
        `Error while getting the line items for perspectiveId ${perspectiveId}`,
        error,
      )
      return {
        pageInfo: {
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
          nodeCount: 0,
        },
        nodes: [],
        totalCount: 0,
      }
    }
  }

  /**
   *
   * @param input SpendAnalyticByPerspectiveInput
   * @param orgId The organization id
   * @returns an object containing LineItems and pagination info
   */
  async getSpendAnalyticLineItemByAccount(
    input: SpendAnalyticByPerspectiveInput,
    orgId: number,
  ): Promise<PaginatedCostAnalyticByIntegration> {
    const { perspectiveId, skip, take, filter } = input
    const { providers: filterProviders, search: filterSearch } = filter || {}
    const perspectiveFilterRules: ScopeFilterType[] =
      await ProductUtils.getProductFilterRules(
        orgId,
        perspectiveId,
        this.prisma,
      )

    let providers = []
    if (!isEmpty(filterProviders)) {
      // We just support the provider that we have in the mapping
      providers = filterProviders.filter(
        (provider) => COST_AND_USAGE_TABLE_MAPPING[provider],
      )
    } else {
      providers = ProductUtils.getProvider(perspectiveFilterRules)
    }

    let integrationIds = []
    if (!isEmpty(filterSearch)) {
      // search for the integration id base on the search name
      const result = await this.prisma.integration.findMany({
        where: {
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          isDeleted: false,
          name: {
            contains: filterSearch,
            mode: 'insensitive',
          },
        },
        select: {
          id: true,
        },
      })
      integrationIds = result.map((x) => x.id)
    }

    if (
      providers?.length === 0 ||
      (integrationIds.length === 0 && !isEmpty(filterSearch))
    ) {
      this.logger.warn(
        `Error while getting the line items for perspectiveId ${perspectiveId}: Providers is empty or integrationIds are empty`,
      )
      return {
        pageInfo: {
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
          nodeCount: 0,
        },
        nodes: [],
        totalCount: 0,
      }
    }

    // We will loop through the providers and build the sub query for each provider
    // Then we will union all the sub query and pagination on it
    const subQuery: string[] = []
    for (const provider of providers) {
      try {
        const query = await this.buildAnalyticsByPerspectiveQuery(
          orgId,
          provider,
          input,
          perspectiveFilterRules,
          this.ApiType.BY_ACCOUNT,
          integrationIds,
        )

        subQuery.push(`(${query})`)
      } catch (error) {
        this.logger.warn(
          `Error while building the sub query for provider ${provider}, perspectiveId ${perspectiveId}`,
          error,
        )
      }
    }

    // This is the main query this will be used in the pagination
    // The main query won't include the limit and offset due to calculate the total count
    const query = `SELECT * FROM (${subQuery.join(' UNION ALL ')}) AS lineItems`

    try {
      let lineItems = []

      // if exportAll is true, we don't care to skip, take and always return all data
      if (input.exportAll) {
        lineItems = (await this.prisma
          .connectSlaveDB()
          .$queryRawUnsafe(`${query}`)) as any[]
      } else {
        // Get the line items base on the take and skip
        if (skip >= 0 && take > 0) {
          lineItems = (await this.prisma
            .connectSlaveDB()
            .$queryRawUnsafe(`${query} LIMIT ${take} OFFSET ${skip} `)) as any[]
        } else {
          lineItems = (await this.prisma
            .connectSlaveDB()
            .$queryRawUnsafe(
              `${query} LIMIT ${PaginationConstant.DEFAULT_TAKE} OFFSET ${PaginationConstant.DEFAULT_SKIP} `,
            )) as any[]
        }
      }

      return PaginationUtils.buildRawPaginated<any>(
        this.prisma,
        lineItems.map(async (lineItem) => {
          const {
            integration_id,
            current_cost,
            previous_cost,
            provider,
            currency,
          } = lineItem

          const integration = await this.prisma.integration.findUnique({
            where: { id: integration_id },
            select: { name: true, cloudIdentity: true },
          })

          const { name, cloudIdentity } = integration || {}
          let currentConvertedCost = current_cost
          let previousConvertedCost = previous_cost

          if (currency !== CurrencyUnit.USD) {
            currentConvertedCost = await this.currencyService.convertToUSD(
              current_cost,
              currency,
            )
            previousConvertedCost = await this.currencyService.convertToUSD(
              previous_cost,
              currency,
            )
          }

          return {
            accountId: integration_id,
            currencyUnit: CurrencyUnit.USD,
            current: currentConvertedCost,
            diff: currentConvertedCost - previousConvertedCost,
            id: cloudIdentity,
            name,
            prev: previousConvertedCost,
            provider,
          }
        }),
        query,
        skip,
        take,
      )
    } catch (error) {
      this.logger.warn(
        `Error while getting the line items for perspectiveId ${perspectiveId}`,
        error,
      )
      return {
        pageInfo: {
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
          nodeCount: 0,
        },
        nodes: [],
        totalCount: 0,
      }
    }
  }

  async buildAnalyticsByPerspectiveQuery(
    orgId: number,
    provider: CloudProvider,
    input: SpendAnalyticByPerspectiveInput,
    perspectiveFilterRules: ScopeFilterType[],
    apiType: string = this.ApiType.BY_SERVICE,
    filterIntegrationIds?: number[],
  ): Promise<string> {
    const { period } = input

    const prevPeriod = DateUtil.getPrevDateRange(
      period,
      COMPARISON_UNIT.PREVIOUS_MONTH,
    )

    let currentSelect: SQLUtils.SelectItem[] = [
      {
        column:
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.SERVICE_NAME
          ],
        alias: 'service_name',
      },
      {
        column:
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.SERVICE_CODE
          ],
        alias: 'service_code',
      },
      {
        column: `SUM("${
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.RAW_COST
          ]
        }")`,
        alias: 'current_cost',
        isFunction: true,
      },
      {
        column:
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.CURRENCY
          ],
        alias: 'currency',
      },
    ]

    let previousSelect: SQLUtils.SelectItem[] = [
      {
        column:
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.SERVICE_NAME
          ],
        alias: 'service_name',
      },
      {
        column:
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.SERVICE_CODE
          ],
        alias: 'service_code',
      },
      {
        column: `SUM("${
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.RAW_COST
          ]
        }")`,
        alias: 'previous_cost',
        isFunction: true,
      },
      {
        column:
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.CURRENCY
          ],
        alias: 'currency',
      },
    ]
    const currentCostWhere = `${await this.buildSpecificProviderLineItemWhere(
      orgId,
      provider,
      { ...input, period },
      perspectiveFilterRules,
      {
        apiType,
        filterIntegrationIds,
      },
    )} AND "${
      COST_AND_USAGE_COLUMN_MAPPING[provider][
        CostAndUsageLineItemColumn.CURRENCY
      ]
    }" IS NOT NULL`
    let currentCostQuery = SQLUtils.dynamicSelectQuery({
      select: currentSelect,
      from: { table: COST_AND_USAGE_TABLE_MAPPING[provider], alias: 'pcau' },
      join: [
        {
          type: 'LEFT',
          table: 'sub_org_account_mapping',
          alias: 'soam',
          on: `soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}`,
        },
      ],
      where: currentCostWhere,
      groupBy: [
        {
          column: 'service_name',
        },
        {
          column: 'service_code',
        },
        {
          column: 'currency',
        },
      ],
      orderBy: [
        {
          column: 'current_cost',
          direction: Direction.DESC,
        },
      ],
    })

    const prevCostWhere = `${await this.buildSpecificProviderLineItemWhere(
      orgId,
      provider,
      { ...input, period: prevPeriod },
      perspectiveFilterRules,
      {
        apiType,
        filterIntegrationIds,
      },
    )} AND "${
      COST_AND_USAGE_COLUMN_MAPPING[provider][
        CostAndUsageLineItemColumn.CURRENCY
      ]
    }" IS NOT NULL`
    let previousCostQuery = SQLUtils.dynamicSelectQuery({
      select: previousSelect,
      from: { table: COST_AND_USAGE_TABLE_MAPPING[provider], alias: 'pcau' },
      join: [
        {
          type: 'LEFT',
          table: 'sub_org_account_mapping',
          alias: 'soam',
          on: `soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}`,
        },
      ],
      where: prevCostWhere,
      groupBy: [
        {
          column: 'service_name',
        },
        {
          column: 'service_code',
        },
        {
          column: 'currency',
        },
      ],
      orderBy: [
        {
          column: 'previous_cost',
          direction: Direction.DESC,
        },
      ],
    })

    if (apiType === this.ApiType.BY_ACCOUNT) {
      currentSelect = [
        {
          column: `pcau."${
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.INTEGRATION_ID
            ]
          }" AS "integration_id"`,
          isFunction: true,
        },
        {
          column: `SUM("${
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.RAW_COST
            ]
          }")`,
          alias: 'current_cost',
          isFunction: true,
        },
        {
          column:
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.CURRENCY
            ],
          alias: 'currency',
        },
      ]

      previousSelect = [
        {
          column: `pcau."${
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.INTEGRATION_ID
            ]
          }" AS "integration_id"`,
          isFunction: true,
        },
        {
          column: `SUM("${
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.RAW_COST
            ]
          }")`,
          alias: 'previous_cost',
          isFunction: true,
        },
        {
          column:
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.CURRENCY
            ],
          alias: 'currency',
        },
      ]

      currentCostQuery = SQLUtils.dynamicSelectQuery({
        select: currentSelect,
        from: { table: COST_AND_USAGE_TABLE_MAPPING[provider], alias: 'pcau' },
        join: [
          {
            type: 'LEFT',
            table: 'sub_org_account_mapping',
            alias: 'soam',
            on: `soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}`,
          },
        ],
        where: currentCostWhere,
        groupBy: [
          {
            column: 'integration_id',
          },
          {
            column: 'currency',
          },
        ],
        orderBy: [
          {
            column: 'current_cost',
            direction: Direction.DESC,
          },
        ],
      })
      previousCostQuery = SQLUtils.dynamicSelectQuery({
        select: previousSelect,
        from: { table: COST_AND_USAGE_TABLE_MAPPING[provider], alias: 'pcau' },
        join: [
          {
            type: 'LEFT',
            table: 'sub_org_account_mapping',
            alias: 'soam',
            on: `soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}`,
          },
        ],
        where: prevCostWhere,
        groupBy: [
          {
            column: 'integration_id',
          },
          {
            column: 'currency',
          },
        ],
        orderBy: [
          {
            column: 'previous_cost',
            direction: Direction.DESC,
          },
        ],
      })
    }

    let sql = `
    SELECT
        '${provider}' AS provider,
        COALESCE(current_data.service_name, current_data.service_code) as service_name,
        current_data.service_code,
        current_data.current_cost,
        COALESCE(previous_data.previous_cost, 0) AS previous_cost,
        current_data.currency
    FROM (${currentCostQuery}) AS current_data
    LEFT JOIN (${previousCostQuery}) AS previous_data
        ON current_data.service_name = previous_data.service_name
    ORDER BY current_data.current_cost DESC`

    if (apiType === this.ApiType.BY_ACCOUNT) {
      sql = `
    SELECT
        '${provider}' AS provider,
        current_data.integration_id,
        current_data.current_cost,
        COALESCE(previous_data.previous_cost, 0) AS previous_cost,
        current_data.currency
    FROM (${currentCostQuery}) AS current_data
    LEFT JOIN (${previousCostQuery}) AS previous_data
        ON current_data.integration_id = previous_data.integration_id
    ORDER BY current_data.current_cost DESC`
    }

    return sql
  }

  async buildAnalyticsQuery(
    orgId: number,
    provider: CloudProvider,
    input: SpendAnalyticByPerspectiveInput,
    apiType: string = this.ApiType.BY_SERVICE,
    filterIntegrationIds?: number[],
  ): Promise<string> {
    const { period } = input

    const prevPeriod = DateUtil.getPrevDateRange(
      period,
      COMPARISON_UNIT.PREVIOUS_MONTH,
    )

    let currentSelect: SQLUtils.SelectItem[] = [
      {
        column:
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.SERVICE_NAME
          ],
        alias: 'service_name',
      },
      {
        column:
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.SERVICE_CODE
          ],
        alias: 'service_code',
      },
      {
        column: `SUM("${
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.RAW_COST
          ]
        }")`,
        alias: 'current_cost',
        isFunction: true,
      },
      {
        column:
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.CURRENCY
          ],
        alias: 'currency',
      },
    ]

    let previousSelect: SQLUtils.SelectItem[] = [
      {
        column:
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.SERVICE_NAME
          ],
        alias: 'service_name',
      },
      {
        column:
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.SERVICE_CODE
          ],
        alias: 'service_code',
      },
      {
        column: `SUM("${
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.RAW_COST
          ]
        }")`,
        alias: 'previous_cost',
        isFunction: true,
      },
      {
        column:
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.CURRENCY
          ],
        alias: 'currency',
      },
    ]
    const currentCostWhere = `${await this.buildSpecificProviderLineItemWhere(
      orgId,
      provider,
      { ...input, period },
      null,
      {
        apiType,
        filterIntegrationIds,
      },
    )} AND "${
      COST_AND_USAGE_COLUMN_MAPPING[provider][
        CostAndUsageLineItemColumn.CURRENCY
      ]
    }" IS NOT NULL`
    let currentCostQuery = SQLUtils.dynamicSelectQuery({
      select: currentSelect,
      from: { table: COST_AND_USAGE_TABLE_MAPPING[provider], alias: 'pcau' },
      join: [
        {
          type: 'LEFT',
          table: 'sub_org_account_mapping',
          alias: 'soam',
          on: `soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}`,
        },
      ],
      where: currentCostWhere,
      groupBy: [
        {
          column: 'service_name',
        },
        {
          column: 'service_code',
        },
        {
          column: 'currency',
        },
      ],
    })

    const prevCostWhere = `${await this.buildSpecificProviderLineItemWhere(
      orgId,
      provider,
      { ...input, period: prevPeriod },
      null,
      {
        apiType,
        filterIntegrationIds,
      },
    )} AND "${
      COST_AND_USAGE_COLUMN_MAPPING[provider][
        CostAndUsageLineItemColumn.CURRENCY
      ]
    }" IS NOT NULL`
    let previousCostQuery = SQLUtils.dynamicSelectQuery({
      select: previousSelect,
      from: { table: COST_AND_USAGE_TABLE_MAPPING[provider], alias: 'pcau' },
      join: [
        {
          type: 'LEFT',
          table: 'sub_org_account_mapping',
          alias: 'soam',
          on: `soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}`,
        },
      ],
      where: prevCostWhere,
      groupBy: [
        {
          column: 'service_name',
        },
        {
          column: 'service_code',
        },
        {
          column: 'currency',
        },
      ],
    })

    if (apiType === this.ApiType.BY_ACCOUNT) {
      currentSelect = [
        {
          column:
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.INTEGRATION_ID
            ],
          alias: 'integration_id',
        },
        {
          column: `SUM("${
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.RAW_COST
            ]
          }")`,
          alias: 'current_cost',
          isFunction: true,
        },
        {
          column:
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.CURRENCY
            ],
          alias: 'currency',
        },
      ]

      previousSelect = [
        {
          column:
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.INTEGRATION_ID
            ],
          alias: 'integration_id',
        },
        {
          column: `SUM("${
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.RAW_COST
            ]
          }")`,
          alias: 'previous_cost',
          isFunction: true,
        },
        {
          column:
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.CURRENCY
            ],
          alias: 'currency',
        },
      ]

      currentCostQuery = SQLUtils.dynamicSelectQuery({
        select: currentSelect,
        from: { table: COST_AND_USAGE_TABLE_MAPPING[provider], alias: 'pcau' },
        join: [
          {
            type: 'LEFT',
            table: 'sub_org_account_mapping',
            alias: 'soam',
            on: `soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}`,
          },
        ],
        where: currentCostWhere,
        groupBy: [
          {
            column: 'integration_id',
          },
          {
            column: 'currency',
          },
        ],
      })
      previousCostQuery = SQLUtils.dynamicSelectQuery({
        select: previousSelect,
        from: { table: COST_AND_USAGE_TABLE_MAPPING[provider], alias: 'pcau' },
        join: [
          {
            type: 'LEFT',
            table: 'sub_org_account_mapping',
            alias: 'soam',
            on: `soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}`,
          },
        ],
        where: prevCostWhere,
        groupBy: [
          {
            column: 'integration_id',
          },
          {
            column: 'currency',
          },
        ],
      })
    }

    let sql = `
    SELECT
        '${provider}' AS provider,
        COALESCE(current_data.service_name, current_data.service_code) as service_name,
        current_data.service_code,
        current_data.current_cost,
        COALESCE(previous_data.previous_cost, 0) AS previous_cost,
        current_data.currency
    FROM (${currentCostQuery}) AS current_data
    LEFT JOIN (${previousCostQuery}) AS previous_data
        ON current_data.service_name = previous_data.service_name
    ORDER BY current_data.current_cost DESC`

    if (apiType === this.ApiType.BY_ACCOUNT) {
      sql = `
    SELECT
        '${provider}' AS provider,
        current_data.integration_id,
        current_data.current_cost,
        COALESCE(previous_data.previous_cost, 0) AS previous_cost,
        current_data.currency
    FROM (${currentCostQuery}) AS current_data
    LEFT JOIN (${previousCostQuery}) AS previous_data
        ON current_data.integration_id = previous_data.integration_id
    ORDER BY current_data.current_cost DESC`
    }

    return sql
  }

  // This function will build the where clause for the specific provider
  // base on the input and the perspective filter rules
  async buildSpecificProviderLineItemWhere(
    orgId: number,
    provider: CloudProvider,
    input: PerspectiveRulesInput,
    perspectiveFilterRules?: ScopeFilterType[],
    args?: SpecificProviderLineItemWhereArgs,
  ): Promise<string> {
    const { filter, order, period } = input
    const {
      apiType,
      ignoreOrgFilter,
      customFilterBuilder,
      filterIntegrationIds,
    } = args || {}
    const periodFilter = ProductUtils.getPeriodFilter(provider, period)
    const customFilter = await this.buildSpecificProviderCustomFilter(
      filter,
      provider,
      apiType,
      filterIntegrationIds,
    )

    const orderBy = order ? this.buildOrderBy(order) : ''
    let perspectiveFilter = 'TRUE'
    if (perspectiveFilterRules) {
      perspectiveFilter = await ProductUtils.buildCostAndUsageFilterByRules(
        provider,
        perspectiveFilterRules,
        this.prisma,
      )
    }
    const ignoreOrg = ignoreOrgFilter
      ? 'TRUE'
      : `(pcau."orgId" = ${orgId} OR soam."orgId" = ${orgId})`

    // TODO: Check if we need to check integration is deleted
    return `
      WHERE
        ${ignoreOrg}
        AND ${periodFilter}
        AND ${perspectiveFilter}
        AND ${customFilter}
        ${customFilterBuilder || 'AND TRUE'}
        ${ProductUtils.buildSpecificProviderRawCostCondition(provider)}
      ${orderBy}
      `
  }

  async getSummaryCostFromBigquery(
    orgId: number,
    currentDate: DateRange,
    prevDate: DateRange,
  ) {
    const project = process.env.GOOGLE_CUR_PROJECT
    const dataset = process.env.GOOGLE_CUR_DATASET
    const externalDB = process.env.GOOGLE_CUR_EXTERNAL_DB
    const query = `
    DECLARE CURRENT_FROM_DATE DATE DEFAULT '${Time.getDateByFormat(
      currentDate.from,
      DATE_FORMAT.DATE,
    )}';
    DECLARE CURRENT_TO_DATE DATE DEFAULT '${Time.getDateByFormat(
      currentDate.to,
      DATE_FORMAT.DATE,
    )}';
    DECLARE PREV_FROM_DATE DATE DEFAULT '${Time.getDateByFormat(
      prevDate.from,
      DATE_FORMAT.DATE,
    )}';
    DECLARE PREV_TO_DATE DATE DEFAULT '${Time.getDateByFormat(
      prevDate.to,
      DATE_FORMAT.DATE,
    )}';
    DECLARE ORG_ID DEFAULT ${orgId};

    WITH current_cost AS (
        SELECT
            'AWS' AS provider,
            aws.line_item_currency_code AS currency,
            SUM(aws.line_item_unblended_cost) AS raw_cost,
            'current' AS period
        FROM \`${project}.${dataset}.cloud_provider_driver_aws_cost_and_usage\` AS aws
        WHERE
            aws.\`orgId\` = ORG_ID
            AND LOWER(aws.line_item_line_item_type) != 'tax'
            AND DATE(line_item_usage_start_date) <= CURRENT_TO_DATE
            AND DATE(line_item_usage_start_date) >= CURRENT_FROM_DATE
        GROUP BY currency, provider
        UNION ALL
        SELECT
            'AZURE' AS provider,
            'USD' AS currency,
            SUM(azure.\`costInBillingCurrency\` / er.exchange_rate) AS raw_cost,
            'current' AS period
        FROM \`${project}.${dataset}.cloud_provider_driver_azure_cost_and_usage\` AS azure
        LEFT JOIN \`${project}.cvprod.exchange_rate\` AS er
        ON DATE(er.date) = DATE(azure.date) AND er.currency_code = azure.billingCurrencyCode
        WHERE azure.\`orgId\` = ORG_ID
          AND DATE(azure.\`date\`) <= CURRENT_TO_DATE
          AND DATE(azure.\`date\`) >= CURRENT_FROM_DATE
          AND LOWER(azure.chargeType) != 'tax'
        GROUP BY currency, provider
        UNION ALL
        SELECT
            'GCP' AS provider,
            'USD' AS currency,
            SUM(gcp.cost/gcp.currencyConversionRate) AS raw_cost,
            'current' AS period
        FROM \`${project}.${dataset}.cloud_provider_driver_gcp_cost_and_usage\` AS gcp
        WHERE gcp.\`orgId\` = ORG_ID
          AND DATE(gcp.\`usageStartTime\`) <= CURRENT_TO_DATE
          AND DATE(gcp.\`usageStartTime\`) >= CURRENT_FROM_DATE
        GROUP BY currency, provider
    ),
    previous_cost AS (
        SELECT
            'AWS' AS provider,
            aws.line_item_currency_code AS currency,
            SUM(aws.line_item_unblended_cost) AS raw_cost,
            'previous' AS period
        FROM \`${project}.${dataset}.cloud_provider_driver_aws_cost_and_usage\` AS aws
        WHERE
            aws.\`orgId\` = ORG_ID
            AND LOWER(aws.line_item_line_item_type) != 'tax'
            AND DATE(line_item_usage_start_date) <= PREV_TO_DATE
            AND DATE(line_item_usage_start_date) >= PREV_FROM_DATE
        GROUP BY currency, provider
        UNION ALL
        SELECT
            'AZURE' AS provider,
            'USD' AS currency,
            SUM(azure.\`costInBillingCurrency\` / er.exchange_rate) AS raw_cost,
            'previous' AS period
        FROM \`${project}.${dataset}.cloud_provider_driver_azure_cost_and_usage\` AS azure
        LEFT JOIN \`${project}.cvprod.exchange_rate\` AS er
        ON DATE(er.date) = DATE(azure.date) AND er.currency_code = azure.billingCurrencyCode
        WHERE azure.\`orgId\` = ORG_ID
          AND DATE(azure.\`date\`) <= PREV_TO_DATE
          AND DATE(azure.\`date\`) >= PREV_FROM_DATE
          AND LOWER(azure.chargeType) != 'tax'
        GROUP BY currency, provider
        UNION ALL
        SELECT
            'GCP' AS provider,
            'USD' AS currency,
            SUM(gcp.cost/gcp.currencyConversionRate) AS raw_cost,
            'previous' AS period
        FROM \`${project}.${dataset}.cloud_provider_driver_gcp_cost_and_usage\` AS gcp
        WHERE gcp.\`orgId\` = ORG_ID
          AND DATE(gcp.\`usageStartTime\`) <= PREV_TO_DATE
          AND DATE(gcp.\`usageStartTime\`) >= PREV_FROM_DATE
          AND LOWER(gcp.transactionType) != 'tax'
        GROUP BY currency, provider
    )
    SELECT * FROM current_cost
    UNION ALL
    SELECT * FROM previous_cost;`

    const bigQueryClient = new BigQuery({
      projectId: project,
    })
    const res = await bigQueryClient.query(query)
    const queryResults = (res.length && res[0]) || []
    const current = new Map<string, BaseCostAnalyticDetail>()
    const prev = new Map<string, BaseCostAnalyticDetail>()
    queryResults.forEach((result) => {
      const { provider, currency, raw_cost, period } = result
      if (period === 'current') {
        current[`${provider}-${currency}`] = {
          provider,
          currencyUnit: currency,
          value: raw_cost || 0,
        }
      } else {
        prev[`${provider}-${currency}`] = {
          provider,
          currencyUnit: currency,
          value: raw_cost || 0,
        }
      }
    })
    return { current: Object.values(current), prev: Object.values(prev) }
  }

  async getSummaryCostFromPostgres(
    orgId: number,
    currentDate: DateRange,
    prevDate: DateRange,
  ) {
    const currentFromDate = Time.getDateByFormat(
      currentDate.from,
      DATE_FORMAT.DATE,
    )
    const currentToDate = Time.getDateByFormat(currentDate.to, DATE_FORMAT.DATE)
    const prevFromDate = Time.getDateByFormat(prevDate.from, DATE_FORMAT.DATE)
    const prevToDate = Time.getDateByFormat(prevDate.to, DATE_FORMAT.DATE)

    const query = `
    WITH current_cost AS (
        SELECT
            provider,
            currency,
            SUM(daily_cost) AS raw_cost,
            'current' AS period
        FROM cloud_provider_driver.daily_cost_summary
        WHERE
            "orgId" = $1
            AND usage_date <= $2::DATE
            AND usage_date >= $3::DATE
        GROUP BY provider, currency
    ),
    previous_cost AS (
        SELECT
            provider,
            currency,
            SUM(daily_cost) AS raw_cost,
            'previous' AS period
        FROM cloud_provider_driver.daily_cost_summary
        WHERE
            "orgId" = $1
            AND usage_date <= $4::DATE
            AND usage_date >= $5::DATE
        GROUP BY provider, currency
    )
    SELECT * FROM current_cost
    UNION ALL
    SELECT * FROM previous_cost;`

    const queryResults = (await this.prisma.$queryRawUnsafe(
      query,
      orgId,
      currentToDate,
      currentFromDate,
      prevToDate,
      prevFromDate,
    )) as any[]

    const current = new Map<string, BaseCostAnalyticDetail>()
    const prev = new Map<string, BaseCostAnalyticDetail>()
    queryResults.forEach((result) => {
      const { provider, currency, raw_cost, period } = result
      if (period === 'current') {
        current[`${provider}-${currency}`] = {
          provider,
          currencyUnit: currency,
          value: raw_cost || 0,
        }
      } else {
        prev[`${provider}-${currency}`] = {
          provider,
          currencyUnit: currency,
          value: raw_cost || 0,
        }
      }
    })
    return { current: Object.values(current), prev: Object.values(prev) }
  }

  async getCostAndUsageData(orgId: number, startDate: Date, endDate: Date) {
    // Define each query as a separate Promise
    const awsQuery = this.prisma.$queryRaw<BaseCostAnalyticDetail[]>`
    SELECT 'AWS' AS "provider",
           "line_item_currency_code" AS "currencyUnit",
           SUM("line_item_unblended_cost") AS "value"
    FROM cloud_provider_driver."aws_cost_and_usage"
    WHERE "line_item_usage_start_date" >= ${startDate}
      AND "line_item_usage_start_date" < ${endDate}
      AND "orgId" = ${orgId}
    GROUP BY "provider", "currencyUnit"
    ORDER BY "value" DESC;
  `

    const azureQuery = this.prisma.$queryRaw<BaseCostAnalyticDetail[]>`
    SELECT 'AZURE' AS "provider",
           "billingCurrencyCode" AS "currencyUnit",
           SUM("costInBillingCurrency") AS "value"
    FROM cloud_provider_driver."azure_cost_and_usage"
    WHERE "billingPeriodStartDate" >= ${startDate}
      AND "billingPeriodStartDate" < ${endDate}
      AND "orgId" = ${orgId}
    GROUP BY "provider", "currencyUnit"
    ORDER BY "value" DESC;
  `

    const gcpQuery = this.prisma.$queryRaw<BaseCostAnalyticDetail[]>`
    SELECT 'GCP' AS "provider",
           "currency" AS "currencyUnit",
           SUM("cost") AS "value"
    FROM cloud_provider_driver."gcp_cost_and_usage"
    WHERE "usageStartTime" >= ${startDate}
      AND "usageStartTime" < ${endDate}
      AND "orgId" = ${orgId}
    GROUP BY "provider", "currencyUnit"
    ORDER BY "value" DESC;
  `

    // Run all queries concurrently with Promise.all
    const [awsResults, azureResults, gcpResults] = await Promise.all([
      awsQuery,
      azureQuery,
      gcpQuery,
    ])

    // Combine the results from all queries
    const combinedResults: BaseCostAnalyticDetail[] = [
      ...awsResults,
      ...azureResults,
      ...gcpResults,
    ]
    return combinedResults
  }

  /**
   *
   * @param input getSummaryFromLineItemInput
   * @param orgId The organization id
   * @returns an object containing
   */

  async getSummaryFromLineItem(
    input: getSummaryFromLineItemInput,
    orgId: number,
  ): Promise<CostAnalyticSummary> {
    const { period } = input

    const prevPeriod = DateUtil.getPrevDateRange(
      period,
      COMPARISON_UNIT.PREVIOUS_MONTH,
    )
    // const res = await this.getSummaryCostFromBigquery(orgId, period, prevPeriod)
    const res = await this.getSummaryCostFromPostgres(orgId, period, prevPeriod)
    return {
      current: res.current,
      prev: res.prev,
      prevPeriod,
    }
  }

  async buildLineItemPaginated(model, nodes, query) {
    const res = await PaginationUtils.buildPaginated<CostAndUsageLineItem>(
      model,
      nodes,
      query,
    )
    return res
  }

  // This function will build the select for the specific provider
  buildSpecificProviderLineItemSelect(
    provider: CloudProvider,
    orgId: number,
  ): string {
    return `
      SELECT ${
        COST_AND_USAGE_COLUMN_MAPPING[provider][CostAndUsageLineItemColumn.ID]
          ? `pcau."${
              COST_AND_USAGE_COLUMN_MAPPING[provider][
                CostAndUsageLineItemColumn.ID
              ]
            }"`
          : `'--'`
      }::TEXT AS id
      ,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.ACCOUNT_ID
        ]
      }" AS account_id,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.RESOURCE_ID
        ]
      }" AS resource_id,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.SERVICE_NAME
        ]
      }" AS service_name,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.OPERATION
        ]
      }" AS operation,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][CostAndUsageLineItemColumn.TYPE]
      }" AS type,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.REGION
        ]
      }" AS region,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.USAGE_AMOUNT
        ]
      }" AS usage_amount,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.USAGE_UNIT
        ]
      }" AS usage_unit,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.RAW_COST
        ]
      }" AS raw_cost,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.NET_UNBLENDED_COST
        ]
      }" AS net_unblended_cost,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.CURRENCY
        ]
      }" AS currency,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.START_DATE
        ]
      }" AS start_date,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.END_DATE
        ]
      }" AS end_date,
      '${provider}' AS provider
      FROM cloud_provider_driver.${COST_AND_USAGE_TABLE_MAPPING[provider]} pcau
      LEFT JOIN cloud_provider_driver.sub_org_account_mapping soam
        ON soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}
    `
  }
  selectResourceName(provider: CloudProvider): string {
    switch (provider) {
      case CloudProvider.AWS:
        return `"resource_tags"->>'Name'`
      case CloudProvider.GCP:
        return `"resourceName"`
      case CloudProvider.AZURE:
        return `"resourceName"`
      default:
        return `'--'`
    }
  }
  selectZone(provider: CloudProvider): string {
    switch (provider) {
      case CloudProvider.AWS:
        return `"line_item_availability_zone"`
      case CloudProvider.GCP:
        return `(regexp_match("globalResourceName", '/zones/([^/]+)/'))[1]`
      case CloudProvider.AZURE:
        return `"resourceLocation"`
      default:
        return `'--'`
    }
  }
  buildSpecificProviderInstanceSelect(
    provider: CloudProvider,
    orgId: number,
  ): string {
    return `
      SELECT
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.ACCOUNT_ID
        ]
      }" AS account_id,
      ${this.selectResourceName(provider)} AS resource_name,
      ${this.selectZone(provider)} AS zone,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.RESOURCE_ID
        ]
      }" AS resource_id,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.SERVICE_NAME
        ]
      }" AS service_name,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.REGION
        ]
      }" AS region,
      '${provider}' AS provider
      FROM cloud_provider_driver.${COST_AND_USAGE_TABLE_MAPPING[provider]} pcau
      LEFT JOIN cloud_provider_driver.sub_org_account_mapping soam
        ON soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}
    `
  }

  buildSpecificProviderRawCostSelect(
    provider: CloudProvider,
    orgId: number,
  ): string {
    // return Raw Query Unsafe only
    let dateQuery = ''
    if (provider === CloudProvider.AWS) {
      // in AWS console, if the line_item_usage_start_date is < billing_period_start_date,
      // then it will be in the first day of that billing month
      dateQuery = `
      CASE
        WHEN pcau.line_item_usage_start_date < pcau.bill_billing_period_start_date
        THEN DATE(pcau.bill_billing_period_start_date)
        ELSE DATE_TRUNC('day', pcau.line_item_usage_start_date)
      END AS "date"`
    } else {
      dateQuery = `
      date_trunc('day',"${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.START_DATE
        ]
      }") AS "date"`
    }
    return `SELECT
      SUM ("${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.RAW_COST
        ]
      }") AS "onDemandCostInUsd",
      SUM ("${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.NET_UNBLENDED_COST
        ]
      }") AS "actualCostInUsd",
      "${
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.CURRENCY
        ]
      }" AS "currency",
      ${dateQuery},
      '${provider}' AS "provider"
      FROM cloud_provider_driver.${COST_AND_USAGE_TABLE_MAPPING[provider]} pcau
        LEFT JOIN cloud_provider_driver.sub_org_account_mapping soam
          ON soam."integrationId" = pcau."integrationId" AND soam."orgId" = ${orgId}
    `
  }

  buildSpecificProviderRawCostCondition(provider: CloudProvider): string {
    switch (provider) {
      case CloudProvider.AWS:
        return `AND "bill_billing_entity" = 'AWS' AND "line_item_line_item_type" != 'Tax'`
      case CloudProvider.GCP:
        return `AND "costType" != 'tax'`
      default:
        return ''
    }
  }

  buildOrderBy(order?: LineItemOrderBy): string {
    if (!order) {
      return ''
    }
    const objectKeyOrder = Object.keys(order)

    if (!objectKeyOrder.length) {
      return 'ORDER BY start_date DESC'
    }
    // TODO: Check if we need to support multiple order by
    // Multiple order by is very slow
    const orderBy = objectKeyOrder.map((key) => {
      return `${StringUtils.convertCamelToSnakeCase(key)} ${order[key]}`
    })

    return `ORDER BY ${orderBy.join(', ')}`
  }

  async buildSpecificProviderCustomFilter(
    filter: LineItemFilter,
    provider: CloudProvider,
    apiType?: string,
    filterIntegrationIds?: number[],
  ): Promise<string> {
    let customFilter = 'TRUE'

    // If no filter is provided, return TRUE
    // Since our conditions is always AND, we can return TRUE
    if (!filter || !Object.keys(filter).length) {
      return customFilter
    }

    // If filter is provided, build the filter
    if (filter.currency) {
      customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.CURRENCY
        ],
        ScopeOperatorEnum.IS_IN,
        filter.currency,
      )}`
    }
    if (filter.type) {
      customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.TYPE
        ],
        ScopeOperatorEnum.IS_IN,
        filter.type,
      )}`
    }
    if (filter.operation) {
      customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.OPERATION
        ],
        ScopeOperatorEnum.IS_IN,
        filter.operation,
      )}`
    }
    if (filter.category) {
      customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.SERVICE_CODE
        ],
        ScopeOperatorEnum.IS_IN,
        filter.category,
      )}`
    }
    if (filter.accountIds) {
      customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.INTEGRATION_ID
        ],
        ScopeOperatorEnum.IS_IN,
        filter.accountIds,
        false,
        true,
      )}`
    }
    if (filter.region) {
      customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.REGION
        ],
        ScopeOperatorEnum.IS_IN,
        filter.region,
      )}`
    }
    if (filter.tags) {
      try {
        const tags = await this.prisma.tag.findMany({
          where: {
            id: {
              in: filter.tags,
            },
          },
          select: {
            key: true,
            value: true,
          },
        })

        const tagQuery = tags.map((tag) => {
          return `${
            COST_AND_USAGE_COLUMN_MAPPING[provider][
              CostAndUsageLineItemColumn.TAGS
            ]
          } ->> '${tag.key}' = '${tag.value}'`
        })
        customFilter += ` AND (${tagQuery.join(' OR ')})`
      } catch (e) {
        this.logger.warn(`Failed to generate raw tag filter line items: ${e}`)
      }
    }
    if (filter.search) {
      if (apiType === this.ApiType.BY_ACCOUNT) {
        customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
          ],
          ScopeOperatorEnum.IS_IN,
          filterIntegrationIds,
          false,
          true,
        )}`
      } else {
        customFilter += `
        AND ("${
          COST_AND_USAGE_COLUMN_MAPPING[provider][
            CostAndUsageLineItemColumn.REGION
          ]
        }" ILIKE '%${filter.search}%'
       OR "${
         COST_AND_USAGE_COLUMN_MAPPING[provider][
           CostAndUsageLineItemColumn.SERVICE_NAME
         ]
       }" ILIKE '%${filter.search}%'
       OR "${
         COST_AND_USAGE_COLUMN_MAPPING[provider][
           CostAndUsageLineItemColumn.RESOURCE_ID
         ]
       }" ILIKE '%${filter.search}%'
       OR "${
         COST_AND_USAGE_COLUMN_MAPPING[provider][
           CostAndUsageLineItemColumn.ACCOUNT_ID
         ]
       }" ILIKE '%${filter.search}%')
       `
      }
    }

    return customFilter
  }

  async syncLineItemRegionFilter(
    queryOrgId?: number,
    integrationIds?: number[],
    period?: DateRange,
  ): Promise<void> {
    const integrations = await this.prisma.integration.groupBy({
      by: ['provider', 'orgId'],
      where: {
        orgId: queryOrgId ? queryOrgId : undefined,
        id: !integrationIds?.length ? { in: integrationIds } : undefined,
        isDeleted: false,
      },
    })
    for (const integration of integrations) {
      const { provider, orgId } = integration
      // Skip syncing region if provider still not supported
      const constAndUsageProviderService =
        this.costAndUsageFactory.getCostAndUsageService(provider)
      if (
        !COST_AND_USAGE_TABLE_MAPPING[provider] ||
        !constAndUsageProviderService
      ) {
        continue
      }
      await constAndUsageProviderService.syncRegions(
        orgId,
        integrationIds,
        period,
      )
    }
  }

  async syncLineItemServiceCost(
    queryOrgId?: number,
    integrationIds?: number[],
    period?: DateRange,
  ): Promise<void> {
    const integrations = await this.prisma.integration.groupBy({
      by: ['provider', 'orgId'],
      where: {
        orgId: queryOrgId ? queryOrgId : undefined,
        id: integrationIds?.length ? { in: integrationIds } : undefined,
        isDeleted: false,
      },
    })

    Logger.log(
      `handle syncLineItemServiceCost integrations length = ${integrations?.length}`,
    )

    for (const integration of integrations) {
      const { provider, orgId } = integration
      // Skip syncing region if provider still not supported
      const constAndUsageProviderService =
        this.costAndUsageFactory.getCostAndUsageService(provider)
      if (
        !COST_AND_USAGE_TABLE_MAPPING[provider] ||
        !constAndUsageProviderService
      ) {
        continue
      }
      await constAndUsageProviderService.syncCostServices(
        orgId,
        integrationIds,
        period,
      )
    }
  }

  async syncLineItemServiceFilter(
    queryOrgId?: number,
    integrationIds?: number[],
    period?: DateRange,
  ): Promise<void> {
    const integrations = await this.prisma.integration.groupBy({
      by: ['provider', 'orgId'],
      where: {
        orgId: queryOrgId ? queryOrgId : undefined,
        id: !integrationIds?.length ? { in: integrationIds } : undefined,
        isDeleted: false,
      },
    })
    for (const integration of integrations) {
      const { provider, orgId } = integration
      const constAndUsageProviderService =
        this.costAndUsageFactory.getCostAndUsageService(provider)
      // Skip syncing region if provider still not supported
      if (
        !COST_AND_USAGE_TABLE_MAPPING[provider] ||
        !constAndUsageProviderService
      ) {
        continue
      }
      await constAndUsageProviderService.syncServices(
        orgId,
        integrationIds,
        period,
      )
    }
  }

  async syncLineItemTagsFilter(
    queryOrgId?: number,
    integrationIds?: number[],
    period?: DateRange,
  ): Promise<void> {
    const integrations = await this.prisma.integration.groupBy({
      by: ['provider', 'orgId'],
      where: {
        orgId: queryOrgId ? queryOrgId : undefined,
        id: !integrationIds?.length ? { in: integrationIds } : undefined,
        isDeleted: false,
      },
    })
    for (const integration of integrations) {
      const { provider, orgId } = integration
      const constAndUsageProviderService =
        this.costAndUsageFactory.getCostAndUsageService(provider)
      // Skip syncing region if provider still not supported
      if (
        !COST_AND_USAGE_TABLE_MAPPING[provider] ||
        !constAndUsageProviderService
      ) {
        continue
      }
      await constAndUsageProviderService.syncTags(orgId, integrationIds, period)
    }
  }

  async syncLineItemResourceGroupFilter(
    queryOrgId: number,
    integrationIds?: number[],
    period?: DateRange,
  ): Promise<void> {
    const integrations = await this.prisma.integration.groupBy({
      by: ['provider', 'orgId'],
      where: {
        orgId: queryOrgId ? queryOrgId : undefined,
        id: !integrationIds?.length ? { in: integrationIds } : undefined,
        isDeleted: false,
      },
    })
    for (const integration of integrations) {
      const { provider, orgId } = integration
      const constAndUsageProviderService =
        this.costAndUsageFactory.getCostAndUsageService(provider)
      // Skip syncing region if provider still not supported
      if (
        COST_AND_USAGE_TABLE_MAPPING[provider] &&
        COST_AND_USAGE_COLUMN_MAPPING[provider][
          CostAndUsageLineItemColumn.RESOURCE_GROUP
        ] !== '' &&
        constAndUsageProviderService
      ) {
        await constAndUsageProviderService.syncResourceGroups(
          orgId,
          integrationIds,
          period,
        )
      }
    }
  }

  getCurConfigUrl(provider: CloudProvider) {
    const costAndUsageService =
      this.costAndUsageFactory.getCostAndUsageService(provider)
    const url = costAndUsageService.getCurConfigUrl()

    return url
  }

  async checkConnectionToCur(
    integrationId: number,
    provider: CloudProvider,
    orgId: number,
  ) {
    const costAndUsageService =
      this.costAndUsageFactory.getCostAndUsageService(provider)

    const result = await costAndUsageService.checkConnectionToCur(integrationId)

    const rawTiming = {
      hours: [1],
      minutes: [0],
    }

    const timingFormatted = JobScheduleService.formatScheduleTiming(rawTiming)

    const { isSuccess } = result

    this.prisma.integration
      .update({
        where: {
          id: integrationId,
        },
        data: {
          status: isSuccess
            ? IntegrationStatus.ACTIVE
            : IntegrationStatus.CUR_ERROR,
          message: isSuccess
            ? ''
            : 'Error with CUR setup or report delivery. Please check S3 permissions, cost allocation settings, and report configuration.',
        },
      })
      .then(() => this.sharedService.clearIntegrationsCache(orgId))

    if (!isSuccess) {
      return result
    }

    const existingCurJobs = await this.jobScheduleService.findAllScheduleJob(
      orgId,
      {
        integrationId,
      },
      false,
      [ScheduleJobType.CUR],
    )

    if (existingCurJobs.length > 0) {
      return result
    }

    const customPeriod: { start: Date; end: Date } = {
      start: moment.utc().startOf('month').subtract(3, 'month').toDate(),
      end: moment.utc().startOf('day').toDate(),
    }

    const syncPeriod: DateRange = {
      from: customPeriod.start,
      to: customPeriod.end,
    }

    await HttpUtils.postJson(
      CUR_DISCOVERY_URL,
      {
        synced_period: 'CUSTOM',
        tenant_id: orgId,
        integrationId,
        custom_period: customPeriod,
      },
      {},
    )

    const syncCurDataPromises: Promise<any>[] = [
      this.syncLineItemServiceFilter(orgId, [integrationId], syncPeriod),
      this.syncLineItemRegionFilter(orgId, [integrationId], syncPeriod),
      this.syncLineItemTagsFilter(orgId, [integrationId], syncPeriod),
      this.syncLineItemResourceGroupFilter(orgId, [integrationId], syncPeriod),
    ]

    await Promise.allSettled(syncCurDataPromises)

    this.jobScheduleService.create({
      categoryCronicle: process.env.SCHEDULER_JOB_CATEGORY,
      name: `[${orgId}] daily pull CUR`,
      description: 'This is scheduled CUR job.',
      objectId: String(integrationId),
      jobType: ScheduleJobType.CUR,
      jobData: {
        createdBy: 'SYSTEM',
        rawTiming,
        orgName: String(orgId),
        orgId,
        method: 'POST',
        url: CUR_DISCOVERY_URL,
        headers: 'User-Agent: Cronicle/1.0',
        data: JSON.stringify({
          tenant_id: orgId,
          integrationId,
        }),
      },
      plugin: PluginEnum.HTTP_REQUEST,
      timezone: 'UTC',
      timing: timingFormatted,
    })

    return result
  }

  async configureCur(input: ConfigureCurInput) {
    const costAndUsageService = this.costAndUsageFactory.getCostAndUsageService(
      input.provider,
    )

    return costAndUsageService.configureCur(input)
  }

  async updateCurConfig(input: UpdateCurConfigInput) {
    const costAndUsageService = this.costAndUsageFactory.getCostAndUsageService(
      input.provider,
    )

    return costAndUsageService.updateCurConfig(input)
  }

  async getCurConfigDetailById(integrationId: number) {
    const integration = await this.prisma.integration.findUnique({
      where: {
        id: integrationId,
      },
      select: {
        provider: true,
      },
    })
    const costAndUsageService = this.costAndUsageFactory.getCostAndUsageService(
      integration.provider,
    )

    return costAndUsageService.getCurConfigDetailById(integrationId)
  }
}
