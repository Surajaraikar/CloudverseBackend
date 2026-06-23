import moment from 'moment'
import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Logger,
  Post,
  UseGuards,
} from '@nestjs/common'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'
import { CloudCostService } from '@modules/cloud-cost/cloud-cost.service'
import { SnapshotMappingDailyService } from '@modules/snapshot-resource/snapshot-mapping-daily.service'
import { SystemService } from './system.service'
import { InstanceTypeService } from './instance-type/instance-type.service'
import { CloudResourcesService } from '../cloud-resources/cloud-resources.service'
import { CostPredictionService } from '../cost-prediction/cost-prediction.service'
import { ReservedInstanceTypeService } from './reserved-instance-type/reserved-instance-type.service'
import { ServicePricingService } from './service-pricing/service-pricing.service'
import { SyncTagMappingDto } from './dto/sync-tag-mapping.dto'
import { SyncHistoricalMetricDto } from './dto/sync-historical-metric.dto'
import { SnapshotRecommendationService } from '@modules/snapshot-recommendation/snapshot-recommendation.service'
import { SnapshotCommonServiceService } from '@modules/snapshot-common-service/snapshot-common-service.service'
import { SyncCommonServiceCostDto } from './dto/sync-common-service-cost.dto'
import { CurrencyService } from '../currency/currency.service'
import { SnapshotOrganizationTagConditionService } from '@modules/snapshot-resource/snapshot-organization-tag-condition.service'
import { WebhookControllerUtils } from './utils/webhook-controller.utils'
import { ProductMappingService } from '../product-mapping/product-mapping.service'
import { CreditAllocationService } from '../credit-allocation/credit-allocation.service'
import { CommonCostAllocationService } from '../financial-management/common-cost-allocation/common-cost-allocation.service'
import { SyncAwsCostServicesDto } from './dto/sync-aws-cost-services.dto'
import { SyncAwsCloudWatchDto } from './dto/sync-aws-cloud-watch.dto'
import { SyncAwsResourceTagDto } from './dto/sync-aws-resource-tag.dto'
import { SyncDataCurDto } from './dto/sync-data-cur.dto'
import { SnapshotResourceService } from '@modules/snapshot-resource/snapshot-resource.service'
import { SyncCustomRecommendationDto } from './dto/sync-custom-recommendation.dto'
import { SyncObservationMetricDto } from './dto/sync-observation-metric.dto'
import { LoadCostDailyDto } from './dto/load-cost-daily.dto'
import { LoadDataTransferDto } from './dto/load-data-transfer.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
import { DataFilterService } from '../data-filter/data-filter.service'
import { DateRange } from '../../common/entities/date-range.entity'
import { SyncResourceDto } from './dto/sync-resource.dto'
import { CostAndUsageService } from '../cost-and-usage/cost-and-usage.service'
import { SkuAnalysisService } from '../sku-analysis/sku-analysis.service'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AggregateCostDailyFromCurDto } from './dto/aggregate-cost-daily-cur.dto'
import { RefreshCustomRecommendationDto } from './dto/refresh-custom-recommendation.dto'
import { SyncCostOverTimeDto } from './dto/sync-cost-overtime.dto'
import { UsageServiceLevelService } from '@modules/cloud-cost/cost-daily-by-service/usage-service-level.service'
import { SkuServiceType } from '@modules/sku-analysis/enums/sku-analysis.enums'

@Controller('system')
export class SystemController {
  constructor(
    private readonly instanceTypeService: InstanceTypeService,
    private readonly cloudResourcesService: CloudResourcesService,
    private readonly cloudCostService: CloudCostService,
    private readonly costPredictionService: CostPredictionService,
    private readonly systemService: SystemService,
    private readonly snapshotResourceService: SnapshotResourceService,
    private readonly snapshotMappingDailyService: SnapshotMappingDailyService,
    private readonly reservedInstanceTypeService: ReservedInstanceTypeService,
    private readonly servicePricingService: ServicePricingService,
    private readonly snapshotRecommendationService: SnapshotRecommendationService,
    private readonly snapshotCommonServiceService: SnapshotCommonServiceService,
    private readonly currencyService: CurrencyService,
    private readonly snapshotOrganizationTagConditionService: SnapshotOrganizationTagConditionService,
    private readonly productMappingService: ProductMappingService,
    private readonly creditAllocationService: CreditAllocationService,
    private readonly commonCostAllocationService: CommonCostAllocationService,
    private readonly costAndUsageService: CostAndUsageService,
    private readonly skuAnalysisService: SkuAnalysisService,
    private readonly usageServiceLevelService: UsageServiceLevelService,
  ) {}
  private logger = new Logger(SystemController.name)

  // Comment the line below if you want to use the syncInstanceType() method in your local environment.
  @UseGuards(ExternalAuthGuard)
  @Post('sync-instance-type')
  async syncInstanceType() {
    this.instanceTypeService.syncInstanceType().catch((err) => {
      this.logger.error(
        `Error while syncing instance type: ${err}, stack: ${err.stack}`,
      )
    })
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-cur-data')
  async syncCurData(
    @Body('orgId') orgId: number,
    @Body('period') period: DateRange,
    @Body('integrationIds') integrationIds: number[],
  ) {
    Logger.log(`handle syncCurData`)
    const promise = [
      this.costAndUsageService.syncLineItemServiceFilter(
        orgId,
        integrationIds,
        period,
      ),
      this.costAndUsageService.syncLineItemRegionFilter(
        orgId,
        integrationIds,
        period,
      ),
      this.costAndUsageService.syncLineItemTagsFilter(
        orgId,
        integrationIds,
        period,
      ),
      this.costAndUsageService.syncLineItemResourceGroupFilter(
        orgId,
        integrationIds,
        period,
      ),
      this.costAndUsageService.syncLineItemServiceCost(
        orgId,
        integrationIds,
        period,
      ),
    ]
    await Promise.allSettled(promise)
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-service-level-usage')
  @HttpCode(HttpStatus.OK)
  async syncServiceLevelUsage(
    @Body('days') days?: number,
    @Body('startDate') startDate?: string | Date,
    @Body('endDate') endDate?: string | Date,
    @Body('orgId') orgId?: number | number[],
    @Body('orgIds') orgIds?: number[],
  ) {
    const d = Number.isFinite(days) && days > 0 ? Math.floor(days) : 7
    const fromDate = startDate ? new Date(startDate) : undefined
    const toDate = endDate ? new Date(endDate) : undefined
    const targetOrgIds = this.normalizeTargetOrgIds(orgId, orgIds)

    try {
      if (targetOrgIds.length > 1) {
        const results: Array<{
          orgId: number
          status: 'fulfilled' | 'rejected'
          summary?: any
          error?: string
        }> = []

        for (const targetOrgId of targetOrgIds) {
          try {
            const result = await this.usageServiceLevelService.sync(
              d,
              fromDate,
              toDate,
              targetOrgId,
            )
            results.push({
              orgId: targetOrgId,
              status: 'fulfilled',
              summary: result?.summary ?? null,
            })
          } catch (error) {
            const message =
              (error as any)?.message || `Failed for orgId=${targetOrgId}`
            this.logger.error(
              `sync-service-level-usage error for orgId=${targetOrgId}: ${message}`,
            )
            results.push({
              orgId: targetOrgId,
              status: 'rejected',
              error: message,
            })
          }
        }

        const failed = results.filter((x) => x.status === 'rejected').length
        return {
          message: failed > 0 ? 'partial' : 'done',
          days: d,
          startDate: fromDate,
          endDate: toDate,
          orgIds: targetOrgIds,
          results,
        }
      }

      const targetOrgId =
        targetOrgIds.length === 1
          ? targetOrgIds[0]
          : Array.isArray(orgId)
            ? undefined
            : orgId
      const result = await this.usageServiceLevelService.sync(
        d,
        fromDate,
        toDate,
        targetOrgId,
      )
      return {
        message: 'done',
        days: d,
        startDate: fromDate,
        endDate: toDate,
        orgId: targetOrgId,
        summary: result?.summary,
      }
    } catch (e) {
      this.logger.error(`sync-service-level-usage error: ${e?.message}`)
      return { message: 'failed', error: e?.message }
    }
  }


  @UseGuards(ExternalAuthGuard)
  @Post('sync-resource-level-anomaly')
  @HttpCode(HttpStatus.OK)
  async syncResourceLevelAnomaly(
    @Body('days') days?: number,
    @Body('startDate') startDate?: string | Date,
    @Body('endDate') endDate?: string | Date,
    @Body('orgId') orgId?: number | number[],
    @Body('orgIds') orgIds?: number[],
  ) {
    const d = Number.isFinite(days) && days > 0 ? Math.floor(days) : 7
    const fromDate = startDate ? new Date(startDate) : undefined
    const toDate = endDate ? new Date(endDate) : undefined
    const targetOrgIds = this.normalizeTargetOrgIds(orgId, orgIds)

    if (targetOrgIds.length > 1) {
      const results: Array<{
        orgId: number
        status: 'fulfilled' | 'rejected'
        result?: any
        error?: string
      }> = []

      for (const targetOrgId of targetOrgIds) {
        try {
          const result = await this.systemService.syncResourceLevelAnomaly(
            d,
            fromDate,
            toDate,
            targetOrgId,
          )
          results.push({
            orgId: targetOrgId,
            status: 'fulfilled',
            result,
          })
        } catch (error) {
          const message =
            (error as any)?.message || `Failed for orgId=${targetOrgId}`
          this.logger.error(
            `sync-resource-level-anomaly error for orgId=${targetOrgId}: ${message}`,
          )
          results.push({
            orgId: targetOrgId,
            status: 'rejected',
            error: message,
          })
        }
      }

      const failed = results.filter((x) => x.status === 'rejected').length
      return {
        message: failed > 0 ? 'partial' : 'done',
        days: d,
        from: fromDate,
        to: toDate,
        orgIds: targetOrgIds,
        results,
      }
    }

    const targetOrgId =
      targetOrgIds.length === 1
        ? targetOrgIds[0]
        : Array.isArray(orgId)
          ? undefined
          : orgId
    const result = await this.systemService.syncResourceLevelAnomaly(
      d,
      fromDate,
      toDate,
      targetOrgId,
    )
    return result
  }

  private normalizeTargetOrgIds(
    orgId?: number | number[],
    orgIds?: number[],
  ): number[] {
    const out = new Set<number>()

    const pushOrgId = (value: unknown) => {
      const n = typeof value === 'string' ? Number(value) : (value as number)
      if (Number.isFinite(n) && Number(n) > 0) {
        out.add(Math.floor(Number(n)))
      }
    }

    if (Array.isArray(orgId)) {
      for (const id of orgId) {
        pushOrgId(id)
      }
    } else {
      pushOrgId(orgId)
    }

    if (Array.isArray(orgIds)) {
      for (const id of orgIds) {
        pushOrgId(id)
      }
    }

    return Array.from(out)
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-predicted-cost-anomaly')
  @HttpCode(HttpStatus.OK)
  async syncPredictedCostAnomaly(
    @Body('orgId') orgId?: number,
    @Body('date') date?: string,
    @Body('days') days?: number,
  ) {
    try {
      const result = await this.systemService.syncPredictedCostAnomaly(orgId, date, days)
      return result
    } catch (e) {
      this.logger.error(`sync-predicted-cost-anomaly error: ${e?.message}`)
      return { message: 'failed', error: e?.message }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-predicted-cost-anomaly-tenant')
  @HttpCode(HttpStatus.OK)
  async syncPredictedCostAnomalyTenant(
    @Body('orgId') orgId?: number,
    @Body('date') date?: string,
    @Body('days') days?: number,
  ) {
    try {
      const result = await this.systemService.syncPredictedCostAnomalyTenant(orgId, date, days)
      return result
    } catch (e) {
      this.logger.error(`sync-predicted-cost-anomaly-tenant error: ${e?.message}`)
      return { message: 'failed', error: e?.message }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('move-credit-config')
  async moveCreditConfig() {
    const firstDayOfThisMonth = moment()
      .subtract(1, 'month')
      .startOf('month')
      .toDate()
    const firstDayOfLastMonth = moment()
      .subtract(2, 'month')
      .startOf('month')
      .toDate()
    try {
      await this.creditAllocationService.moveCreditAllocationConfig(
        firstDayOfLastMonth,
        firstDayOfThisMonth,
        true,
      )
    } catch (e) {
      this.logger.error(
        `Error while moving credit allocation config: ${e}, stack: ${e.stack}`,
      )
    }
    try {
      await this.commonCostAllocationService.moveCostAllocationConfig(
        firstDayOfLastMonth,
        firstDayOfThisMonth,
        true,
      )
    } catch (e) {
      this.logger.error(
        `Error while moving common cost allocation config: ${e}, stack: ${e.stack}`,
      )
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('tag-resources')
  async tagResource(@Body('integrationId') integrationId: number) {
    this.systemService.tagResources(integrationId).catch((err) => {
      this.logger.error(
        `Error while syncing instance type: ${err}, stack: ${err.stack}`,
      )
    })
  }

  @UseGuards(ExternalAuthGuard)
  @Post('update-exchange-rate')
  async updateExchangeRate() {
    try {
      await this.currencyService.fetchExchangeCurrency()
      return {
        message: 'Done',
      }
    } catch (e) {
      return { message: 'Failed to update exchange currency', error: e }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-reserved-instance-type')
  async syncReversedInstanceType() {
    this.reservedInstanceTypeService.syncReservedInstanceType().catch((err) => {
      this.logger.error(
        `Error while syncing reserved instance type: ${err}, stack: ${err.stack}`,
      )
    })
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-service-pricing')
  async syncServicePricing() {
    this.servicePricingService.syncServicePricing().catch((err) => {
      this.logger.error(
        `Error while syncing service pricing: ${err}, stack: ${err.stack}`,
      )
    })
    return {
      message: 'done',
    }
  }
  @UseGuards(ExternalAuthGuard)
  @Post('clear-cache')
  async clearCache(@Body('cacheKey') cacheKey: string) {
    return this.systemService.clearCache(cacheKey).catch((err) => {
      this.logger.error(`Error while clear cache: ${err}, stack: ${err.stack}`)
    })
  }

  @UseGuards(ExternalAuthGuard)
  @Post('snapshot-all-resources')
  @HttpCode(HttpStatus.OK)
  async snapshotAllResouces(
    @Body('date') dateToSnapshot: Date,
    @Body('integrationId') integrationId: number,
    @Body('orgId') orgId: number,
  ) {
    let date = moment.utc().startOf('day').toDate()

    if (moment.utc(dateToSnapshot).isValid()) {
      date = moment.utc(dateToSnapshot).startOf('day').toDate()
    }

    this.snapshotResourceService
      .snapshotResource(date, integrationId, orgId)
      .catch((err) => {
        this.logger.error(
          `Error while snapshot resources: ${err}, stack: ${err.stack}`,
        )
      })
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-perpsective-data')
  async syncPerspectiveData(@Body('orgId') orgId: number) {
    this.logger.log(`Start sync perspective in orgId: ${orgId}`)
    this.productMappingService.updateRuleProductMapping(orgId).catch((e) => {
      this.logger.warn(
        `Failed to update rule product mapping: org: ${orgId}, err: ${e}`,
      )
    })
  }

  @UseGuards(ExternalAuthGuard)
  @Post('snapshot-product-common-service-mapping-daily')
  @HttpCode(HttpStatus.OK)
  async snapshotProductCommonServiceMappingsDaily() {
    return WebhookControllerUtils.race(() =>
      this.snapshotMappingDailyService
        .snapshotProductCommonsServiceMappingDaily()
        .then(() => {
          this.logger.log(
            '[Snapshot] [DONE] Product <-> Common Service mappings.',
          )
          return { message: 'Done' }
        })
        .catch((err) => {
          this.logger.error(
            `[Snapshot] [ERROR] Product <-> Common Service mappings in daily granularity: ${err.message} stack: ${err.stack}`,
          )
          return { message: 'Something went wrong', error: err }
        }),
    )
  }

  @UseGuards(ExternalAuthGuard)
  @Post('snapshot-product-mapping-daily')
  @HttpCode(HttpStatus.OK)
  async snapshotProductMappingsDaily() {
    return WebhookControllerUtils.race(() =>
      this.snapshotMappingDailyService
        .snapshotProductMappingDaily()
        .then(() => {
          this.logger.log(
            '[Snapshot] [DONE] Product <-> Resource Data mappings.',
          )
          return { message: 'Done' }
        })
        .catch((err) => {
          this.logger.error(
            `[Snapshot] [ERROR] Product <-> Resource Data mappings in daily granularity: ${err.message} stack: ${err.stack}`,
          )
          return { message: 'Something went wrong', error: err }
        }),
    )
  }

  @UseGuards(ExternalAuthGuard)
  @Post('snapshot-product-pod-mapping-daily')
  @HttpCode(HttpStatus.OK)
  async snapshotProductPodMappingsDaily() {
    return WebhookControllerUtils.race(() =>
      this.snapshotMappingDailyService
        .snapshotProductPodMappingDaily()
        .then(() => {
          this.logger.log(
            '[Snapshot] [DONE] Product <-> Container Pods mappings.',
          )
          return { message: 'Done' }
        })
        .catch((err) => {
          this.logger.error(
            `[Snapshot] [ERROR] Product <-> Container Pods mappings in daily granularity: ${err.message} stack: ${err.stack}`,
          )
          return { message: 'Something went wrong', error: err }
        }),
    )
  }

  @UseGuards(ExternalAuthGuard)
  @Post('snapshot-product-namespace-mapping-daily')
  @HttpCode(HttpStatus.OK)
  async snapshotProductNamespaceMappingsDaily() {
    return WebhookControllerUtils.race(() =>
      this.snapshotMappingDailyService
        .snapshotProductNamespaceMappingDaily()
        .then(() => {
          this.logger.log(
            '[Snapshot] [DONE] Product <-> Container Namespace mappings.',
          )
          return { message: 'Done' }
        })
        .catch((err) => {
          this.logger.error(
            `[Snapshot] [ERROR] Product <-> Container Namespace mappings in daily granularity: ${err.message} stack: ${err.stack}`,
          )
          return { message: 'Something went wrong', error: err }
        }),
    )
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-snapshot-cost')
  async syncSnapshotCost() {
    this.snapshotResourceService
      .snapshotResourceCost(
        moment().utc(false).subtract(1, 'day').startOf('day').toDate(),
      )
      .catch((err) => {
        this.logger.error(
          `Error while snapshot resources: ${err}, stack: ${err.stack}`,
        )
      })
  }

  @UseGuards(ExternalAuthGuard)
  @Post('caching-aws-tag')
  async cachingAWSTag(@Body() body: SyncTagMappingDto) {
    const integration =
      await this.cloudResourcesService.prisma.integration.findFirst({
        where: {
          id: Number(body.integrationId),
        },
      })

    const orgId = Number(body.orgId)

    this.cloudResourcesService
      .cacheAllAWSTags(orgId, integration)
      .then(() => {
        this.logger.log(`Finish sync all tag (in org: ${body.orgId})`)
      })
      .catch((err) => {
        this.logger.error(
          `Error while syncing tag mapping: ${err}, stack: ${err.stack}`,
        )
      })
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-tag-mapping')
  async syncTagMapping(@Body() body: SyncTagMappingDto) {
    this.cloudResourcesService
      .syncAllTagMapping(body.orgId, body.integrationId)
      .then(() => {
        this.logger.log(`Finish sync all tag (in org: ${body.orgId})`)
      })
      .catch((err) => {
        this.logger.error(
          `Error while syncing tag mapping: ${err}, stack: ${err.stack}`,
        )
      })
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('trigger-historical-aws-cost')
  async triggerHistoricalAWSCost() {
    await this.cloudCostService.triggerHistoricalAWSCost()
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('seed-data-prediction-daily')
  async seedDataPredictionDaily(@Body('orgId') orgId: number) {
    await this.costPredictionService.seedDataPredictionDaily(orgId)
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('demo-data-improvement')
  async demoDataImprovement() {
    await this.systemService.demoDataImprovement()
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('snapshot-all-recommendations')
  @HttpCode(HttpStatus.OK)
  async snapshotAllRecommendations(
    @Body('date') dateToSnapshot: Date,
    @Body('integrationId') integrationId: number,
  ) {
    let date = moment.utc().startOf('day').toDate()
    if (moment.utc(dateToSnapshot).isValid()) {
      date = moment.utc(dateToSnapshot).startOf('day').toDate()
    }
    this.snapshotRecommendationService
      .snapshotRecommendation(date, integrationId)
      .catch((err) => {
        this.logger.error(
          `Error while snapshot recommendation: ${err}, stack: ${err.stack}`,
        )
      })
  }

  @UseGuards(ExternalAuthGuard)
  @Post('snapshot-common-services')
  @HttpCode(HttpStatus.OK)
  async snapshotCommonServiceCost(@Body() body: SyncCommonServiceCostDto) {
    const { orgId, isHistorical, commonServiceIds, startDate, endDate } = body
    this.snapshotCommonServiceService
      .syncCommonServiceDailyCost(orgId, isHistorical, commonServiceIds, {
        from: startDate,
        to: endDate,
      })
      .catch((err) => {
        this.logger.error(
          `Error while snapshot common service: ${err}, stack: ${err.stack}`,
        )
      })

    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('snapshot-organization-tag-conditions')
  @HttpCode(HttpStatus.OK)
  async snapshotOrganizationTagConditions() {
    return WebhookControllerUtils.race(() =>
      this.snapshotOrganizationTagConditionService
        .snapshotAll()
        .then(({ success, extra }) => {
          this.logger.log('[Snapshot] [DONE] Organization Tag Conditions.')
          return { message: `Done ${extra.count}/${extra.total}`, success }
        })
        .catch((err) => {
          this.logger.error(
            `[Snapshot] [ERROR] Organization Tag Conditions at daily granularity: ${err.message} stack: ${err.stack}`,
          )
          return { message: 'Something went wrong', error: err }
        }),
    )
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-aws-cost-services')
  @HttpCode(HttpStatus.OK)
  async syncAwsCostServices(@Body() body: SyncAwsCostServicesDto) {
    const { orgId, tags, startDate, endDate } = body
    try {
      await this.systemService.syncAwsCostServices(
        orgId,
        tags,
        startDate,
        endDate,
      )
      return {
        message: '✅ Done',
      }
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Cost Service at Daily Granularity: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-aws-cloud-watch')
  @HttpCode(HttpStatus.OK)
  async syncAwsCloudWatch(@Body() body: SyncAwsCloudWatchDto) {
    const { orgId, region, tags } = body
    try {
      await this.systemService.syncAwsCloudWatch(orgId, region, tags)
      return {
        message: '✅ Done',
      }
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS CloudWatch at Daily Granularity: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-aws-resource-data')
  @HttpCode(HttpStatus.OK)
  async syncAwsResourceData(@Body() body: SyncAwsResourceTagDto) {
    const { orgId, tagKey, startDate, endDate } = body
    try {
      await this.systemService.syncAwsResourceTag(orgId, {
        startDate,
        endDate,
        tagKey,
      })
      return {
        message: '✅ Done',
      }
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS Resource Tag: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-aws-resource-data-by-cur')
  @HttpCode(HttpStatus.OK)
  async syncAwsResourceDataCur(@Body() body: SyncDataCurDto) {
    const { orgId, data } = body
    try {
      await this.systemService.syncAwsResourceTagByCur(orgId, data)
      this.logger.log(`[System] Sync AWS by CUR: ${orgId}`)
      return {
        message: '✅ Done',
      }
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS by CUR: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }
  @UseGuards(ExternalAuthGuard)
  @Post('sync-resource')
  async syncResource(@Body() body: SyncResourceDto) {
    await this.systemService.syncResource(body)
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-aws-ec2-batch-export')
  @HttpCode(HttpStatus.OK)
  async syncAwsEc2BatchExport() {
    try {
      const [pricesData, typesData] = await Promise.all([
        this.systemService.syncAwsEc2Prices(),
        this.systemService.syncAwsEc2Types(),
      ])

      return {
        message: JobStatus.SUCCESS,
        data: pricesData && typesData,
      }
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS EC2 Batch Export: ${error.message} stack: ${error.stack}`,
      )
      return { message: 'Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-aws-rds-batch-export')
  @HttpCode(HttpStatus.OK)
  async syncAwsRdsBatchExport() {
    try {
      const [pricesData, typesData] = await Promise.all([
        this.systemService.syncAwsRdsPrices(),
        this.systemService.syncAwsRdsTypes(),
      ])

      return {
        message: JobStatus.SUCCESS,
        data: pricesData && typesData,
      }
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync AWS RDS Batch Export: ${error.message} stack: ${error.stack}`,
      )
      return { message: 'Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-azure-vm-batch-export')
  @HttpCode(HttpStatus.OK)
  async syncAzureVmBatchExport() {
    try {
      const [pricesData, typesData] = await Promise.all([
        this.systemService.syncAzureVmPrices(),
        this.systemService.syncAzureVmTypes(),
      ])

      return {
        message: JobStatus.SUCCESS,
        data: pricesData && typesData,
      }
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync Azure VM Batch Export: ${error.message} stack: ${error.stack}`,
      )
      return { message: 'Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-gcp-compute-batch-export')
  @HttpCode(HttpStatus.OK)
  async syncGcpComputeBatchExport() {
    try {
      const [pricesData, typesData] = await Promise.all([
        this.systemService.syncGcpComputePrices(),
        this.systemService.syncGcpComputeTypes(),
      ])

      return {
        message: JobStatus.SUCCESS,
        data: pricesData && typesData,
      }
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync GCP Compute Batch Export: ${error.message} stack: ${error.stack}`,
      )
      return { message: 'Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-historical-metric')
  async syncHistoricalMetric(@Body() body: SyncHistoricalMetricDto) {
    await this.systemService.syncHistoricalMetric(body)
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-observation-metric')
  async syncObservationMetric(@Body() body: SyncObservationMetricDto) {
    this.logger.log({
      describe: 'sync-observation-metric',
      body,
    })
    await this.systemService.syncObservationMetric(body)
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-custom-recommendation')
  async syncCustomRecommendation(@Body() body: SyncCustomRecommendationDto) {
    await this.systemService.syncCustomRecommendation(body)
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('load-cost-daily')
  async loadCostDaily(@Body() body: LoadCostDailyDto) {
    await this.systemService.loadCostDaily(body)
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('load-data-transfer')
  async loadDataTransfer(@Body() body: LoadDataTransferDto) {
    await this.systemService.loadDataTransfer(body)
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-sku-recommendations')
  @HttpCode(HttpStatus.OK)
  async syncSkuRecommendations(@Body() body: { orgId: number }) {
    try {
      const { orgId } = body

      await Promise.all([
        this.skuAnalysisService.saveSkuRecommendations(
          orgId,
          CloudProvider.AWS,
          SkuServiceType.EC2,
        ),
        this.skuAnalysisService.saveSkuRecommendations(
          orgId,
          CloudProvider.AWS,
          SkuServiceType.RDS,
        ),
        this.skuAnalysisService.saveSkuRecommendations(
          orgId,
          CloudProvider.AZURE,
          SkuServiceType.VM,
        ),
        this.skuAnalysisService.saveSkuRecommendations(
          orgId,
          CloudProvider.GCP,
          SkuServiceType.COMPUTE,
        ),
      ])

      return {
        message: JobStatus.SUCCESS,
      }
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync SKU Recommendations: ${error.message} stack: ${error.stack}`,
      )
      return { message: 'Something went wrong', error }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('aggregate-cost-daily-from-cur')
  async aggregateCostDailyFromCUR(@Body() body: AggregateCostDailyFromCurDto) {
    this.systemService.aggregateCostDailyFromCUR(body).catch((err) => {
      this.logger.error(
        `[System] [ERROR] Aggregate Cost Daily From CUR: ${err.message} stack: ${err.stack}`,
      )
    })
    return {
      message: 'job started',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('refresh-materialized-view')
  async refreshMaterializedView() {
    await this.systemService.refreshMaterializedView()
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('refresh-custom-recommendation')
  async refreshCustomRecommendation(
    @Body() body: RefreshCustomRecommendationDto,
  ) {
    await this.systemService.refreshCustomRecommendation(body)
    return {
      message: 'done',
    }
  }
  @UseGuards(ExternalAuthGuard)
  @Post('aggregate-costovertime-tables')
  async aggregateCostOvertimeTables(@Body() body: SyncCostOverTimeDto) {
    await this.systemService.syncCostOvertimeDaily(body)
    await this.systemService.syncCostOvertimeMonthly(body)
    await this.systemService.syncCostOvertimeWeekly(body)
    return {
      message: 'done',
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-cost-daily-by-account')
  @HttpCode(HttpStatus.OK)
  async syncCostDailyByAccount(
    @Body('startDate') startDate?: string,
    @Body('endDate') endDate?: string,
  ) {
    try {
      const result = await this.systemService.syncCostDailyByAccount(startDate, endDate)
      return { message: 'Done', ...result }
    } catch (e) {
      this.logger.error(`[System] [ERROR] Sync Cost Daily By Account: ${e?.message}`)
      return { message: 'Failed', error: e?.message }
    }
  }

  @UseGuards(ExternalAuthGuard)
  @Post('sync-cost-daily-by-tenant')
  @HttpCode(HttpStatus.OK)
  async syncCostDaily(
    @Body('orgId') orgId?: number,
    @Body('date') date?: string,
    @Body('days') days?: number,
  ) {
    try {
      const result = await this.systemService.syncCostDaily(orgId, date, days)
      return result
    } catch (e) {
      this.logger.error(`sync-cost-daily-by-tenant error: ${e?.message}`)
      return { message: 'failed', error: e?.message }
    }
  }


  @UseGuards(ExternalAuthGuard)
  @Post('sync-announcements')
  async syncAnnouncements() {
    return this.systemService.syncAnnouncements()
  }
  
}
