import { Args, Query, Resolver } from '@nestjs/graphql'
import { ResourceMetricsService } from './resource-metrics.service'
import { PerformanceMetricsEntity } from './entities/performance-metrics.entity'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { FindManyPerformanceMetricsDto } from './dto/find-many-perfomance-metrics.dto'
import { FindManyClickhouseMetricsDto } from './dto/find-many-clickhouse-metrics.dto'
import { FindManyClickhouseMetricsByCloudIdDto } from './dto/find-many-clickhouse-metrics-by-cloudid.dto'
import { FindManyClickhouseMetricTypesDto } from './dto/find-many-clickhouse-metric-types.dto'
import { FindManyClickhouseMetricsMultiDto } from './dto/find-many-clickhouse-metrics-multi.dto'
import { UseGuards } from '@nestjs/common'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'
import { FindManyThresholdMetricsDto } from '@modules/resource-metrics/dto/find-many-threshold-metrics.dto'
import { ClickhouseMetricsByCloudIdEntity } from './entities/clickhouse-metrics.entity'
import { ClickhouseMetricsMultiGranularityEntity } from './entities/clickhouse-metrics-multi.entity'

@UseGuards(PermissionsGuard)
@Resolver()
export class ResourceMetricsResolver {
  constructor(private readonly service: ResourceMetricsService) {}

  // TODO: check permissions
  // @Mutation(() => JobOutput, {
  //   name: 'syncMetricsByIntegrationId',
  // })
  // syncByIntegrationId(
  //   @Args('integrationId', {
  //     type: () => Int,
  //     nullable: true,
  //   })
  //   integrationId: number,
  //   @CurrentUser() user: CurrentUserInterface,
  // ) {
  //   return this.service.syncByIntegrationId(user.orgId, integrationId)
  // }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => PerformanceMetricsEntity, { name: 'performanceMetrics' })
  async getPerformanceMetrics(
    @Args() dto: FindManyPerformanceMetricsDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.service.getMetrics(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => PerformanceMetricsEntity, { name: 'thresholdMetrics' })
  async getThresholdMetrics(
    @Args() dto: FindManyThresholdMetricsDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.service.getThresholdMetrics(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => PerformanceMetricsEntity, { name: 'clickhouseMetrics' })
  async getClickhouseMetrics(
    @Args() dto: FindManyClickhouseMetricsDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.service.getClickhouseMetrics(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => ClickhouseMetricsByCloudIdEntity, {
    name: 'clickhouseMetricsByCloudId',
  })
  async getClickhouseMetricsByCloudId(
    @Args() dto: FindManyClickhouseMetricsByCloudIdDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.service.getClickhouseMetricsByCloudId(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [String], { name: 'clickhouseMetricTypes' })
  async getClickhouseMetricTypes(
    @Args() dto: FindManyClickhouseMetricTypesDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.service.getClickhouseMetricTypes(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => ClickhouseMetricsMultiGranularityEntity, {
    name: 'clickhouseMetricsMultiGranularity',
  })
  async getClickhouseMetricsMultiGranularity(
    @Args() dto: FindManyClickhouseMetricsMultiDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.service.getClickhouseMetricsMultiGranularity(
      user.orgId,
      dto,
    )
  }
}
