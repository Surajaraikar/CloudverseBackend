import { Args, Int, Query, Resolver, Mutation } from '@nestjs/graphql'
import { CostDailyService } from './cost-daily.service'
import { CurrentUser } from '../../../common/decorators/current-user.decorator'
import { CurrentUserInterface } from '../../../common/interfaces/current-user.interface'
import { FindManyCostDailyByRegionArgs } from '../../../@generated/prisma-nestjs-graphql/cost-daily-by-region/find-many-cost-daily-by-region.args'
import { CostDaily } from './entities/cost-daily.entity'
import { CostDailyByRegion } from '../../../@generated/prisma-nestjs-graphql/cost-daily-by-region/cost-daily-by-region.model'
import { CostSumModel } from '../base/dto/cost-sum.model'
import { UseGuards } from '@nestjs/common'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'
import { GetCostDailyByTenantArgs } from '@modules/cloud-cost/cost-daily/args/get-cost-daily-by-tenant.arg'
import { GetCostDailyByTenantPredArgs } from '@modules/cloud-cost/cost-daily/args/get-cost-daily-by-tenant-pred.arg'
import { CostDailyByTenantEntity } from '@modules/cloud-cost/cost-daily/entities/cost-daily-by-tenant.entity'
import { CostDailyByTenantPredEntity } from '@modules/cloud-cost/cost-daily/entities/cost-daily-by-tenant-pred.entity'
import { TenantCostAnomalySummaryEntity } from '@modules/cloud-cost/cost-daily/entities/tenant-cost-anomaly-summary.entity'
import { PredictiveTenantCostAnomalySummaryEntity } from './entities/predictive-tenant-cost-anomaly-summary.entity'
import { CostDailyByProductEntity } from '@modules/cloud-cost/cost-daily/entities/cost-daily-by-product.entity'
import { GetCostDailyByProductArgs } from '@modules/cloud-cost/cost-daily/args/get-cost-daily-by-product.arg'
import { PerspectiveCostAnomalySummaryEntity } from './entities/perspective-cost-anomaly-summary.entity'
import { SumCostDto } from '../base/dto/sum-cost.dto'
import { ServiceAnomalyEntity } from './entities/service-anomaly.entity'
import { TopServiceAnomaliesResponse } from './entities/top-service-anomalies-response.entity'
import { FindManyTopServiceAnomalyInput } from './args/get-service-anomalies.args'
import { FindManyResourceAnomaliesInput } from './args/get-resource-anomalies.args'
import { ResourceAnomaliesResponse } from './entities/resource-anomalies-response.entity'
import { UpdateServiceAnomalyStatusInput } from './args/update-service-anomaly-status.args'
import { UpsertServiceAnomalyInsightsInput } from './args/upsert-service-anomaly-insights.args'
import { ServiceAnomalyStatusChangeEntity } from './entities/service-anomaly-status-change.entity'
import { GetServiceAnomalyStatusTimelineArgs } from './args/get-service-anomaly-status-timeline.args'
import { ServiceAnomalyStatusGroupEntity } from './entities/service-anomaly-status-group.entity'
import { GetServiceAnomalyDetailsInput } from './args/get-service-anomaly-details.args'
import { ServiceAnomalyDetailsEntity } from './entities/service-anomaly-details.entity'
import { AnomalyThresholdEntity } from './entities/anomaly-threshold.entity'
import { SetAnomalyThresholdInput } from './args/set-anomaly-threshold.args'
import { SetAnomalyThresholdResponse } from './entities/set-anomaly-threshold-response.entity'
import { PredictiveServiceAnomaliesResponse } from './entities/predictive-service-anomaly.entity'

@UseGuards(PermissionsGuard)
@Resolver(() => CostDaily)
export class CostDailyResolver {
  constructor(private readonly costDailyService: CostDailyService) {}

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [CostDailyByRegion], { name: 'costDailyByRegion' })
  async findByRegion(
    @Args() dto: FindManyCostDailyByRegionArgs,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costDailyService.findByRegion(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [CostSumModel], { name: 'sumCostDaily' })
  async sum(
    @Args() dto: SumCostDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costDailyService.sum(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [CostDailyByTenantEntity], { name: 'costDailyByTenant' })
  async getCostDailyByTenant(
    @CurrentUser() user: CurrentUserInterface,
    @Args() getCostDailyByTenantArgs: GetCostDailyByTenantArgs,
  ) {
    return this.costDailyService.getCostDailyByTenant(
      user,
      getCostDailyByTenantArgs,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [CostDailyByTenantPredEntity], { name: 'costDailyByTenantPred' })
  async getCostDailyByTenantPred(
    @CurrentUser() user: CurrentUserInterface,
    @Args() getCostDailyByTenantPredArgs: GetCostDailyByTenantPredArgs,
  ) {
    return this.costDailyService.getCostDailyByTenantPred(
      user,
      getCostDailyByTenantPredArgs,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [CostDailyByProductEntity], { name: 'costDailyByProduct' })
  async getCostDailyByProduct(
    @CurrentUser() user: CurrentUserInterface,
    @Args() getCostDailyByProductArgs: GetCostDailyByProductArgs,
  ) {
    return this.costDailyService.getCostDailyByProduct(
      user,
      getCostDailyByProductArgs,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => TenantCostAnomalySummaryEntity, {
    name: 'tenantCostAnomalySummary',
  })
  async summarizeTenantCostAnomaly(
    @Args('fromDate', { type: () => Date }) fromDate: Date,
    @Args('toDate', { type: () => Date }) toDate: Date,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.costDailyService.summarizeTenantCostAnomaly({
      orgId: user.orgId,
      fromDate,
      toDate,
    })
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => PredictiveTenantCostAnomalySummaryEntity, {
    name: 'predictiveTenantCostAnomalySummary',
  })
  async summarizePredictiveTenantCostAnomaly(
    @Args('fromDate', { type: () => Date }) fromDate: Date,
    @Args('toDate', { type: () => Date }) toDate: Date,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.costDailyService.summarizePredictiveTenantCostAnomaly({
      orgId: user.orgId,
      fromDate,
      toDate,
    })
  }

  // TODO: Check for permission correctness
  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => PerspectiveCostAnomalySummaryEntity, {
    name: 'perspectiveCostAnomalySummary',
  })
  async summarizePerspectiveDetailsCostAnomaly(
    @CurrentUser() user: CurrentUserInterface,
    @Args('perspectiveId', { type: () => Int }) perspectiveId: number,
    @Args('fromDate', { type: () => Date }) fromDate: Date,
    @Args('toDate', { type: () => Date }) toDate: Date,
  ): Promise<PerspectiveCostAnomalySummaryEntity> {
    return await this.costDailyService.summarizePerspectiveDetailsCostAnomaly({
      orgId: user.orgId,
      fromDate,
      toDate,
      perspectiveId,
    })
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => TopServiceAnomaliesResponse, { name: 'topServiceAnomalies' })
  async topServiceAnomalies(
    @CurrentUser() user: CurrentUserInterface,
    @Args('input') input: FindManyTopServiceAnomalyInput,
  ): Promise<TopServiceAnomaliesResponse> {
    return this.costDailyService.getTopServiceAnomalies(
      user.orgId,
      input.date,
      input.startDate,
      input.endDate,
      input.limit,
      input.offset,
      input.serviceName,
      input.severity,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => ResourceAnomaliesResponse, { name: 'resourceAnomalies' })
  async resourceAnomalies(
    @CurrentUser() user: CurrentUserInterface,
    @Args('input') input: FindManyResourceAnomaliesInput,
  ): Promise<ResourceAnomaliesResponse> {
    return this.costDailyService.getResourceAnomalies(
      user.orgId,
      input.date,
      input.identity,
      input.serviceName,
      input.provider,
      input.limit,
      input.offset,
    )
  }

  @Permissions(ACTION.MODIFY, RESOURCE.COST_ANOMALY)
  @Mutation(() => Boolean, { name: 'updateServiceAnomalyStatus' })
  async updateServiceAnomalyStatus(
    @Args('input') input: UpdateServiceAnomalyStatusInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<boolean> {
    const actorUserName = (user as any).name || user.email
    const result = await this.costDailyService.updateServiceAnomalyStatus({
      ...input,
      orgId: user.orgId,
      actorUserId: user.id,
      actorUserName,
    })
    return result.success
  }

  @Permissions(ACTION.MODIFY, RESOURCE.COST_ANOMALY)
  @Mutation(() => Boolean, { name: 'upsertServiceAnomalyInsights' })
  async upsertServiceAnomalyInsights(
    @Args('input') input: UpsertServiceAnomalyInsightsInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<boolean> {
    const result = await this.costDailyService.upsertServiceAnomalyInsights(
      user.orgId,
      input,
    )
    return result.success
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [ServiceAnomalyStatusChangeEntity], { name: 'serviceAnomalyStatusTimeline' })
  async serviceAnomalyStatusTimeline(
    @Args() args: GetServiceAnomalyStatusTimelineArgs,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ServiceAnomalyStatusChangeEntity[]> {
    const rows = await this.costDailyService.getServiceAnomalyStatusTimeline({
      orgId: user.orgId,
      integrationId: args.integrationId,
      identity: args.identity,
      serviceName: args.serviceName,
      date: args.date,
      limit: args.limit,
      offset: args.offset,
    })
    return rows
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [ServiceAnomalyStatusGroupEntity], { name: 'serviceAnomalyStatusTimelineGrouped' })
  async serviceAnomalyStatusTimelineGrouped(
    @Args() args: GetServiceAnomalyStatusTimelineArgs,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ServiceAnomalyStatusGroupEntity[]> {
    const rows = await this.costDailyService.getServiceAnomalyStatusTimeline({
      orgId: user.orgId,
      integrationId: args.integrationId,
      identity: args.identity,
      serviceName: args.serviceName,
      date: args.date,
      limit: args.limit,
      offset: args.offset,
    })

    const groups = new Map<string, ServiceAnomalyStatusGroupEntity>()
    for (const r of rows) {
      const key = (r as any).identity ?? String(r.integrationId ?? '')
      if (!groups.has(key)) {
        groups.set(key, {
          integrationId: r.integrationId ?? null,
          integrationName: (r as any).integrationName ?? undefined,
          identity: (r as any).identity ?? null,
          identityName: (r as any).identityName ?? null,
          changes: [],
        })
      }
      groups.get(key)!.changes.push({
        id: r.id,
        orgId: r.orgId,
        integrationId: r.integrationId ?? null,
        identity: (r as any).identity ?? null,
        identityName: (r as any).identityName ?? null,
        serviceName: r.serviceName,
        oldStatus: r.oldStatus,
        newStatus: r.newStatus,
        reason: r.reason,
        actorUserId: r.actorUserId,
        actorUserName: r.actorUserName ?? undefined,
        changedAt: r.changedAt,
      } as any)
    }

    for (const g of groups.values()) {
      g.changes.sort((a, b) => b.changedAt.localeCompare(a.changedAt))
    }

    return Array.from(groups.values()).sort((a, b) => {
      const aLatest = a.changes[0]?.changedAt ?? ''
      const bLatest = b.changes[0]?.changedAt ?? ''
      return bLatest.localeCompare(aLatest)
    })
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => ServiceAnomalyDetailsEntity, { name: 'serviceAnomalyDetails', nullable: true })
  async serviceAnomalyDetails(
    @CurrentUser() user: CurrentUserInterface,
    @Args('input') input: GetServiceAnomalyDetailsInput,
  ): Promise<ServiceAnomalyDetailsEntity | null> {
    const base = await (this.costDailyService as any).getServiceAnomalyDetailsBase({
      orgId: user.orgId,
      date: input.date,
      serviceName: input.serviceName,
      integrationId: input.integrationId ?? undefined,
      identity: input.identity ?? undefined,
    })
    if (!base) return null

    // Timeline is always fetched live (no cache)
    const rows = await this.costDailyService.getServiceAnomalyStatusTimeline({
      orgId: user.orgId,
      integrationId: input.integrationId ?? undefined,
      identity: input.identity ?? undefined,
      serviceName: input.serviceName,
      date: input.date,
      limit: input.timelineLimit,
      offset: input.timelineOffset,
    })

    let timeline: any[] | null = null
    let timelineGrouped: any[] | null = null
    const hasIdentity = typeof input.identity === 'string' && input.identity.length > 0

    if (hasIdentity || typeof input.integrationId === 'number') {
      timeline = rows
    } else {
      const groups = new Map<string, ServiceAnomalyStatusGroupEntity>()
      for (const r of rows) {
        const key = (r as any).identity ?? String(r.integrationId ?? '')
        if (!groups.has(key)) {
          groups.set(key, {
            integrationId: r.integrationId ?? null,
            integrationName: (r as any).integrationName ?? undefined,
            identity: (r as any).identity ?? null,
            identityName: (r as any).identityName ?? null,
            changes: [],
          })
        }
        groups.get(key)!.changes.push({
          id: r.id,
          orgId: r.orgId,
          integrationId: r.integrationId ?? null,
          integrationName: (r as any).integrationName ?? undefined,
          identity: (r as any).identity ?? null,
          identityName: (r as any).identityName ?? null,
          serviceName: r.serviceName,
          oldStatus: r.oldStatus,
          newStatus: r.newStatus,
          reason: r.reason,
          actorUserId: r.actorUserId,
          actorUserName: r.actorUserName ?? undefined,
          changedAt: r.changedAt,
        } as any)
      }

      for (const g of groups.values()) {
        g.changes.sort((a, b) => b.changedAt.localeCompare(a.changedAt))
      }

      timelineGrouped = Array.from(groups.values()).sort((a, b) => {
        const aLatest = a.changes[0]?.changedAt ?? ''
        const bLatest = b.changes[0]?.changedAt ?? ''
        return bLatest.localeCompare(aLatest)
      })
    }

    return {
      ...(base as any),
      timeline,
      timelineGrouped,
    }
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => AnomalyThresholdEntity, { name: 'anomalyThreshold' })
  async getAnomalyThreshold(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<AnomalyThresholdEntity> {
    return await this.costDailyService.getAnomalyThresholdSettings(user.orgId)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.THRESHOLD_SETTING_TENANT)
  @Mutation(() => SetAnomalyThresholdResponse, { name: 'setAnomalyThreshold' })
  async setAnomalyThreshold(
    @Args('input') input: SetAnomalyThresholdInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<SetAnomalyThresholdResponse> {
    return await this.costDailyService.setAnomalyThreshold(
      user.orgId,
      input.thresholdUsd,
      input.thresholdPercentage,
      input.logic,
      input.recomputeDays,
      input.generateInsights,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => PredictiveServiceAnomaliesResponse, { name: 'predictiveServiceAnomalies' })
  async predictiveServiceAnomalies(
    @CurrentUser() user: CurrentUserInterface,
    @Args('input') input: FindManyTopServiceAnomalyInput,
  ): Promise<PredictiveServiceAnomaliesResponse> {
    return this.costDailyService.getPredictiveServiceAnomalies(
      user.orgId,
      input.date,
      input.startDate,
      input.endDate,
      input.limit,
      input.offset,
      input.serviceName,
      input.severity,
    )
  }
}
