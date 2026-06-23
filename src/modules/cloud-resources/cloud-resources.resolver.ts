import { CurrentUser } from '@common/decorators/current-user.decorator'
import { Permissions } from '@common/decorators/permissions.decorator'
import { AssetTrendChart } from '@common/dtos/asset-trend-chart.output'
import { InstanceRegionMappingOutput } from '@common/dtos/instance-region-mapping.output'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { DashboardAssetCountTrendEntity } from '@modules/cloud-resources/entities/dashboard-asset-count-trend.entity'
import { Logger, UseGuards } from '@nestjs/common'
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { AssetOverview } from '@common/dtos/asset-overview.output'
import { CloudResourcesService } from './cloud-resources.service'
import { AssetStatsDto } from './dto/asset-stats.dto'
import { FindManyCloudResourcesDto } from './dto/find-many-cloud-resources.dto'
import { GetAssetForProductDto } from './dto/get-asset-for-product.dto'
import { GetAttachedCloudResourceDetailDto } from './dto/get-attached-cloud-resource-detail.dto'
import { GetCloudResourceDetailDto } from './dto/get-cloud-resource-detail.dto'
import { AssetTrendChartQueryDto } from './dto/trend-chart.dto'
import { AssetStatsOutput } from './entities/asset-stats.entity'
import { NewlyAddedAssetsSummary } from '@modules/cloud-resources/entities/newly-added-assets-summary.entity'
import { NewlyAddedAssetsReportDto } from '@modules/cloud-resources/dto/newly-added-assets-report.dto'
import {
  AssetDetailEntity,
  AttachedFirewallEntity,
  AttachedLoadBalancerEntity,
  AttachedSpotInstanceBlockDeviceEntity,
  AttachedVPCEntity,
  AttachHostPropertyEntity,
  AttachNetworkInterfaceEntity,
  AttachNetworkInterfacePrivateIpAddressEntity,
  AttachSecurityGroupPermissionsEntity,
  CeImageDetailEntity,
  DiskDetailEntity,
  ElasticIpDetailEntity,
  SubnetDetailEntity,
} from './entities/cloud-resource-detail.entity'
import { CountCloudResourceEntity } from './entities/count-cloud-resource.entity'
import { AssetDashboardCard } from './entities/dashboard-asset-card.entity'
import { DashboardAsset } from './entities/dashboard-asset.entity'
import { DashboardTopAsset } from './entities/dashboard-top-asset.entity'
import { DashboardTopSpendAsset } from './entities/dashboard-top-spend-asset.entity'
import { NewlyAddedAssetsDto } from './dto/get-newly-added-assets.dto'
import { PaginatedAssetForProduct } from './entities/paginated-asset-for-product.entity'
import { PaginatedCloudResource } from './entities/paginated-cloud-resource.entity'
import { PaginatedCloudResourceClickhouse } from './entities/paginated-cloud-resource-clickhouse.entity'
import { UntaggedAssetOverview } from '@common/dtos/untagged-asset-overview.output'
import { NonProductionAssetOverview } from '@common/dtos/non-production-asset-overview.output'
import {
  FindManyPerspectiveAnomalyCloudResourcesDto,
  FindManyTenantAnomalyCloudResourcesDto,
} from './dto/find-many-anomaly-cloud-resources.dto'
import { PaginatedAssetDetailsForAnomaly } from './entities/asset-for-anomaly.entity'
import { ResourceDataModel } from './entities/resource-data.entity'
import { DownloadExportCsvEntity } from '@common/entities/download-export-csv.entity'
import { ExportCsvAssetsDto } from './dto/export-csv-assets.dto'

@Resolver()
@UseGuards(PermissionsGuard)
export class CloudResourcesResolver {
  private logger = new Logger(CloudResourcesResolver.name)

  constructor(private readonly cloudResourceService: CloudResourcesService) {}

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  @Query(() => PaginatedCloudResourceClickhouse, { name: 'resourceData' })
  async findAll(
    @Args() dto: FindManyCloudResourcesDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.findAllByDefaultPaginationClickhouse(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  @Mutation(() => DownloadExportCsvEntity, { name: 'exportResourceData' })
  async exportResourceData(
    @Args() dto: ExportCsvAssetsDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.exportResourceData(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  @Query(() => PaginatedCloudResource, { name: 'newlyAddedAssets' })
  async getNewlyAddedAssets(
    @Args() dto: NewlyAddedAssetsDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getNewlyAddedAssets(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  @Query(() => [ResourceDataModel], { name: 'newlyAddedAssetsReport' })
  async getNewlyAddedAssetsReport(
    @Args() dto: NewlyAddedAssetsReportDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getNewlyAddedAssetsReport(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  @Query(() => PaginatedCloudResource, { name: 'untaggedResourceData' })
  async findAllUntaggedResources(
    @Args() dto: FindManyCloudResourcesDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.findAllUntaggedResourcesByDefaultPagination(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => AssetDetailEntity, { name: 'cloudResourceDetail' })
  async getCloudResourceDetail(
    @Args() dto: GetCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getCloudResourceDetail(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [DiskDetailEntity], {
    name: 'attachedDisks',
  })
  async attachedDisksByInstanceId(
    @Args() dto: GetAttachedCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getAttachedDisks(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => NewlyAddedAssetsSummary, {
    name: 'newlyAssetsSummary',
  })
  async summarizeNewlyAddedAssets(@CurrentUser() user: CurrentUserInterface) {
    return await this.cloudResourceService.summarizeNewlyAddedAssets(user.orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [ElasticIpDetailEntity], {
    name: 'attachedNetworks',
  })
  async attachedNetworksByInstanceId(
    @Args() dto: GetAttachedCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getAttachedNetworks(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => CeImageDetailEntity, {
    name: 'attachedImage',
    nullable: true,
  })
  async attachedImageByInstanceId(
    @Args() dto: GetAttachedCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getAttachedImage(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [SubnetDetailEntity], {
    name: 'attachedSubnets',
    nullable: true,
  })
  async attachedSubnetByVpc(
    @Args() dto: GetAttachedCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getAttachedSubnetByVpc(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  @Query(() => CountCloudResourceEntity, { name: 'countResourceDataByScope' })
  async countByScope(
    @Args('filters', { type: () => [ScopeFilterDto], nullable: true })
    filters: [ScopeFilterDto],
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.countByScope(user.orgId, filters)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_OVERVIEW)
  @Query(() => [DashboardAsset], { name: 'dashboardAsset' })
  async dashboardAsset(@CurrentUser() user: CurrentUserInterface) {
    return this.cloudResourceService.getDashboardAsset(user.orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_OVERVIEW)
  @Query(() => [AssetDashboardCard], { name: 'assetDashboardCard' })
  async getAssetDashboardCard(@CurrentUser() user: CurrentUserInterface) {
    return this.cloudResourceService.getAssetDashboardCard(user.orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_OVERVIEW)
  @Query(() => [AssetOverview], { name: 'assetOverview' })
  async assetOverview(@CurrentUser() user: CurrentUserInterface) {
    return this.cloudResourceService.getAssetOverview(user.orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_OVERVIEW)
  @Query(() => UntaggedAssetOverview, { name: 'untaggedAssetOverview' })
  async untaggedAssetOverview(@CurrentUser() user: CurrentUserInterface) {
    return this.cloudResourceService.getUntaggedAssetOverview(user.orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_OVERVIEW)
  @Query(() => NonProductionAssetOverview, {
    name: 'nonProductionAssetOverview',
  })
  async nonProductionAssetOverview(@CurrentUser() user: CurrentUserInterface) {
    return this.cloudResourceService.getNonProductionAssetOverview(user.orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_OVERVIEW)
  @Query(() => [AssetTrendChart], { name: 'assetTrendChart' })
  async assetTrendChart(
    @Args('assertTrendChartQueryInput') dto: AssetTrendChartQueryDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getTrendChart(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_OVERVIEW)
  @Query(() => [InstanceRegionMappingOutput], {
    name: 'instanceRegionMappings',
  })
  async getInstanceRegionMappings(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<InstanceRegionMappingOutput[]> {
    return this.cloudResourceService.getInstanceByRegionMappings(user.orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [AttachNetworkInterfaceEntity], {
    name: 'attachedNetworkInterfaces',
  })
  async attachedNetworkInterfacesByInstanceId(
    @Args() dto: GetAttachedCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getAttachedNetworkInterfacesByInstance(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [AttachHostPropertyEntity], {
    name: 'attachedHostProperties',
  })
  async attachedHostProperty(
    @Args() dto: GetAttachedCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getAttachedHostProperty(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => AttachNetworkInterfacePrivateIpAddressEntity, {
    name: 'attachedPrivateIpAddress',
  })
  async attachedPrivateIpAddress(
    @Args() dto: GetAttachedCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.attachedPrivateIpAddress(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => AttachSecurityGroupPermissionsEntity, {
    name: 'attachedSecurityGroupPermissions',
  })
  async attachedSecurityGroupPermissions(
    @Args() dto: GetAttachedCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.attachedSecurityGroupPermissions(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => AttachedFirewallEntity, {
    name: 'attachedFirewall',
  })
  async attachedFirewall(
    @Args() dto: GetAttachedCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getAttachedRulesFirewall(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [AttachedLoadBalancerEntity], {
    name: 'attachedLoadBalancer',
  })
  async attachedLoadBalancer(
    @Args() dto: GetAttachedCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getAttachedLoadBalancer(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [AttachedVPCEntity], {
    name: 'attachedVPC',
  })
  async attachedVPC(
    @Args() dto: GetAttachedCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getAttachedVPC(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [AttachedSpotInstanceBlockDeviceEntity], {
    name: 'attachedSpotInstanceBlockDevices',
  })
  async attachedSpotInstanceBlockDevices(
    @Args() dto: GetAttachedCloudResourceDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getAttachedSpotInstanceBlockDevice(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_OVERVIEW)
  @Query(() => [DashboardTopAsset], { name: 'topAssetType' })
  async topAssetType(@CurrentUser() user: CurrentUserInterface) {
    return this.cloudResourceService.getDashboardTopAssetType(user.orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_OVERVIEW)
  @Query(() => [DashboardTopSpendAsset], { name: 'topAssetSpendType' })
  async topAssetSpendType(@CurrentUser() user: CurrentUserInterface) {
    return this.cloudResourceService.getDashboardTopAssetSpendTypeThisMonth(
      user.orgId,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [DashboardAssetCountTrendEntity], {
    name: 'assetCountTrend',
  })
  async assetCountTrend(@CurrentUser() user: CurrentUserInterface) {
    return this.cloudResourceService.getDashboardAssetCountTrendEntity(
      user.orgId,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  @Query(() => PaginatedAssetForProduct, { name: 'assetFilterForPerspective' })
  async assetFilterForPerspective(
    @Args() dto: GetAssetForProductDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.getAssetForProductByPagination(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  @Query(() => [AssetStatsOutput], { name: 'assetStats' })
  async summarizeAsset(
    @Args() dto: AssetStatsDto,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<AssetStatsOutput[]> {
    return this.cloudResourceService.summarizeAsset(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  @Query(() => PaginatedCloudResource, { name: 'resourceDataWithTagCondition' })
  async getResourceDataWithTagCondition(
    @Args() dto: FindManyCloudResourcesDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.cloudResourceService.findAllByDefaultPaginationRawQuery(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  @Query(() => PaginatedAssetDetailsForAnomaly, {
    name: 'tenantCostAnomaliesAssets',
  })
  async tenantCostAnomaliesAssets(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: FindManyTenantAnomalyCloudResourcesDto,
  ) {
    return await this.cloudResourceService.getTenantCostAnomaliesAssets(
      user.orgId,
      dto,
    )
  }

  /**
   * Retrieves perspective cost anomalies assets for a given user and org id.
   *
   * @param {FindManyPerspectiveAnomalyCloudResourcesDto} dto - The DTO containing the data to retrieve the cost anomalies assets.
   * @param {CurrentUserInterface} user - The current user interface.
   * @return {Promise<any>} Returns a Promise containing the perspective cost anomalies assets.
   */
  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  @Query(() => PaginatedAssetDetailsForAnomaly, {
    name: 'perspectiveCostAnomaliesAssets',
  })
  async perspectiveCostAnomaliesAssets(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: FindManyPerspectiveAnomalyCloudResourcesDto,
  ): Promise<PaginatedAssetDetailsForAnomaly> {
    return await this.cloudResourceService.getPerspectiveCostAnomaliesAssets(
      user.orgId,
      dto,
    )
  }
}
