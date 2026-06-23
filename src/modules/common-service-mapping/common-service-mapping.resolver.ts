import { UseGuards } from '@nestjs/common'
import { Args, Int, Query, ResolveField, Resolver } from '@nestjs/graphql'

import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'
import { CommonServiceMappingEntity } from './entities/common-service-mapping.entity'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CommonServiceMappingService } from './common-service-mapping.service'
import { CommonServicesPerspectiveCardEntity } from './entities/common-services-perspective-card.entity'
import { TopCommonServiceSpendAndSavingDto } from './dto/common-services-perspective-card.dto'
import { FindManyCommonServiceMappingDto } from './dto/find-many-common-service-mapping.dto'
import { PaginatedProductMapping } from '@modules/product-mapping/entities/paginated-product-mapping.entity'
import { CommonServicesByPerspectiveArgs } from './dto/common-services-by-perspective-arg.dto'
import { CommonServicesListByPerspective } from './entities/common-service-list-by-perspective.entity'
import { CommonServicesSpendOverTimeArgs } from './dto/common-service-spend-over-time.dto'
import { CommonServiceSpendAnalysisEntity } from './entities/common-service-spend-analysis.entity'
import { CommonServicesSpendAnalysisArgs } from './dto/common-service-spend-analysis.dto'
import { ProductSpendOverTimeEntity } from '@modules/product-mapping/entities/product-spend-over-time.entity'
import { ProductDashboardDetailEntity } from '@modules/product-mapping/entities/product-dashboard-detail.entity'
import { CommonServiceSpendAndSavingDto } from './dto/common-service-spend-and-saving.dto'
import { CommonServiceDashboardDetailDto } from './dto/common-service-dashboard-detail.dto'
import { ServicesNameEntity } from './entities/services-name.entity'
import { MarketPlaceEntity } from './entities/marketplace.entity'
import { CommonServiceServicesListEntity } from './entities/common-service-services-list.entity'
import { ListCommonServiceServicesCost } from './dto/list-common-service-services-cost.dto'
import { PaginatedCsAssetEntity } from './entities/cs-mapping-asset.entity'
import { FindManyCsAssetDto } from './dto/find-many-product-asset-dto'

@Resolver(() => CommonServiceMappingEntity)
export class CommonServiceMappingResolver {
  constructor(
    private readonly commonServiceMappingService: CommonServiceMappingService,
  ) {}

  @Query(() => CommonServiceMappingEntity, { name: 'commonServiceOverview' })
  async commonServiceOverview() {
    return {}
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedCsAssetEntity, { name: 'csMappingV2' })
  async findAllV2(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: FindManyCsAssetDto,
  ): Promise<PaginatedCsAssetEntity> {
    return this.commonServiceMappingService.findCSMappingDefaultPagination(
      user.orgId,
      dto,
    )
  }
  @UseGuards(PermissionsGuard)
  @Permissions(ACTION.VIEW, RESOURCE.COMMON_SERVICE)
  @Query(() => PaginatedProductMapping, { name: 'commonServiceMapping' })
  async findAll(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: FindManyCommonServiceMappingDto,
  ) {
    return this.commonServiceMappingService.findAllByDefaultPagination(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COMMON_SERVICE)
  @UseGuards(PermissionsGuard)
  @Query(() => ProductSpendOverTimeEntity, {
    name: 'commonServiceSpendAndSaving',
  })
  async commonServiceSpendAndSaving(
    @Args() dto: CommonServiceSpendAndSavingDto,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ProductSpendOverTimeEntity> {
    return this.commonServiceMappingService.getCommonServiceSpendAndSavingsOvertime(
      user.orgId,
      dto,
    )
  }

  @UseGuards(PermissionsGuard)
  @Permissions(ACTION.VIEW, RESOURCE.COMMON_SERVICE)
  @ResolveField(() => [CommonServicesPerspectiveCardEntity])
  async commonServicesPerspectiveCard(
    @CurrentUser() user: CurrentUserInterface,
    @Args() args: TopCommonServiceSpendAndSavingDto,
  ): Promise<CommonServicesPerspectiveCardEntity[]> {
    return this.commonServiceMappingService.getTopCommonServicesBySpendAndSaving(
      user.orgId,
      args,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => ProductDashboardDetailEntity, {
    name: 'commonServiceDashboardDetail',
  })
  async commonServiceDashboardDetail(
    @CurrentUser() user: CurrentUserInterface,
    @Args() args: CommonServiceDashboardDetailDto,
  ) {
    return this.commonServiceMappingService.getCommonServiceDashboardDetail(
      user,
      args,
    )
  }

  @UseGuards(PermissionsGuard)
  @Permissions(ACTION.VIEW, RESOURCE.COMMON_SERVICE)
  @ResolveField(() => Int)
  async numberOfCommonServicesPoolsCreated(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<number> {
    return this.commonServiceMappingService.getNumberOfCommonServicesPoolsCreated(
      user.orgId,
    )
  }

  @UseGuards(PermissionsGuard)
  @Permissions(ACTION.VIEW, RESOURCE.COMMON_SERVICE)
  @Query(() => [CommonServicesListByPerspective])
  async getCommonServicesListByPerspective(
    @CurrentUser() user: CurrentUserInterface,
    @Args() args: CommonServicesByPerspectiveArgs,
  ): Promise<CommonServicesListByPerspective[]> {
    return this.commonServiceMappingService.listCommonServicesByPerspective(
      user.orgId,
      args,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COMMON_SERVICE)
  @UseGuards(PermissionsGuard)
  @ResolveField(() => [ProductSpendOverTimeEntity])
  async commonServiceSpendOverTime(
    @CurrentUser() user: CurrentUserInterface,
    @Args() args: CommonServicesSpendOverTimeArgs,
  ) {
    return this.commonServiceMappingService.getCommonServiceSpendOverTime(
      user.orgId,
      args,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => ServicesNameEntity, {
    name: 'listServicesAWS',
  })
  async listServicesAWS(@CurrentUser() user: CurrentUserInterface) {
    return this.commonServiceMappingService.getServicesByAWSConsole(user.orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => MarketPlaceEntity, {
    name: 'listMarketplaceAWS',
  })
  async listMarketplaceAWS(@CurrentUser() user: CurrentUserInterface) {
    return this.commonServiceMappingService.getMarketplacesByAWSConsole(
      user.orgId,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => CommonServiceServicesListEntity, {
    name: 'listServicesCost',
  })
  async listServicesCost(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: ListCommonServiceServicesCost,
  ) {
    return this.commonServiceMappingService.getServicesCostDetailByCommonServices(
      user.orgId,
      dto.commonServiceId,
      dto.dateRange,
    )
  }

  @ResolveField(() => [CommonServiceSpendAnalysisEntity])
  async commonServiceSpendAnalysis(
    @CurrentUser() user: CurrentUserInterface,
    @Args() args: CommonServicesSpendAnalysisArgs,
  ) {
    return this.commonServiceMappingService.getCommonServiceSpendAnalysis(
      user.orgId,
      args,
    )
  }
}
