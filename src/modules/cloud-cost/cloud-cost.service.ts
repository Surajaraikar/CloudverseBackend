import moment from 'moment'
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common'
import {
  CostDaily,
  CostMonthly,
  CostQuarterly,
  CostWeekly,
  CurrencyUnit,
  Integration,
  IntegrationStatus,
  IntegrationType,
  Prisma,
  RecommendationState,
  ReportGranularityType,
  StatisticalTypeEnum,
} from '@prisma/client'
import get from 'lodash/get'
import chunk from 'lodash/chunk'
import isEmpty from 'lodash/isEmpty'
import cloneDeep from 'lodash/cloneDeep'
import groupBy from 'lodash/groupBy'
import orderBy from 'lodash/orderBy'

import { AwsUtils, RedisCacheUtils, StringUtils } from '@utils'

import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { FindManyCostWeeklyArgs } from '@generated/prisma-nestjs-graphql/cost-weekly/find-many-cost-weekly.args'
import { FindManyCostMonthlyArgs } from '@generated/prisma-nestjs-graphql/cost-monthly/find-many-cost-monthly.args'
import { FindManyCostQuarterlyArgs } from '@generated/prisma-nestjs-graphql/cost-quarterly/find-many-cost-quarterly.args'
import { FindManyCostDailyArgs } from '@generated/prisma-nestjs-graphql/cost-daily/find-many-cost-daily.args'
import { FindFirstCostDailyArgs } from '@generated/prisma-nestjs-graphql/cost-daily/find-first-cost-daily.args'
import { AggregateCostRangeTimeOutput } from './dto/aggregate-cost-range-time.output'
import { AggregateCostRangeTimeDto } from './dto/aggregate-cost-range-time.dto'
import { ArrayUtils, PrismaUtils, Time } from '../../utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudCostInterface } from '@common/interfaces/cloud-cost.interface'
import { PrismaService } from '../prisma/prisma.service'
import { JobInfoService } from '../job-info/job-info.service'
import { CostRouting } from './factories/cost-routing.factory'
import { DateRange } from '@common/entities/date-range.entity'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { CostTypesEnum } from '@common/enums/cost-types.enum'
import { JobOutput } from '@common/dtos/job.ouput'
import { InfoMessage } from '@common/constants/info-message.constant'
import { CostCurrentMonthByProviderInput } from './dto/cost-current-month-by-provider.input'
import {
  CostGranularityEnum,
  CostGroupByEnum,
} from '@common/enums/cost-groupby.enum'
import { FindManyCloudResourcesDto } from '../cloud-resources/dto/find-many-cloud-resources.dto'
import { CostOvertimeModel } from './cost-monthly/dto/cost-overtime.model'
import { CostQueryDto } from '../cloud-resources/dto/cost-query.dto'
import { TotalCostModel } from './entities/total-cost.model'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import { JobSyncBase } from '@modules/base/job-sync.base'
import { logger } from 'elastic-apm-node'
import { SecurityService } from '@modules/security/security.service'
import { CostCommonService } from './cost-common/cost-common.service'
import AwsCostDailyByTagTransform from '@common/transforms/aws/cost-daily-by-tag.transform'
import { PotentialSavingRangeTimeOutput } from './dto/potential-saving-range-time.output'
import { PotentialSavingRangeTimeInput } from './dto/potential-saving-range-time.input'
import { TotalCostRangeTimeInput } from './dto/total-cost-range-time.input'
import {
  DEFAULT_THIRTY_DAYS,
  DEFAULT_THREE_MONTHS,
  DEFAULT_TWELVE_MONTHS,
} from '@common/constants/timer.constant'
import { MOST_FAVORITE_RESOURCE_TYPE_MAP_LABEL } from '@common/constants/resource-type.constant'

import { TotalCostRangeTimeOutput } from './dto/total-cost-range-time.output'
import { PotentialSavingCurrentMonthByProviderInput } from './dto/potential-saving-current-month-by-provider.input'
import { PotentialSavingCurrentMonthByProviderOutput } from './dto/potential-saving-current-month-by-provider.output'
import { AwsCostDailyByTagApiService } from './cost-common/aws/aws-by-tag.service'
import { AwsCostDaily14DaysApiService } from './cost-common/aws/aws-14-days.service'
import AwsCostDaily14DaysTransform from '@common/transforms/aws/cost-daily-14-days.transform'
import { CostBillingService } from './cost-billing/cost-billing.service'
import { CostPredictionService } from '../cost-prediction/cost-prediction.service'
import {
  ForecastCostInput,
  ForecastCostOutput,
} from '@modules/cloud-cost/base/dto/forecast-cost.input'
import { AnnualPotentialSavingByProviderInput } from './dto/annual-potential-saving-by-provider.input'
import { AnnualPotentialSavingByProviderOutput } from './dto/annual-potential-saving-by-provider.output'
import { CostLevelEnum } from '@common/enums/cost-level.enum'
import { CostAnalyticSummaryInput } from './dto/cost-analytic-summary.dto'
import { CostAnalyticSummary } from './entities/cost-analytic-summary.entity'
import { BaseCostAnalyticDetail } from './entities/cost-analytic-detail.entity'
import { CostAnalyticByIntegration } from './entities/cost-analytic-by-integration.entity'
import { CostAnalyticByIntegrationInput } from './dto/cost-analytic-by-integration.dto'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { SpendByPeriodDto } from '@modules/product-mapping/entities/product-spend-over-time.entity'
import { CostAnalyticOvertimeInput } from './dto/cost-analytic-overtime.dto'
import { ProductReportFrequency } from '@modules/product-mapping/dto/product-report.dto'
import { CostAnalyticOvertime } from './entities/cost-analytic-overtime.entity'
import { PaginatedCostAnalyticByIntegration } from './entities/paginated-cost-analytic-by-integration.entity'
import { AssetCostCardViewByIntegrationInput } from './dto/asset-cost-card-view-by-integration.dto'
import { CostSummaryByIntegrationType } from './entities/cost-summary-by-integration.entity'
import { AssetSummaryByIntegrationType } from './entities/asset-summary-by-integration.entity'
import { AssetCostCardViewByIntegration } from './entities/asset-cost-card-view-by-integration.entity'
import { AssetCostOvertimeByIntegration } from './entities/asset-cost-overtime-by-integration.entity'
import { AssetCostOvertimeByIntegrationInput } from './dto/asset-cost-overtime-by-integration.dto'
import { CostAnalyticCategoryEnum } from '@common/enums/cost-analytic-category.enum'
import { AssetCostByIntegration } from './entities/asset-cost-by-integration.entity'
import { DATE_FORMAT, DURATION } from '@common/constants/time.constant'
import { AnalyticAssetListByAccountInput } from './dto/analytic-asset-list-by-account'
import {
  AnalyticAssetListByAccount,
  PaginatedAnalyticAssetListByAccount,
} from './entities/paginated-analytic-asset-list-by-account.entity'
import { SharedService } from '@modules/shared/shared.service'
import DateUtil from '@utils/date.util'
import IntegrationUtils from '@utils/integration.utils'
import { ClickHouseService } from '@modules/clickhouse/clickhouse.service'
import {
  CostExplorerClient,
  DateInterval,
  Dimension,
  GetCostAndUsageCommand,
  GetCostAndUsageCommandInput,
  GetCostAndUsageCommandOutput,
  GetCostAndUsageRequest,
  GetCostAndUsageWithResourcesCommand,
  GetCostAndUsageWithResourcesCommandInput,
  GetDimensionValuesCommand,
  Granularity,
  Group,
  GroupDefinition,
  GroupDefinitionType,
  Metric,
  ResultByTime,
} from '@aws-sdk/client-cost-explorer'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { AwsCredentialsInterface } from '@common/interfaces/aws-credentials.interface'
import { CostAnalyticByPerspectiveArgs } from './dto/cost-analytic-by-perspective.dto'
import {
  CostAnalyticByPerspectiveEntity,
  PaginatedCostAnalyticByPerspective,
} from './entities/cost-analytic-by-perspective.entity'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import AwsS3Utils from '@modules/report/utils/aws-s3.utils'
import { CreditDiscountService } from './credit-discount/credit-discount.service'
import { CloudCostUtils } from './cloud-cost.utils'
import {
  COMPARISON_UNIT,
  AWS_SEARCH_STRING,
  PROMISE_STATUS,
  EXCLUDED_AWS_SERVICE_NAME,
} from '@common/enums/utils.enum'
import {
  CostLevelByIntegrations,
  IntegrationsBelongPerspectiveOrTenant,
} from './entities/cloud-cost.utils.dto'
import { ScopeFilterType } from '@common/types/scope-filter'
import {
  CACHE_ASSET_COST_CARD_VIEW_BY_SERVICE,
  CACHE_ASSET_LIST_ANALYTIC_BY_ACCOUNT,
  CACHE_DIMENSION_AWS_CONSOLE,
  CACHE_KEY_POTENTIAL_SAVING,
  CACHE_KEY_PERSPECTIVES_OVERVIEW_CARDS,
  CACHE_LIST_INTEGRATIONS_AWS_CONSOLE,
} from '@common/constants/redis-cache-key.constants'
import { Definition } from '@common/enums/aws-enum'
import { IntegrationCostDto } from './cost-billing/dto/integration-cost.dto'
import { ScopeTypeEnum } from '../../common/enums/scope-type.enum'
import { CostService } from './cost-service/cost-service.service'
import { TagService } from '@modules/tag/tag.service'
import { DataTypeCostServiceEnum } from '@common/enums/data-type-cost-service.enum'
import { DataCur } from '@modules/system/dto/sync-data-cur.dto'
import { TagType } from '@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
import {
  AllocationType,
  FindManyFinancialAllocationInput,
} from './dto/find-many-financial-allocation-input'
import {
  FinancialAllocationEntity,
  PaginatedFinancialAllocation,
} from './entities/financial-allocation.entity'
import { SpendTrendEntity } from './entities/spend-trend.entity'
import { Frequency } from '@common/enums/frequency.enum'
import { ScopeOperatorEnum } from '@common/enums/scope-operator.enum'
import { GetPotentialSavingEntity } from './entities/get-potential-saving.entity'
import { RecommendationType } from '@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'
import _ from 'lodash'
import { AssetCostCardViewByServiceInput } from '@modules/cloud-cost/dto/asset-cost-card-view-by-service.dto'
import { RecommendationsService } from '@modules/recommendations/recommendations.service'
import { SyncOptionBaseType } from '@modules/base/types/sync-options.type'
import { CurrencyService } from '@modules/currency/currency.service'
import { SumCostDailyInput } from './dto/sum-cost-daily.input'
import { SumCostDailyOutput } from './dto/sum-cost-daily.output'

const lodashGroupBy = groupBy
const DEFAULT_AVERAGE_MONTHS_LENGTH = 3
const MONTH_OF_POTENTIAL_ANNUAL_YEAR = 12

const APIType = {
  COST_OVERTIME: 'CostOvertime',
  COST_CARD_VIEW: 'CostCard',
  LIST_ANALYTIC: 'ListAnalytic',
}

const SearchStringEnum = {
  API: 'API',
  DATA_TRANSFER: 'Data Transfer',
  S3: 'S3',
}

const TagKeyList = ['Project']

@Injectable()
export class CloudCostService extends JobSyncBase {
  constructor(
    protected readonly jobInfoService: JobInfoService,
    protected readonly costRouting: CostRouting,
    protected readonly prisma: PrismaService,
    private securityService: SecurityService,
    private costCommonService: CostCommonService,
    private costBillingService: CostBillingService,
    private costService: CostService,
    private costPredictionService: CostPredictionService,
    private readonly sharedService: SharedService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
    private readonly creditDiscountService: CreditDiscountService,
    private readonly cloudCostUtils: CloudCostUtils,
    private readonly redisCacheService: RedisCacheService,
    private readonly clickhouseService: ClickHouseService,
    private readonly tagService: TagService,
    private readonly recommendationService: RecommendationsService,
    private readonly currencyService: CurrencyService,
  ) {
    super(prisma, jobInfoService, costRouting, null, [
      ResourceTypeEnum.COST_COMMON,
      ResourceTypeEnum.COST_DAILY,
      ResourceTypeEnum.COST_MONTHLY,
      ResourceTypeEnum.COST_WEEKLY,
      ResourceTypeEnum.COST_QUARTERLY,
      ResourceTypeEnum.COST_BILLING,
    ])
  }
  private AWS_RESOURCE_TAG_CHUNKED = 199
  private clickhouseTableExistsCache = new Map<string, boolean>()

  private getClickhouseTableName(orgId: number, suffix: string): string {
    const normalizedOrgId = Number(orgId)
    if (!Number.isFinite(normalizedOrgId)) {
      throw new BadRequestException('Invalid orgId for ClickHouse query')
    }
    return `${normalizedOrgId}_${suffix}`
  }

  private getClickhouseTable(orgId: number, suffix: string): string {
    const tableName = this.getClickhouseTableName(orgId, suffix)
    return `analytics.${tableName}`
  }

  private escapeClickhouseLiteral(value: string): string {
    return value.replace(/'/g, "''")
  }

  private async clickhouseTableExists(
    database: string,
    table: string,
  ): Promise<boolean> {
    const cacheKey = `${database}.${table}`
    if (this.clickhouseTableExistsCache.has(cacheKey)) {
      return this.clickhouseTableExistsCache.get(cacheKey) as boolean
    }
    const query = `
      SELECT 1 AS exists
      FROM system.tables
      WHERE database = '${this.escapeClickhouseLiteral(database)}'
        AND name = '${this.escapeClickhouseLiteral(table)}'
      LIMIT 1
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      exists: number
    }>
    const exists = rows.length > 0
    this.clickhouseTableExistsCache.set(cacheKey, exists)
    return exists
  }

  private async resolveOrgCostDailyOnlyTable(
    orgId: number,
  ): Promise<{ table: string; mode: 'currency' } | null> {
    const database = 'analytics'
    const dailyTableName = this.getClickhouseTableName(orgId, 'cost_daily')
    if (await this.clickhouseTableExists(database, dailyTableName)) {
      return { table: `${database}.${dailyTableName}`, mode: 'currency' }
    }
    return null
  }

  private formatClickhouseDateTime(value: Date): string {
    return moment.utc(value).format('YYYY-MM-DD HH:mm:ss')
  }

  private getClickhouseGranularityExpression(
    granularity: CostGranularityEnum,
  ): string | null {
    switch (granularity) {
      case CostGranularityEnum.DAILY:
        return 'toStartOfDay(date)'
      case CostGranularityEnum.WEEKLY:
        return 'toStartOfWeek(date, 1)'
      case CostGranularityEnum.MONTHLY:
        return 'toStartOfMonth(date)'
      default:
        return null
    }
  }

  static getProductCostQuery(
    orgId: number,
    period: DateRange,
    perspectiveIds?: number[],
  ): Prisma.Sql {
    const perspectiveFilter = perspectiveIds?.length
      ? Prisma.sql`AND cdbp."productId" IN (${Prisma.join(perspectiveIds)})`
      : Prisma.empty

    return Prisma.sql`
      SELECT
        cdbp."productId",
        SUM(cdbp."actualCostInUsd"),
        SUM(cdbp."onDemandCostInUsd") AS ondemand_sum
      FROM
        cloud_provider_driver.cost_daily_by_product cdbp
      WHERE
        cdbp."orgId" = ${orgId}
        AND cdbp."date" >= ${period.from}
        AND cdbp."date" < ${period.to}
        ${perspectiveFilter}
      GROUP BY
        cdbp."productId"
    `
  }

  static getCommonServiceCostQuery(
    orgId: number,
    period: DateRange,
    perspectiveIds?: number[],
  ): Prisma.Sql {
    const perspectiveFilter = perspectiveIds?.length
      ? Prisma.sql`AND pcsm."productId" IN (${Prisma.join(perspectiveIds)})`
      : Prisma.empty

    return Prisma.sql`
      SELECT
        pcsm."productId",
        SUM(
          cdbcs."actualCostInUsd" * spcsm."percentValue" / 100
        ),
        SUM(
          cdbcs."onDemandCostInUsd" * spcsm."percentValue" / 100
        ) AS ondemand_sum
      FROM
        cloud_provider_driver.snapshot_product_common_service_mapping spcsm
        JOIN cloud_provider_driver.product_common_service_mapping pcsm ON pcsm.id = spcsm."mappingId"
        JOIN cloud_provider_driver.cost_daily_by_common_service cdbcs ON cdbcs."commonServiceId" = pcsm."commonServiceId"
        AND cdbcs."date" = spcsm."date"
      WHERE
        pcsm."orgId" = ${orgId}
        AND cdbcs."date" >= ${period.from}
        AND cdbcs."date" < ${period.to}
        ${perspectiveFilter}
      GROUP BY
        pcsm."productId"
    `
  }

  /**
   *
   * @param orgId
   * @param integrationId
   * @param resourceTypeName
   * @param costTypeName
   */
  async syncOne(
    orgId: number,
    integrationId: number,
    resourceTypeName: ResourceTypeEnum,
    costTypeName: CostTypesEnum,
  ): Promise<JobOutput> {
    let integration: Integration
    try {
      integration = await this.prisma.integration.findFirst({
        where: { id: integrationId, orgId, isDeleted: false },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }

    if (!integration)
      throw new BadRequestException(
        `${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${integrationId}`,
      )

    const job = await this.jobInfoService.create(integration, resourceTypeName)

    this.resolveJob(
      job.id,
      integration,
      this.costRouting.getCloudService(costTypeName),
    ).catch((err) => this.logger.error(err))
    return {
      message: InfoMessage.SYNC_JOB_SUBMITTED,
    }
  }

  /**
   * @param jobId
   * @param integration
   * @param service
   * @protected
   */
  protected async resolveJob(
    jobId: number,
    integration: Integration,
    service: CloudCostInterface<any>,
    resourceTypeName?: string, // Follow interface only
    options?: SyncOptionBaseType<any>,
  ): Promise<void> {
    await this.jobInfoService.update({
      where: { id: jobId },
      data: { status: { set: JobStatus.IN_PROGRESS } },
    })
    let jobStatus = JobStatus.SUCCESS
    try {
      const costData = await service.fetchAll(jobId, integration, options)
      // FIXME: Why I had to check empty??
      if (costData && !ArrayUtils.isEmpty(costData)) {
        await this.syncCostToDb(jobId, integration, service, costData)
      } else {
        // FIXME: This should not change job status to NOT_AVAILABLE
        jobStatus = JobStatus.NOT_AVAILABLE
        this.logger.warn(
          `Job ${jobId} not available. Integration: ${integration.id} - ${integration.provider}.`,
        )
      }
    } catch (e) {
      jobStatus = JobStatus.ERROR
      this.logger.error(
        `Sync cost Job ${jobId} Integration: ${integration.id} - ${integration.provider} failed!. ${e}`,
      )
    }

    await this.jobInfoService.update({
      where: { id: jobId },
      data: { status: { set: jobStatus } },
    })
  }

  async syncCostToDb(
    jobId: number,
    integration: Integration,
    service: CloudCostInterface<any>,
    costData: any[],
  ) {
    const { orgId } = integration
    const arrPromises: Promise<any>[] = []
    if (service.syncToDb) {
      arrPromises.push(service.syncToDb(orgId, jobId, costData))
    }
    if (service.syncToDbByIntegration) {
      arrPromises.push(service.syncToDbByIntegration(orgId, jobId, costData))
    }
    if (service.syncToDbByRegion) {
      arrPromises.push(service.syncToDbByRegion(orgId, jobId, costData))
    }
    if (service.syncToDbByDept) {
      arrPromises.push(service.syncToDbByDept(orgId, jobId, costData))
    }
    if (service.syncToDbByResourceType) {
      arrPromises.push(service.syncToDbByResourceType(orgId, jobId, costData))
    }
    if (service.syncToDbByZone) {
      arrPromises.push(service.syncToDbByZone(orgId, jobId, costData))
    }

    await Promise.allSettled(arrPromises)
    this.logger.log(
      `Job ${jobId} success. Integration: ${integration.id} - ${integration.provider}. Cloud cost count: ${costData.length}`,
    )
  }

  async sumCostByRegion(orgId: number, period: DateRange): Promise<any> {
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const query = Prisma.sql`
      SELECT
        COALESCE(rm."name", 'Rest') AS region,
        SUM(cd."amountInUsd") AS cost
      FROM
        cloud_provider_driver.resource_data rd
        LEFT JOIN cloud_provider_driver.region_mapping rm ON rm."regionId" = rd."regionId"
        LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
        LEFT JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
        ${orgQuery.join}
        LEFT JOIN cloud_provider_driver.cost_daily cd ON LOWER(cd."cloudId") = LOWER(rd."cloudId")
      WHERE
        ${orgQuery.where}
        AND i."isDeleted" = FALSE
        AND cd."startDate" >= ${period.from}
        AND cd."startDate" < ${period.to}
      GROUP BY
        rm.name
    `

    const costByRegion = await this.prisma
      .connectSlaveDB()
      .$queryRaw<any>(query)
    return costByRegion
  }

  async findAll(
    orgId: number,
    dto: FindManyCostDailyArgs,
  ): Promise<CostDaily[]> {
    try {
      const jobInfoIs = dto?.where?.jobInfo?.is
      const isDeleted = jobInfoIs?.integration?.is?.isDeleted

      return await this.prisma.costDaily.findMany({
        ...dto,
        where: {
          ...dto.where,
          jobInfo: {
            is: {
              ...jobInfoIs,
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                isDeleted,
              },
            },
          },
        },
        include: {
          jobInfo: {
            include: {
              resourceType: true,
              integration: true,
            },
          },
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findCostWeekly(
    orgId: number,
    dto: FindManyCostWeeklyArgs,
  ): Promise<CostWeekly[]> {
    try {
      const jobInfoIs = dto?.where?.jobInfo?.is
      const isDeleted = jobInfoIs?.integration?.is?.isDeleted

      return await this.prisma.costWeekly.findMany({
        ...dto,
        where: {
          ...dto.where,
          jobInfo: {
            is: {
              ...jobInfoIs,
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                isDeleted,
              },
            },
          },
        },
        include: {
          jobInfo: {
            include: {
              resourceType: true,
              integration: true,
            },
          },
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findCostMonthly(
    orgId: number,
    dto: FindManyCostMonthlyArgs,
  ): Promise<CostMonthly[]> {
    try {
      const jobInfoIs = dto?.where?.jobInfo?.is
      const isDeleted = jobInfoIs?.integration?.is?.isDeleted

      return await this.prisma.costMonthly.findMany({
        ...dto,
        where: {
          ...dto.where,
          jobInfo: {
            is: {
              ...jobInfoIs,
              integration: {
                orgId,
                isDeleted,
              },
            },
          },
        },
        include: {
          jobInfo: {
            include: {
              resourceType: true,
              integration: true,
            },
          },
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findCostQuarterly(
    orgId: number,
    dto: FindManyCostQuarterlyArgs,
  ): Promise<CostQuarterly[]> {
    try {
      const jobInfoIs = dto?.where?.jobInfo?.is
      const isDeleted = jobInfoIs?.integration?.is?.isDeleted

      return await this.prisma.costQuarterly.findMany({
        ...dto,
        where: {
          ...dto.where,
          jobInfo: {
            is: {
              ...jobInfoIs,
              integration: {
                orgId,
                isDeleted,
              },
            },
          },
        },
        include: {
          jobInfo: {
            include: {
              resourceType: true,
              integration: true,
            },
          },
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findOne(dto: FindFirstCostDailyArgs): Promise<CostDaily> {
    try {
      const costData = await this.prisma.costDaily.findFirst(dto)

      if (!costData) throw new BadRequestException('Cost not found!')

      return costData
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  //TODO: tmp
  async update(dto: any): Promise<CostDaily> {
    const {
      where: { id },
    } = dto
    await this.findOne({
      where: { id: { equals: id } },
    })
    try {
      return await this.prisma.costDaily.update(dto)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async getAssetCostByIntegration(
    orgId: number,
    input: AssetCostCardViewByIntegrationInput,
  ): Promise<AssetCostByIntegration[]> {
    const { integrationId, period, categories, perspectiveId } = input

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const assetInfoQuery = Prisma.sql`
      SELECT
        rd.id,
        LOWER(rd."cloudId"),
        rd.name,
        i.name,
        i.provider,
        concat(rm.city, ' - ', rm.country),
        rd."resourceState",
        ${this.sharedService.assetCategoryQuery()}
      FROM cloud_provider_driver.resource_data rd
      LEFT JOIN cloud_provider_driver.job_info ji
        ON ji.id = rd."jobInfoId"
      LEFT JOIN cloud_provider_driver.integration i
        ON i.id = ji."integrationId"
      ${orgQuery.join}
      LEFT JOIN cloud_provider_driver.resource_type rt
        ON rt.id = ji."resourceTypeId"
      LEFT JOIN cloud_provider_driver.region_mapping rm
        on rm."regionId" = rd."regionId"
        ${
          perspectiveId
            ? Prisma.sql`
          LEFT JOIN
            cloud_provider_driver.product_mapping pm
          ON
            pm."resourceDataId" = rd.id
          LEFT JOIN
            platform_iam."Product"
          ON
            platform_iam."Product".id = pm."productId"
          `
            : Prisma.empty
        }
      WHERE
        ${orgQuery.where}
        AND rd."isDeleted" = FALSE
        AND ji."isDeleted" = FALSE
        AND i.id = ${integrationId}
        ${
          perspectiveId
            ? Prisma.sql`AND pm."productId" = ${perspectiveId}`
            : Prisma.empty
        }
    `

    const assetCostQuery = Prisma.sql`
      SELECT
        LOWER(cd."cloudId") AS cloud_id,
        SUM(cd."amountInUsd")
      FROM cloud_provider_driver.cost_daily cd
      LEFT JOIN cloud_provider_driver.job_info ji
        ON cd."jobInfoId" = ji.id
      LEFT JOIN cloud_provider_driver.integration i
        ON i.id = ji."integrationId"
      ${orgQuery.join}
      WHERE
        i.id = ${integrationId}
        AND ${orgQuery.where}
        AND cd."startDate" >= ${period.from}
        AND cd."startDate" < ${period.to}
      GROUP BY cloud_id
    `

    const query = Prisma.sql`
      WITH
        asset_info(
          id,
          cloud_id,
          name,
          account,
          provider,
          region,
          status,
          category
        ) AS (${assetInfoQuery}),
        asset_cost(cloud_id, cost) AS (${assetCostQuery})
      SELECT
        ai.id,
        ai.name,
        ai.account,
        ai.provider,
        ai.region,
        ai.category,
        ai.status,
        'USD' AS "currencyUnit",
        COALESCE(ac.cost, 0) AS cost
      FROM
        asset_info ai
      LEFT JOIN
        asset_cost ac
        ON ac.cloud_id = ai.cloud_id
      WHERE
        ${
          categories?.length
            ? Prisma.sql`ai.category IN (${Prisma.join(categories)})`
            : Prisma.sql`ai.category <> ${CostAnalyticCategoryEnum.UNKNOWN}`
        }

    `

    const results = await this.prisma
      .connectSlaveDB()
      .$queryRaw<AssetCostByIntegration[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return results
  }

  /**
   * If provider = DO => aggregate cost DO from costMonthly
   * If ALL_PROVIDERS => aggregate cost DO from costMonthly + aggregate cost extant provider from costDaily
   * else aggregate cost from costDaily by provider
   * @param dto
   * @param resourceDataIds
   * @returns
   */
  private async getSumCostByRangeTime(
    dto: AggregateCostRangeTimeDto,
    resourceDataIds?: number[],
  ): Promise<number> {
    try {
      const { orgId, startDate, endDate, provider, resourceTypeNames } = dto

      const baseWhere = {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        provider,
      }

      const resourceData = await this.prisma
        .withExtension()
        .resourceData.findMany({
          where: {
            jobInfo: {
              integration: {
                ...VALID_INTEGRATION_WHERE,
                ...baseWhere,
              },
              resourceType: {
                name: {
                  in:
                    resourceTypeNames?.length > 0
                      ? resourceTypeNames
                      : undefined,
                },
              },
            },
            id:
              resourceDataIds && !ArrayUtils.isEmpty(resourceDataIds)
                ? {
                    in: resourceDataIds,
                  }
                : undefined,
          },
          select: {
            cloudId: true,
          },
        })

      const aggregateCost = await this.prisma.costMonthly.aggregate({
        _sum: {
          amountInUsd: true,
        },
        where: {
          jobInfo: {
            integration: {
              ...baseWhere,
              ...VALID_INTEGRATION_WHERE,
            },
          },
          cloudId: {
            in: resourceData.map((i) => i.cloudId),
            mode: 'insensitive',
          },
          date: {
            gte: startDate,
            lte: endDate,
          },
        },
      })

      return aggregateCost?._sum?.amountInUsd
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async getSumCostDaily(
    orgId: number,
    dto: SumCostDailyInput,
  ): Promise<SumCostDailyOutput> {
    const { period } = dto
    if (!period) {
      return this.getSumCostDailyFromPostgres(orgId, dto)
    }

    const prevPeriod = DateUtil.getPrevDateRange(period)
    const currentMonthStart = moment.utc().startOf('month').toDate()
    const currentMonthEnd = moment.utc().endOf('month').toDate()
    const today = moment.utc().startOf('day').toDate()
    const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()

    try {
      const tableInfo = await this.resolveOrgCostDailyOnlyTable(orgId)
      if (!tableInfo) {
        this.logger.warn(
          `getSumCostDaily: ClickHouse cost_daily table not found for orgId ${orgId}, falling back to Postgres`,
        )
        return await this.getSumCostDailyFromPostgres(orgId, dto)
      }

      const [totalOfCurrent, totalOfLastMonth, actualSpendTotal, forecastSpendTotal] =
        await Promise.all([
          this.sumCostFromClickhouse(tableInfo, period),
          this.sumCostFromClickhouse(tableInfo, prevPeriod),
          this.sumCostFromClickhouse(tableInfo, {
            from: currentMonthStart,
            to: yesterday,
          }),
          this.getForecastCostFromPostgres(orgId, today, currentMonthEnd),
        ])

      return {
        totalOfCurrent,
        totalOfLastMonth,
        forecast: actualSpendTotal + forecastSpendTotal,
        prevPeriod,
      }
    } catch (e) {
      this.logger.warn(
        `getSumCostDaily: ClickHouse query failed for orgId ${orgId}, falling back to Postgres: ${e?.message}`,
      )
      return await this.getSumCostDailyFromPostgres(orgId, dto)
    }
  }

  private async getSumCostDailyFromPostgres(
    orgId: number,
    dto: SumCostDailyInput,
  ): Promise<SumCostDailyOutput> {
    try {
      const { period } = dto
      const prevPeriod = DateUtil.getPrevDateRange(period)

      const currentMonthStart = moment.utc().startOf('month').toDate()
      const currentMonthEnd = moment.utc().endOf('month').toDate()
      const today = moment.utc().startOf('day').toDate()
      const yesterday = moment.utc().subtract(1, 'day').endOf('day').toDate()

      const currentCostQuery = Prisma.sql`
      select sum(cost) as "total_cost",
      currency
      from cloud_provider_driver.cost_overtime_daily
      where "orgId" = ${orgId}
      and date >= ${period.from}
      and date <= ${period.to}
      group by currency
      `
      const prevCostQuery = Prisma.sql`
      select sum(cost) as "total_cost"
      from cloud_provider_driver.cost_overtime_daily
      where "orgId" = ${orgId}
      and date >= ${prevPeriod.from}
      and date <= ${prevPeriod.to}
      group by currency
      `
      
      const actualSpendQuery = Prisma.sql`
      select sum(cost) as "total_cost",
      currency
      from cloud_provider_driver.cost_overtime_daily
      where "orgId" = ${orgId}
      and date >= ${currentMonthStart}
      and date <= ${yesterday}
      group by currency
      `
      
      const forecastQuery = Prisma.sql`
      select coalesce(sum("predictedCostInUsd"), 0) as "total_cost"
      from cloud_provider_driver.cost_daily_by_tenant_pred
      where "orgId" = ${orgId}
      and date >= ${today}
      and date <= ${currentMonthEnd}
      `

      const [currentCost, prevCost, actualSpend, forecast] = await Promise.allSettled([
        this.prisma.$queryRaw<{ total_cost: number; currency: string }[]>(
          currentCostQuery,
        ),
        this.prisma.$queryRaw<{ total_cost: number; currency: string }[]>(
          prevCostQuery,
        ),
        this.prisma.$queryRaw<{ total_cost: number; currency: string }[]>(
          actualSpendQuery,
        ),
        this.prisma.$queryRaw<{ total_cost: number }[]>(
          forecastQuery,
        ),
      ])
      
      const currentCostValue =
        currentCost.status === PROMISE_STATUS.FULFILLED
          ? currentCost.value || []
          : []

      const prevCostValue =
        prevCost.status === PROMISE_STATUS.FULFILLED ? prevCost.value || [] : []
        
      const actualSpendValue =
        actualSpend.status === PROMISE_STATUS.FULFILLED
          ? actualSpend.value || []
          : []
          
      const forecastValue =
        forecast.status === PROMISE_STATUS.FULFILLED
          ? forecast.value || []
          : []
          
      let totalOfCurrent = 0
      let totalOfLastMonth = 0
      let forecastTotal = 0
      
      if (currentCostValue && currentCostValue.length > 0) {
        for (const cost of currentCostValue) {
          const costInUsd = await this.currencyService.convertToUSD(
            cost.total_cost,
            cost.currency || 'USD',
          )
          totalOfCurrent += costInUsd
        }
      }
      if (prevCostValue.length > 0) {
        for (const cost of prevCostValue) {
          const costInUsd = await this.currencyService.convertToUSD(
            cost.total_cost,
            'USD',
          )
          totalOfLastMonth += costInUsd
        }
      }
      
      // Calculate forecast: actual spend + forecasted values
      let actualSpendTotal = 0
      if (actualSpendValue && actualSpendValue.length > 0) {
        for (const cost of actualSpendValue) {
          const costInUsd = await this.currencyService.convertToUSD(
            cost.total_cost,
            cost.currency || 'USD',
          )
          actualSpendTotal += costInUsd
        }
      }
      
      const forecastSpendTotal =
        forecastValue && forecastValue.length > 0
          ? Number(forecastValue[0]?.total_cost || 0)
          : 0
      
      forecastTotal = actualSpendTotal + forecastSpendTotal

      return {
        totalOfCurrent,
        totalOfLastMonth,
        forecast: forecastTotal,
        prevPeriod,
      }
    } catch (e) {
      this.logger.error(
        `getSumCostCurrentAndLastMonthByProviderV2: ${e.message}`,
        e.stack,
      )
      return {
        totalOfCurrent: 0,
        totalOfLastMonth: 0,
        forecast: 0,
        prevPeriod: null,
      }
    }
  }

  private async sumCostFromClickhouse(
    tableInfo: { table: string; mode: 'usd' | 'currency' },
    period: DateRange,
  ): Promise<number> {
    const from = this.formatClickhouseDateTime(period.from)
    const to = this.formatClickhouseDateTime(period.to)

    if (tableInfo.mode === 'usd') {
      const query = `
        SELECT sum(cost_in_usd) AS total_cost
        FROM ${tableInfo.table}
        WHERE date >= toDateTime('${from}')
          AND date <= toDateTime('${to}')
      `
      const rows = (await this.clickhouseService.query(query)) as Array<{
        total_cost: number | string
      }>
      const total = rows?.[0]?.total_cost
      return total ? Number(total) : 0
    }

    const query = `
      SELECT sum(cost_in_currency) AS total_cost, currency
      FROM ${tableInfo.table}
      WHERE date >= toDateTime('${from}')
        AND date <= toDateTime('${to}')
      GROUP BY currency
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      total_cost: number | string
      currency: string
    }>

    let total = 0
    for (const row of rows || []) {
      const costInUsd = await this.currencyService.convertToUSD(
        Number(row.total_cost || 0),
        row.currency || 'USD',
      )
      total += costInUsd
    }
    return total
  }

  private async getForecastCostFromPostgres(
    orgId: number,
    from: Date,
    to: Date,
  ): Promise<number> {
    const forecastQuery = Prisma.sql`
      select coalesce(sum("predictedCostInUsd"), 0) as "total_cost"
      from cloud_provider_driver.cost_daily_by_tenant_pred
      where "orgId" = ${orgId}
      and date >= ${from}
      and date <= ${to}
    `
    const forecastValue = await this.prisma.$queryRaw<
      { total_cost: number }[]
    >(forecastQuery)

    return forecastValue && forecastValue.length > 0
      ? Number(forecastValue[0]?.total_cost || 0)
      : 0
  }
  /**
   * Aggregate cost current and last month by provider
   * @param orgId
   * @param dto
   * @param resourceIds
   * @returns
   */
  async getSumCostCurrentAndLastMonthByProvider(
    orgId: number,
    dto: CostCurrentMonthByProviderInput,
    resourceIds?: number[],
  ): Promise<AggregateCostRangeTimeOutput> {
    try {
      const { currentDate, provider, resourceTypeNames, period } = dto
      const startOfMonth = Time.getStartOfMonth(currentDate)
      const lastMonth = Time.getLastMonth(currentDate)
      const startOfLastMonth = Time.getStartOfMonth(lastMonth)
      const providerSum = CloudProvider[provider] || undefined

      if (resourceTypeNames?.length || resourceIds?.length) {
        const costTotalCurrentMonth = this.getSumCostByRangeTime(
          {
            orgId,
            startDate: startOfMonth,
            endDate: currentDate,
            provider: providerSum,
            resourceTypeNames,
          },
          resourceIds,
        )

        const costTotalLastMonth = this.getSumCostLastMonthByRangeTime(
          {
            orgId,
            startDate: startOfLastMonth,
            endDate: lastMonth,
            provider: providerSum,
            resourceTypeNames,
          },
          resourceIds,
        )

        const [totalOfCurrent, totalOfLastMonth] = await Promise.all([
          costTotalCurrentMonth,
          costTotalLastMonth,
        ])

        return {
          totalOfCurrent,
          totalOfLastMonth,
          totalOfCurrentPrediction: 0,
          averageOfLast3Months: 0, //TODO: implement cost average of last 3 months in asset level cost
          totalOfLastMonthPrediction: 0, //TODO: implement cost average of last 3 months in asset level cost
        }
      }

      if (!period) {
        throw new InternalServerErrorException(
          'period parameter is required in query',
        )
      }

      const providerExists = CloudProvider[provider]
      const input: CostAnalyticSummaryInput = {
        period,
        accountIds: [],
        providers: providerExists ? [providerExists] : [],
      }

      const { current, prev, prevPeriod } = await this.getCostAnalyticSummary(
        orgId,
        input,
      )

      const totalOfCurrent = current.reduce(
        (total, current) => total + current.value,
        0,
      )

      const totalOfLastMonth = prev.reduce(
        (total, current) => total + current.value,
        0,
      )

      // Get cost last 3 month if not enough data it will return null
      const endDateLast3Months = moment
        .utc()
        .subtract(1, 'month')
        .endOf('month')
        .toDate()

      const startDateLast3Months = moment
        .utc(endDateLast3Months)
        .subtract(DEFAULT_AVERAGE_MONTHS_LENGTH - 1, 'month')
        .startOf('month')
        .toDate()

      const costLast3Month =
        await this.costBillingService.getAverageCostByMonth(
          orgId,
          providerSum,
          {
            startDate: startDateLast3Months,
            endDate: endDateLast3Months,
          },
        )

      const endOfYesterday = moment
        .utc()
        .subtract(1, 'day')
        .endOf('day')
        .toDate()

      let currentMonthPrediction = 0

      // Get cost prediction current month
      if (period.to >= endOfYesterday) {
        currentMonthPrediction =
          await this.costPredictionService.getCurrentMonthPrediction(
            orgId,
            [],
            providerSum,
            {
              startDate: moment().toDate(),
              endDate: moment().endOf('month').toDate(),
            },
          )
      }

      return {
        totalOfCurrent,
        totalOfLastMonth,
        totalOfCurrentPrediction: totalOfCurrent + currentMonthPrediction,
        averageOfLast3Months: costLast3Month
          ? costLast3Month / DEFAULT_AVERAGE_MONTHS_LENGTH
          : null,
        totalOfLastMonthPrediction: totalOfLastMonth,
        prevPeriod,
      }
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  buildCurGranularityQuery(
    dateColumnName: string,
    granularity: CostGranularityEnum,
  ): Prisma.Sql {
    if (!dateColumnName || !granularity) {
      this.logger.warn(
        'buildCurGranularityQuery: dateColumnName or granularity is not provided',
      )
      return Prisma.empty
    }
    switch (granularity) {
      case CostGranularityEnum.DAILY:
        return Prisma.sql`date_trunc('day', ${Prisma.raw(dateColumnName)})`
      case CostGranularityEnum.WEEKLY:
        return Prisma.sql`date_trunc('week', ${Prisma.raw(dateColumnName)})`
      case CostGranularityEnum.MONTHLY:
        return Prisma.sql`date_trunc('month', ${Prisma.raw(dateColumnName)})`
      default:
        return Prisma.empty
    }
  }

  async getCostOverTimeV2(
    orgId: number,
    granularity: CostGranularityEnum,
    query: FindManyCloudResourcesDto,
  ): Promise<CostOvertimeModel[]> {
    const { queryCost } = query
    if (!queryCost?.startDate || !queryCost?.endDate) {
      this.logger.warn('getCostOverTimeV2: queryCost is required')
      return []
    }

    const granularityExpression =
      this.getClickhouseGranularityExpression(granularity)
    if (!granularityExpression) {
      this.logger.warn(
        `getCostOverTimeV2: Unsupported granularity ${granularity}`,
      )
      return []
    }

    try {
      const tableInfo = await this.resolveOrgCostDailyOnlyTable(orgId)
      if (!tableInfo) {
        this.logger.warn(
          `getCostOverTimeV2: ClickHouse cost_daily table not found for orgId ${orgId}, falling back to Postgres`,
        )
        return await this.getCostOverTimeV2FromPostgres(
          orgId,
          granularity,
          query,
        )
      }

      const from = this.formatClickhouseDateTime(queryCost.startDate)
      const to = this.formatClickhouseDateTime(queryCost.endDate)

      const queryString = `
        SELECT
          ${granularityExpression} AS date,
          provider,
          currency,
          sum(cost_in_currency) AS cost
        FROM ${tableInfo.table}
        WHERE date >= toDateTime('${from}')
          AND date <= toDateTime('${to}')
        GROUP BY date, provider, currency
        ORDER BY date ASC
      `
      const rows = (await this.clickhouseService.query(queryString)) as Array<{
        date: string
        provider: CloudProvider
        currency: string
        cost: number | string
      }>

      const totals = new Map<string, CostOvertimeModel>()
      for (const row of rows || []) {
        const convertedCost = await this.currencyService.convertToUSD(
          Number(row.cost || 0),
          row.currency || 'USD',
        )
        const dateStr = String(row.date)
        const key = `${dateStr}::${row.provider}`
        const existing = totals.get(key)
        if (existing) {
          existing.amountInUsd = (existing.amountInUsd || 0) + convertedCost
        } else {
          totals.set(key, {
            amountInUsd: convertedCost,
            date: moment.utc(dateStr).toDate(),
            provider: row.provider,
          })
        }
      }

      return Array.from(totals.values()).sort(
        (a, b) => a.date.getTime() - b.date.getTime(),
      )
    } catch (e) {
      this.logger.warn(
        `getCostOverTimeV2: ClickHouse query failed for orgId ${orgId}, falling back to Postgres: ${e?.message}`,
      )
      return await this.getCostOverTimeV2FromPostgres(
        orgId,
        granularity,
        query,
      )
    }
  }

  private async getCostOverTimeV2FromPostgres(
    orgId: number,
    granularity: CostGranularityEnum,
    query: FindManyCloudResourcesDto,
  ): Promise<CostOvertimeModel[]> {
    const { queryCost } = query
    let tableQuery = Prisma.empty
    switch (granularity) {
      case CostGranularityEnum.DAILY:
        tableQuery = Prisma.sql`cloud_provider_driver.cost_overtime_daily`

        break
      case CostGranularityEnum.WEEKLY:
        tableQuery = Prisma.sql`cloud_provider_driver.cost_overtime_weekly`
        break
      case CostGranularityEnum.MONTHLY:
        tableQuery = Prisma.sql`cloud_provider_driver.cost_overtime_monthly`
        break
      default:
        this.logger.warn(
          `getCostOverTimeV2: Unsupported granularity ${granularity}`,
        )
        return []
    }
    const costOverTimeQuery = Prisma.sql`
        select *
        from ${tableQuery}
        where "orgId" = ${orgId}
        and date >= ${queryCost.startDate}
        and date <= ${queryCost.endDate}
        ORDER by date asc
      `
    const costOverTimeData = await this.prisma.$queryRaw<
      {
        cost: number
        currency: string
        date: string
        provider: CloudProvider
      }[]
    >(costOverTimeQuery)
    const costOverTimeDataInUsd = []
    for (const costData of costOverTimeData) {
      const { cost, currency, date, provider } = costData
      const convertedCost = await this.currencyService.convertToUSD(
        cost,
        currency,
      )
      costOverTimeDataInUsd.push({
        amountInUsd: convertedCost,
        date: date,
        provider,
      })
    }
    return costOverTimeDataInUsd
  }

  async getCostOverTimeByCUR(
    orgId: number,
    granularity: CostGranularityEnum,
    query: FindManyCloudResourcesDto,
    providers: CloudProvider[],
  ): Promise<CostOvertimeModel[]> {
    const { queryCost } = query
    const results: CostOvertimeModel[] = []

    for (const provider of providers) {
      try {
        switch (provider) {
          case CloudProvider.AWS: {
            const granularityQuery = this.buildCurGranularityQuery(
              'acau.line_item_usage_start_date',
              granularity,
            )
            const awsCostQuery = Prisma.sql`
            select sum(line_item_unblended_cost) as "cost", 
              acau.line_item_currency_code,
              ${granularityQuery} as "date"
            from cloud_provider_driver.aws_cost_and_usage acau
            where "orgId" = ${orgId}
              and acau.line_item_usage_start_date >= ${queryCost.startDate}
              and acau.line_item_usage_start_date <= ${queryCost.endDate}
            group by acau.line_item_currency_code, ${granularityQuery}
            order by ${granularityQuery} asc
          `
            const awsCostData = await this.prisma.$queryRaw<
              { cost: number; line_item_currency_code: string; date: string }[]
            >(awsCostQuery)
            const awsCostInUsd = []
            for (const costData of awsCostData) {
              const { cost, line_item_currency_code } = costData
              const convertedCost = await this.currencyService.convertToUSD(
                cost,
                line_item_currency_code,
              )
              awsCostInUsd.push({
                amountInUsd: convertedCost,
                date: costData.date,
                provider: CloudProvider.AWS,
              })
            }
            results.push(...awsCostInUsd)

            break
          }
          case CloudProvider.GCP: {
            const granularityQuery = this.buildCurGranularityQuery(
              'gcau."usageStartTime"',
              granularity,
            )
            const gcpCostQuery = Prisma.sql`
          select sum(cost) as "cost", 
              currency,
              ${granularityQuery} as "date"
            from cloud_provider_driver.gcp_cost_and_usage gcau
            where "orgId" = ${orgId}
            and gcau."usageStartTime" >= ${queryCost.startDate}
            and gcau."usageStartTime" <= ${queryCost.endDate}
            group by currency, ${granularityQuery}
          `
            const gcpCostData = await this.prisma.$queryRaw<
              { cost: number; currency: string; date: string }[]
            >(gcpCostQuery)
            const gcpCostInUsd = []
            for (const costData of gcpCostData) {
              const { cost, currency } = costData
              const convertedCost = await this.currencyService.convertToUSD(
                cost,
                currency,
              )
              gcpCostInUsd.push({
                amountInUsd: convertedCost,
                date: costData.date,
                provider: CloudProvider.GCP,
              })
            }
            results.push(...gcpCostInUsd)
            break
          }
          case CloudProvider.AZURE: {
            const granularityQuery = this.buildCurGranularityQuery(
              'acau.date',
              granularity,
            )
            const azureCostQuery = Prisma.sql`
          select sum("costInBillingCurrency") as "cost", 
          "billingCurrencyCode",
          ${granularityQuery} as "date"
          from cloud_provider_driver.azure_cost_and_usage acau
          where "orgId" = ${orgId}
            and acau.date >= ${queryCost.startDate}
            and acau.date <= ${queryCost.endDate}
          group by "billingCurrencyCode", ${granularityQuery}
          order by "date" asc
          `
            const azureCostData = await this.prisma.$queryRaw<
              { cost: number; billingCurrencyCode: string; date: string }[]
            >(azureCostQuery)
            const azureCostInUsd = []
            for (const costData of azureCostData) {
              const { cost, billingCurrencyCode } = costData
              const convertedCost = await this.currencyService.convertToUSD(
                cost,
                billingCurrencyCode,
              )
              azureCostInUsd.push({
                amountInUsd: convertedCost,
                date: costData.date,
                provider: CloudProvider.AZURE,
              })
            }
            results.push(...azureCostInUsd)
            break
          }
          default: {
            this.logger.warn(
              'Unsupported provider for cost over time: ' + provider,
            )
          }
        }
      } catch (e) {
        this.logger.error(
          `Error while processing provider ${provider}: ${e.message}`,
        )
        continue
      }
    }

    return results
  }

  async getCostOvertime(
    orgId: number,
    granularity: CostGranularityEnum,
    query: FindManyCloudResourcesDto,
  ): Promise<CostOvertimeModel[]> {
    const { queryCost, skip, take, filter, orderBy, ...dto } = query
    const jobInfoIs = dto?.where?.jobInfo?.is
    const isDeleted = jobInfoIs?.integration?.is?.isDeleted

    let cloudIdsMap: any = []

    // Todo: this logic is out-date. Should check and remove later.
    if (
      [
        CostGranularityEnum.YEARLY,
        CostGranularityEnum.HALF_YEAR,
        CostGranularityEnum.QUARTERLY,
      ].includes(granularity)
    ) {
      const select = {
        cloudId: true,
        jobInfo: {
          select: {
            integration: {
              select: {
                provider: true,
              },
            },
          },
        },
      }

      const where = {
        AND: [
          {
            ...dto.where,
            jobInfo: {
              is: {
                ...jobInfoIs,
                integration: {
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                  isDeleted,
                },
              },
            },
          },
          ...PrismaUtils.buildFilterQuery(filter),
        ],
      }

      const resourceData = await this.prisma
        .withExtension()
        .resourceData.findMany({
          orderBy,
          skip,
          take,
          where,
          select,
        })
      // DEFAULT GROUP BY IS PROVIDER
      // example: [{ 'cloud-id': 'AWS' },...]
      cloudIdsMap = resourceData.reduce((map, obj) => {
        map[obj.cloudId.toLowerCase()] = obj?.jobInfo?.integration?.provider
        return map
      }, {})
    }

    let accruedCosts: CostOvertimeModel[]
    let predictionCosts: Array<ForecastCostOutput> = []
    const startOfCurrentMonth = moment.utc().startOf('month')

    const isFromCurrentMonth = startOfCurrentMonth.isSame(
      queryCost.startDate,
      'month',
    )

    switch (granularity) {
      case CostGranularityEnum.HALF_YEAR: {
        return await this.groupBySixMonths(orgId, cloudIdsMap, queryCost)
      }
      case CostGranularityEnum.YEARLY: {
        return await this.groupByYearly(orgId, cloudIdsMap, queryCost)
      }
      case CostGranularityEnum.QUARTERLY: {
        return await this.groupByQuarterly(orgId, cloudIdsMap, queryCost)
      }
      case CostGranularityEnum.MONTHLY: {
        accruedCosts = await this.costBillingService.groupByMonthly(
          orgId,
          queryCost,
          filter?.provider,
        )

        if (queryCost.startDate && isFromCurrentMonth) {
          predictionCosts = await this.getPredictionCostMonthly({
            orgId,
            startDate: queryCost?.startDate,
            endDate: queryCost?.endDate,
          })
        }
        break
      }
      case CostGranularityEnum.WEEKLY: {
        accruedCosts = await this.costBillingService.groupByWeekly(
          orgId,
          queryCost,
          filter?.provider,
        )

        if (queryCost.startDate && isFromCurrentMonth) {
          predictionCosts = await this.getPredictionCostWeekly({
            orgId,
            startDate: queryCost?.startDate,
            endDate: queryCost?.endDate,
          })
        }

        break
      }
      case CostGranularityEnum.DAILY: {
        accruedCosts = await this.costBillingService.groupByDaily(
          orgId,
          queryCost,
          filter?.provider,
        )

        if (queryCost.startDate && isFromCurrentMonth)
          predictionCosts = await this.getPredictionCostDaily({
            orgId,
            startDate: queryCost?.startDate,
            endDate: queryCost?.endDate,
          })
        break
      }
      default:
        throw new BadRequestException('INVALID GRANULARITY')
    }

    // update the forecast cost into the accruedCosts
    if (predictionCosts.length > 0) {
      predictionCosts.forEach((predictionCost) => {
        const accruedCost = accruedCosts.find((accruedCost) => {
          return (
            accruedCost.date?.getTime() === predictionCost.datetime.getTime() &&
            accruedCost.provider === predictionCost.provider
          )
        })
        if (accruedCost) {
          accruedCost.forecastInUsd =
            predictionCost.sum + accruedCost.amountInUsd
        } else {
          accruedCosts.push({
            date: predictionCost.datetime,
            amountInUsd: null,
            forecastInUsd: predictionCost.sum,
            provider: predictionCost.provider as CloudProvider,
          })
        }
      })
    }

    return accruedCosts
  }

  async groupByMonthly(
    orgId: number,
    cloudIdsMap: any,
    queryCost: CostQueryDto,
  ): Promise<CostOvertimeModel[]> {
    const results = {}
    const cost = await this.prisma.costMonthly.groupBy({
      by: ['cloudId', 'date'],
      _sum: {
        amountInUsd: true,
      },
      where: {
        cloudId: {
          in: Object.keys(cloudIdsMap),
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            ...VALID_INTEGRATION_WHERE,
          },
        },
        date: {
          gte: queryCost?.startDate,
          lte: queryCost?.endDate,
        },
      },
      orderBy: [
        {
          date: 'asc',
        },
      ],
    })

    for (const i of cost) {
      const key = `${cloudIdsMap[i.cloudId.toLowerCase()]}-${i.date}`
      if (!(key in results)) {
        results[key] = {
          ...i,
          amountInUsd: i._sum.amountInUsd,
          provider: cloudIdsMap[i.cloudId.toLowerCase()],
          _sum: undefined,
        }
      } else {
        results[key].amountInUsd += i._sum.amountInUsd
      }
    }
    return Object.values(results)
  }

  async groupByYearly(
    orgId: number,
    cloudIdsMap: any,
    queryCost: CostQueryDto,
  ): Promise<CostOvertimeModel[]> {
    const results = {}
    const cost = await this.prisma.costMonthly.groupBy({
      by: ['cloudId', 'date'],
      _sum: {
        amountInUsd: true,
      },
      where: {
        cloudId: {
          in: Object.keys(cloudIdsMap),
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            ...VALID_INTEGRATION_WHERE,
          },
        },
        date: {
          gte: queryCost?.startDate,
          lte: queryCost?.endDate,
        },
      },
      orderBy: [
        {
          date: 'asc',
        },
      ],
    })

    for (const i of cost) {
      const key = `${
        cloudIdsMap[i.cloudId.toLowerCase()]
      }-${i.date.getFullYear()}`
      if (!(key in results)) {
        results[key] = {
          ...i,
          date: new Date(`${i.date.getFullYear()}-01-01`),
          amountInUsd: i._sum.amountInUsd,
          provider: cloudIdsMap[i.cloudId.toLowerCase()],
          _sum: undefined,
        }
      } else {
        results[key].amountInUsd += i._sum.amountInUsd
      }
    }
    return Object.values(results)
  }

  async groupBySixMonths(
    orgId: number,
    cloudIdsMap: any,
    queryCost: CostQueryDto,
  ): Promise<CostOvertimeModel[]> {
    const results = {}
    const cost = await this.prisma.costMonthly.groupBy({
      by: ['cloudId', 'date'],
      _sum: {
        amountInUsd: true,
      },
      where: {
        cloudId: {
          in: Object.keys(cloudIdsMap),
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            ...VALID_INTEGRATION_WHERE,
          },
        },
        date: {
          gte: queryCost?.startDate,
          lte: queryCost?.endDate,
        },
      },
      orderBy: [
        {
          date: 'asc',
        },
      ],
    })

    for (const i of cost) {
      const year = i.date.getFullYear()
      let startDateOfYearHalf: Date
      if (
        i.date >= new Date(Date.UTC(year, 1, 1)) &&
        i.date < new Date(Date.UTC(year, 6, 1))
      )
        startDateOfYearHalf = new Date(Date.UTC(year, 1, 1))
      else {
        startDateOfYearHalf = new Date(Date.UTC(year, 5, 1))
      }
      const key = `${
        cloudIdsMap[i.cloudId.toLowerCase()]
      }-${startDateOfYearHalf.toISOString()}`
      if (!(key in results)) {
        results[key] = {
          ...i,
          date: startDateOfYearHalf,
          amountInUsd: i._sum.amountInUsd,
          provider: cloudIdsMap[i.cloudId.toLowerCase()],
          _sum: undefined,
        }
      } else {
        results[key].amountInUsd += i._sum.amountInUsd
      }
    }
    return Object.values(results)
  }

  async groupByWeekly(
    orgId: number,
    cloudIdsMap: any,
    queryCost: CostQueryDto,
  ): Promise<CostOvertimeModel[]> {
    const results = {}
    const cost = await this.prisma.costWeekly.groupBy({
      by: ['cloudId', 'startDate'],
      _sum: {
        amountInUsd: true,
      },
      where: {
        cloudId: {
          in: Object.keys(cloudIdsMap),
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            ...VALID_INTEGRATION_WHERE,
          },
        },
        startDate: {
          gte: queryCost?.startDate,
        },
        endDate: {
          lte: queryCost?.endDate,
        },
      },
      orderBy: [
        {
          startDate: 'asc',
        },
      ],
    })

    for (const i of cost) {
      const key = `${cloudIdsMap[i.cloudId.toLowerCase()]}-${i.startDate}`
      if (!(key in results)) {
        results[key] = {
          ...i,
          amountInUsd: i._sum.amountInUsd,
          provider: cloudIdsMap[i.cloudId.toLowerCase()],
          date: i.startDate,
          _sum: undefined,
        }
      } else {
        results[key].amountInUsd += i._sum.amountInUsd
      }
    }
    return Object.values(results)
  }

  async groupByQuarterly(
    orgId: number,
    cloudIdsMap: any,
    queryCost: CostQueryDto,
  ): Promise<CostOvertimeModel[]> {
    const results = {}
    const cost = await this.prisma.costMonthly.groupBy({
      by: ['cloudId', 'date'],
      _sum: {
        amountInUsd: true,
      },
      where: {
        cloudId: {
          in: Object.keys(cloudIdsMap),
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            ...VALID_INTEGRATION_WHERE,
          },
        },
        date: {
          gte: queryCost?.startDate,
          lte: queryCost?.endDate,
        },
      },
      orderBy: [
        {
          date: 'asc',
        },
      ],
    })

    for (const i of cost) {
      const startDateQuarter = moment.utc(i.date).startOf('quarter')
      const key = `${cloudIdsMap[i.cloudId.toLowerCase()]}-${startDateQuarter}`
      if (!(key in results)) {
        results[key] = {
          ...i,
          amountInUsd: i._sum.amountInUsd,
          provider: cloudIdsMap[i.cloudId.toLowerCase()],
          date: startDateQuarter.toDate(),
          _sum: undefined,
        }
      } else {
        results[key].amountInUsd += i._sum.amountInUsd
      }
    }

    return Object.values(results)
  }

  async queryCostByCloudIds(
    orgId: number,
    cloudIds: string[],
    startDate: Date,
    endDate: Date,
  ) {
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
    const orgQuery = IntegrationUtils.getStringSqlOrgIdQueryStatement(orgId)

    const rawQuery = `
    SELECT cd."cloudId", SUM(cd."amountInUsd") as _sum
    FROM cloud_provider_driver.cost_daily cd
    LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = cd."jobInfoId"
    LEFT JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
    ${orgQuery.join}
    WHERE
    i."isDeleted" = false
    AND ${orgQuery.where}
    ${startDate ? `AND cd."startDate" >= '${startDate.toISOString()}'` : ''}
    ${endDate ? `AND cd."startDate" <= '${endDate.toISOString()}'` : ''}
    ${cloudIdsWhereRaw}
    group by cd."cloudId"
    `
    const result = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<Array<{ id: number; key: string; value: string }>>(
        rawQuery,
      )
    return result.map((item: any) => ({
      cloudId: item.cloudId,
      _sum: {
        amountInUsd: item._sum,
      },
    }))
  }

  async groupByDaily(
    orgId: number,
    cloudIdsMap: any,
    queryCost: CostQueryDto,
  ): Promise<CostOvertimeModel[]> {
    const results = {}
    const cost = await this.prisma.costDaily.groupBy({
      by: ['cloudId', 'startDate'],
      _sum: {
        amountInUsd: true,
      },
      where: {
        cloudId: {
          in: Object.keys(cloudIdsMap),
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            ...VALID_INTEGRATION_WHERE,
          },
        },
        startDate: {
          gte: queryCost?.startDate,
        },
        endDate: {
          lte: queryCost?.endDate,
        },
      },
      orderBy: [
        {
          startDate: 'asc',
        },
      ],
    })
    await cost.forEach((item) => {
      const key = `${cloudIdsMap[item.cloudId.toLowerCase()]}-${item.startDate}`
      if (!(key in results)) {
        results[key] = {
          ...item,
          amountInUsd: item._sum.amountInUsd,
          provider: cloudIdsMap[item.cloudId.toLowerCase()],
          date: item.startDate,
          _sum: undefined,
        }
      } else {
        results[key].amountInUsd += item._sum.amountInUsd
      }
    })
    return Object.values(results)
  }

  async syncDaily(orgId: number, integrationId: number): Promise<JobOutput> {
    return await this.syncOne(
      orgId,
      integrationId,
      ResourceTypeEnum.COST_DAILY,
      CostTypesEnum.COST_DAILY,
    )
  }

  async syncMonthly(orgId: number, integrationId: number): Promise<JobOutput> {
    return await this.syncOne(
      orgId,
      integrationId,
      ResourceTypeEnum.COST_MONTHLY,
      CostTypesEnum.COST_MONTHLY,
    )
  }

  async syncWeekly(orgId: number, integrationId: number): Promise<JobOutput> {
    return await this.syncOne(
      orgId,
      integrationId,
      ResourceTypeEnum.COST_WEEKLY,
      CostTypesEnum.COST_WEEKLY,
    )
  }

  async syncQuarterly(
    orgId: number,
    integrationId: number,
  ): Promise<JobOutput> {
    return await this.syncOne(
      orgId,
      integrationId,
      ResourceTypeEnum.COST_QUARTERLY,
      CostTypesEnum.COST_QUARTERLY,
    )
  }

  async costTimelineByPeriod(
    orgId: number,
    filters: ScopeFilterDto[],
    period: DateRange,
    frequency: Frequency,
  ): Promise<SpendTrendEntity> {
    // Currently, we only support cost account level
    // With scope filter include account, provider
    const scopeFilterConditions = filters?.map((scope) => {
      const { type, operator, values } = scope
      switch (type) {
        case ScopeTypeEnum.ACCOUNT: {
          const accountIds = values.map((i) => Number.parseInt(i, 10)) || []
          return operator === ScopeOperatorEnum.IS
            ? Prisma.sql`ji."integrationId" IN (${Prisma.join(accountIds)})`
            : Prisma.sql`ji."integrationId" NOT IN (${Prisma.join(accountIds)})`
        }
        case ScopeTypeEnum.PROVIDER:
          return operator === ScopeOperatorEnum.IS
            ? Prisma.sql`i.provider::TEXT IN (${Prisma.join(values)})`
            : Prisma.sql`i.provider::TEXT NOT IN (${Prisma.join(values)})`
      }
    })

    const dateByFrequencyQuery = this.cloudCostUtils.getDateByFrequencyQuery(
      frequency,
      'cb', // CostBilling
    )
    const dateRangeCondition = Prisma.sql`cb.date >= ${period.from} AND cb.date < ${period.to}`
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const query = Prisma.sql`
      SELECT
        (${dateByFrequencyQuery}) AS "month",
        SUM("amountInUsd") AS "totalAmountInUsd"
      FROM cloud_provider_driver.cost_billing cb
        LEFT JOIN cloud_provider_driver.job_info ji ON cb."jobInfoId" = ji.id
        LEFT JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
        ${orgQuery.join}
      WHERE ji."isDeleted" = FALSE
        AND i."isDeleted" = FALSE
        AND i.status = 'ACTIVE'
        AND ${orgQuery.where}
        AND ${dateRangeCondition}
        AND ${Prisma.join(scopeFilterConditions, ' AND ')}
      GROUP BY month
      ORDER BY month ASC;
    `
    const accountCost = await this.prisma.$queryRaw<
      { month: string; totalAmountInUsd: number }[]
    >(query)
    const costByMonth = accountCost?.map((item) => ({
      date: moment.utc(item.month).toDate(),
      value: item.totalAmountInUsd,
    }))
    return {
      spendOvertime: costByMonth,
    }
  }

  async getTotalCostByLastPeriod(
    orgId: number,
    filters: ScopeFilterDto[],
    frequency: string,
  ): Promise<TotalCostModel> {
    const rangeTime = PrismaUtils.buildCostDailyFilter(frequency, new Date(), 0)

    return await this.getTotalCostByPeriod(orgId, filters, frequency, rangeTime)
  }

  async getTotalCostByPeriod(
    orgId: number,
    filters: ScopeFilterDto[],
    frequency: string,
    rangeTime: {
      [x: string]: {
        gte: Date
        lte: Date
      }
    },
  ): Promise<TotalCostModel> {
    const scopeFilterQuery = await PrismaUtils.buildScopeFilterQuery(
      filters,
      orgId,
      this.prisma,
    )
    const costDailyDateRangeFilter = rangeTime
    const dateRangeQuery =
      costDailyDateRangeFilter.date || costDailyDateRangeFilter.startDate

    const costLevel = this.getCostLevel(scopeFilterQuery)
    let forecast: number = undefined

    switch (costLevel) {
      case CostLevelEnum.ACCOUNT_LEVEL: {
        const acountCost = await this.prisma.costBilling.aggregate({
          where: {
            AND: scopeFilterQuery,
            jobInfo: {
              integration: {
                ...VALID_INTEGRATION_WHERE,
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              },
            },
            date: dateRangeQuery,
          },
          _sum: {
            amountInUsd: true,
          },
        })

        // Get forecast from cost_daily_by_account.forecastInUsd
        let forecast = 0
        try {
          const { accountIds, providers } = this.extractAccountAndProviderFromFilters(
            filters,
          )

          const startDate = dateRangeQuery.gte
          const endDate = dateRangeQuery.lte

          if (accountIds.length > 0 && providers.length > 0) {
            // Filter by both provider and account IDs
            const providerValues = providers.map((p) => Prisma.sql`${p}`)
            const forecastQuery = Prisma.sql`
              SELECT 
                COALESCE(SUM(
                  CASE 
                    WHEN c."forecastInUsd" IS NULL OR c."forecastInUsd"::text = 'NaN' 
                    THEN 0 
                    ELSE c."forecastInUsd" 
                  END
                ), 0) as forecast
              FROM cloud_provider_driver.cost_daily_by_account c
              INNER JOIN cloud_provider_driver.integration i ON c."integrationId" = i.id
              WHERE c.provider IN (${Prisma.join(providerValues)})
                AND c."integrationId" IN (${Prisma.join(accountIds)})
                AND i."orgId" = ${orgId}
                AND c.date >= ${startDate}
                AND c.date <= ${endDate}
            `
            const forecastResult = await this.prisma
              .connectSlaveDB()
              .$queryRaw<{ forecast: number }[]>(forecastQuery)
            forecast = forecastResult[0]?.forecast || 0
          } else if (accountIds.length > 0) {
            // Filter by account IDs only
            const forecastQuery = Prisma.sql`
              SELECT 
                COALESCE(SUM(
                  CASE 
                    WHEN "forecastInUsd" IS NULL OR "forecastInUsd"::text = 'NaN' 
                    THEN 0 
                    ELSE "forecastInUsd" 
                  END
                ), 0) as forecast
              FROM cloud_provider_driver.cost_daily_by_account
              WHERE "integrationId" IN (${Prisma.join(accountIds)})
                AND date >= ${startDate}
                AND date <= ${endDate}
            `
            const forecastResult = await this.prisma
              .connectSlaveDB()
              .$queryRaw<{ forecast: number }[]>(forecastQuery)
            forecast = forecastResult[0]?.forecast || 0
          } else if (providers.length > 0) {
            // Filter by provider only (must join with integration to filter by orgId)
            const providerValues = providers.map((p) => Prisma.sql`${p}`)
            const forecastQuery = Prisma.sql`
              SELECT 
                COALESCE(SUM(
                  CASE 
                    WHEN c."forecastInUsd" IS NULL OR c."forecastInUsd"::text = 'NaN' 
                    THEN 0 
                    ELSE c."forecastInUsd" 
                  END
                ), 0) as forecast
              FROM cloud_provider_driver.cost_daily_by_account c
              INNER JOIN cloud_provider_driver.integration i ON c."integrationId" = i.id
              WHERE c.provider IN (${Prisma.join(providerValues)})
                AND i."orgId" = ${orgId}
                AND c.date >= ${startDate}
                AND c.date <= ${endDate}
            `
            const forecastResult = await this.prisma
              .connectSlaveDB()
              .$queryRaw<{ forecast: number }[]>(forecastQuery)
            forecast = forecastResult[0]?.forecast || 0
          }
        } catch (error) {
          this.logger.error(
            'Error querying forecast from cost_daily_by_account',
            error instanceof Error ? error.stack : undefined,
          )
          forecast = 0
        }

        return {
          currency: 'USD',
          value: acountCost._sum.amountInUsd || 0,
          forecast,
        }
      }

      case CostLevelEnum.PERSPECTIVE_LEVEL: {
        // example output: [{"productId":{"in":[32]}}]
        const productIdsQuery = scopeFilterQuery
          .filter((i) => i.productMapping?.some?.productId)
          .map((i) => {
            return {
              productId: i.productMapping?.some?.productId,
            }
          })

        const productIds = productIdsQuery.flatMap((i) => i.productId.in)

        const productCost = await this.prisma.costDailyByProduct.aggregate({
          where: {
            AND: productIdsQuery,
            date: dateRangeQuery,
          },
          _sum: {
            actualCostInUsd: true,
          },
        })
        const value = productCost._sum.actualCostInUsd || 0

        // Get forecast from cost_daily_by_product.forecastInUsd
        try {
          const startDate = dateRangeQuery.gte
          const endDate = dateRangeQuery.lte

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
              AND "productId" IN (${Prisma.join(productIds)})
              AND date >= ${startDate}
              AND date <= ${endDate}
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

        return {
          currency: 'USD',
          value,
          forecast,
        }
      }

      case CostLevelEnum.ASSET_WITH_ALLOCATION_LEVEL: {
        const baseWhere = {
          isDeleted: false,
          jobInfo: {
            integration: {
              isDeleted: false,
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            },
          },
        }

        const productIds = (scopeFilterQuery[0] as any).productMapping?.some
          ?.productId?.in

        let productId = 0

        if (productIds?.length) {
          productId = productIds[0]
        }

        const productMappings = await this.prisma.productMapping.findMany({
          where: {
            isDeleted: false,
            productId,
            orgId,
            resourceData: {
              AND: scopeFilterQuery,
              ...baseWhere,
            },
          },
          select: {
            percentValue: true,
            resourceData: {
              select: {
                cloudId: true,
              },
            },
          },
        })

        const costAllocationMap = new Map<string, number>()

        for (const productMapping of productMappings) {
          costAllocationMap.set(
            productMapping.resourceData?.cloudId?.toLowerCase(),
            productMapping.percentValue,
          )
        }

        const costs = await this.prisma[
          PrismaUtils.getPrismaModelByFrequency(frequency)
        ].groupBy({
          by: ['cloudId'],
          where: {
            cloudId: {
              in: Array.from(costAllocationMap.keys()),
              mode: 'insensitive',
            },
            jobInfo: {
              integration: {
                orgId,
                isDeleted: false,
              },
            },
            ...costDailyDateRangeFilter,
          },
          _sum: {
            amountInUsd: true,
          },
        })

        const cost = costs.reduce((sum, cost) => {
          const fullAccuredCost = cost._sum.amountInUsd
          const allocation = costAllocationMap.get(cost.cloudId?.toLowerCase())

          return sum + (fullAccuredCost * allocation) / 100
        }, 0)

        return {
          currency: 'USD',
          value: cost || 0,
        }
      }

      case CostLevelEnum.ASSET_LEVEL: {
        const baseWhere = {
          isDeleted: false,
          jobInfo: {
            integration: {
              isDeleted: false,
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            },
          },
        }

        let resourceData = []

        try {
          resourceData = await this.prisma
            .withExtension()
            .resourceData.findMany({
              where: {
                AND: scopeFilterQuery,
                ...baseWhere,
              },
              select: {
                id: true,
                cloudId: true,
              },
            })
        } catch (e) {
          logger.error(e)
        }

        const costDailySum = await this.prisma[
          PrismaUtils.getPrismaModelByFrequency(frequency)
        ].aggregate({
          where: {
            cloudId: {
              in: resourceData.map((i) => i.cloudId),
              mode: 'insensitive',
            },
            jobInfo: {
              integration: {
                orgId,
                isDeleted: false,
              },
            },
            ...costDailyDateRangeFilter,
          },
          _sum: {
            amountInUsd: true,
          },
        })

        if (
          resourceData.length === 0 &&
          DateUtil.canRunPrediction({
            from: dateRangeQuery.gte,
            to: dateRangeQuery.lte,
          })
        ) {
          // If no asset found, get the prediction cost for the current month by product IDs
          // Get the prediction cost for the current month by asset IDs
          const predictionCost =
            await this.getPredictionsEndOfCurrentMonthByAssetIds(
              resourceData.map((i) => i.id),
            )

          // If there is a prediction cost, add it to the current cost to get the forecast cost
          // If there is no prediction cost, the forecast cost remains undefined
          forecast = predictionCost[0]?.sum
            ? costDailySum._sum.amountInUsd + predictionCost[0]?.sum
            : undefined
        }

        return {
          currency: 'USD',
          value: costDailySum._sum.amountInUsd || 0,
          forecast,
        }
      }

      default: {
        this.logger.warn(
          'Invalid cost level: ',
          JSON.stringify(scopeFilterQuery),
        )

        return {
          currency: 'USD',
          value: 0,
        }
      }
    }
  }

  async triggerHistoricalAWSCost(orgId?: number) {
    const awsIntegrations = await this.prisma.integration.findMany({
      where: {
        orgId,
        provider: CloudProvider.AWS,
        isDeleted: false,
        status: IntegrationStatus.ACTIVE,
      },
    })

    for (const integration of awsIntegrations) {
      await this.triggerHistoricalAWSCostIntegration(integration)
    }

    return true
  }

  async triggerHistoricalAWSCostIntegration(integration: Integration) {
    const jobCostCommon = await this.prisma.jobInfo.findFirst({
      where: {
        integrationId: integration.id,
        resourceType: {
          name: ResourceTypeEnum.COST_COMMON,
        },
      },
    })

    const jobId = jobCostCommon.id
    const months = 4
    const today = new Date()
    for (let i = 1; i <= months; i++) {
      const startDate = moment(today)
        .subtract(30 * i, 'days')
        .format(DATE_FORMAT.DATE)
      const endDate = moment(today)
        .subtract(30 * (i - 1), 'days')
        .format(DATE_FORMAT.DATE)
      const awsService = new AwsCostDailyByTagApiService(this.securityService)
      const costInRange = await awsService.fetchAll(
        integration,
        startDate,
        endDate,
      )

      const costTransformed = AwsCostDailyByTagTransform(jobId, costInRange)

      this.logger.log({
        description: 'triggerHistoricalAWSCostIntegration',
        integrationId: integration.id,
        jobId: jobId,
        orgId: integration.orgId,
        totalCostData: costTransformed.length,
        startDate,
        endDate,
      })

      if (costTransformed.length) {
        await this.syncCostToDb(
          jobId,
          integration,
          this.costCommonService,
          costTransformed,
        )
      }
    }

    // pull 14 day aws
    const service14day = new AwsCostDaily14DaysApiService(this.securityService)
    const dataCost14day = await service14day.fetchAll(integration)
    const cost14DaysTransformed = AwsCostDaily14DaysTransform(
      jobId,
      dataCost14day,
    )
    this.logger.log({
      description: 'triggerHistoricalDataCost14day',
      integrationId: integration.id,
      jobId: jobId,
      orgId: integration.orgId,
      totalCostData: cost14DaysTransformed.length,
    })
    if (cost14DaysTransformed.length) {
      await this.syncCostToDb(
        jobId,
        integration,
        this.costCommonService,
        cost14DaysTransformed,
      )
    }
  }

  /**
   * Aggregate potential savings current month by provider
   * Aggregate from implemented in current month vs active recommendation
   * @param orgId number
   * @param dto PotentialSavingCurrentMonthByProviderInput
   * @returns Promise<PotentialSavingCurrentMonthByProviderOutput>
   */
  async getPotentialSavingCurrentMonthByProvider(
    orgId: number,
    dto: PotentialSavingCurrentMonthByProviderInput,
  ): Promise<PotentialSavingCurrentMonthByProviderOutput> {
    const implement = await this.getCostImplementedRecommendations(orgId, dto)
    const active = await this.getCostActivedRecommendations(orgId, dto)
    const saving = implement + active

    const customImplement = await this.getCostImplementedRecommendations(
      orgId,
      dto,
      true,
    )
    const customActive = await this.getCostActivedRecommendations(
      orgId,
      dto,
      true,
    )
    const custom = customImplement + customActive
    return {
      total: saving,
      totalOfCustom: custom,
    }
  }

  async getCostImplementedRecommendations(
    orgId: number,
    dto: PotentialSavingCurrentMonthByProviderInput,
    isCustom?: boolean,
  ): Promise<number> {
    const { provider, currentDate, resourceTypeNames, period } = dto
    const startOfMonth = Time.getStartOfMonth(currentDate)
    const cloudProvider = CloudProvider[provider] || undefined
    let implementedRecommendations = await this.prisma.recommendation.findMany({
      where: {
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            isDeleted: false,
            provider: cloudProvider,
          },
        },
        isDeleted: false,
        state: RecommendationState.IMPLEMENTED,
        isCustom,
        updatedAt: {
          gte: period ? period.from : startOfMonth,
          lt: period?.to,
        },
        resourceData: {
          container: {
            resourceData: {
              jobInfo: {
                resourceType: {
                  name: {
                    in: resourceTypeNames?.map((i) => i.toString()),
                  },
                },
              },
            },
          },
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
    })

    implementedRecommendations = implementedRecommendations.filter(
      (recommendation) => recommendation.resourceData?.isDeleted !== true,
    )

    const potentialCost = implementedRecommendations.reduce((sum, item) => {
      return sum + (item.potentialSaving || 0)
    }, 0)

    return potentialCost
  }

  async getCostActivedRecommendations(
    orgId: number,
    dto: PotentialSavingCurrentMonthByProviderInput,
    isCustom?: boolean,
  ): Promise<number> {
    const { provider, resourceTypeNames, period } = dto
    const cloudProvider = CloudProvider[provider] || undefined
    let activeRecommendations = await this.prisma.recommendation.findMany({
      where: {
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            isDeleted: false,
            provider: cloudProvider,
          },
        },
        isDeleted: false,
        state: RecommendationState.ACTIVE,
        updatedAt: period
          ? {
              gte: period.from,
              lt: period.to,
            }
          : undefined,
        isCustom: isCustom,
        resourceData: {
          container: {
            resourceData: {
              jobInfo: {
                resourceType: {
                  name: {
                    in: resourceTypeNames?.map((i) => i.toString()),
                  },
                },
              },
            },
          },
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
    })

    activeRecommendations = activeRecommendations.filter(
      (recommendation) => recommendation.resourceData?.isDeleted !== true,
    )

    const potentialCost = activeRecommendations.reduce((sum, item) => {
      return sum + (item.potentialSaving || 0)
    }, 0)

    return potentialCost
  }

  /**
   * Aggregate cost by range time
   * @param orgId number
   * @param dto TotalCostRangeTimeInput
   * @param granularity CostGranularityEnum
   * @returns Promise<TotalCostRangeTimeOutput[]>
   */
  async getTotalCostByRangeTime(
    orgId: number,
    dto: TotalCostRangeTimeInput,
    granularity: CostGranularityEnum,
  ): Promise<TotalCostRangeTimeOutput[]> {
    const { provider, currentDate } = dto
    let { startDate, endDate } = dto
    const cloudProvider = CloudProvider[provider] || undefined

    if (!startDate || !endDate) {
      if (!currentDate)
        throw new BadRequestException(ErrorMessage.INVALID_TIME_RANGE)
      endDate = currentDate
    }

    switch (granularity) {
      case CostGranularityEnum.DAILY: {
        if (!startDate || !endDate) {
          startDate = new Date(
            moment(currentDate)
              .subtract(DEFAULT_THIRTY_DAYS, 'days')
              .format(DATE_FORMAT.DATE),
          )
        }
        const daily = await this.costBillingService.groupByDaily(
          orgId,
          {
            startDate,
            endDate,
          },
          cloudProvider,
        )

        return this.aggregateByDate(daily)
      }
      case CostGranularityEnum.WEEKLY: {
        if (!startDate || !endDate) {
          startDate = new Date(
            moment(currentDate)
              .subtract(DEFAULT_THREE_MONTHS, 'months')
              .format(DATE_FORMAT.DATE),
          )
        }
        const weekly = await this.costBillingService.groupByWeekly(
          orgId,
          {
            startDate,
            endDate,
          },
          cloudProvider,
        )
        return this.aggregateByDate(weekly)
      }

      case CostGranularityEnum.MONTHLY: {
        if (!startDate || !endDate) {
          startDate = new Date(
            moment(currentDate)
              .subtract(DEFAULT_TWELVE_MONTHS, 'months')
              .format(DATE_FORMAT.DATE),
          )
        }
        const monthly = await this.costBillingService.groupByMonthly(
          orgId,
          {
            startDate,
            endDate,
          },
          cloudProvider,
        )
        return this.aggregateByDate(monthly)
      }

      default:
        return []
    }
  }

  async getTotalCostByDaily(
    orgId: number,
    startDate: Date,
    endDate: Date,
    provider: CloudProvider,
    cloudIds: string[],
  ): Promise<TotalCostRangeTimeOutput[]> {
    const providerFilter = provider ? `i."provider" = '${provider}'` : 'TRUE'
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
    const orgQuery = IntegrationUtils.getStringSqlOrgIdQueryStatement(orgId)
    const rawQuery = `
      SELECT cd."startDate", SUM(cd."amountInUsd") as _sum
      FROM cloud_provider_driver.cost_daily cd
      LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = cd."jobInfoId"
      LEFT JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
      ${orgQuery.join}
      WHERE
      i."isDeleted" = false
      AND ${orgQuery.where}
      AND ${providerFilter}
      ${startDate ? `AND cd."startDate" >= '${startDate.toISOString()}'` : ''}
      ${endDate ? `AND cd."startDate" <= '${endDate.toISOString()}'` : ''}
      ${cloudIdsWhereRaw}
      group by cd."startDate"
      order by cd."startDate" asc
    `
    const result = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<Array<{ id: number; key: string; value: string }>>(
        rawQuery,
      )

    return result.map((item: any) => ({
      label: moment(item.startDate).format(DATE_FORMAT.DATE),
      date: item.startDate,
      total: item._sum,
    }))
  }

  async getTotalCostByWeekly(
    orgId: number,
    startDate: Date,
    endDate: Date,
    provider: CloudProvider,
    cloudIds: string[],
  ): Promise<TotalCostRangeTimeOutput[]> {
    const cost = await this.prisma.costWeekly.groupBy({
      by: ['startDate'],
      _sum: { amountInUsd: true },
      where: {
        jobInfo: {
          integration: {
            provider,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            ...VALID_INTEGRATION_WHERE,
          },
        },
        startDate: { gte: startDate, lte: endDate },
        cloudId: { in: cloudIds, mode: 'insensitive' },
      },
      orderBy: [{ startDate: 'asc' }],
    })

    return cost.map((i) => ({
      label: moment(i.startDate).format(DATE_FORMAT.DATE),
      date: i.startDate,
      total: i._sum.amountInUsd,
    }))
  }

  async getTotalCostByMonthly(
    orgId: number,
    startDate: Date,
    endDate: Date,
    provider: CloudProvider,
    cloudIds: string[],
  ): Promise<TotalCostRangeTimeOutput[]> {
    const cost = await this.prisma.costMonthly.groupBy({
      by: ['date'],
      _sum: { amountInUsd: true },
      where: {
        jobInfo: {
          integration: {
            provider,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            ...VALID_INTEGRATION_WHERE,
          },
        },
        date: { gte: startDate, lte: endDate },
        cloudId: { in: cloudIds, mode: 'insensitive' },
      },
      orderBy: [{ date: 'asc' }],
    })

    return cost.map((i) => ({
      label: moment(i.date).format(DATE_FORMAT.DATE),
      date: i.date,
      total: i._sum.amountInUsd,
    }))
  }

  /**
   * Aggregate potential savings by range time
   * @param orgId number
   * @param dto TotalCostRangeTimeInput
   * @param granularity CostGranularityEnum
   * @returns Promise<TotalCostRangeTimeOutput[]>
   */
  async getPotentialSavingByRangeTime(
    orgId: number,
    dto: PotentialSavingRangeTimeInput,
    granularity: CostGranularityEnum,
  ): Promise<PotentialSavingRangeTimeOutput[]> {
    const { provider, currentDate } = dto
    let { startDate, endDate } = dto
    const cloudProvider = CloudProvider[provider] || undefined

    if (!startDate || !endDate) {
      if (!currentDate)
        throw new BadRequestException(ErrorMessage.INVALID_TIME_RANGE)
      endDate = currentDate
    }

    switch (granularity) {
      case CostGranularityEnum.DAILY:
        if (!startDate || !endDate) {
          startDate = new Date(
            moment(currentDate)
              .subtract(DEFAULT_THIRTY_DAYS, 'days')
              .format(DATE_FORMAT.DATE),
          )
        }
        return this.getPotentialSavingByDaily(
          orgId,
          startDate,
          endDate,
          cloudProvider,
        )

      case CostGranularityEnum.WEEKLY:
        if (!startDate || !endDate) {
          startDate = new Date(
            moment(currentDate)
              .subtract(DEFAULT_THREE_MONTHS, 'months')
              .format(DATE_FORMAT.DATE),
          )
        }
        return this.getPotentialSavingByWeekly(
          orgId,
          startDate,
          endDate,
          cloudProvider,
        )

      case CostGranularityEnum.MONTHLY:
        if (!startDate || !endDate) {
          startDate = new Date(
            moment(currentDate)
              .subtract(DEFAULT_TWELVE_MONTHS, 'months')
              .format(DATE_FORMAT.DATE),
          )
        }
        return this.getPotentialSavingByMonthly(
          orgId,
          startDate,
          endDate,
          cloudProvider,
        )

      default:
        return []
    }
  }

  async getPotentialSavingByDaily(
    orgId: number,
    startDate: Date,
    endDate: Date,
    provider: CloudProvider,
  ): Promise<TotalCostRangeTimeOutput[]> {
    const cost = await this.prisma.statisticDaily.groupBy({
      by: ['date'],
      _sum: { value: true },
      where: {
        type: {
          in: [
            StatisticalTypeEnum.POTENTIAL_SAVING,
            StatisticalTypeEnum.POTENTIAL_SAVING_CUSTOM,
          ],
        },
        integration: {
          provider,
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          ...VALID_INTEGRATION_WHERE,
        },
        date: { gte: startDate, lte: endDate },
      },
      orderBy: [{ date: 'asc' }],
    })

    return cost.map((i) => {
      const label = moment(i.date).format(DATE_FORMAT.DATE)
      return { label, date: new Date(label), total: i._sum.value }
    })
  }

  async getPotentialSavingByWeekly(
    orgId: number,
    startDate: Date,
    endDate: Date,
    provider: CloudProvider,
  ): Promise<TotalCostRangeTimeOutput[]> {
    const results = {}

    const cost = await this.getPotentialSavingByDaily(
      orgId,
      startDate,
      endDate,
      provider,
    )

    for (const i of cost) {
      const key = moment.utc(i.date).startOf('week').format(DATE_FORMAT.DATE)
      if (!(key in results)) {
        results[key] = { label: key, date: new Date(key), total: i.total }
      } else {
        results[key].total += i.total
      }
    }

    return Object.values(results)
  }

  async getPotentialSavingByMonthly(
    orgId: number,
    startDate: Date,
    endDate: Date,
    provider: CloudProvider,
  ): Promise<TotalCostRangeTimeOutput[]> {
    const results = {}

    const cost = await this.getPotentialSavingByDaily(
      orgId,
      startDate,
      endDate,
      provider,
    )
    for (const i of cost) {
      const mDate = moment.utc(i.date).startOf('month')
      const key = mDate.format(DATE_FORMAT.DATE)
      if (!(key in results)) {
        results[key] = {
          label: key,
          date: mDate.toDate(),
          total: i.total,
        }
      } else {
        results[key].total += i.total
      }
    }

    return Object.values(results)
  }

  /**
   * Aggregate total of cost last month by range time
   * @param dto AggregateCostRangeTimeDto
   * @param resourceDataIds number[]
   * @returns Promise<number>
   */
  private async getSumCostLastMonthByRangeTime(
    dto: AggregateCostRangeTimeDto,
    resourceDataIds?: number[],
  ): Promise<number> {
    try {
      const { orgId, startDate, endDate, provider, resourceTypeNames } = dto
      const baseWhere = {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        provider,
      }

      const resourceData = await this.prisma
        .withExtension()
        .resourceData.findMany({
          where: {
            jobInfo: {
              integration: {
                ...VALID_INTEGRATION_WHERE,
                ...baseWhere,
              },
              resourceType: {
                name: {
                  in:
                    resourceTypeNames?.length > 0
                      ? resourceTypeNames
                      : undefined,
                },
              },
            },
            id:
              resourceDataIds && !ArrayUtils.isEmpty(resourceDataIds)
                ? { in: resourceDataIds }
                : undefined,
          },
          select: { cloudId: true },
        })

      const cloudIds = resourceData.map((i) => i.cloudId)
      const cost = await this.getTotalCostByDaily(
        orgId,
        startDate,
        endDate,
        provider,
        cloudIds,
      )

      return cost.reduce((a, v) => a + v.total, 0)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async getProductCost(
    productIds: number[],
    period: DateRange,
  ): Promise<number> {
    const productCost = await this.prisma.costDailyByProduct.aggregate({
      where: {
        productId: { in: productIds },
        date: {
          gte: period.from,
          lte: period.to,
        },
      },
      _sum: {
        actualCostInUsd: true,
      },
    })

    return productCost._sum.actualCostInUsd
  }

  aggregateByDate(data: CostOvertimeModel[]): TotalCostRangeTimeOutput[] {
    const results: Record<string, TotalCostRangeTimeOutput> = {}
    for (const i of data) {
      const key = moment(i.date).format(DATE_FORMAT.DATE)
      if (!(key in results)) {
        results[key] = { label: key, date: new Date(key), total: i.amountInUsd }
      } else {
        results[key].total += i.amountInUsd
      }
    }

    return Object.values(results).sort(
      (a, b) => a.date.getTime() - b.date.getTime(),
    )
  }

  /**
   * Extract account IDs and providers from filters
   */
  private extractAccountAndProviderFromFilters(filters: ScopeFilterDto[]): {
    accountIds: number[]
    providers: string[]
  } {
    const accountIds: number[] = []
    const providers: string[] = []

    if (!filters || filters.length === 0) {
      return { accountIds, providers }
    }

    for (const filter of filters) {
      if (filter.type === ScopeTypeEnum.ACCOUNT && filter.values) {
        const ids = filter.values.map((v) =>
          typeof v === 'number' ? v : Number.parseInt(String(v), 10),
        )
        accountIds.push(...ids)
      } else if (filter.type === ScopeTypeEnum.PROVIDER && filter.values) {
        const providerValues = filter.values.map((v) => String(v))
        providers.push(...providerValues)
      }
    }

    return { accountIds, providers }
  }

  getCostLevel(scopeFilterQuery: any[]): CostLevelEnum {
    // If there is no filter, we can get account level cost
    if (scopeFilterQuery && scopeFilterQuery.length === 0) {
      return CostLevelEnum.ACCOUNT_LEVEL
    }
    // If scopeFilterQuery is contain only provider and account, we can get account level cost
    const costLevelCountScope = scopeFilterQuery.filter(
      (i) =>
        (i?.jobInfo?.integration &&
          typeof i.jobInfo.integration === 'object' &&
          'provider' in i.jobInfo.integration) ||
        (i?.jobInfo &&
          typeof i.jobInfo === 'object' &&
          'integrationId' in i.jobInfo),
    ).length
    if (costLevelCountScope === scopeFilterQuery.length) {
      return CostLevelEnum.ACCOUNT_LEVEL
    }

    const perspectiveLevelCountScope = scopeFilterQuery.filter(
      (i) =>
        i?.productMapping?.some &&
        typeof i.productMapping?.some === 'object' &&
        'productId' in i.productMapping.some,
    ).length

    if (perspectiveLevelCountScope === scopeFilterQuery.length) {
      return CostLevelEnum.PERSPECTIVE_LEVEL
    }

    const categoryLevelCountScope = scopeFilterQuery.filter(
      (i) => i.jobInfo?.resourceType?.name,
    ).length

    if (
      perspectiveLevelCountScope > 0 &&
      categoryLevelCountScope > 0 &&
      perspectiveLevelCountScope + categoryLevelCountScope ===
        scopeFilterQuery.length
    ) {
      return CostLevelEnum.ASSET_WITH_ALLOCATION_LEVEL
    }

    // If scopeFilterQuery is not it two cases above, we can get asset level cost
    return CostLevelEnum.ASSET_LEVEL
  }

  private async getPredictionCostDaily(
    forecastCostInput: ForecastCostInput,
  ): Promise<Array<ForecastCostOutput>> {
    const { orgId } = forecastCostInput
    const numberPointAccruedCost = 5
    const numberPointPrediction = 7
    const endDate =
      forecastCostInput?.endDate ||
      moment().startOf('day').add(numberPointPrediction, 'days').toDate()
    const startDate =
      forecastCostInput?.startDate ||
      moment(endDate).subtract(numberPointAccruedCost, 'days').toDate()

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const queryPrediction = Prisma.sql`
SELECT SUM(cpd."amountInUsd") AS sum, i.provider AS provider, cpd.date as datetime
FROM cloud_provider_driver.cost_prediction_daily cpd
         LEFT JOIN cloud_provider_driver.resource_data rd ON rd.id = cpd."resourceDataId"
         LEFT JOIN cloud_provider_driver.job_info ji on rd."jobInfoId" = ji.id
         LEFT JOIN cloud_provider_driver.integration i on ji."integrationId" = i.id
         ${orgQuery.join}
WHERE cpd.date >= ${startDate}
  AND cpd.date <= ${endDate}
  AND rd."isDeleted" = false
  AND ji."isDeleted" = false
  AND ${orgQuery.where}
  AND i."isDeleted" = false
  AND i.provider IS NOT NULL
GROUP BY i.provider, cpd.date
ORDER BY cpd.date, i.provider;
        `
    return this.prisma
      .connectSlaveDB()
      .$queryRaw<Array<ForecastCostOutput>>(queryPrediction)
  }

  private async getPredictionCostWeekly(forecastCostInput: ForecastCostInput) {
    const { orgId } = forecastCostInput
    const numberPointAccruedCost = 5
    const numberPointPrediction = 7
    const endDate =
      forecastCostInput?.endDate ||
      moment().utc().startOf('day').add(numberPointPrediction, 'weeks').toDate()
    const startDate =
      forecastCostInput?.startDate ||
      moment(endDate).utc().subtract(numberPointAccruedCost, 'weeks').toDate()

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const queryPrediction = Prisma.sql`
SELECT SUM(cpd."amountInUsd") AS sum, i.provider as provider, date_trunc('week', cpd.date + INTERVAL '1 day') - INTERVAL '1 day' AS datetime
FROM cloud_provider_driver.cost_prediction_daily cpd
         LEFT JOIN cloud_provider_driver.resource_data rd ON rd.id = cpd."resourceDataId"
         LEFT JOIN cloud_provider_driver.job_info ji on rd."jobInfoId" = ji.id
         LEFT JOIN cloud_provider_driver.integration i on ji."integrationId" = i.id
         ${orgQuery.join}
WHERE cpd.date >= ${startDate}
  AND cpd.date <= ${endDate}
  AND rd."isDeleted" = false
  AND ji."isDeleted" = false
  AND ${orgQuery.where}
  AND i."isDeleted" = false
  AND i.provider IS NOT NULL
GROUP BY i.provider, datetime
ORDER BY datetime, i.provider;
        `
    return this.prisma
      .connectSlaveDB()
      .$queryRaw<Array<ForecastCostOutput>>(queryPrediction)
  }

  private async getPredictionCostMonthly(forecastCostInput: ForecastCostInput) {
    const { orgId } = forecastCostInput
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const queryPredictionNext2Months = Prisma.sql`
SELECT SUM(cpd."amountInUsd") AS sum, i.provider as provider, date_trunc('month', cpd.date) as datetime
FROM cloud_provider_driver.cost_prediction_daily cpd
         LEFT JOIN cloud_provider_driver.resource_data rd ON rd.id = cpd."resourceDataId"
         LEFT JOIN cloud_provider_driver.job_info ji on rd."jobInfoId" = ji.id
         LEFT JOIN cloud_provider_driver.integration i on ji."integrationId" = i.id
         ${orgQuery.join}
WHERE cpd.date >= (date_trunc('month', NOW()::DATE) + INTERVAL '1 month')::DATE
  AND cpd.date <= (date_trunc('month', NOW()::DATE) + INTERVAL '2 month')::DATE
  AND rd."isDeleted" = false
  AND ji."isDeleted" = false
  AND ${orgQuery.where}
  AND i."isDeleted" = false
  AND i.provider IS NOT NULL
GROUP BY i.provider, datetime
ORDER BY datetime, i.provider;
        `
    const predictionNext2Months = await this.prisma
      .connectSlaveDB()
      .$queryRaw<Array<ForecastCostOutput>>(queryPredictionNext2Months)

    const queryPredictionCurrentMonth = Prisma.sql`
SELECT SUM(cpd."amountInUsd") AS sum, i.provider as provider, date_trunc('month', cpd.date) as datetime
FROM cloud_provider_driver.cost_prediction_daily cpd
         LEFT JOIN cloud_provider_driver.resource_data rd ON rd.id = cpd."resourceDataId"
         LEFT JOIN cloud_provider_driver.job_info ji on rd."jobInfoId" = ji.id
         LEFT JOIN cloud_provider_driver.integration i on ji."integrationId" = i.id
         ${orgQuery.join}
WHERE cpd.date = NOW()::DATE
  AND rd."isDeleted" = false
  AND ji."isDeleted" = false
  AND ${orgQuery.where}
  AND i."isDeleted" = false
  AND i.provider IS NOT NULL
GROUP BY i.provider, datetime
ORDER BY datetime, i.provider;
        `
    const predictionCurrentMonth = await this.prisma
      .connectSlaveDB()
      .$queryRaw<Array<ForecastCostOutput>>(queryPredictionCurrentMonth)

    return predictionCurrentMonth.concat(predictionNext2Months)
  }

  /**
   * Aggregate annual potential savings by provider
   * Aggregate from implemented in current month vs active recommendation
   * @param orgId number
   * @param dto PotentialSavingCurrentMonthByProviderInput
   * @returns Promise<PotentialSavingCurrentMonthByProviderOutput>
   */
  async getAnnualPotentialSavingByProvider(
    orgId: number,
    dto: AnnualPotentialSavingByProviderInput,
  ): Promise<AnnualPotentialSavingByProviderOutput> {
    const potential = await this.getPotentialSavingCurrentMonthByProvider(
      orgId,
      dto,
    )

    return {
      total: potential.total * MONTH_OF_POTENTIAL_ANNUAL_YEAR,
    }
  }

  async getCostAnalyticDetail(
    orgId: number,
    input: CostAnalyticSummaryInput,
  ): Promise<BaseCostAnalyticDetail[]> {
    const { period, accountIds, providers } = input

    const accountFilter = Prisma.sql`i.id = ANY(${accountIds})`
    const providerFilter = Prisma.sql`i.provider::text = ANY(${providers})`

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const query = Prisma.sql`
      SELECT
        i.provider,
        MAX(cb."currencyUnit") AS "currencyUnit",
        SUM(cb."amountInUsd") AS value
      FROM
        cloud_provider_driver.cost_billing cb
      LEFT JOIN
        cloud_provider_driver.job_info ji
        ON ji.id = cb."jobInfoId"
      LEFT JOIN
        cloud_provider_driver.integration i
        ON i.id = ji."integrationId"
      ${orgQuery.join}
      WHERE
        ${orgQuery.where}
        AND ${!accountIds?.length ? true : accountFilter}
        AND ${!providers?.length ? true : providerFilter}
        AND cb."date" >= ${period.from}
        AND cb."date" < ${period.to}
        AND i."isDeleted" = FALSE
      GROUP BY
        i.provider
      ORDER BY
        value DESC
    `

    return this.prisma
      .connectSlaveDB()
      .$queryRaw<BaseCostAnalyticDetail[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })
  }

  async getCostAnalyticSummary(
    orgId: number,
    input: CostAnalyticSummaryInput,
  ): Promise<CostAnalyticSummary> {
    const { period, providers, accountIds } = input

    const currentPeriod: DateRange = {
      from: moment.utc(period.from).toDate(),
      to: moment.utc(period.to).toDate(),
    }

    const prevPeriod = DateUtil.getPrevDateRange(currentPeriod)

    const currentPeriodCostPromise = this.getCostAnalyticDetail(orgId, {
      providers,
      accountIds,
      period: currentPeriod,
    })

    const prevPeriodCostPromise = this.getCostAnalyticDetail(orgId, {
      providers,
      accountIds,
      period: prevPeriod,
    })

    const [current, prev] = await Promise.all([
      currentPeriodCostPromise,
      prevPeriodCostPromise,
    ])

    return { current, prev, prevPeriod }
  }

  async getCostAnalyticOvertime(
    orgId: number,
    input: CostAnalyticOvertimeInput,
  ): Promise<SpendByPeriodDto[]> {
    const { providers, accountIds, period, frequency } = input

    const currentPeriod: DateRange = {
      from: moment.utc(period.from).toDate(),
      to: moment.utc(period.to).toDate(),
    }

    const accountFilter = Prisma.sql`i.id = ANY(${accountIds})`
    const providerFilter = Prisma.sql`i.provider::text = ANY(${providers})`

    const monthlyGroup = Prisma.sql`
      DATE_TRUNC('MONTH', cb."date") AS start_freq,
      DATE_TRUNC('MONTH', cb."date") + INTERVAL '1 MONTH' AS end_freq,
    `
    const weeklyGroup = Prisma.sql`
      DATE_TRUNC('WEEK', cb."date" + INTERVAL '1 DAY') - INTERVAL '1 DAY' AS start_freq,
      DATE_TRUNC('WEEK', cb."date" + INTERVAL '1 DAY') + INTERVAL '5 DAY' AS end_freq,
    `

    const dailyGroup = Prisma.sql`
      DATE_TRUNC('DAY', cb."date") AS start_freq,
      DATE_TRUNC('DAY', cb."date") AS end_freq,
    `

    let groupBy = monthlyGroup

    switch (frequency) {
      case ProductReportFrequency.DAILY:
        groupBy = dailyGroup
        break

      case ProductReportFrequency.WEEKLY:
        groupBy = weeklyGroup
        break

      case ProductReportFrequency.MONTHLY:
        groupBy = monthlyGroup
        break

      default:
        throw new BadRequestException('Invalid frequency')
    }

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const query = Prisma.sql`
      SELECT
        MAX(cb."currencyUnit") AS "currencyUnit",
        ${groupBy}
        SUM(cb."amountInUsd") AS value
      FROM
        cloud_provider_driver.cost_billing cb
      LEFT JOIN
        cloud_provider_driver.job_info ji
        ON ji.id = cb."jobInfoId"
      LEFT JOIN
        cloud_provider_driver.integration i
        ON i.id = ji."integrationId"
      ${orgQuery.join}
      WHERE
        ${orgQuery.where}
        AND ${!accountIds?.length ? true : accountFilter}
        AND ${!providers?.length ? true : providerFilter}
        AND cb."date" >= ${currentPeriod.from}
        AND cb."date" < ${currentPeriod.to}
        AND i."isDeleted" = FALSE
      GROUP BY
        end_freq,
        start_freq
      ORDER BY
        start_freq ASC
    `

    const rawResults = await this.prisma
      .connectSlaveDB()
      .$queryRaw<CostAnalyticOvertime[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    const results = rawResults.map(
      (doc): SpendByPeriodDto => ({
        value: doc.value,
        date: doc.start_freq,
        currencyUnit: doc.currencyUnit,
      }),
    )

    return results
  }

  private getAssetDetailQuery(
    orgId: number,
    integrationIds: number[],
    perspectiveId?: number,
  ) {
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    return Prisma.sql`
      SELECT
        LOWER(rd."cloudId"),
        i.name,
        i.provider,
        ${this.sharedService.assetCategoryQuery()}
      FROM
        cloud_provider_driver.resource_data rd
      LEFT JOIN
        cloud_provider_driver.job_info ji
        ON ji.id = rd."jobInfoId"
      LEFT JOIN
        cloud_provider_driver.integration i
        ON i.id = ji."integrationId"
      ${orgQuery.join}
      LEFT JOIN
        cloud_provider_driver.resource_type rt
        ON ji."resourceTypeId" = rt.id
        ${
          perspectiveId
            ? Prisma.sql`
          LEFT JOIN
            cloud_provider_driver.product_mapping pm
          ON
            pm."resourceDataId" = rd.id
          LEFT JOIN
            platform_iam."Product"
          ON
            platform_iam."Product".id = pm."productId"
          `
            : Prisma.empty
        }
      WHERE
        ${orgQuery.where}
        ${
          integrationIds?.length
            ? Prisma.sql`AND i.id IN (${Prisma.join(integrationIds)})`
            : Prisma.empty
        }
        AND ji."isDeleted" = FALSE
        AND rd."isDeleted" = FALSE
        ${
          perspectiveId
            ? Prisma.sql`AND pm."productId" = ${perspectiveId}`
            : Prisma.empty
        }
    `
  }

  async getCostSummaryByIntegration(
    orgId: number,
    input: AssetCostCardViewByIntegrationInput,
    isUnknownServiceExcluded?: boolean,
  ): Promise<CostSummaryByIntegrationType[]> {
    const { integrationId, period, perspectiveId, integrationIds = [] } = input

    const currentPeriod: DateRange = {
      from: moment.utc(period.from).toDate(),
      to: moment.utc(period.to).toDate(),
    }

    const prevPeriod = DateUtil.getPrevDateRange(
      currentPeriod,
      COMPARISON_UNIT.PREVIOUS_MONTH,
    )

    const listIntegrationIds = this.combineListIntegrationIds(
      integrationId,
      integrationIds,
    )

    const conditionByIntegrationIds = listIntegrationIds.length
      ? Prisma.sql`AND i.id IN (${Prisma.join(listIntegrationIds)})`
      : Prisma.empty

    const conditionByPerspectiveId = perspectiveId
      ? Prisma.sql`AND pm."productId" = ${perspectiveId}`
      : Prisma.empty

    const tableJoinWithPerspective = perspectiveId
      ? Prisma.sql`
      LEFT JOIN
        cloud_provider_driver.resource_data rd
      ON
        ji.id = rd."jobInfoId"
      LEFT JOIN
        cloud_provider_driver.product_mapping pm
      ON
        pm."resourceDataId" = rd.id
      LEFT JOIN
        platform_iam."Product"
      ON
        platform_iam."Product".id = pm."productId"
      `
      : Prisma.empty

    const assetDetailQuery = this.getAssetDetailQuery(
      orgId,
      listIntegrationIds,
      perspectiveId,
    )

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const integrationCostQuery = (orgId: number, range: DateRange) =>
      Prisma.sql`
      SELECT
        LOWER(cd."cloudId"),
        SUM(cd."amountInUsd")
      FROM
        cloud_provider_driver.cost_daily cd
      LEFT JOIN
        cloud_provider_driver.job_info ji
        ON cd."jobInfoId" = ji.id
      LEFT JOIN
        cloud_provider_driver.integration i
        ON i.id = ji."integrationId"
      ${orgQuery.join}
      ${tableJoinWithPerspective}
      WHERE
        ${orgQuery.where}
        ${conditionByIntegrationIds}
        ${conditionByPerspectiveId}
        AND cd."startDate" >= ${range.from}
        AND cd."startDate" < ${range.to}
      GROUP BY LOWER(cd."cloudId")
    `
    const query = Prisma.sql`
      WITH
        asset_detail(cloud_id, name, provider, category) AS (${assetDetailQuery}),
        current_cost(cloud_id, cost) AS (
          ${integrationCostQuery(orgId, currentPeriod)}
        ),
        prev_cost(cloud_id, cost) AS (
          ${integrationCostQuery(orgId, prevPeriod)}
        )
      SELECT
        ad.category,
        ad.provider,
        ad.name,
        COALESCE(SUM(cc.cost), 0) AS "currentCost",
        COALESCE(SUM(pc.cost), 0) AS "prevCost"
      FROM
        asset_detail ad
      LEFT JOIN
        current_cost cc
        ON LOWER(cc.cloud_id) = LOWER(ad.cloud_id)
      LEFT JOIN
        prev_cost pc
        ON LOWER(pc.cloud_id) = LOWER(ad.cloud_id)
      ${
        isUnknownServiceExcluded
          ? Prisma.sql`AND ad.category <> ${CostAnalyticCategoryEnum.UNKNOWN}`
          : Prisma.empty
      }
      GROUP BY
        ad.name,
        ad.provider,
        ad.category
    `

    return await this.prisma
      .connectSlaveDB()
      .$queryRaw<CostSummaryByIntegrationType[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })
  }

  private setNodeItem(
    groups: Group[],
    isCurrent: boolean,
    nodes: AnalyticAssetListByAccount[] = [],
  ) {
    for (const [index, group] of groups.entries()) {
      const { Keys, Metrics } = group

      const nodeIndex = nodes.findIndex((x) => x.name === Keys[0])

      const amount = Number(Metrics.UnblendedCost.Amount)

      if (nodeIndex !== -1) {
        // When node item has exists, just update new value to currentCost or previousCost
        if (isCurrent) {
          nodes[nodeIndex].currentCost += amount
        } else {
          nodes[nodeIndex].previousCost += amount
        }
      } else {
        // Just add new node on current
        if (isCurrent) {
          // When node item not exists, create new node object
          const node = {
            id: nodes.length + 1,
            currentCost: amount,
            name: Keys[0],
            previousCost: 0,
            differentCost: 0,
          }
          nodes.push(node)
        }
      }
    }
  }

  // get the API Request from AWS and transform it to AnalyticAssetListByAccount[]>
  private async getAPICostDetailFromAWS(
    period: DateRange,
    searchString: string,
    granularity: Granularity,
    uniqueAwsIntegrations: Integration[],
    nodes: AnalyticAssetListByAccount[] = [],
    filterAws: any,
  ): Promise<void> {
    const requests = []

    const s3Requests = []

    for (const integration of uniqueAwsIntegrations) {
      const credentials = await this.cloudAuthAwsService.getAwsCredentials(
        integration,
      )

      // This field is correct for get linked accounts from AWS. Please don't format it.
      const dimension =
        searchString === SearchStringEnum.API
          ? Dimension.USAGE_TYPE
          : Dimension.USAGE_TYPE_GROUP

      const usageType = await this.getAWSDimensionValues(
        credentials,
        dimension,
        searchString,
        period,
      )

      // Get data from cache first
      const cacheKey = RedisCacheUtils.buildKey(
        CACHE_DIMENSION_AWS_CONSOLE,
        period.from,
        period.to,
        searchString,
        credentials.accessKeyId,
      )

      const usageTypeCache = (await this.redisCacheService.get(cacheKey)) || []

      let customUsageType: string[] = []
      let finalUsageType: string[]

      if (!usageTypeCache) {
        finalUsageType = usageTypeCache
      } else {
        finalUsageType = usageType
        // After testing the data returned from AWS, I noticed the dimensions received from the AWS SDK were missing a ResourceList so I added it to get the correct return value
        if (searchString === SearchStringEnum.API) {
          customUsageType = await this.getAWSDimensionValues(
            credentials,
            dimension,
            'ResourceList',
            period,
          )
          finalUsageType = finalUsageType.concat(customUsageType)
        } else if (searchString === SearchStringEnum.S3) {
          if (s3Requests.length === 0) {
            for (const data of usageType) {
              s3Requests.push({
                key: data,
                value: [],
              })
            }
          }
        }

        try {
          await this.redisCacheService.set(cacheKey, finalUsageType, {
            ttl: DURATION._15_MIN_S,
          })
        } catch (error) {
          this.logger.warn(
            `Cache ${CACHE_DIMENSION_AWS_CONSOLE} encrypt failed! `,
            error,
          )
        }
      }

      const groupBy = [
        {
          Type: 'DIMENSION',
          Key: 'USAGE_TYPE',
        },
      ]

      const client = new CostExplorerClient({
        region: AwsRegionsEnum.VIRGINIA,
        credentials,
      })

      const isExistedMaster =
        integration.integrationType === IntegrationType.MASTER &&
        integration.parentId === null
      const cloudIds = isExistedMaster
        ? []
        : [integration.cloudIdentity.toString()]

      if (searchString === SearchStringEnum.S3 && finalUsageType.length > 0) {
        for (const currentType of finalUsageType) {
          const currentCommand = this.cloudCostUtils.generateAwsCommand(
            dimension,
            period,
            Granularity.DAILY,
            searchString,
            null,
            [currentType],
            cloudIds,
            filterAws,
          )

          const currentItem = s3Requests.find((x) => x.key === currentType)
          if (currentItem) {
            currentItem.value = [
              ...currentItem.value,
              client.send(currentCommand),
            ]
          }
        }
      } else {
        const currentCommand = this.cloudCostUtils.generateAwsCommand(
          dimension,
          period,
          Granularity.DAILY,
          searchString,
          groupBy,
          finalUsageType,
          cloudIds,
          filterAws,
        )
        requests.push(client.send(currentCommand))
      }
    }

    const commandWithSource = s3Requests.reduce((acc, { key, value }) => {
      // Flatten the current value array and map each sub-item to include the source key
      const flattenedValues = value.flat().map((subItem) => ({
        command: subItem, // This holds the actual command
        sourceKey: key, // This keeps track of where it came from
      }))
      return acc.concat(flattenedValues) // Combine with the accumulator
    }, [])

    const promises = commandWithSource.map((x) => x.command)

    if (searchString === SearchStringEnum.S3) {
      return Promise.allSettled(promises)
        .then((results) => {
          for (const [index, result] of results.entries()) {
            if (result.status === 'fulfilled') {
              const currentAmounts = result.value.ResultsByTime

              const currentType = commandWithSource[index].sourceKey

              const currentCost = currentAmounts.reduce(
                (accumulator, currentValue) => {
                  return (
                    accumulator +
                    Number(currentValue.Total.UnblendedCost.Amount)
                  )
                },
                0,
              )

              const currentItem = nodes.find((n) => n.name === currentType)

              if (!currentItem) {
                const node = {
                  id: nodes.length + 1,
                  currentCost: currentCost,
                  name: currentType,
                  previousCost: 0,
                  differentCost: 0,
                }
                nodes.push(node)
              } else {
                currentItem.currentCost += currentCost
              }
            }
          }
        })
        .catch((error) => {
          this.logger.error('Error with one of the requests:', error)
        })
    }
    return Promise.allSettled(requests)
      .then((results) => {
        for (const result of results) {
          if (result.status === 'fulfilled') {
            const currentAmounts = result.value.ResultsByTime

            if (currentAmounts && currentAmounts.length > 0) {
              if (granularity === Granularity.MONTHLY) {
                const { Groups } = currentAmounts[0]
                this.setNodeItem(Groups, true, nodes)
              } else if (granularity === Granularity.DAILY) {
                for (const amount of currentAmounts) {
                  const { Groups } = amount
                  this.setNodeItem(Groups, true, nodes)
                }
              }
            }
          }
        }
      })
      .catch((error) => {
        this.logger.error('Error with one of the requests:', error)
      })
  }

  private async getSpecialServiceCostPeriod(
    perspectiveId: number,
    period: DateRange,
    granularity: ReportGranularityType,
    uniqueAwsIntegrations: Integration[],
    services: AWS_SEARCH_STRING[],
    filterAws?: any,
  ): Promise<IntegrationCostDto[]> {
    const results = new Map<string, IntegrationCostDto>()

    for (const integration of uniqueAwsIntegrations) {
      const requests = services.map((service) => ({
        key: service,
        value: [],
      }))

      const credentials = await this.cloudAuthAwsService.getAwsCredentials(
        integration,
      )

      for (const service of services) {
        const dimension =
          service === AWS_SEARCH_STRING.API
            ? Dimension.USAGE_TYPE
            : Dimension.USAGE_TYPE_GROUP

        const usageType = await this.getAWSDimensionValues(
          credentials,
          dimension,
          service,
          period,
        )

        const isExistedMaster =
          integration.integrationType === IntegrationType.MASTER &&
          integration.parentId === null

        const cloudIds = isExistedMaster ? [] : [integration.cloudIdentity]

        const groupBy = [
          {
            Type: 'DIMENSION',
            Key: Dimension.USAGE_TYPE,
          },
        ]

        const currentCommand = this.cloudCostUtils.generateAwsCommand(
          dimension,
          period,
          AwsUtils.convertGranularity(granularity) as Granularity,
          service,
          groupBy,
          usageType,
          cloudIds,
          filterAws,
        )

        const client = new CostExplorerClient({
          region: AwsRegionsEnum.VIRGINIA,
          credentials,
        })

        const currentPromise = client.send(currentCommand)
        const currentItem = requests.find((x) => x.key === service)
        currentItem.value = [...currentItem.value, ...[currentPromise]]
      }

      const commandWithSource = requests.reduce((acc, { key, value }) => {
        // Flatten the current value array and map each sub-item to include the source key
        const flattenedValues = value.flat().map((subItem) => ({
          command: subItem, // This holds the actual command
          sourceKey: key, // This keeps track of where it came from
        }))

        return acc.concat(flattenedValues) // Combine with the accumulator
      }, [])

      const promises = commandWithSource.map((x) => x.command)

      await Promise.allSettled(promises)
        .then((rawResults) => {
          for (const [index, rawResult] of rawResults.entries()) {
            if (rawResult.status !== PROMISE_STATUS.FULFILLED) {
              this.logger.error(
                'Error with one of the requests:',
                rawResult.reason,
              )
              return
            }

            const result = rawResult.value?.ResultsByTime

            result.forEach((rec) => {
              const startDate = moment.utc(rec.TimePeriod?.Start).toDate()

              const startOfWeek = moment
                .utc(rec.TimePeriod?.Start)
                .startOf('week')
                .toDate()

              const dateKey =
                granularity === ReportGranularityType.WEEKLY
                  ? startOfWeek
                  : startDate

              const groups = rec.Groups

              for (const group of groups) {
                const keyId = commandWithSource[index].sourceKey
                const key = `${keyId}-${dateKey.toISOString()}`

                const cost = group.Metrics?.UnblendedCost?.Amount
                const currentGranularity =
                  dateKey > period.from ? dateKey : period.from

                if (results.has(key)) {
                  const oldRec = results.get(key)

                  results.set(key, {
                    granularity: currentGranularity,
                    name: keyId,
                    id: 0,
                    perspectiveId,
                    sum: oldRec.sum + AwsUtils.convertSmallNumber(cost),
                  })

                  continue
                }

                results.set(key, {
                  granularity: currentGranularity,
                  name: keyId,
                  id: 0,
                  perspectiveId,
                  sum: AwsUtils.convertSmallNumber(cost),
                })
              }
            })
          }
        })
        .catch((error) => {
          this.logger.error('Error with one of the requests:', error)
        })
    }

    return Array.from(results.values())
  }

  // get data from AWS and transform it to CostSummaryByIntegrationType[]>
  private async getCostSummaryFromAWS(
    period: DateRange,
    uniqueAwsIntegrations: Integration[],
    services: AWS_SEARCH_STRING[],
    rawResults: CostSummaryByIntegrationType[] = [],
    filterAws?: any,
  ): Promise<CostSummaryByIntegrationType[]> {
    for (const integration of uniqueAwsIntegrations) {
      let requests = []
      if (requests.length === 0) {
        requests = services.map((service) => ({
          key: service,
          value: [],
        }))
      }
      const credentials = await this.cloudAuthAwsService.getAwsCredentials(
        integration,
      )

      for (const service of services) {
        const dimension =
          service === AWS_SEARCH_STRING.API
            ? Dimension.USAGE_TYPE
            : Dimension.USAGE_TYPE_GROUP

        const { current: dateRange, prev: prevDateRange } =
          this.cloudCostUtils.getComparisonPeriod(period)

        const usageType = await this.getAWSDimensionValues(
          credentials,
          dimension,
          service,
          dateRange,
        )

        const isExistedMaster =
          integration.integrationType === IntegrationType.MASTER &&
          integration.parentId === null
        const cloudIds = isExistedMaster
          ? []
          : [integration.cloudIdentity.toString()]

        const currentCommand = this.cloudCostUtils.generateAwsCommand(
          dimension,
          dateRange,
          Granularity.MONTHLY,
          service,
          null,
          usageType,
          cloudIds,
          filterAws,
        )

        const prevUsageType = await this.getAWSDimensionValues(
          credentials,
          dimension,
          service,
          prevDateRange,
        )

        const prevCommand = this.cloudCostUtils.generateAwsCommand(
          dimension,
          prevDateRange,
          Granularity.MONTHLY,
          service,
          null,
          prevUsageType,
          cloudIds,
          filterAws,
        )

        const client = new CostExplorerClient({
          region: AwsRegionsEnum.VIRGINIA,
          credentials,
        })

        const currentPromise = client.send(currentCommand)
        const prevPromise = client.send(prevCommand)
        const currentItem = requests.find((x) => x.key === service)

        currentItem.value = [
          ...currentItem.value,
          ...[currentPromise, prevPromise],
        ]
      }

      const commandWithSource = requests.reduce((acc, { key, value }) => {
        // Flatten the current value array and map each sub-item to include the source key
        const flattenedValues = value.flat().map((subItem) => ({
          command: subItem, // This holds the actual command
          sourceKey: key, // This keeps track of where it came from
        }))
        return acc.concat(flattenedValues) // Combine with the accumulator
      }, [])

      const promises = commandWithSource.map((x) => x.command)

      await Promise.allSettled(promises)
        .then((results) => {
          for (const [index, result] of results.entries()) {
            if (result.status === 'fulfilled') {
              const currentAmounts = result.value.ResultsByTime
              const searchString = commandWithSource[index].sourceKey

              let currentCost = null
              let prevCost = null

              const totalCost = currentAmounts.reduce(
                (accumulator, currentValue) => {
                  return (
                    accumulator +
                    Number(currentValue.Total.UnblendedCost.Amount)
                  )
                },
                0,
              )

              if (index % 2 === 0) {
                currentCost = totalCost
              } else {
                prevCost = totalCost
              }
              let name = ''
              switch (searchString) {
                case AWS_SEARCH_STRING.API: {
                  name = CostAnalyticCategoryEnum.API
                  break
                }
                case AWS_SEARCH_STRING.S3: {
                  name = CostAnalyticCategoryEnum.S3
                  break
                }
                case AWS_SEARCH_STRING.DATA_TRANSFER: {
                  name = CostAnalyticCategoryEnum.DATA_TRANSFER
                  break
                }
              }

              const currentItem = rawResults.find((x) => x.name === name)

              if (!isEmpty(currentItem)) {
                currentItem.currentCost += currentCost
                currentItem.prevCost += prevCost
              } else {
                if (!currentCost && !prevCost) {
                  return
                }
                const data = {
                  category: name as CostAnalyticCategoryEnum,
                  currentCost,
                  name,
                  prevCost,
                  currencyUnit: 'USD',
                } as CostSummaryByIntegrationType

                rawResults.push(data)
              }
            }
          }
        })
        .catch((error) => {
          this.logger.error('Error with one of the requests:', error)
        })
    }

    return rawResults
  }

  // TODO: add the documentation
  // Get the API request cost for AWS
  private async getAWSDimensionValues(
    decryptedCredentials: AwsCredentialsInterface,
    dimension: Dimension,
    searchString: string,
    period?: DateRange,
  ): Promise<Array<string>> {
    const client = new CostExplorerClient({
      region: AwsRegionsEnum.VIRGINIA,
      credentials: decryptedCredentials,
    })
    const end = moment(period.to).format(DATE_FORMAT.DATE)
    const start = moment(period.from).format(DATE_FORMAT.DATE)
    const result = []

    let nextPageToken = undefined
    const command = new GetDimensionValuesCommand({
      TimePeriod: {
        Start: start,
        End: end,
      },
      Dimension: dimension,
      SearchString: searchString,
    })

    do {
      const data = await client.send(command)
      if (data.DimensionValues) {
        result.push(...data.DimensionValues.map((v) => v.Value))
      }
      nextPageToken = data.NextPageToken
    } while (nextPageToken)

    return result
  }

  // TODO: add the documentation
  // Include the start time but exclude the end time.
  // Example: 2023-01-01 to 2023-12-31 will include the cost from 2023-01-01 to 2023-12-30.
  // If the start and end time are not provided, it will default to the last 30 days

  private getCommandForAWS(
    dimensionKey: Dimension,
    timePeriod: DateRange = {
      from: moment().subtract(1, 'month').toDate(),
      to: moment().toDate(),
    },
    granularity: Granularity = Granularity.DAILY,
    integration?: Integration,
    searchString?: string,
    apiType: string = APIType.COST_OVERTIME,
    groupBy?: GroupDefinition[],
    usageType?: string[],
    cloudIdentities?: string[],
    filterAws?: any,
  ): GetCostAndUsageCommand {
    let dimensionType: Dimension = Dimension.USAGE_TYPE

    if (searchString === SearchStringEnum.DATA_TRANSFER) {
      dimensionType = Dimension.USAGE_TYPE_GROUP
    }

    let dimensionObj = {}

    switch (dimensionType) {
      case Dimension.USAGE_TYPE:
      case Dimension.USAGE_TYPE_GROUP: {
        dimensionObj = {
          Key: dimensionKey,
          Values: usageType,
        }
        break
      }
    }

    let customEndDate = moment.utc(timePeriod.to).format(DATE_FORMAT.DATE)
    if (searchString && ['API', 'Data Transfer', 'S3'].includes(searchString)) {
      // Because AWS API exclude the end time. So, for user convenience, with category is API or DATA_TRANSFER, I will automatically + 1 day on the end-date.
      customEndDate = moment
        .utc(timePeriod.to)
        .add(1, 'day')
        .format(DATE_FORMAT.DATE)
    }

    const parseFilter = {
      And: [
        {
          Dimensions: dimensionObj,
        },
        {
          Not: {
            Dimensions: {
              Key: 'SERVICE',
              Values: ['Tax'],
            },
          },
        },
      ],
    }
    if (filterAws !== undefined) {
      const mappingFilter = filterAws?.And?.lenght ? filterAws.And : filterAws
      parseFilter.And = [...parseFilter.And, ...mappingFilter]
    } else {
      parseFilter.And = [
        ...parseFilter.And,
        {
          Dimensions: {
            Key: 'LINKED_ACCOUNT',
            Values: cloudIdentities ? cloudIdentities : [],
          },
        },
      ]
    }

    return new GetCostAndUsageCommand({
      TimePeriod: {
        Start: moment(timePeriod.from).format(DATE_FORMAT.DATE),
        End: customEndDate,
      },
      Granularity: granularity,
      Filter: parseFilter,
      Metrics: [Metric.NET_UNBLENDED_COST],
      ...(groupBy && apiType !== APIType.COST_OVERTIME && { GroupBy: groupBy }),
    })
  }

  private summarySubCategoryByCategory = (
    category: CostAnalyticCategoryEnum,
  ) => {
    switch (category) {
      case CostAnalyticCategoryEnum.EC2:
      case CostAnalyticCategoryEnum.COMPUTE_ENGINE:
      case CostAnalyticCategoryEnum.VIRTUAL_MACHINE:
      case CostAnalyticCategoryEnum.COMPUTE:
        return [
          ResourceTypeEnum.CE_INSTANCE,
          ResourceTypeEnum.CE_RESERVED_INSTANCE,
          ResourceTypeEnum.CE_SPOT_INSTANCE,
          ResourceTypeEnum.CE_VOLUME,
        ]

      case CostAnalyticCategoryEnum.STORAGE:
        return [ResourceTypeEnum.CE_SNAPSHOT]

      case CostAnalyticCategoryEnum.NETWORK:
        return [ResourceTypeEnum.CE_FIREWALL, ResourceTypeEnum.CE_SUBNET]

      case CostAnalyticCategoryEnum.RDS:
        return [
          ResourceTypeEnum.DB_RDS_INSTANCE,
          ResourceTypeEnum.DB_RDS_RESERVED_INSTANCE,
        ]

      case CostAnalyticCategoryEnum.LOAD_BALANCER:
        return [
          ResourceTypeEnum.CE_LOAD_BALANCER,
          ResourceTypeEnum.CE_LOAD_BALANCER_APPLICATION,
          ResourceTypeEnum.CE_LOAD_BALANCER_NETWORK,
        ]

      case CostAnalyticCategoryEnum.ARCHIVE_STORAGE:
        return [ResourceTypeEnum.STORAGE_GLACIER_VAULT]

      case CostAnalyticCategoryEnum.FILE_STORAGE:
        return [ResourceTypeEnum.STORAGE_FILE]

      case CostAnalyticCategoryEnum.DYNAMO_DB:
        return [ResourceTypeEnum.DB_DYNAMODB_TABLE]

      case CostAnalyticCategoryEnum.BIG_QUERY:
        return [ResourceTypeEnum.BIGQUERY_TABLE]

      case CostAnalyticCategoryEnum.OBJECT_STORAGE:
        return [ResourceTypeEnum.STORAGE_OBJECT]

      case CostAnalyticCategoryEnum.NETWORK_INTERFACE:
        return [ResourceTypeEnum.CE_NETWORK_INTERFACE]

      case CostAnalyticCategoryEnum.VPC:
        return [ResourceTypeEnum.CE_NETWORK]

      case CostAnalyticCategoryEnum.GLOBAL_ADDRESS:
        return [ResourceTypeEnum.CE_GLOBAL_ADDRESS]

      case CostAnalyticCategoryEnum.PUBLIC_DNS:
        return [ResourceTypeEnum.NETWORK_DNS_PUBLIC]

      case CostAnalyticCategoryEnum.PRIVATE_DNS:
        return [ResourceTypeEnum.NETWORK_DNS_PRIVATE]

      case CostAnalyticCategoryEnum.SQL_DATABASE:
        return [
          ResourceTypeEnum.DB_SQL_DATABASE,
          ResourceTypeEnum.DB_MONGO,
          ResourceTypeEnum.DB_CASSANDRA,
          ResourceTypeEnum.DB_INFLUX,
          ResourceTypeEnum.DB_REDIS,
          ResourceTypeEnum.DB_DDS,
          ResourceTypeEnum.DB_GAUSSDB,
          ResourceTypeEnum.DB_MARIADB,
          ResourceTypeEnum.DB_COSMOSDB,
          ResourceTypeEnum.DB_SQL,
          ResourceTypeEnum.DB_MYSQL,
          ResourceTypeEnum.DB_POSTGRESQL,
          ResourceTypeEnum.DB_UGO_MIGRATION_PROJECT,
          ResourceTypeEnum.DB_UGO_EVALUATION_PROJECT,
        ]

      case CostAnalyticCategoryEnum.PUBSUB:
        return [ResourceTypeEnum.PUB_SUB]

      case CostAnalyticCategoryEnum.ECS_EKS:
      case CostAnalyticCategoryEnum.GKE:
      case CostAnalyticCategoryEnum.AKS:
      case CostAnalyticCategoryEnum.CLUSTER:
        return [
          ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
          ResourceTypeEnum.AWS_ECS_CLUSTER,
        ]

      case CostAnalyticCategoryEnum.CLOUD_FRONT:
        return [
          ResourceTypeEnum.CDN_AWS_CLOUDFRONT_DISTRIBUTION,
          ResourceTypeEnum.CDN_AWS_CLOUDFRONT_STREAMING_DISTRIBUTION,
        ]

      case CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_LIVE:
        return [ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIALIVE_CHANNEL]

      case CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_TAILOR:
        return [
          ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIATAILOR_PLAYBACK_CONFIGURATION,
        ]

      case CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_CONNECT:
        return [ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIACONNECT_FLOW]

      case CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_STORE:
        return [ResourceTypeEnum.PLATFORM_AWS_ELEMENTAL_MEDIASTORE_CONTAINER]

      case CostAnalyticCategoryEnum.ELEMENTAL_MEDIA_PACKAGE:
        return [
          ResourceTypeEnum.MEDIAPACKAGE_CHANNEL,
          ResourceTypeEnum.MEDIAPACKAGE_ASSET,
        ]

      case CostAnalyticCategoryEnum.MQ:
        return [ResourceTypeEnum.MQ_BROKER]

      // API
      case CostAnalyticCategoryEnum.API:
        return ['API']

      case CostAnalyticCategoryEnum.S3:
        return ['S3']

      default:
        return []
    }
  }

  async getAssetByIntegration(
    orgId: number,
    input: AssetCostCardViewByIntegrationInput,
  ): Promise<AssetSummaryByIntegrationType[]> {
    const { integrationId, perspectiveId, integrationIds = [] } = input

    const listIntegrationIds = this.combineListIntegrationIds(
      integrationId,
      integrationIds,
    )

    const conditionByIntegrationIds = listIntegrationIds.length
      ? Prisma.sql`AND i.id IN (${Prisma.join(listIntegrationIds)})`
      : Prisma.empty

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const assetCountQuery = Prisma.sql`
      SELECT
        ${this.sharedService.assetCategoryQuery()},
        rt.name,
        rt.label,
        COUNT(rt.label)::INT AS count
      FROM
        cloud_provider_driver.resource_data rd
      LEFT JOIN
        cloud_provider_driver.job_info ji
        ON ji.id = rd."jobInfoId"
      LEFT JOIN
        cloud_provider_driver.integration i
        on i.id = ji."integrationId"
      ${orgQuery.join}
      LEFT JOIN
        cloud_provider_driver.resource_type rt
        ON ji."resourceTypeId" = rt.id
        ${
          perspectiveId
            ? Prisma.sql`
          LEFT JOIN
            cloud_provider_driver.product_mapping pm
          ON
            pm."resourceDataId" = rd.id
          LEFT JOIN
            platform_iam."Product"
          ON
            platform_iam."Product".id = pm."productId"
          `
            : Prisma.empty
        }
      WHERE
        ${orgQuery.where}
        AND ji."isDeleted" = FALSE
        AND rd."isDeleted" = FALSE
        ${conditionByIntegrationIds}
        ${
          perspectiveId
            ? Prisma.sql`AND pm."productId" = ${perspectiveId}`
            : Prisma.empty
        }
      GROUP BY
        category,
        rt.name,
        rt.label
    `

    const query = Prisma.sql`
      WITH
        asset_count(category, sub_category, name, count) AS (${assetCountQuery})
      SELECT
        ac.category,
        ac.sub_category AS "subCategory",
        ${this.sharedService.transformCategoryNameQuery()},
        ac.count
      FROM
        asset_count ac
      WHERE
        ac.category <> ${CostAnalyticCategoryEnum.UNKNOWN}
    `

    const results = await this.prisma
      .connectSlaveDB()
      .$queryRaw<AssetSummaryByIntegrationType[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return results
  }

  async getAssetCostCardViewByIntegration(
    orgId: number,
    input: AssetCostCardViewByIntegrationInput,
  ): Promise<AssetCostCardViewByIntegration[]> {
    const results: AssetCostCardViewByIntegration[] = []

    // with an old requirements from https://cloudverse.atlassian.net/browse/MCP-5179
    // we are not showing categories UNKNOWN
    // but integrations still sum up this category
    // so keep isUnknownServiceExcluded logic here for only api get list services
    const isUnknownServiceExcluded = true

    const [costDetails, assetDetails] = await Promise.all([
      this.getCostSummaryByIntegration(orgId, input, isUnknownServiceExcluded),
      this.getAssetByIntegration(orgId, input),
    ])

    const costCategories: CostAnalyticCategoryEnum[] = []
    for (const cost of costDetails) {
      const subCategories = this.summarySubCategoryByCategory(cost.category)
      const assetCountDetails = assetDetails.filter(
        (asset) =>
          asset.category === cost.category &&
          subCategories.includes(asset.subCategory),
      )

      if (assetCountDetails.length) {
        costCategories.push(cost.category)
        results.push({
          ...cost,
          details: assetCountDetails,
          currencyUnit: CurrencyUnit.USD,
          clickable: true,
        })
      }
    }

    const anotherAssets = assetDetails.filter(
      (asset) => !costCategories.includes(asset.category),
    )

    const assetCategoryMapName = anotherAssets.reduce(
      (result, next) => ({
        ...result,
        [next.category]: next.name,
      }),
      {},
    )

    for (const key of Object.keys(assetCategoryMapName)) {
      const integrationWithAnotherAssets = costDetails.find(
        (item) => item.category === key,
      )
      results.push({
        category: key,
        name:
          assetCategoryMapName[key].name || integrationWithAnotherAssets?.name,
        currentCost: 0,
        prevCost: 0,
        details: [
          {
            category: key as CostAnalyticCategoryEnum,
            count: 0,
            name:
              MOST_FAVORITE_RESOURCE_TYPE_MAP_LABEL[key] ||
              MOST_FAVORITE_RESOURCE_TYPE_MAP_LABEL.UNKNOWN,
          },
        ],
        currencyUnit: CurrencyUnit.USD,
        provider: (integrationWithAnotherAssets as any).provider,
        clickable: true,
      })
    }

    return results
  }

  async getAssetCostCardViewByServicesOld(
    orgId: number,
    input: AssetCostCardViewByServiceInput,
  ): Promise<AssetCostCardViewByIntegration[]> {
    const {
      perspectiveId,
      isCommonService,
      integrationIds = [],
      integrationId,
      period,
    } = input || {}

    // Get data from cache first
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_ASSET_COST_CARD_VIEW_BY_SERVICE,
      JSON.stringify(input),
    )

    // const resultsCost = (await this.redisCacheService.get(cacheKey)) || []
    //
    // if (!isEmpty(resultsCost)) {
    //   return resultsCost
    // }

    // verify if should show API, DATA_TRANSFER, S3
    const isSpecialAwsServicesVisible =
      await this.cloudCostUtils.validToShowCategoriesAwsNoAssets(
        orgId,
        perspectiveId,
        integrationId,
        isCommonService,
      )

    // for perspectives already have data services related to AWS
    const isDataAwsGroupByServiceLevelAvailable =
      await this.cloudCostUtils.validateDataAwsGroupByServiceLevel(
        orgId,
        perspectiveId,
      )

    const shouldGetDataAwsFromDbDefaultState = false

    const perspectiveFilterRules: ScopeFilterType[] =
      await this.cloudCostUtils.getPerspectiveFilterRules(
        orgId,
        perspectiveId,
        isCommonService,
      )

    const { listIntegrations, shouldGetDataAwsFromDb } =
      await this.cloudCostUtils.getIntegrations(
        orgId,
        perspectiveId,
        shouldGetDataAwsFromDbDefaultState,
        perspectiveFilterRules,
        integrationIds,
        isCommonService,
      )

    // by default DB has services data of 2 providers Ali and GCP
    // so Ali and Gcp combine cost services from table cost_service
    // and other will combine cost services from assets level
    const costLevelByIntegrationIds = await this.getCostLevelByIntegrationIds(
      perspectiveId,
      perspectiveFilterRules,
      listIntegrations,
    )

    const { uniqueAwsIntegrations } =
      await this.cloudCostUtils.getUniqueIntegrationsByOrgId(
        orgId,
        integrationIds,
      )

    const currentPeriod: DateRange = {
      from: moment.utc(period.from).toDate(),
      to: moment.utc(period.to).toDate(),
    }

    // thanhlui optimize from this line
    const promiseGetCostServices = []

    // 1st step for data cost services from DB
    promiseGetCostServices.push(
      this.getAssetCardViewCostFromDB(
        orgId,
        input,
        integrationIds, // integrationIds filter
        costLevelByIntegrationIds,
      ),
    )

    if (isDataAwsGroupByServiceLevelAvailable) {
      promiseGetCostServices.push(
        this.cloudCostUtils.getDataAwsGroupByServiceLevel(
          orgId,
          perspectiveId,
          integrationIds,
          period,
        ),
      )
    } else {
      if (!shouldGetDataAwsFromDb) {
        // 2nd step for data cost services from AwsConsole
        promiseGetCostServices.push(
          this.cloudCostUtils.getCostListAwsServices(
            orgId,
            period,
            perspectiveFilterRules,
            uniqueAwsIntegrations,
            integrationIds,
          ),
        )
      }

      // 3rd step for data cost special services from AwsConsole
      if (uniqueAwsIntegrations.length && isSpecialAwsServicesVisible) {
        const specialServiceAwsConsole: CostSummaryByIntegrationType[] = []
        const listServices = perspectiveId
          ? [AWS_SEARCH_STRING.S3]
          : [
              AWS_SEARCH_STRING.API,
              AWS_SEARCH_STRING.DATA_TRANSFER,
              AWS_SEARCH_STRING.S3,
            ]

        let filterAws = await this.cloudCostUtils.generateAwsFilter(
          orgId,
          isCommonService,
          perspectiveId,
        )

        if (!filterAws || (isEmpty(filterAws) && integrationIds?.length)) {
          const listIntegrationsFilter = await this.prisma.integration.findMany(
            {
              where: {
                id: {
                  in: integrationIds,
                },
                status: IntegrationStatus.ACTIVE,
                isDeleted: false,
                provider: CloudProvider.AWS,
              },
            },
          )
          const cloudIds = listIntegrationsFilter.map((integration) =>
            integration?.cloudIdentity?.toString(),
          )
          if (cloudIds.length) {
            filterAws = {
              Dimensions: {
                Key: 'LINKED_ACCOUNT',
                Values: cloudIds,
              },
            }
          }
        }

        promiseGetCostServices.push(
          this.getCostSummaryFromAWS(
            currentPeriod,
            uniqueAwsIntegrations,
            listServices,
            specialServiceAwsConsole,
            filterAws,
          ),
        )
      }
    }

    // dataCost = [SERVICE_DATABASE, SERVICE_AWS_CONSOLE, SPECIAL_SERVICE_AWS_CONSOLE]
    let dataCost: AssetCostCardViewByIntegration[] = []

    // TODO: remove after verify successfully
    const response = await Promise.allSettled(promiseGetCostServices)
    const [dbData, serviceData, specialServiceData] = response

    // SERVICE_DATABASE
    dataCost = this.cloudCostUtils.combineServicesData(
      dbData,
      DataTypeCostServiceEnum.SERVICE_DATABASE,
      dataCost,
      orgId,
    )
    // SERVICE_AWS_CONSOLE
    dataCost = this.cloudCostUtils.combineServicesData(
      serviceData,
      DataTypeCostServiceEnum.SERVICE_AWS_CONSOLE,
      dataCost,
      orgId,
    )

    // SPECIAL_SERVICE_AWS_CONSOLE
    dataCost = this.cloudCostUtils.combineServicesData(
      specialServiceData,
      DataTypeCostServiceEnum.SPECIAL_SERVICE_AWS_CONSOLE,
      dataCost,
      orgId,
    )

    try {
      await this.redisCacheService.set(cacheKey, dataCost, {
        ttl: DURATION._1_MIN_S,
      })
    } catch (error) {
      this.logger.warn('Cache data encrypt failed! ', error)
    }
    this.logger.log(
      `API finish by orgId = ${orgId}`,
      moment.utc().format(DATE_FORMAT.FULL_PG),
    )

    return dataCost
  }

  async getAssetCostCardViewByServices(
    orgId: number,
    input: AssetCostCardViewByServiceInput,
  ): Promise<AssetCostCardViewByIntegration[]> {
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_ASSET_COST_CARD_VIEW_BY_SERVICE,
      JSON.stringify({ ...input, orgId }),
    )
    const resultsCost = (await this.redisCacheService.get(cacheKey)) || []

    if (!isEmpty(resultsCost)) {
      return resultsCost
    }
    const { integrationIds = [], period } = input || {}

    let integrationNotSupportCUR = []
    const select = {
      id: true,
      provider: true,
      name: true,
      cloudIdentity: true,
    }
    if (integrationIds.length > 0) {
      integrationNotSupportCUR = await this.prisma.integration.findMany({
        where: {
          id: {
            in: integrationIds,
          },
        },
        select,
      })
    } else {
      integrationNotSupportCUR = await this.prisma.integration.findMany({
        where: {
          orgId,
          isDeleted: false,
        },
        select,
      })
    }

    const costLevelByIntegrationIds = await this.getCostLevelByIntegrationIds(
      null,
      null,
      integrationNotSupportCUR,
    )

    const dbData = await this.getAssetCardViewCostFromDB(
      orgId,
      input,
      integrationNotSupportCUR.map((x) => x.id), // integrationIds filter
      costLevelByIntegrationIds,
    )

    const sortedData = orderBy(
      this.cloudCostUtils.aggregateAssetsCostCardViewByProvider(dbData),
      ['currentCost'],
      ['desc'],
    )

    try {
      await this.redisCacheService.set(cacheKey, sortedData, {
        ttl: DURATION._1_HOUR_S,
      })
    } catch (error) {
      this.logger.warn('Cache data encrypt failed! ', error)
    }

    return sortedData
  }

  async getAssetCardViewCostFromDB(
    orgId: number,
    input: AssetCostCardViewByIntegrationInput,
    integrationIdsFilter?: number[],
    costLevelByIntegrations?: CostLevelByIntegrations,
  ): Promise<AssetCostCardViewByIntegration[]> {
    const { integrationIdsAssetsLevel, integrationIdsServicesLevel } =
      costLevelByIntegrations
    let dataCostAssetsLevel = []
    let dataCostServicesLevel = []

    const getMatingIntegrationIds = (listIds: number[]) => {
      if (integrationIdsFilter.length) {
        return listIds.filter((id) => integrationIdsFilter.includes(id))
      }
      return listIds
    }

    if (integrationIdsServicesLevel?.length) {
      const matchingIds = getMatingIntegrationIds(integrationIdsServicesLevel)
      dataCostServicesLevel =
        await this.costService.getCostServiceSumaryByIntegrationId(orgId, {
          ...input,
          integrationIds: matchingIds,
        })
    }

    if (integrationIdsAssetsLevel?.length) {
      const matchingIds = getMatingIntegrationIds(integrationIdsAssetsLevel)

      dataCostAssetsLevel = await this.getAssetCostCardViewByIntegration(
        orgId,
        {
          ...input,
          integrationIds: matchingIds,
        },
      )
    }

    return [...dataCostAssetsLevel, ...dataCostServicesLevel]
  }

  async getCostLevelByIntegrationIds(
    perspectiveId?: number,
    perspectiveRules?: ScopeFilterType[],
    listIntegrations?: IntegrationsBelongPerspectiveOrTenant[],
  ): Promise<CostLevelByIntegrations> {
    // Service level only work when the perspective has the rule that contains only account (or account and provider)

    const servicesNotMappingFromAssets = [
      CloudProvider.AWS,
      CloudProvider.ALC,
      CloudProvider.GCP,
      CloudProvider.AZURE,
      CloudProvider.DATABRICKS,
      CloudProvider.ORACLE,
    ]

    const servicesLevelIds: number[] = []
    const assetsLevelIds: number[] = []
    listIntegrations.forEach((integration) => {
      if (servicesNotMappingFromAssets.includes(integration.provider)) {
        servicesLevelIds.push(integration.id)
      } else {
        assetsLevelIds.push(integration.id)
      }
    })

    const integrationIdsServicesLevel = servicesLevelIds.length
      ? servicesLevelIds
      : null
    const integrationIdsAssetsLevel = assetsLevelIds.length
      ? assetsLevelIds
      : null

    // for spend analytics page
    if (!perspectiveId) {
      return {
        integrationIdsServicesLevel,
        integrationIdsAssetsLevel,
      }
    }

    // for tab spend analytics in perspective detail
    if (
      perspectiveRules?.length === 1 &&
      perspectiveRules[0].type === ScopeTypeEnum.ACCOUNT
    ) {
      const rule = perspectiveRules[0]

      const filterIdsByServicesLevel = integrationIdsServicesLevel?.filter(
        (id) => (rule.values as number[]).includes(id),
      )

      return {
        integrationIdsServicesLevel: filterIdsByServicesLevel,
        integrationIdsAssetsLevel,
      }
    }

    return {
      integrationIdsServicesLevel,
      integrationIdsAssetsLevel,
    }
  }

  async getAssetCostCardViewForSpecialServices(
    orgId: number,
    input: AssetCostCardViewByIntegrationInput,
  ): Promise<AssetCostCardViewByIntegration[]> {
    const {
      perspectiveId,
      isCommonService,
      integrationIds,
      integrationId,
      period,
    } = input || {}

    // Get data from cache first
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_ASSET_COST_CARD_VIEW_BY_SERVICE,
      orgId,
      period.from,
      period.to,
      perspectiveId,
      isCommonService,
      integrationIds,
      integrationId,
    )

    const resultsCost = (await this.redisCacheService.get(cacheKey)) || []

    if (!isEmpty(resultsCost)) {
      return resultsCost
    }

    // Get cost of services from the AWS
    // S3, DATA_TRANSFER, API

    const { uniqueAwsIntegrations } =
      await this.cloudCostUtils.getUniqueIntegrationsByOrgId(
        orgId,
        integrationIds,
      )

    const otherResults: AssetCostCardViewByIntegration[] = []
    let rawResults: CostSummaryByIntegrationType[] = []

    const currentPeriod: DateRange = {
      from: moment.utc(period.from).toDate(),
      to: moment.utc(period.to).toDate(),
    }

    const listServices = [
      AWS_SEARCH_STRING.API,
      AWS_SEARCH_STRING.DATA_TRANSFER,
      AWS_SEARCH_STRING.S3,
    ]

    const filterAws = await this.cloudCostUtils.generateAwsFilter(
      orgId,
      isCommonService,
      perspectiveId,
    )

    if (uniqueAwsIntegrations.length > 0) {
      rawResults = await this.getCostSummaryFromAWS(
        currentPeriod,
        uniqueAwsIntegrations,
        listServices,
        rawResults,
        filterAws,
      )

      for (const result of rawResults) {
        otherResults.push({
          ...result,
          details: [],
          currencyUnit: CurrencyUnit.USD,
          provider: CloudProvider.AWS,
          clickable: !input.perspectiveId,
          definition: Definition.AWS_CONSOLE,
        })
      }
    }

    const data = [...otherResults]

    try {
      await this.redisCacheService.set(cacheKey, data, {
        ttl: DURATION._1_MIN_S,
      })
    } catch (error) {
      this.logger.warn('Cache data encrypt failed! ', error)
    }

    return data
  }

  async getAssetCostOvertimeByIntegration(
    orgId: number,
    input: AssetCostOvertimeByIntegrationInput,
  ): Promise<AssetCostOvertimeByIntegration[]> {
    const { integrationId, period, frequency, categories } = input

    const TOP_HIGHEST_COST = 4

    const currentPeriod: DateRange = {
      from: moment.utc(period.from).toDate(),
      to: moment.utc(period.to).toDate(),
    }

    const monthlyGroup = Prisma.sql`
      DATE_TRUNC('MONTH', cd."startDate") AS start_freq,
      DATE_TRUNC('MONTH', cd."startDate") + INTERVAL '1 MONTH' AS end_freq
    `
    const weeklyGroup = Prisma.sql`
      DATE_TRUNC('WEEK', cd."startDate" + INTERVAL '1 DAY') - INTERVAL '1 DAY' AS start_freq,
      DATE_TRUNC('WEEK', cd."startDate" + INTERVAL '1 DAY') + INTERVAL '5 DAY' AS end_freq
    `

    const dailyGroup = Prisma.sql`
      DATE_TRUNC('DAY', cd."startDate") AS start_freq,
      DATE_TRUNC('DAY', cd."startDate") AS end_freq
    `

    let groupBy = monthlyGroup

    switch (frequency) {
      case ProductReportFrequency.DAILY:
        groupBy = dailyGroup
        break

      case ProductReportFrequency.WEEKLY:
        groupBy = weeklyGroup
        break

      case ProductReportFrequency.MONTHLY:
        groupBy = monthlyGroup
        break

      default:
        throw new BadRequestException('Invalid frequency')
    }

    const assetDetailQuery = this.getAssetDetailQuery(orgId, [integrationId])

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const currentCostQuery = Prisma.sql`
      SELECT
        LOWER(cd."cloudId") AS cloud_id,
        SUM(cd."amountInUsd"),
        ${groupBy}
      FROM
        cloud_provider_driver.cost_daily cd
      LEFT JOIN
        cloud_provider_driver.job_info ji
        ON cd."jobInfoId" = ji.id
      LEFT JOIN
        cloud_provider_driver.integration i
        ON i.id = ji."integrationId"
      ${orgQuery.join}
      WHERE
        ${orgQuery.where}
        AND i.id = ${integrationId}
        AND cd."startDate" >= ${currentPeriod.from}
        AND cd."startDate" < ${currentPeriod.to}
      GROUP BY
        cloud_id,
        start_freq,
        end_freq
    `

    const topCategoryQuery = Prisma.sql`
      SELECT
        ad.category,
        COALESCE(SUM(cc.cost), 0) AS "cost"
      FROM
        asset_detail ad
      LEFT JOIN
        current_cost cc
        ON cc.cloud_id = ad.cloud_id
      WHERE
        category <> ${CostAnalyticCategoryEnum.UNKNOWN}
        ${
          categories?.length
            ? Prisma.sql`AND category IN (${Prisma.join(categories)})`
            : Prisma.empty
        }
      GROUP BY
        ad.category
      ORDER BY
        COST DESC
      LIMIT 4
    `

    const query = Prisma.sql`
      WITH
        asset_detail(cloud_id, name, provider, category) AS (${assetDetailQuery}),
        current_cost(cloud_id, cost, start_freq, end_freq) AS (${currentCostQuery}),
        top_category(category, cost) AS (${topCategoryQuery})
      SELECT
        COALESCE(tc.category, ${CostAnalyticCategoryEnum.REST}) AS category,
        COALESCE(SUM(cc.cost), 0) AS "cost",
        'USD' AS "currencyUnit",
        cc.start_freq AS date
      FROM
        asset_detail ad
      INNER JOIN
        current_cost cc
        ON cc.cloud_id = ad.cloud_id
      LEFT JOIN
        top_category tc
        ON tc.category = ad.category
      WHERE
        ad.category <> ${CostAnalyticCategoryEnum.UNKNOWN}
      GROUP BY
        tc.category,
        cc.start_freq
      ORDER BY
        date ASC,
        tc.category ASC
    `

    const results = await this.prisma
      .connectSlaveDB()
      .$queryRaw<AssetCostOvertimeByIntegration[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    function getStartOfWeek(date: Date) {
      const dayOfWeek = date.getDay() // Sunday - 0, Monday - 1, ..., Saturday - 6
      const startOfWeek = new Date(date)
      startOfWeek.setDate(date.getDate() - dayOfWeek) // Subtract the day of the week from the current date to get to Sunday
      return startOfWeek
    }

    function chunkIntoWeeks(values: AssetCostOvertimeByIntegration[]) {
      const weeks = []
      let week = []

      for (const value of values) {
        if (value.date.getDay() === 0 && week.length) {
          // If it's Sunday and the week array is not empty
          weeks.push(week) // Start a new week
          week = []
        }
        week.push(value)
      }

      if (week.length) {
        // Push the last week if it has any days
        weeks.push(week)
      }

      return weeks
    }

    function convertDataFromDailyToWeekly(
      data: AssetCostOvertimeByIntegration[],
      startDate: Date,
    ) {
      const dataChunks = chunkIntoWeeks(data)

      const customResults = []

      for (const [index, chunk] of dataChunks.entries()) {
        const totalCost = chunk.reduce(
          (
            accumulator: number,
            currentValue: AssetCostOvertimeByIntegration,
          ) => {
            return accumulator + Number(currentValue.cost)
          },
          0,
        )

        customResults.push({
          date: index === 0 ? getStartOfWeek(startDate) : chunk[0].date,
          cost: totalCost,
          category: chunk[0].category,
          currencyUnit: 'USD',
        })
      }
      return customResults
    }

    function sortResultByCost(results: any[]) {
      const cloneResults = []
      const topHighestWithRest = TOP_HIGHEST_COST + 1
      const groupData = lodashGroupBy(results, 'date')

      for (const values of Object.values(groupData)) {
        const valuesSorted = values.sort((a, b) => b.cost - a.cost)
        const cloneValues = cloneDeep(valuesSorted)
        if (values.length > topHighestWithRest) {
          const topCostKeys: string[] = cloneValues
            .slice(0, TOP_HIGHEST_COST)
            .map((item) => item.category)

          const topCostKeysIncludeRest = [
            ...topCostKeys,
            CostAnalyticCategoryEnum.REST,
          ]

          const remainingArray = cloneValues
            .filter((x) => x.category !== CostAnalyticCategoryEnum.REST)
            .slice(TOP_HIGHEST_COST)

          const restCost = remainingArray.reduce(
            (total, current) => total + current.cost,
            0,
          )

          let lastItemIndex = values.length

          // Remove all items out of top highest
          for (const value of values) {
            const { category, date } = value

            const currentIndex = cloneValues.findIndex(
              (x) => x.category === category && x.date === date,
            )
            if (!topCostKeysIncludeRest.includes(category)) {
              //Remove item not includes in top cost
              cloneValues.splice(currentIndex, 1)
              lastItemIndex -= 1
            }
          }

          // Add REST category with cost equal total remaining cost
          const restIndex = cloneValues.findIndex(
            (x) =>
              x.category === CostAnalyticCategoryEnum.REST &&
              x.date === values[0].date,
          )

          if (restIndex !== -1) {
            cloneValues[restIndex].cost += restCost
          } else {
            cloneValues.splice(lastItemIndex, 0, {
              date: values[0].date,
              cost: Number(restCost),
              category: CostAnalyticCategoryEnum.REST,
              currencyUnit: values[0].currencyUnit,
            })
          }
        }
        cloneResults.push(...cloneValues)
      }

      return cloneResults
    }

    try {
      const { cloudIds } =
        await this.cloudCostUtils.getUniqueIntegrationsByOrgId(orgId)

      const currentIntegration = await this.prisma.integration.findUnique({
        where: { id: integrationId },
      })

      const decryptedCredentials =
        await this.cloudAuthAwsService.getAwsCredentials(currentIntegration)

      let granularity: Granularity = Granularity.DAILY
      if (frequency === ProductReportFrequency.WEEKLY) {
        granularity = Granularity.DAILY
      } else if (frequency === ProductReportFrequency.MONTHLY) {
        granularity = Granularity.MONTHLY
      }

      // checking here
      const listServices = [
        SearchStringEnum.API,
        SearchStringEnum.DATA_TRANSFER,
        SearchStringEnum.S3,
      ]

      const client = new CostExplorerClient({
        region: AwsRegionsEnum.VIRGINIA,
        credentials: decryptedCredentials,
      })

      const requestMap = new Map()

      for (const searchString of listServices) {
        const dimension =
          searchString === SearchStringEnum.API
            ? Dimension.USAGE_TYPE
            : Dimension.USAGE_TYPE_GROUP

        const usageType = await this.getAWSDimensionValues(
          decryptedCredentials,
          dimension,
          searchString,
          period,
        )

        const command = this.getCommandForAWS(
          dimension,
          period,
          granularity,
          null,
          searchString,
          APIType.COST_OVERTIME,
          null,
          usageType,
          cloudIds,
        )
        requestMap.set(searchString, client.send(command))
      }

      const responses = await Promise.all(requestMap.values())

      const results: AssetCostOvertimeByIntegration[] = []

      for (const [index, response] of responses.entries()) {
        const costResult = await response.ResultsByTime
        const dataFormatted = []

        let category = Array.from(requestMap.keys())[index]

        if (category === SearchStringEnum.DATA_TRANSFER) {
          category = CostAnalyticCategoryEnum.DATA_TRANSFER
        }

        for (const cost of costResult) {
          dataFormatted.push({
            date: moment.utc(cost.TimePeriod.Start).toDate(),
            cost: Number(cost.Total.UnblendedCost.Amount),
            category,
            currencyUnit: cost.Total.UnblendedCost.Unit || 'USD',
          })
        }

        let apiData = dataFormatted

        if (frequency === ProductReportFrequency.WEEKLY) {
          apiData = convertDataFromDailyToWeekly(dataFormatted, period.from)
        }
        results.push(...apiData)
      }

      return sortResultByCost(results)
    } catch (e) {
      this.logger.error(e)
    }

    return results
  }

  async getCostAnalyticByIntegration(
    orgId: number,
    input: CostAnalyticByIntegrationInput,
  ): Promise<PaginatedCostAnalyticByIntegration> {
    const {
      period,
      accountIds,
      providers,
      orderBy,
      skip,
      take,
      isFetchAll,
      perspectiveId,
      searchName,
      isCommonService,
    } = input

    const currentPeriod: DateRange = {
      from: moment.utc(period.from).toDate(),
      to: moment.utc(period.to).toDate(),
    }

    const currentFrom = moment
      .utc(currentPeriod.from)
      .format(DATE_FORMAT.FULL_PG)

    const prevPeriod = DateUtil.getPrevDateRange(currentPeriod)
    const currentTo = moment.utc(currentPeriod.to).format(DATE_FORMAT.FULL_PG)
    const prevFrom = moment.utc(prevPeriod.from).format(DATE_FORMAT.FULL_PG)
    const prevTo = moment.utc(prevPeriod.to).format(DATE_FORMAT.FULL_PG)
    const accountFilter = `AND i.id IN (${accountIds.join(', ')})`

    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_LIST_INTEGRATIONS_AWS_CONSOLE,
      JSON.stringify(input),
    )

    const resultsCost = await this.redisCacheService.get(cacheKey)

    if (resultsCost) {
      return resultsCost
    }

    const providerFilter = `AND i.provider::text IN (
      ${providers.map((provider) => `'${provider}'`).join(', ')}
    )`

    const orderByQuery = `ORDER BY ${orderBy.field} ${
      orderBy.direction === SortOrder.asc ? 'ASC' : 'DESC'
    }`

    const perspectiveFilterRules =
      await this.cloudCostUtils.getPerspectiveFilterRules(
        orgId,
        perspectiveId,
        isCommonService,
      )

    const shouldGetDataAwsFromDb =
      await this.cloudCostUtils.shouldGetDataAwsFromDb(
        orgId,
        perspectiveId,
        perspectiveFilterRules,
        isCommonService,
      )

    const dataCostByAssets = []
    const listIntegrationIds: number[] = []

    let listIntegrationsBelongPerspectiveOrTenant =
      await this.cloudCostUtils.getIntegrationsBelongPerspectiveOrTenant(
        orgId,
        perspectiveId,
      )

    // We need to add integration that base on the rule of tags
    const integrationsByTagRule =
      await this.cloudCostUtils.getProvidersListByCostTagRule(
        orgId,
        [],
        perspectiveFilterRules,
      )

    listIntegrationsBelongPerspectiveOrTenant = _.uniqBy(
      [...listIntegrationsBelongPerspectiveOrTenant, ...integrationsByTagRule],
      'id',
    )

    listIntegrationsBelongPerspectiveOrTenant.forEach((integration) => {
      if (
        shouldGetDataAwsFromDb &&
        integration.provider === CloudProvider.AWS
      ) {
        listIntegrationIds.push(integration.id)
      } else {
        listIntegrationIds.push(integration.id)
      }
    })
    if (listIntegrationsBelongPerspectiveOrTenant.length) {
      listIntegrationIds
      const params = {
        integrationIds: listIntegrationIds,
        period,
        perspectiveId,
        categories: [],
      }
      const costDetails = await this.getCostSummaryByIntegration(orgId, params)
      dataCostByAssets.push(...costDetails)
    }

    let dataCostAwsIntegrations
    if (!shouldGetDataAwsFromDb) {
      dataCostAwsIntegrations =
        await this.cloudCostUtils.getCostListAwsIntegrations(
          orgId,
          period,
          perspectiveFilterRules,
          perspectiveId,
          isCommonService,
        )
    }

    const shouldFetchAll = shouldGetDataAwsFromDb ? isFetchAll : true
    const pagingFilter = shouldFetchAll ? '' : `OFFSET ${skip} LIMIT ${take}`

    const orgQuery = IntegrationUtils.getStringSqlOrgIdQueryStatement(orgId)
    const integrationQuery = `
      SELECT
        i.id,
        i."cloudIdentity",
        i.name,
        i.provider
      FROM
        cloud_provider_driver.integration i
        ${orgQuery.join}
        ${
          perspectiveId
            ? `
        LEFT JOIN
            cloud_provider_driver.job_info ji
        ON
          ji."integrationId" = i.id
        LEFT JOIN
          cloud_provider_driver.resource_data rd
        ON
          rd."jobInfoId" = ji.id
        LEFT JOIN
          cloud_provider_driver.product_mapping pm
        ON
          pm."resourceDataId" = rd.id
        LEFT JOIN
          platform_iam."Product"
        ON
          platform_iam."Product".id = pm."productId"
        `
            : ''
        }
      WHERE
        ${orgQuery.where}
        ${accountIds.length ? accountFilter : ''}
        ${providers.length ? providerFilter : ''}
        ${
          perspectiveId
            ? `
        AND pm."productId" = ${perspectiveId}
        `
            : ''
        }
        ${!shouldGetDataAwsFromDb ? `AND i.provider::TEXT != 'AWS'` : ''}
        AND i."isDeleted" = FALSE
        AND i.status = 'ACTIVE'

        ${searchName ? `AND LOWER(i.name) LIKE LOWER('%${searchName}%')` : ''}
      GROUP BY
        i.id
    `
    const costQuery = (from: string, to: string) => `
      SELECT
        i.id,
        SUM(cb."amountInUsd") AS value,
        COALESCE(MAX(cb."currencyUnit"), 'USD') AS currency
      FROM
        cloud_provider_driver.cost_billing cb
      LEFT JOIN
        cloud_provider_driver.job_info ji
        ON ji.id = cb."jobInfoId"
      LEFT JOIN
        cloud_provider_driver.integration i
        ON i.id = ji."integrationId"
      WHERE
        i.id IN (SELECT uid FROM integration_cta)
        AND cb."date" >= '${from}'
        AND cb."date" < '${to}'
      GROUP BY
        i.id
    `

    const currentCostByIntegrationQuery = costQuery(currentFrom, currentTo)
    const prevCostByIntegrationQuery = costQuery(prevFrom, prevTo)

    const queryWithoutPagination = `
      WITH
        integration_cta(uid, id, name, provider) AS (${integrationQuery}),
        current(uid, value, currency) AS (${currentCostByIntegrationQuery}),
        prev(uid, value, currency) AS (${prevCostByIntegrationQuery})
      SELECT
        i.id,
        i.uid AS "accountId",
        i.name,
        i.provider,
        COALESCE(c.value, 0) AS current,
        COALESCE(p.value, 0) AS prev,
        COALESCE(c.currency, 'USD') AS "currencyUnit",
        COALESCE(c.value, 0) - COALESCE(p.value, 0) AS diff
      FROM integration_cta i
      LEFT JOIN
        prev p
        ON p.uid = i.uid
      LEFT JOIN
        current c
        ON c.uid = i.uid
    `

    const query = `
      ${queryWithoutPagination}
      ${orderByQuery}
      ${pagingFilter}
    `
    let nodes = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<CostAnalyticByIntegration[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    if (!shouldGetDataAwsFromDb) {
      const costIntegrationAwsConsole =
        dataCostAwsIntegrations?.costServices || []
      nodes = [...nodes, ...costIntegrationAwsConsole]

      if (input?.providers?.length) {
        const isAws = input?.providers.includes(CloudProvider.AWS)
        nodes = nodes.filter((node) =>
          isAws
            ? node.provider === CloudProvider.AWS
            : node.provider !== CloudProvider.AWS,
        )
      }

      const results = await PaginationUtils.buildRawPaginated<any>(
        this.prisma,
        nodes,
        queryWithoutPagination,
        skip,
        take,
        shouldFetchAll,
      )

      try {
        await this.redisCacheService.set(cacheKey, results, {
          ttl: DURATION._1_MIN_S,
        })
      } catch (error) {
        this.logger.warn('Cache data encrypt failed! ', error)
      }

      return results
    }
    // If the perspective is service level, we can get the cost from cost_billing table
    const { integrationIdsAssetsLevel } =
      await this.getCostLevelByIntegrationIds(
        perspectiveId,
        perspectiveFilterRules,
        listIntegrationsBelongPerspectiveOrTenant,
      )

    nodes = nodes.map((node) => {
      const currentNode = dataCostByAssets.filter(
        (item) =>
          item.name === node.name &&
          integrationIdsAssetsLevel?.includes(node.accountId),
      )
      if (currentNode.length) {
        const currentCost = currentNode.reduce(
          (sum, node) => (sum += node?.currentCost || 0),
          0,
        )
        const prevCost = currentNode.reduce(
          (sum, node) => (sum += node?.prevCost || 0),
          0,
        )
        return {
          ...node,
          current: currentCost,
          prev: prevCost,
          diff: currentCost - prevCost,
        }
      }
      return node
    }) as CostAnalyticByIntegration[]

    const results = await PaginationUtils.buildRawPaginated<any>(
      this.prisma,
      nodes,
      queryWithoutPagination,
      skip,
      take,
      isFetchAll,
    )

    try {
      await this.redisCacheService.set(cacheKey, results, {
        ttl: DURATION._15_MIN_S,
      })
    } catch (error) {
      this.logger.warn('Cache data encrypt failed! ', error)
    }

    return results
  }

  /**
   * The `getRMSE` function retrieves the average Root-mean-square deviation
   * (RMSE) value from the `costPredictionDaily` table for a
   * specific organization, based on resource data that is not deleted and belongs to the organization,
   * and the account is not deleted.
   *
   * Only compute the resource data have rmse value
   * @param {number} orgId - The `orgId` parameter is the identifier for the organization. It is used to
   * filter the resource data and integration based on the organization they belong to.
   * @returns The average RMSE value from the cost_prediction_daily on the previous value at midnight UTC time. If there is no previous value, return null.
   */
  async getRMSE(orgId: number): Promise<number | null> {
    const previousDay = await this.prisma.costPredictionDaily.findFirst({
      where: {
        rmse: {
          not: null,
        },
        resourceData: {
          jobInfo: {
            integration: {
              orgId,
              isDeleted: false,
            },
          },
          isDeleted: false,
        },
      },
      orderBy: {
        date: 'desc',
      },
      select: {
        date: true,
      },
    })
    if (!previousDay) {
      return null
    }

    const rmse = await this.prisma.costPredictionDaily.aggregate({
      _avg: {
        rmse: true,
      },
      where: {
        rmse: {
          not: null,
        },
        resourceData: {
          jobInfo: {
            integration: {
              orgId,
              isDeleted: false,
            },
          },
          isDeleted: false,
        },
        date: previousDay.date,
      },
    })
    return rmse._avg.rmse
  }

  async getAssetListAnalyticByAccount(
    orgId: number,
    input: AnalyticAssetListByAccountInput,
  ): Promise<PaginatedAnalyticAssetListByAccount> {
    const {
      integrationId,
      integrationIds,
      isFetchAll,
      category,
      fromDate,
      toDate,
      orderBy,
      filter,
      skip,
      take,
      searchName,
      perspectiveId,
      getListAssetsGroupByProvider,
      definition,
      isCommonService,
      provider,
    } = input

    const monthToDatePeriod = Time.getCurrentMtd()
    let currentPeriod: DateRange = {
      from: monthToDatePeriod.from,
      to: monthToDatePeriod.to,
    }

    if (fromDate && toDate) {
      currentPeriod = {
        from: moment.utc(fromDate).toDate(),
        to: moment.utc(toDate).toDate(),
      }
    }

    //This case handle for spend analytics page with not have perspectiveId
    //Check if spend analytics page with not have perspectiveId and have data in aws_resource_tag table
    const isDataAwsGroupByServiceLevelAvailable =
      await this.cloudCostUtils.validateDataAwsGroupByServiceLevel(
        orgId,
        perspectiveId,
      )

    if (
      !perspectiveId &&
      isDataAwsGroupByServiceLevelAvailable &&
      category &&
      category !== AWS_SEARCH_STRING.S3 &&
      provider === CloudProvider.AWS &&
      definition !== Definition.AWS_CONSOLE
    ) {
      const { data, query } = await this.cloudCostUtils.getAssetsInSpendPage(
        orgId,
        integrationId,
        category,
        currentPeriod,
      )
      const dataPaginated =
        await PaginationUtils.buildRawPaginated<AnalyticAssetListByAccount>(
          this.prisma,
          data,
          query,
          skip,
          take,
          isFetchAll,
        )

      return dataPaginated
    }

    // validate if resources existed which was pulled into DB
    // base on table aws_resource_tag and perspective
    const listResources =
      await this.cloudCostUtils.getResourceIdServiceByTagPerspective(
        orgId,
        perspectiveId,
        [integrationId],
        [category],
      )

    if (listResources?.length) {
      const { data, query } =
        await this.cloudCostUtils.getAssetsByTagPerspective(
          orgId,
          perspectiveId,
          integrationId,
          category,
          currentPeriod,
        )
      const dataPaginated =
        await PaginationUtils.buildRawPaginated<AnalyticAssetListByAccount>(
          this.prisma,
          data,
          query,
          skip,
          take,
          isFetchAll,
        )

      return dataPaginated
    }

    // Get data from cache first
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_ASSET_LIST_ANALYTIC_BY_ACCOUNT,
      orgId,
      category,
      fromDate,
      toDate,
      perspectiveId,
      isCommonService,
      getListAssetsGroupByProvider,
      definition,
    )

    const resultsCost = (await this.redisCacheService.get(cacheKey)) || []

    if (!isEmpty(resultsCost)) {
      return resultsCost
    }

    const shouldGetDataAwsFromDb = true

    let perspectiveFilterRules: ScopeFilterType[] = []
    if (perspectiveId) {
      perspectiveFilterRules =
        await this.cloudCostUtils.getPerspectiveFilterRules(
          orgId,
          perspectiveId,
          isCommonService,
        )
    }

    const { listIntegrations } = await this.cloudCostUtils.getIntegrations(
      orgId,
      perspectiveId,
      shouldGetDataAwsFromDb,
      perspectiveFilterRules,
      integrationIds,
      isCommonService,
    )

    const prevPeriod = DateUtil.getPrevDateRange(
      currentPeriod,
      COMPARISON_UNIT.PREVIOUS_MONTH,
    )

    const isDataFromConsole = definition === Definition.AWS_CONSOLE
    const isS3service = category?.includes(AWS_SEARCH_STRING.S3)
    if (!isDataFromConsole && !isS3service) {
      // get list assets from Database
      const currentFrom = currentPeriod.from
      const currentTo = currentPeriod.to
      const prevFrom = prevPeriod.from
      const prevTo = prevPeriod.to

      const pagingQuery = isFetchAll
        ? Prisma.empty
        : Prisma.sql`OFFSET ${skip} LIMIT ${take}`

      const orderByQuery = !isEmpty(orderBy)
        ? Prisma.sql([
            `ORDER BY ${Object.keys(orderBy)
              .map(
                (key) =>
                  `${StringUtils.convertCamelToSnakeCase(key)} ${orderBy[key]}`,
              )
              .join(', ')}`,
          ])
        : Prisma.empty

      const filterQuery = filter
        ? Prisma.sql(
            [`${StringUtils.convertCamelToSnakeCase(filter.field)} IN (`, ')'],
            Prisma.join(filter?.value),
          )
        : Prisma.empty

      const searchNameQuery = searchName?.length
        ? Prisma.sql([
            `${
              filter ? 'AND' : ''
            } LOWER(name) LIKE '%${searchName.toLowerCase()}%'`,
          ])
        : Prisma.empty

      let conditionAssetIntegrationByProviderQuery = integrationId
        ? Prisma.sql`AND i.id = ${integrationId}`
        : Prisma.empty

      if (getListAssetsGroupByProvider) {
        let listIntegrationsByProvider = listIntegrations?.map((item) => ({
          id: item.id,
          provider: item.provider,
        }))
        if (perspectiveId && integrationId) {
          listIntegrationsByProvider =
            await this.cloudCostUtils.getIntegrationsBelongPerspectiveOrTenant(
              orgId,
              perspectiveId,
            )
          listIntegrationsByProvider = listIntegrationsByProvider.filter(
            (integration) => integration.id === integrationId,
          )
        }

        if (listIntegrationsByProvider?.length) {
          const listIntegrationIds = listIntegrationsByProvider
            .filter((integration) => integration.provider === input.provider)
            .map((integration) => integration.id)
          conditionAssetIntegrationByProviderQuery = listIntegrationIds?.length
            ? Prisma.sql`AND i.id IN (${Prisma.join(listIntegrationIds)})`
            : Prisma.empty
        }
      }

      const productJoinQuery = isCommonService
        ? Prisma.sql`
      LEFT JOIN
        cloud_provider_driver.common_service_mapping csm
      ON
        csm."resourceDataId" = rd.id
      LEFT JOIN
        platform_iam."CommonService"
      ON
        platform_iam."CommonService".id = csm."commonServiceId"
        `
        : Prisma.sql`
      LEFT JOIN
        cloud_provider_driver.product_mapping pm
      ON
        pm."resourceDataId" = rd.id
      LEFT JOIN
        platform_iam."Product"
      ON
        platform_iam."Product".id = pm."productId"
      `
      const productConditionQuery = isCommonService
        ? Prisma.sql`AND csm."commonServiceId" = ${perspectiveId}`
        : Prisma.sql`AND pm."productId" = ${perspectiveId}`

      const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
      const assetQuery = Prisma.sql`
      SELECT
        rd.id,
        rd."cloudId",
        i.id AS "integrationId",
        rd.name,
        rt.label,
        ${this.sharedService.assetCategoryQuery()}
      FROM
        cloud_provider_driver.resource_data rd
      JOIN
        cloud_provider_driver.job_info ji
        ON ji.id = rd."jobInfoId"
      JOIN
        cloud_provider_driver.integration i
        ON i.id = ji."integrationId"
      ${orgQuery.join}
      JOIN
        cloud_provider_driver.resource_type rt
        ON rt.id = ji."resourceTypeId"
      ${perspectiveId ? productJoinQuery : Prisma.empty}
      WHERE
        ${orgQuery.where}
        AND ji."isDeleted" = FALSE
        AND i."isDeleted" = FALSE
        AND rd."isDeleted" = FALSE
        ${perspectiveId ? productConditionQuery : Prisma.empty}
      ${conditionAssetIntegrationByProviderQuery}
      GROUP BY
        rd.id,
        rd."cloudId",
        i.id,
        rd.name,
        rt."label",
        category
      `

      const costQuery = (from: Date, to: Date) => Prisma.sql`
      SELECT
        cd."cloudId",
        SUM(cd."onDemandCost") AS value,
        i.id AS "integrationId"
      FROM
        cloud_provider_driver.cost_daily cd
      LEFT JOIN
        cloud_provider_driver.job_info ji
        ON ji.id = cd."jobInfoId"
      LEFT JOIN
        cloud_provider_driver.integration i
        ON i.id = ji."integrationId"
      ${orgQuery.join}
      WHERE
        ${orgQuery.where}
        AND ji."isDeleted" = FALSE
        AND i."isDeleted" = FALSE
        AND cd."startDate" >= ${from}
        AND cd."startDate" < ${to}
        ${conditionAssetIntegrationByProviderQuery}
      GROUP BY
        cd."cloudId", i.id
      `

      const currentAssetByIntegrationQuery = costQuery(currentFrom, currentTo)
      const prevAssetByIntegrationQuery = costQuery(prevFrom, prevTo)

      const assetAnalyticQuery = Prisma.sql`
      WITH
        asset(id, cloud_id, "integrationId", resource_name, name, category) AS (${assetQuery}),
        current(cloud_id, value , "integrationId") AS (${currentAssetByIntegrationQuery}),
        prev(cloud_id, value, "integrationId") AS (${prevAssetByIntegrationQuery})
      SELECT
        ac.id AS "id",
        ac.resource_name,
        ac.category,
        ${this.sharedService.transformCategoryNameQuery()},
        COALESCE(c.value, 0),
        COALESCE(p.value, 0),
        COALESCE(c.value, 0) - COALESCE(p.value, 0)
      FROM asset ac
      LEFT JOIN
        prev p
        ON LOWER(p.cloud_id) = LOWER(ac.cloud_id)
        AND p."integrationId" =  ac."integrationId"
      LEFT JOIN
        current c
        ON LOWER(c.cloud_id) = LOWER(ac.cloud_id)
        AND c."integrationId" =  ac."integrationId"
      WHERE
        ac.category = ${category}
      `

      const query = Prisma.sql`
      WITH
        asset_analytic(id, name, category, sub_category, current_cost, previous_cost, different_cost) AS (${assetAnalyticQuery})
      SELECT
        aa.id,
        aa.name,
        aa.category,
        aa.sub_category AS "subCategory",
        aa.current_cost AS "currentCost",
        aa.previous_cost AS "previousCost",
        aa.different_cost AS "differentCost"
      FROM asset_analytic aa
      ${filter || searchName ? Prisma.sql`WHERE` : Prisma.empty}
      ${filterQuery}
      ${searchNameQuery}
      ${orderByQuery}
      ${pagingQuery}
      `

      const nodes = await this.prisma
        .connectSlaveDB()
        .$queryRaw<AnalyticAssetListByAccount[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })
      const countQuery = Prisma.sql`
      WITH
        asset_analytic(id, name, category, sub_category) AS (${assetAnalyticQuery})
      SELECT COUNT(aa.id)::INT
      FROM asset_analytic aa
      ${filter || searchName ? Prisma.sql`WHERE` : Prisma.empty}
        ${filterQuery}
        ${searchNameQuery}
      `

      const totalCount = await this.prisma
        .connectSlaveDB()
        .$queryRaw(countQuery)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      const totalRecords = totalCount[0]?.count || 0
      return {
        pageInfo: {
          currentPage: ((skip / take) >> 0) + 1,
          hasNextPage: totalRecords - skip - take > 0,
          hasPrevPage: skip > 0,
          nodeCount: nodes?.length,
        },
        nodes,
        totalCount: totalRecords,
      }
    }

    // get data for special services in case category includes
    const listAwsIntegrations =
      await this.cloudCostUtils.getCostListAwsIntegrations(
        orgId,
        {
          from: fromDate,
          to: toDate,
        },
        perspectiveFilterRules,
        perspectiveId,
        isCommonService,
      )
    const filterAws = await this.cloudCostUtils.generateAwsFilter(
      orgId,
      isCommonService,
      perspectiveId,
    )

    if (
      [
        CostAnalyticCategoryEnum.API,
        CostAnalyticCategoryEnum.DATA_TRANSFER,
        CostAnalyticCategoryEnum.S3,
      ].includes(category)
    ) {
      const nodes: AnalyticAssetListByAccount[] = []
      let totalRecords = 0
      try {
        const { uniqueAwsIntegrations } =
          await this.cloudCostUtils.getUniqueIntegrationsByOrgId(
            orgId,
            integrationIds,
          )

        let searchString = SearchStringEnum.DATA_TRANSFER
        switch (category) {
          case CostAnalyticCategoryEnum.API: {
            searchString = SearchStringEnum.API
            break
          }
          case CostAnalyticCategoryEnum.S3: {
            searchString = SearchStringEnum.S3
            break
          }
        }

        const mappingPeriod = {
          from: moment.utc(currentPeriod.from).toDate(),
          to: moment.utc(currentPeriod.to).add(1, 'days').toDate(),
        }

        await this.getAPICostDetailFromAWS(
          mappingPeriod,
          searchString,
          Granularity.DAILY,
          uniqueAwsIntegrations,
          nodes,
          filterAws,
        )

        totalRecords = nodes?.length
      } catch (e) {
        this.logger.error(e)
      }

      const data = {
        pageInfo: {
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
          nodeCount: nodes?.length,
        },
        nodes,
        totalCount: totalRecords,
      }

      try {
        await this.redisCacheService.set(cacheKey, data, {
          ttl: DURATION._15_MIN_S,
        })
      } catch (error) {
        this.logger.warn('Cache data encrypt failed! ', error)
      }

      return data
    }

    // get list assets by services on AWS console
    let paramsIntegrations = listAwsIntegrations?.costServices?.map((item) => ({
      id: item.accountId,
      provider: item.provider,
      name: item.name,
      cloudIdentity: item.id,
    }))

    if (integrationId) {
      paramsIntegrations = paramsIntegrations.filter(
        (item) => item.id === integrationId,
      )
    }

    if (listAwsIntegrations?.costServices?.length) {
      const listAssets = await this.cloudCostUtils.getAssetsListAwsByServices(
        orgId,
        paramsIntegrations,
        currentPeriod,
        category,
        perspectiveId,
        filterAws,
      )

      const totalCount = listAssets?.length || 0
      const dataAssetsAwsConsole = {
        pageInfo: {
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
          nodeCount: totalCount,
        },
        nodes: totalCount ? listAssets : [],
        totalCount,
      }
      try {
        await this.redisCacheService.set(cacheKey, dataAssetsAwsConsole, {
          ttl: DURATION._15_MIN_S,
        })
      } catch (error) {
        this.logger.warn('Cache data encrypt failed! ', error)
      }

      return dataAssetsAwsConsole
    }
  }

  private queryGetPredictionsEndOfCurrentMonthByProductIds(
    productIds: Array<number>,
    date?: Date,
  ): Prisma.Sql {
    const fromDate = date ? Prisma.sql`${date}` : Prisma.sql`NOW()::DATE`

    return Prisma.sql`
      SELECT SUM(cpd."amountInUsd" * pm."percentValue" / 100)
      FROM "cloud_provider_driver".cost_prediction_daily cpd
         JOIN "cloud_provider_driver".resource_data rd ON cpd."resourceDataId" = rd.id
         JOIN "cloud_provider_driver".product_mapping pm ON pm."resourceDataId" = rd.id
      WHERE rd."isDeleted" = FALSE
        AND "productId" IN (${Prisma.join(productIds)})
        AND cpd.date >= ${fromDate}
        AND cpd.date < date_trunc('month', ${fromDate} + INTERVAL '1 month');
    `
  }

  getPredictionsEndOfCurrentMonthByProductIds(
    productIds: Array<number>,
    date?: Date,
  ): Promise<Array<{ sum: number }>> {
    const query = this.queryGetPredictionsEndOfCurrentMonthByProductIds(
      productIds,
      date,
    )
    return this.prisma.connectSlaveDB().$queryRaw(query)
  }

  private queryGetPredictionsEndOfCurrentMonthByAssetIds(
    resourceDataIds: Array<number>,
    date?: Date,
  ): Prisma.Sql {
    const fromDate = date ? Prisma.sql`${date}` : Prisma.sql`NOW()::DATE`

    return Prisma.sql`
      SELECT SUM(cpd."amountInUsd")
      FROM "cloud_provider_driver".cost_prediction_daily cpd
        JOIN "cloud_provider_driver".resource_data rd ON cpd."resourceDataId" = rd.id
      WHERE rd."isDeleted" = FALSE
        AND rd.id IN (${Prisma.join(resourceDataIds)})
        AND cpd.date >= ${fromDate}
        AND cpd.date < date_trunc('month', ${fromDate} + INTERVAL '1 month');
    `
  }

  async getCostAnalyticByPerspective(
    orgId: number,
    arg: CostAnalyticByPerspectiveArgs,
  ): Promise<PaginatedCostAnalyticByPerspective> {
    const { name, skip, take, isFetchAll, period, categoryIds, orderBy } = arg
    const prevPeriod = DateUtil.getPrevDateRange(period)

    const recursiveHierarchyQuery = Prisma.sql`
      SELECT
        ph.id,
        ph.name,
        ph.logo,
        ph.path,
        p.pc AS pc,
        p.csc AS csc,
        p.tpc AS tpc,
        p.ppc AS ppc
      FROM
        platform_iam."PerspectiveHierarchy" ph
        LEFT JOIN product p ON ph.id = p."hierarchyId"
      WHERE
        ph."organizationId" = ${orgId}
        AND ph."isDeleted" = FALSE
        AND ph."path" IS NOT NULL

      UNION ALL

      SELECT
        ph.id,
        ph.name,
        ph.logo,
        ph.path,
        rph.pc AS pc,
        rph.csc AS csc,
        rph.tpc AS tpc,
        rph.ppc AS ppc
      FROM
        platform_iam."PerspectiveHierarchy" ph
        JOIN rhierarchy rph ON (
          rph.path LIKE '%/' || ph.id
          OR rph.path = ph.id::TEXT
        )
      WHERE
        ph."organizationId" = ${orgId}
        AND ph."isDeleted" = FALSE
        AND ph."path" IS NOT NULL
    `

    const nameFilter = name
      ? Prisma.sql([`AND p.name ILIKE '%${name}%'`])
      : Prisma.empty

    const organizationalPerspectiveQuery = categoryIds.length
      ? Prisma.empty
      : Prisma.sql`
        UNION ALL
        SELECT
          id,
          name,
          logo,
          NULL AS category,
          'ORGANIZATIONAL' AS type,
          COALESCE(SUM(pc), 0) AS "productCost",
          COALESCE(SUM(csc), 0) AS "commonServiceCost",
          COALESCE(SUM(tpc), 0) AS "totalCost",
          COALESCE(SUM(ppc), 0) AS "prevCost",
          COALESCE(SUM(tpc), 0) - COALESCE(SUM(ppc), 0) AS "costDiff"
        FROM
          hierarchy p
        WHERE true
          ${nameFilter}
        GROUP BY id, name, logo
      `

    const categoryFilter = categoryIds?.length
      ? Prisma.sql`AND pc.id IN (${Prisma.join(categoryIds)})`
      : Prisma.empty

    const paginateQuery = isFetchAll
      ? Prisma.empty
      : Prisma.sql`OFFSET ${skip} LIMIT ${take}`

    const queryWithoutPagination = Prisma.sql`
      WITH
        current_product_cost AS (${CloudCostService.getProductCostQuery(
          orgId,
          period,
        )}),
        prev_product_cost AS (${CloudCostService.getProductCostQuery(
          orgId,
          prevPeriod,
        )}),
        current_product_common_service_cost AS (${CloudCostService.getCommonServiceCostQuery(
          orgId,
          period,
        )}),
        prev_product_common_service_cost AS (${CloudCostService.getCommonServiceCostQuery(
          orgId,
          prevPeriod,
        )}),
        product AS (
          SELECT
            p.id,
            p.name,
            p.logo,
            pc."name" AS category,
            COALESCE(cpc.sum, 0) AS pc,
            COALESCE(cpcsc.sum, 0) AS csc,
            COALESCE(cpc.sum, 0) + COALESCE(cpcsc.sum, 0) AS tpc,
            COALESCE(ppc.sum, 0) + COALESCE(ppcsc.sum, 0) AS ppc,
            p."hierarchyId"
          FROM
            platform_iam."Product" p
            LEFT JOIN platform_iam."PerspectiveCategory" pc ON p."categoryId" = pc.id
            LEFT JOIN current_product_cost cpc ON cpc."productId" = p.id
            LEFT JOIN prev_product_cost ppc ON ppc."productId" = p.id
            LEFT JOIN prev_product_common_service_cost ppcsc ON ppcsc."productId" = p.id
            LEFT JOIN current_product_common_service_cost cpcsc ON cpcsc."productId" = p.id
            LEFT JOIN platform_iam."PerspectiveHierarchy" ph ON p."hierarchyId" = ph.id
          WHERE TRUE
            AND p."organizationId" = ${orgId}
            AND p."isDeleted" = FALSE
            ${categoryFilter}
            ${nameFilter}
        ),
        hierarchy AS (
          WITH RECURSIVE rhierarchy AS (${recursiveHierarchyQuery})
          SELECT
            *
          FROM rhierarchy
        )
      SELECT
        id,
        name,
        logo,
        category,
        'ENTITY' AS type,
        pc AS "productCost",
        csc AS "commonServiceCost",
        tpc AS "totalCost",
        ppc AS "prevCost",
        tpc - ppc AS "costDiff"
      FROM
        product
      ${organizationalPerspectiveQuery}
    `

    const orderQuery = Prisma.sql`
      ORDER BY
        ${Prisma.sql([`"${orderBy.field}" ${orderBy.direction}`])},
        name ASC
    `

    const query = Prisma.sql`
      ${queryWithoutPagination}
      ${orderQuery}
      ${paginateQuery}
    `

    const rawData = await this.prisma
      .connectSlaveDB()
      .$queryRaw<CostAnalyticByPerspectiveEntity[]>(query)

    for (const item of rawData) {
      if (item.logo) {
        try {
          item.logo = await AwsS3Utils.getFile(item.logo)
        } catch (error) {
          this.logger.error(
            `Error while getting s3 file for item ${item.id}:`,
            error,
          )
        }
      }
    }

    const data =
      await PaginationUtils.buildRawPaginated<CostAnalyticByPerspectiveEntity>(
        this.prisma,
        rawData,
        queryWithoutPagination,
        skip,
        take,
        isFetchAll,
      )

    return data
  }

  private getPredictionsEndOfCurrentMonthByAssetIds(
    resourceDataIds: Array<number>,
    date?: Date,
  ): Promise<Array<{ sum: number }>> {
    const query = this.queryGetPredictionsEndOfCurrentMonthByAssetIds(
      resourceDataIds,
      date,
    )
    return this.prisma.connectSlaveDB().$queryRaw(query)
  }

  async syncCreditDiscount(integration: Integration, range?: DateRange) {
    return this.creditDiscountService.fetchAll(integration, range)
  }

  async aggregateCreditDiscount(orgId: number) {
    return this.creditDiscountService.aggregateCreditDiscount(orgId)
  }

  async getServiceCostFromAWS(
    orgId: number,
    period: DateRange,
    granularity: ReportGranularityType,
    perspectiveFilterRules: ScopeFilterType[],
    perspectiveId: number,
  ): Promise<IntegrationCostDto[]> {
    let filterAws: any

    const { uniqueAwsIntegrations } =
      await this.cloudCostUtils.getUniqueIntegrationsByOrgId(orgId)

    let credentialsIntegrations = uniqueAwsIntegrations || []

    if (!credentialsIntegrations.length) {
      const listIntegrations = await this.cloudCostUtils.getListIntegrations(
        orgId,
      )

      credentialsIntegrations = listIntegrations.filter(
        (integration) => integration.parentId === null,
      )
    }

    const filterCloudIds = uniqueAwsIntegrations.map((item) =>
      item.cloudIdentity?.toString(),
    )

    if (perspectiveFilterRules.length) {
      const serviceRule = perspectiveFilterRules.find(
        (item) => item.type === ScopeTypeEnum.SERVICES,
      )

      if (serviceRule && !isEmpty(serviceRule)) {
        filterAws = {
          Dimensions: {
            Key: serviceRule.type,
            Values: serviceRule.values,
          },
        }
      } else {
        filterAws = await this.cloudCostUtils.groupFilterAwsServices(
          perspectiveFilterRules,
          orgId,
          true,
          filterCloudIds,
        )

        if (filterAws?.And?.length === 0) {
          filterAws = undefined
        } else {
          filterAws = filterAws.And
        }
      }
    }

    if (!filterAws || isEmpty(filterAws)) {
      const isExistedMaster = credentialsIntegrations.find(
        (item) =>
          item.parentId === null &&
          item.integrationType === IntegrationType.MASTER,
      )
      if (!isExistedMaster) {
        filterAws = [
          {
            Dimensions: {
              Key: Dimension.LINKED_ACCOUNT,
              Values: filterCloudIds,
            },
          },
        ]
      }
    }

    const convertedGranularity = AwsUtils.convertGranularity(granularity)

    const params =
      this.cloudCostUtils.buildParamsGetCost<GetCostAndUsageCommandInput>(
        period,
        filterAws,
        convertedGranularity as ReportGranularityType,
        Dimension.SERVICE,
      )

    let results: IntegrationCostDto[] = []

    for (const integration of uniqueAwsIntegrations) {
      const dataChunk = await this.cloudCostUtils.getDataCostPeriod(
        orgId,
        perspectiveId,
        integration,
        params,
        period,
        granularity,
        Dimension.SERVICE,
      )

      results.push(...dataChunk)
    }

    results = results.filter(
      (result) => result.name !== EXCLUDED_AWS_SERVICE_NAME.S3,
    )

    let s3Results: IntegrationCostDto[] = []

    let s3Filter = await this.cloudCostUtils.generateAwsFilter(
      orgId,
      false,
      perspectiveId,
    )

    if (!s3Filter || isEmpty(s3Filter)) {
      const listIntegrationsFilter = await this.prisma.integration.findMany({
        where: {
          status: IntegrationStatus.ACTIVE,
          isDeleted: false,
        },
      })

      const cloudIds = listIntegrationsFilter.map((integration) =>
        integration?.cloudIdentity?.toString(),
      )

      s3Filter = {
        Dimensions: {
          Key: Dimension.LINKED_ACCOUNT,
          Values: cloudIds,
        },
      }
    }

    if (uniqueAwsIntegrations.length) {
      s3Results = await this.getSpecialServiceCostPeriod(
        perspectiveId,
        period,
        granularity,
        uniqueAwsIntegrations,
        [AWS_SEARCH_STRING.S3],
        s3Filter,
      )

      results.push(...s3Results)
    }

    return results
  }

  async getIntegrationCostFromAWS(
    orgId: number,
    period: DateRange,
    granularity: ReportGranularityType,
    perspectiveFilterRules: ScopeFilterType[],
    perspectiveId: number,
  ): Promise<IntegrationCostDto[]> {
    let filterAws: any
    const listIntegrations = await this.cloudCostUtils.getListIntegrations(
      orgId,
    )

    const credentialsIntegrations: Integration[] = listIntegrations.filter(
      (integration) => integration.parentId === null,
    )

    filterAws = await this.cloudCostUtils.groupFilterAwsServices(
      perspectiveFilterRules,
      orgId,
      true,
    )

    if (filterAws?.And?.length === 0) {
      filterAws = undefined
    } else {
      filterAws = filterAws.And
    }

    const params =
      this.cloudCostUtils.buildParamsGetCost<GetCostAndUsageCommandInput>(
        period,
        filterAws,
        AwsUtils.convertGranularity(granularity) as ReportGranularityType,
      )

    const data = []

    for (const integration of credentialsIntegrations) {
      const dataChunk = await this.cloudCostUtils.getDataCostPeriod(
        orgId,
        perspectiveId,
        integration,
        params,
        period,
        granularity,
      )

      data.push(...dataChunk)
    }

    return data
  }

  async getAssetCostFromAWS(
    orgId: number,
    period: DateRange,
    granularity: ReportGranularityType,
    perspectiveFilterRules: ScopeFilterType[],
    perspectiveId: number,
    integrations: IntegrationsBelongPerspectiveOrTenant[],
  ): Promise<IntegrationCostDto[]> {
    let filterAws: any

    if (moment.utc().diff(moment.utc(period.from), 'days') > 14) {
      return []
    }

    const listIntegrations = await this.cloudCostUtils.getListIntegrations(
      orgId,
    )

    const credentialsIntegrations: Integration[] = listIntegrations.filter(
      (integration) => integration.parentId === null,
    )

    const termIntegrations = integrations.map((item) => {
      const matchingAccount = listIntegrations.find(
        (account) => Number(account.id) === item.id,
      )
      return matchingAccount
        ? {
            id: matchingAccount.id,
            cloudIdentity: matchingAccount.cloudIdentity.toString(),
          }
        : null
    })

    const filterCloudIds = termIntegrations.map((item) =>
      item?.cloudIdentity?.toString(),
    )

    if (!filterAws || !isEmpty(filterAws)) {
      filterAws = await this.cloudCostUtils.groupFilterAwsServices(
        perspectiveFilterRules,
        orgId,
        true,
        filterCloudIds,
      )

      if (!filterAws?.And?.length) {
        filterAws = undefined
      } else {
        filterAws = filterAws.And
      }
    }

    const data = []
    const convertedGranularity = AwsUtils.convertGranularity(granularity)

    const params =
      await this.cloudCostUtils.buildParamsGetCost<GetCostAndUsageWithResourcesCommandInput>(
        period,
        filterAws,
        convertedGranularity as ReportGranularityType,
        Dimension.RESOURCE_ID,
      )

    for (const integration of credentialsIntegrations) {
      const dataChunk = await this.cloudCostUtils.getDataCostPeriod(
        orgId,
        perspectiveId,
        integration,
        params,
        period,
        granularity,
        Dimension.RESOURCE_ID,
        false,
      )

      data.push(...dataChunk)
    }

    return data
  }

  // Sync AWS cost services
  async syncAwsCostServices(
    orgId: number,
    tags: string[],
    startDate?: string,
    endDate?: string,
  ): Promise<void> {
    try {
      // Get formatted dates
      const { formatStartDate, formatEndDate } = DateUtil.getFormattedDates(
        startDate,
        endDate,
      )

      // Get integrations
      const integrations: Integration[] =
        await this.prisma.integration.findMany({
          where: {
            provider: CloudProvider.AWS,
            orgId,
            isDeleted: false,
            isConnected: true,
            parentId: null,
            status: IntegrationStatus.ACTIVE,
          },
        })

      for (const tag of tags) {
        for (const integration of integrations) {
          // Process AWS cost services by integration
          await this.processAwsCostServicesByIntegration(
            integration,
            formatStartDate,
            formatEndDate,
            tag,
          )
        }
      }
    } catch (error) {
      this.logger.error('_syncAwsCostServices', error)
    }
  }

  // Process AWS cost services by integration
  private async processAwsCostServicesByIntegration(
    integration: Integration,
    startDate: string,
    endDate: string,
    tagKey: string,
  ): Promise<void> {
    try {
      this.logger.log({
        describe: '_processAwsCostServicesByIntegration',
        integrationId: integration.id,
        orgId: integration.orgId,
        tagKey,
      })

      // Process AWS cost and usage
      await this.processAwsCostAndUsage(integration, startDate, endDate, tagKey)

      // Get child integrations
      const childIntegrations: Integration[] =
        await this.prisma.integration.findMany({
          where: {
            parentId: integration.id,
            isDeleted: false,
          },
        })

      // Process AWS cost and usage for child integrations
      for (const childIntegration of childIntegrations) {
        this.logger.log({
          describe: '_processAwsCostServicesByIntegration',
          childIntegrationId: childIntegration.id,
          orgId: integration.orgId,
          tagKey,
        })

        await this.processAwsCostAndUsage(
          integration,
          startDate,
          endDate,
          tagKey,
          childIntegration,
        )
      }
    } catch (error) {
      this.logger.error('_processAwsCostServicesByIntegration', error)
    }
  }

  // Process AWS cost and usage
  private async processAwsCostAndUsage(
    parentIntegration: Integration,
    startDate: string,
    endDate: string,
    tagKey: string,
    childIntegration?: Integration,
  ): Promise<void> {
    // Get child or parent integration
    const integration = childIntegration || parentIntegration

    const { cloudIdentity } = integration

    // Create AWS Cost and Usage filter
    const filter: GetCostAndUsageRequest =
      this.cloudCostUtils.createCostAndUsageFilter(
        cloudIdentity,
        startDate,
        endDate,
        tagKey,
      )
    let nextPageToken: string | undefined = undefined

    do {
      // Get AWS Cost and Usage command
      const command = new GetCostAndUsageCommand({
        ...filter,
        NextPageToken: nextPageToken,
      })

      // Get AWS credentials
      const credentials: AwsCredentialsInterface =
        await this.cloudAuthAwsService.getAwsCredentials(parentIntegration)

      // Create AWS Cost Explorer client
      const client = new CostExplorerClient({
        region: 'us-east-1',
        credentials,
      })

      // Send AWS Cost and Usage command
      const response: GetCostAndUsageCommandOutput = await client.send(command)

      // Handle AWS Cost and Usage response
      await this.handleAwsCostAndUsageResponse(response, integration)

      this.logger.log({
        describe: '_handleAwsCostAndUsageResponse',
        integrationId: integration.id,
        tagKey,
        startDate,
        endDate,
        status: '✅ Done',
      })

      // Set next page token
      nextPageToken = response.NextPageToken
    } while (nextPageToken) // Loop until there is no next page token
  }

  // Handle AWS Cost and Usage response
  private async handleAwsCostAndUsageResponse(
    response: GetCostAndUsageCommandOutput,
    integration: Integration,
  ): Promise<void> {
    // Get results by time
    const results: ResultByTime[] = response?.ResultsByTime

    this.logger.log({
      describe: '_ResultByTime[]',
      results: results.length,
    })

    if (results?.length) {
      // Process AWS cost results
      await Promise.all(
        results.map(async (result) => {
          await this.processAwsCostResult(result, integration)
        }),
      )
    }
  }

  private async processAwsCostResult(
    result: ResultByTime,
    integration: Integration,
  ): Promise<void> {
    // Get integration properties
    const { id, orgId } = integration

    // Get groups and time period
    const groups: Group[] = result.Groups
    const timePeriod: DateInterval = result.TimePeriod

    this.logger.log({
      describe: '_Group[]',
      groups: groups.length,
      timePeriod,
    })

    if (groups?.length) {
      // Create batch operations
      const batchOperations = []

      await Promise.all(
        groups.map(async (group) => {
          const { Keys, Metrics } = group

          // Get service, tag key, tag value, cost, and date
          const service = Keys[0]
          const [tagKey, tagValue] = Keys[1].split('$')
          const cost = Number(Metrics.NetUnblendedCost.Amount)
          const unblendedCost = Number(Metrics.UnblendedCost.Amount)
          const date = moment.utc(timePeriod.Start).startOf('day').toDate()
          const tagId = await this.tagService.findOrCreateTag(
            orgId,
            tagKey,
            tagValue,
            integration.provider,
          )

          // Create AWS cost by services input
          const record: Prisma.AwsCostByServicesCreateManyInput = {
            orgId,
            integrationId: id,
            tagId,
            service,
            cost,
            unblendedCost,
            date,
          }

          // Create upsert query
          const upsertQuery = this.prisma.awsCostByServices.upsert({
            where: {
              date_integrationId_service_tagId: {
                integrationId: record.integrationId,
                date: record.date,
                service: record.service,
                tagId: record.tagId,
              },
            },
            update: {
              cost: record.cost,
              unblendedCost: record.unblendedCost,
            },
            create: record,
          })

          // Push upsert query to batch operations
          batchOperations.push(upsertQuery)
        }),
      )

      // Execute batch operations
      await this.prisma.connectMasterDB().$transaction(batchOperations)

      this.logger.log({
        describe: '_$transaction',
        integrationId: id,
        timePeriod,
        status: '✅ Done',
      })
    }
  }

  // return list integrationIds
  // with old logic just only adapt for only 1 account
  // so update to multiple account by using listIntegrationIds
  // -> FE no need to change code

  private combineListIntegrationIds(
    integrationId?: number,
    integrationIds?: number[],
  ): number[] {
    if (integrationId) {
      return [integrationId]
    }
    if (integrationIds.length) {
      return integrationIds
    }
    return []
  }

  async syncAwsResourceTagByCur(orgId: number, dataCur: DataCur[]) {
    const batchOperations = []

    const tags = await this.prisma.tag.findMany({
      where: {
        orgId,
        isDeleted: false,
        type: TagType.AUTO_DISCOVERY,
      },
      select: {
        key: true,
        id: true,
        value: true,
      },
    })

    const hashmapTags = {}

    tags.forEach((tag) => {
      hashmapTags[`${tag.key}==${tag.value}`] = tag.id
    })

    const listTagsCreate = []
    const listCloudIdentity = new Set([])
    const listRegionMapping = new Set([])
    dataCur.forEach((data) => {
      if (data.tags.length) {
        data.tags.forEach((tag) => {
          if (!hashmapTags[`${tag.key}==${tag.value}`]) {
            listTagsCreate.push({
              orgId: orgId,
              key: tag.key,
              value: tag.value,
            })
            hashmapTags[`${tag.key}==${tag.value}`] = 1
          }
        })
      }

      listCloudIdentity.add(data.cloudIdentity)
      listRegionMapping.add(data.regionId)
    })

    if (listTagsCreate.length) {
      const tagList = await Promise.all(
        listTagsCreate.map((tag) =>
          this.prisma.tag.create({
            data: {
              orgId,
              key: tag.key,
              value: tag.value,
              type: TagType.AUTO_DISCOVERY,
            },
          }),
        ),
      )

      //merge new tag to hashMapTags
      tagList.forEach((tag) => {
        hashmapTags[`${tag.key}==${tag.value}`] = tag.id
      })
    }

    const integrations = await this.prisma.integration.findMany({
      where: {
        orgId,
        cloudIdentity: { in: Array.from(listCloudIdentity) },
        isDeleted: false,
      },
      select: {
        id: true,
        cloudIdentity: true,
      },
    })

    const mapIntegrations = {}
    integrations.forEach((item) => {
      mapIntegrations[item.cloudIdentity] = item.id
    })

    const regionMappings = await this.prisma.regionMapping.findMany({
      where: {
        regionId: { in: Array.from(listRegionMapping) },
        provider: CloudProvider.AWS,
      },
      select: {
        regionId: true,
      },
    })

    const mapRegion = new Set([...regionMappings.map((item) => item.regionId)])

    for (const costData of dataCur) {
      const integration = mapIntegrations[costData.cloudIdentity]
      if (integration) {
        const regionMapping = mapRegion.has(costData.regionId)
          ? costData.regionId
          : null
        const tagIds = costData.tags
          .filter((item) => TagKeyList.includes(item.key))
          .map((tag) => {
            return {
              id: hashmapTags[`${tag.key}==${tag.value}`],
            }
          })
        const record: Prisma.AwsResourceTagUncheckedCreateInput = {
          integrationId: integration,
          orgId,
          resourceId: costData.resourceId,
          service: costData.service,
          usageQuantity: costData.usageQuantity,
          usageUnit: costData.usageUnit,
          date: new Date(costData.date),
          amountInUSD: costData.amountInUSD,
          unblendedCost: costData.unblendedCost,
          billingEntity: costData.billingEntity,
          chargeType: costData.chargeType,
          regionId: regionMapping,
        }

        const upsertQuery = this.prisma.awsResourceTag.upsert({
          where: {
            date_integrationId_service_resourceId_billingEntity_chargeType: {
              integrationId: record.integrationId,
              date: record.date,
              service: record.service,
              resourceId: record.resourceId,
              billingEntity: record.billingEntity,
              chargeType: record.chargeType,
            },
          },
          update: {
            usageQuantity: record.usageQuantity,
            unblendedCost: record.unblendedCost,
            amountInUSD: record.amountInUSD,
            usageUnit: record.usageUnit,
            regionId: record.regionId,
            tags: {
              connect: tagIds[0],
            },
          },
          create: {
            ...record,
            tags: {
              connect: tagIds[0],
            },
          },
        })

        batchOperations.push(upsertQuery)
      }
    }
    await this.prisma.$transaction(batchOperations).catch((e) => {
      this.logger.error({
        describe: '_storeAwsResourceTagRecord failed',
        error: e,
      })
    })

    return '✅ Done'
  }

  async syncAwsResourceTag(
    orgId: number,
    options: {
      startDate: string
      endDate: string
      tagKey?: string
    },
  ) {
    const masterIntegrations: Integration[] =
      await this.prisma.integration.findMany({
        where: {
          provider: CloudProvider.AWS,
          orgId,
          isDeleted: false,
          isConnected: true,
          parentId: null,
          status: IntegrationStatus.ACTIVE,
          integrationType: IntegrationType.MASTER,
        },
      })

    for (const integration of masterIntegrations) {
      try {
        await this.processSyncAwsResourceTagByIntegration(integration, options)
        this.logger.log({
          describe: '_syncAwsResourceTag',
          status: 'Done',
          integrationId: integration.id,
        })
      } catch (e) {
        this.logger.error({
          describe: '_syncAwsResourceTag',
          status: 'Failed',
          integrationId: integration.id,
          error: e,
        })
      }
    }
    return 'Done'
  }

  async processSyncAwsResourceTagByIntegration(
    parentIntegration: Integration,
    options: { startDate: string; endDate: string; tagKey?: string },
  ) {
    const { startDate, endDate, tagKey } = options

    this.processSyncAwsResourceTag(
      parentIntegration,
      startDate,
      endDate,
      tagKey,
    ).catch((e) => {
      this.logger.error({
        describe: '_processSyncAwsResourceTagByIntegration',
        status: 'Failed',
        integrationId: parentIntegration.id,
        error: e,
      })
    })

    const childIntegrations: Integration[] =
      await this.prisma.integration.findMany({
        where: {
          parentId: parentIntegration.id,
          isDeleted: false,
        },
      })

    // chunked to 4 integrations
    const chunkedChildIntegrations = chunk(childIntegrations, 4)

    for (const chunkedChildList of chunkedChildIntegrations) {
      await Promise.all(
        chunkedChildList.map(async (childIntegration) => {
          try {
            await this.processSyncAwsResourceTag(
              parentIntegration,
              startDate,
              endDate,
              tagKey,
              childIntegration,
            )
            this.logger.log({
              describe: '_processSyncAwsResourceTagByIntegration',
              status: 'SUCCESS',
              integrationId: childIntegration.id,
            })
          } catch (e) {
            this.logger.error({
              describe: '_processSyncAwsResourceTagByIntegration',
              status: 'Failed',
              integrationId: childIntegration.id,
              error: e,
            })
          }
        }),
      )
    }
  }

  async storeAwsResourceTagRecord(
    parentIntegration: Integration,
    childIntegration: Integration,
    TimePeriod: DateInterval,
    itemChunkedGroup: Group[],
    tagChunkedGroup: Group[],
  ) {
    const tagChunkIndex = {}
    tagChunkedGroup.forEach((entry) => {
      const resourceId = entry.Keys[0]

      tagChunkIndex[resourceId] = {
        tag: entry.Keys[1],
        usageQuantity: entry.Metrics.UsageQuantity || undefined,
      }
    })

    const batchOperations = []

    await Promise.all(
      itemChunkedGroup.map(async (chunkGroup) => {
        const resourceId = chunkGroup.Keys[0]
        const tagChunkIndexData = tagChunkIndex[resourceId]

        const service = chunkGroup.Keys[1]
        const tag = tagChunkIndexData.tag
        const [tagKey, tagValue] = tag.split('$')
        const tagId = await this.tagService.findOrCreateTag(
          parentIntegration.orgId,
          tagKey,
          tagValue,
          parentIntegration.provider,
        )

        const usageQuantity =
          Number(tagChunkIndexData.usageQuantity?.Amount) || null
        const usageUnit = tagChunkIndexData.usageQuantity?.Unit || null
        const date = TimePeriod.Start
        const amountInUSD = Number(chunkGroup.Metrics.NetUnblendedCost.Amount)
        const unblendedCost = Number(chunkGroup.Metrics.UnblendedCost.Amount)

        const record: Prisma.AwsResourceTagUncheckedCreateInput = {
          integrationId: childIntegration.id,
          orgId: childIntegration.orgId,
          resourceId,
          service,
          usageQuantity,
          usageUnit,
          date,
          amountInUSD,
          billingEntity: null, // TODO: will handle later
          chargeType: null, // TODO: will handle later
          unblendedCost,
          regionId: null, // TODO: will handle later
        }

        const upsertQuery = this.prisma.awsResourceTag.upsert({
          where: {
            date_integrationId_service_resourceId_billingEntity_chargeType: {
              integrationId: record.integrationId,
              date: record.date,
              service: record.service,
              resourceId: record.resourceId,
              billingEntity: record.billingEntity,
              chargeType: record.chargeType,
            },
          },
          update: {
            usageQuantity: record.usageQuantity,
            amountInUSD: record.amountInUSD,
            unblendedCost: record.unblendedCost,
            usageUnit: record.usageUnit,
            regionId: record.regionId,
            tags: {
              connect: {
                id: tagId,
              },
            },
          },
          create: {
            ...record,
            tags: {
              connect: {
                id: tagId,
              },
            },
          },
        })

        batchOperations.push(upsertQuery)
      }),
    )

    await this.prisma
      .connectMasterDB()
      .$transaction(batchOperations)
      .catch((e) => {
        this.logger.error({
          describe: '_storeAwsResourceTagRecord failed',
          error: e,
        })
      })
  }

  async getAwsResourceTag(
    parentIntegration: Integration,
    childIntegration: Integration,
    servicesResult: ResultByTime[],
    tagKey: string,
  ) {
    await Promise.all(
      servicesResult.map(async (res) => {
        const { Groups, TimePeriod } = res

        // chunk into small group for filter
        const chunkedGroups: Group[][] = chunk(
          Groups,
          this.AWS_RESOURCE_TAG_CHUNKED,
        ) // limit filter of aws console is 200

        await Promise.all(
          chunkedGroups.map(async (itemChunkedGroup) => {
            // re gen again to avoid expired
            const newCredentials: AwsCredentialsInterface =
              await this.cloudAuthAwsService.getAwsCredentials(
                parentIntegration,
              )
            const chunkedClient = new CostExplorerClient({
              region: 'us-east-1',
              credentials: newCredentials,
            })

            const itemChunkedGroupFilter = {
              TimePeriod,
              Metrics: [Metric.USAGE_QUANTITY],
              Granularity: Granularity.DAILY,
              GroupBy: [
                {
                  Type: GroupDefinitionType.DIMENSION,
                  Key: Dimension.RESOURCE_ID,
                },
                {
                  Type: GroupDefinitionType.TAG,
                  Key: tagKey,
                },
              ],
              Filter: {
                And: [
                  {
                    Dimensions: {
                      Key: Dimension.LINKED_ACCOUNT,
                      Values: [childIntegration.cloudIdentity],
                    },
                  },
                  {
                    Dimensions: {
                      Key: Dimension.RESOURCE_ID,
                      Values: itemChunkedGroup.map((item) => item.Keys[0]),
                    },
                  },
                ],
              },
            }

            const chunkedCommand = new GetCostAndUsageWithResourcesCommand(
              itemChunkedGroupFilter,
            )

            const tagChunkedResponse = await chunkedClient.send(chunkedCommand)

            const tagChunkedGroup = tagChunkedResponse.ResultsByTime[0].Groups

            await this.storeAwsResourceTagRecord(
              parentIntegration,
              childIntegration,
              TimePeriod,
              itemChunkedGroup,
              tagChunkedGroup,
            )
          }),
        )
      }),
    )
  }

  async processSyncAwsResourceTag(
    parentIntegration: Integration,
    startDate: string,
    endDate: string,
    tagKey = 'Project',
    childIntegration?: Integration,
  ) {
    const integration = childIntegration || parentIntegration

    this.logger.log({
      describe: '_processSyncAwsResourceTag',
      childIntegrationId: childIntegration.id,
    })
    const { formatStartDate, formatEndDate } = DateUtil.getFormattedDates(
      startDate,
      endDate,
    )
    const baseParams = {
      TimePeriod: {
        Start: formatStartDate,
        End: formatEndDate,
      },
      Granularity: Granularity.DAILY,
    }
    const serviceParams: GetCostAndUsageWithResourcesCommandInput = {
      ...baseParams,
      Metrics: [Metric.NET_UNBLENDED_COST, Metric.UNBLENDED_COST],
      GroupBy: [
        {
          Type: GroupDefinitionType.DIMENSION,
          Key: Dimension.RESOURCE_ID,
        },
        {
          Type: GroupDefinitionType.DIMENSION,
          Key: Dimension.SERVICE,
        },
      ],
      Filter: {
        And: [
          {
            Dimensions: {
              Key: Dimension.LINKED_ACCOUNT,
              Values: [integration.cloudIdentity],
            },
          },
          {
            Not: {
              Dimensions: {
                Key: Dimension.RESOURCE_ID,
                Values: [''],
              },
            },
          },
        ],
      },
    }
    try {
      do {
        // Get AWS credentials
        const credentials: AwsCredentialsInterface =
          await this.cloudAuthAwsService.getAwsCredentials(parentIntegration)

        // Create AWS Cost Explorer client
        const client = new CostExplorerClient({
          region: 'us-east-1',
          credentials,
        })
        const serviceCommand = new GetCostAndUsageWithResourcesCommand(
          serviceParams,
        )
        const servicesResponse = await client.send(serviceCommand)

        const servicesResult = servicesResponse.ResultsByTime
        await this.getAwsResourceTag(
          parentIntegration,
          integration,
          servicesResult,
          tagKey,
        )
        serviceParams.NextPageToken = servicesResponse.NextPageToken
      } while (serviceParams.NextPageToken)
    } catch (err) {
      this.logger.error({
        describe: '_processSyncAwsResourceTag',
        error: err,
      })
    }
  }

  /**
   * Retrieves financial allocations for a given perspective id.
   *
   * @param {FindManyFinancialAllocationInput} dto - The DTO containing the data to retrieve financial allocations.
   * @return {Promise<PaginatedFinancialAllocation>} Returns a Promise containing the financial allocations that include:
   * -- CommonService
   * -- Savings Allocation
   * -- Credit and Discount.
   */
  async listFinancialAllocations(
    dto: FindManyFinancialAllocationInput,
  ): Promise<PaginatedFinancialAllocation> {
    const { perspectiveId, period, search, skip, take, order, types } = dto
    const type_values = types?.map((i: AllocationType) => i.toString())

    const where = {
      perspectiveId,
      date: {
        gte: period.from,
        lt: period.to,
      },
      name: search
        ? { contains: search, mode: Prisma.QueryMode.insensitive }
        : undefined,
      type: type_values ? { in: type_values } : undefined,
    }
    const toCountQuery = Prisma.sql`
      SELECT * FROM cloud_provider_driver.view_financial_allocation t
      WHERE t."perspectiveId" = ${perspectiveId}
        AND t.date >= ${period.from}
        AND t.date < ${period.to}
        ${
          type_values
            ? Prisma.sql`AND t.type IN (${Prisma.join(type_values)})`
            : Prisma.empty
        }
        ${search ? Prisma.sql`AND t.name ILIKE ${`%${search}%`}` : Prisma.empty}
    `
    const financialAllocations: FinancialAllocationEntity[] =
      await this.prisma.viewFinancialAllocation.findMany({
        where,
        skip,
        take,
        orderBy: order,
      })
    const nodes: FinancialAllocationEntity[] = financialAllocations.map(
      (allocation: FinancialAllocationEntity) => ({
        ...allocation,
        cost:
          allocation.type === AllocationType.COMMON_COST.toString()
            ? allocation.cost
            : -allocation.cost,
      }),
    )
    return PaginationUtils.buildRawPaginated<FinancialAllocationEntity>(
      this.prisma,
      nodes,
      toCountQuery,
      skip,
      take,
    )
  }

  async getTotalNumberOfPerspectives(organizationId: number) {
    const startOfLastMonth = moment
      .utc()
      .subtract(1, 'month')
      .startOf('month')
      .toDate()
    const curentDayLastMonth = moment
      .utc()
      .subtract(1, 'month')
      .endOf('day')
      .toDate()

    const startOfThisMonth = moment.utc().startOf('month').toDate()
    const endOfToday = moment.utc().endOf('day').toDate()

    const totalPerspectivesQuery = Prisma.sql`
      SELECT COUNT(*) AS "totalNumber"
      FROM platform_iam."Product"
      WHERE "isDeleted" = false
        AND "status" = 'ACTIVE'
        AND "organizationId" = ${organizationId}
      `

    const lastMonthPerspectivesQuery = Prisma.sql`
      SELECT COUNT(*) AS "lastMonthTotalNumber"
      FROM platform_iam."Product"
      WHERE "isDeleted" = false
        AND "status" = 'ACTIVE'
        AND "organizationId" = ${organizationId}
        AND "createdAt" >= ${startOfLastMonth}
        AND "createdAt" < ${curentDayLastMonth}
      `

    const currentMonthPerspectivesQuery = Prisma.sql`
      SELECT COUNT(*) AS "currentMonthTotalNumber"
      FROM platform_iam."Product"
      WHERE "isDeleted" = false
        AND "status" = 'ACTIVE'
        AND "organizationId" = ${organizationId}
        AND "createdAt" >= ${startOfThisMonth}
        AND "createdAt" <= ${endOfToday}
      `

    const [
      totalPerspectivesResult,
      lastMonthPerspectivesResult,
      currentMonthPerspectivesResult,
    ] = await Promise.allSettled([
      this.prisma.$queryRaw<{ totalNumber: number }[]>(totalPerspectivesQuery),
      this.prisma.$queryRaw<{ lastMonthTotalNumber: number }[]>(
        lastMonthPerspectivesQuery,
      ),
      this.prisma.$queryRaw<{ currentMonthTotalNumber: number }[]>(
        currentMonthPerspectivesQuery,
      ),
    ])

    const totalNumber =
      totalPerspectivesResult.status === PROMISE_STATUS.FULFILLED
        ? Number(totalPerspectivesResult.value[0]?.totalNumber)
        : 0

    const lastMonthTotalNumber =
      lastMonthPerspectivesResult.status === PROMISE_STATUS.FULFILLED
        ? Number(lastMonthPerspectivesResult.value[0]?.lastMonthTotalNumber)
        : 0

    const currentMonthTotalNumber =
      currentMonthPerspectivesResult.status === PROMISE_STATUS.FULFILLED
        ? Number(
            currentMonthPerspectivesResult.value[0]?.currentMonthTotalNumber,
          )
        : 0

    return {
      totalNumber,
      diffTotalNumber: currentMonthTotalNumber - lastMonthTotalNumber,
    }
  }

  async calculateTotalCost(
    organizationId: number,
    startDate: Date,
    endDate: Date,
  ) {
    const perspectiveIdsQuery = Prisma.sql`
      SELECT id
      FROM platform_iam."Product"
      WHERE "organizationId" = ${organizationId}
    `

    const perspectiveIds = await this.prisma.$queryRaw<
      {
        id: number
      }[]
    >(perspectiveIdsQuery)
    const perspectiveIdsList = perspectiveIds?.map((item: any) => item.id)

    const costDailyByPerspectiveInCurrentMonth =
      await this.prisma.costDailyByProduct.aggregate({
        _sum: {
          onDemandCostInUsd: true,
        },
        where: {
          orgId: organizationId,
          productId: {
            in: perspectiveIdsList,
          },
          date: {
            gte: startDate,
            lt: endDate,
          },
        },
      })

    return costDailyByPerspectiveInCurrentMonth._sum.onDemandCostInUsd || 0
  }

  async getAvgDailySpend(organizationId: number) {
    const today = moment.utc()
    let startDate: Date
    let endDate: Date
    let daysInMonth: number

    // MTD for this month
    // If today is the first day of the month, calculate for last month
    if (today.date() === 1) {
      startDate = moment.utc().subtract(1, 'month').startOf('month').toDate()
      endDate = moment.utc(startDate).endOf('month').toDate()
      daysInMonth = moment.utc(startDate).daysInMonth()
    } else {
      startDate = moment.utc().startOf('month').toDate()
      endDate = moment.utc().subtract(1, 'days').endOf('day').toDate()
      daysInMonth = moment.utc(endDate).diff(moment.utc(startDate), 'days') + 1
    }

    const mtdSpend = await this.calculateTotalCost(
      organizationId,
      startDate,
      endDate,
    )

    const avgDailySpend = mtdSpend / daysInMonth

    // Yesterday
    const yesterdayStartDate = moment
      .utc()
      .subtract(1, 'day')
      .startOf('day')
      .toDate()
    const yesterdayEndDate = moment
      .utc()
      .subtract(1, 'day')
      .endOf('day')
      .toDate()

    const yesterdayDailySpend = await this.calculateTotalCost(
      organizationId,
      yesterdayStartDate,
      yesterdayEndDate,
    )

    return {
      avgDailySpend,
      diffAvgDailySpend: avgDailySpend - yesterdayDailySpend,
    }
  }

  async getLastMonthSpend(organizationId: number) {
    const lastMonthStartDate = moment
      .utc()
      .subtract(1, 'month')
      .startOf('month')
      .toDate()
    const lastMonthEndDate = moment
      .utc()
      .subtract(1, 'month')
      .endOf('month')
      .toDate()

    const lastMonthSpend = await this.calculateTotalCost(
      organizationId,
      lastMonthStartDate,
      lastMonthEndDate,
    )

    return lastMonthSpend
  }

  async getMtdSpend(organizationId: number) {
    const startDate = moment.utc().startOf('month').toDate()
    const endDate = moment.utc().subtract(1, 'day').endOf('day').toDate()

    const lastMonthStartDate = moment
      .utc(startDate)
      .subtract(1, 'month')
      .startOf('day')
      .toDate()
    const lastMonthEndDate = moment
      .utc(endDate)
      .subtract(1, 'month')
      .endOf('day')
      .toDate()

    let currentMonthMtdSpend = 0
    let lastMonthMtdSpend = 0

    if (moment.utc().date() > 1) {
      currentMonthMtdSpend = await this.calculateTotalCost(
        organizationId,
        startDate,
        endDate,
      )

      lastMonthMtdSpend = await this.calculateTotalCost(
        organizationId,
        lastMonthStartDate,
        lastMonthEndDate,
      )
    }

    return {
      currentMonthMtdSpend,
      diffMtdSpend: currentMonthMtdSpend - lastMonthMtdSpend,
    }
  }

  async getPerspectivesOverviewCards(organizationId: number) {
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_KEY_PERSPECTIVES_OVERVIEW_CARDS,
      organizationId,
    )

    const cacheResult = await this.redisCacheService.get(cacheKey)
    if (cacheResult) {
      return cacheResult
    }

    const { totalNumber, diffTotalNumber } =
      await this.getTotalNumberOfPerspectives(organizationId)

    const { avgDailySpend, diffAvgDailySpend } = await this.getAvgDailySpend(
      organizationId,
    )

    const lastMonthSpend = await this.getLastMonthSpend(organizationId)

    const { currentMonthMtdSpend, diffMtdSpend } = await this.getMtdSpend(
      organizationId,
    )

    const result = {
      totalNumber,
      diffTotalNumber,
      avgDailySpend,
      diffAvgDailySpend,
      lastMonthSpend,
      currentMonthMtdSpend,
      diffMtdSpend,
      currentMonthForecast: null,
      diffForecast: null,
    }

    try {
      await this.redisCacheService.set(cacheKey, result, {
        ttl: DURATION._15_MIN_S,
      })
    } catch (error) {
      this.logger.warn('Cache data encrypt failed! ', error)
    }

    return result
  }

  async getPotentialSaving(
    organizationId: number,
  ): Promise<GetPotentialSavingEntity[]> {
    try {
      const cacheKey = RedisCacheUtils.buildKey(
        CACHE_KEY_POTENTIAL_SAVING,
        organizationId,
      )

      const cacheResult = (await this.redisCacheService.get(cacheKey)) || []
      if (!isEmpty(cacheResult)) {
        return cacheResult
      }

      const recommendations = await this.prisma.recommendation.groupBy({
        by: [CostGroupByEnum.PROVIDER],
        _sum: { potentialSaving: true },
        _count: true,
        where: {
          state: {
            notIn: [
              RecommendationState.DISMISSED,
              RecommendationState.DEPRECATED,
            ],
          },
          isDeleted: false,
          jobInfo: {
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(organizationId),
              isDeleted: false,
            },
          },
          OR: [
            {
              type: RecommendationType.ACCOUNT,
              resourceDataId: null,
              jobInfo: {
                integration: {
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(organizationId),
                  isDeleted: false,
                },
              },
            },
            {
              type: RecommendationType.ASSET,
              resourceData: {
                isDeleted: false,
              },
              jobInfo: {
                integration: {
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(organizationId),
                  isDeleted: false,
                },
              },
            },
            {
              type: RecommendationType.LICENSING,
              resourceData: {
                isDeleted: false,
              },
              jobInfo: {
                integration: {
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(organizationId),
                  isDeleted: false,
                },
              },
            },
            {
              type: RecommendationType.APP_SERVICE,
              resourceData: {
                isDeleted: false,
              },
              jobInfo: {
                integration: {
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(organizationId),
                  isDeleted: false,
                },
              },
            },
          ],
        },
      })

      const providers =
        await this.recommendationService.getRecommendationProviders(
          organizationId,
        )

      const result = await Promise.all(
        providers.map(async (provider) => {
          const recommendation = recommendations.find(
            (r) => r.provider === provider,
          )

          let isSkuRecommendations = false

          if (!recommendation) isSkuRecommendations = true

          const [skuRegion, skuProvider, skuPlatform] =
            await this.recommendationService.getSkuRecommendationCount(
              organizationId,
              {
                provider: provider as CloudProvider,
              },
            )

          return {
            provider: provider as CloudProvider,
            isSkuRecommendations,
            totalSaving:
              (recommendation?._sum.potentialSaving || 0) +
              (skuRegion._sum.savings || 0) +
              (skuProvider._sum.savings || 0) +
              (skuPlatform._sum.savings || 0),
            recommendationCount:
              (recommendation?._count || 0) +
              (skuRegion._count || 0) +
              (skuProvider._count || 0) +
              (skuPlatform._count || 0),
          }
        }),
      )

      await this.redisCacheService.set(cacheKey, result, {
        ttl: DURATION._15_MIN_S,
      })

      return result
    } catch (error) {
      logger.error(error)
    }
  }
}
