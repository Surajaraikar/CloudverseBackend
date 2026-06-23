import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import {
  Resolver,
  Query,
  Args,
  Int,
  registerEnumType,
  ResolveField,
} from '@nestjs/graphql'
import { GraphQLJSON } from 'graphql-type-json'
import { ProductMappingService } from './product-mapping.service'
import { ProductMappingEntity } from './entities/product-mapping.entity'
import { ProductPerspectiveAnomaliesEntity } from './entities/product-perspective-anomalies.entity'
import { MarkSharedResourceEntity } from './entities/mark-shared-resource.entity'
import { PerspectiveSummary } from './entities/perspective-summary.entity'
import { ProductDashboardDetailEntity } from './entities/product-dashboard-detail.entity'
import { PerspectiveReportEntity } from './entities/perspective-report.entity'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { UseGuards } from '@nestjs/common'
import { Permissions } from '../../common/decorators/permissions.decorator'
import { TopProductSpendAndSaving } from './entities/top-product-spend-and-saving.entity'
import { ProductSpendOverTimeEntity } from './entities/product-spend-over-time.entity'
import { TopProductSpendAnalysis } from './entities/top-product-spend-analysis.entity'
import { ProductReportDto } from './dto/product-report.dto'
import { CustomerPerspectiveAnomaliesEntity } from './entities/customer-perspective-anomalies.entity'
import { PerspectiveType } from '@prisma/client'
import { FindManyProductCommonServiceMappingDto } from './dto/find-many-product-common-service-mapping.dto'
import { PaginatedProductCommonServiceMapping } from './entities/paginated-product-common-service-mapping.entity'
import { CostProductCommonServiceEntity } from '@modules/product-mapping/entities/cost-product-common-service.entity'
import { CostProductCommonServiceDto } from './dto/cost-product-common-service.dto'
import { TopProductSpendAndSavingDto } from './dto/top-product-spend-and-saving.dto'

import { CreateCommonServiceMappingEntity } from './entities/create-common-service-mapping.entity'
import { AnomalyPerspectiveEnum } from './dto/anomaly-perspective-type.dto'
import { ProductDashboardDetailDto } from './dto/product-dashboard-detail.dto'
import { ProductHealthDto } from './dto/product-health.dto'
import { ProductSpendOverTimeDto } from './dto/product-spend-overtime.dto'
import { ProductSpendAndSavingDto } from './dto/product-spend-and-saving.dto'
import { BaseProductDetailDto } from './dto/base-product-detail-dto'
import { ProductSavingsAllocationSummaryEntity } from './entities/product-mapping-savings-allocation-summary'
import { PaginatedProductAssetEntity } from './entities/product-mapping-asset.entity'
import { FindManyProductAssetDto } from './dto/find-many-product-asset.dto'
import { ProductsSpendByProviderDto } from './dto/products-spend-by-provider.dto'
import { ProductsSpendByProviderEntity } from './entities/products-spend-by-provider.entity'
import { ProductsSpendByPerspectiveEntity } from './entities/products-spend-by-perspective.entity'
import { TotalCostModel } from '@modules/cloud-cost/entities/total-cost.model'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'
import { DateRange } from '@common/entities/date-range.entity'
import { FindManyAllocatedCommonServicesDto } from './dto/find-many-allocated-common-services.dto'
import { FindManyAllocatedCommonServicesEntity } from './entities/find-many-allocated-common-services.entity'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import { BaseProductListDto } from './dto/base-product-list.dto'
import { PerspectiveEntitySpendOvertime } from './entities/perspective-entity-spend-overtime.entity'
import { PerspectiveEntitySpendOvertimeDto } from './dto/perspective-entity-spend-overtime.dto'

registerEnumType(PerspectiveType, {
  name: 'PerspectiveTypeEnum',
  description: 'Perspective Types',
})

@Resolver(() => ProductMappingEntity)
export class ProductMappingResolver {
  constructor(private readonly productMappingService: ProductMappingService) {}

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedProductAssetEntity, { name: 'productMapping' })
  async findAll(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: FindManyProductAssetDto,
  ): Promise<PaginatedProductAssetEntity> {
    return this.productMappingService.findAllByDefaultPagination(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [MarkSharedResourceEntity], {
    name: 'productMarkSharedResources',
  })
  async markSharedResources(
    @Args('resourceIds', { type: () => [Int], nullable: false })
    resourceIds: number[],
    @Args('productId', { type: () => Int, nullable: true })
    productId: number,
    @CurrentUser()
    user: CurrentUserInterface,
  ) {
    return await this.productMappingService.markSharedResources(
      user.orgId,
      productId,
      resourceIds,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => ProductDashboardDetailEntity, {
    name: 'productDashboardDetail',
  })
  async productDashboardDetail(
    @CurrentUser() user: CurrentUserInterface,
    @Args() args: ProductDashboardDetailDto,
  ) {
    return this.productMappingService.getProductDashboardDetail(user, args)
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [TopProductSpendAndSaving], {
    name: 'topProductsBySpendAndSaving',
  })
  async topProductsBySpendAndSaving(
    @CurrentUser() user: CurrentUserInterface,
    @Args()
    args: TopProductSpendAndSavingDto,
  ) {
    return this.productMappingService.getTopProductsBySpendAndSaving(
      user.orgId,
      args,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => GraphQLJSON, {
    name: 'perspectiveSummary',
  })
  async perspectiveSummary(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<PerspectiveSummary> {
    return this.productMappingService.perspectiveSummary(user.orgId)
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [CreateCommonServiceMappingEntity], {
    name: 'commonServiceByProduct',
  })
  async getCommonServiceByProduct(
    @Args('productId', {
      type: () => Int,
    })
    id: number,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<CreateCommonServiceMappingEntity[]> {
    return this.productMappingService.getCommonServiceByProduct(user.orgId, id)
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [ProductSpendOverTimeEntity], {
    name: 'productSpendOverTime',
  })
  async productSpendOverTime(
    @Args()
    dto: ProductSpendOverTimeDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.productMappingService.getProductSpendOverTime(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [TopProductSpendAnalysis], {
    name: 'topProductsSpendAnalysis',
  })
  async topProductsSpendAnalysis(
    @Args()
    dto: ProductHealthDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.productMappingService.getTopProductsSpendAnalysis(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [ProductPerspectiveAnomaliesEntity], {
    name: 'getPerspectiveAnomalies',
  })
  async getPerspectiveAnomalies(
    @Args('perspectiveType', {
      type: () => AnomalyPerspectiveEnum,
      nullable: true,
      defaultValue: AnomalyPerspectiveEnum.PRODUCT,
    })
    perspectiveType: AnomalyPerspectiveEnum,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.productMappingService.getPerspectiveAnomalies(
      user.orgId,
      perspectiveType,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [CustomerPerspectiveAnomaliesEntity], {
    name: 'getCustomerPerspectiveAnomaliesOverview',
  })
  async getCustomerPerspectiveAnomalies(
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.productMappingService.getCustomerPerspectiveAnomaliesOverview(
      user.orgId,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => PerspectiveReportEntity, {
    name: 'getProductReport',
  })
  async getProductReport(
    @Args()
    productReportDto: ProductReportDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.productMappingService.getProductReport(
      user.orgId,
      productReportDto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => ProductMappingEntity)
  async describeProductMapping(): Promise<ProductMappingEntity> {
    return {}
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [FindManyAllocatedCommonServicesEntity], {
    name: 'findAllAllocatedCommonServices',
  })
  async findAllAllocatedCommonServices(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: FindManyAllocatedCommonServicesDto,
  ) {
    return this.productMappingService.findAllAllocatedCommonServices(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @ResolveField(() => PaginatedProductCommonServiceMapping, {
    name: 'productCommonServiceMapping',
  })
  async findAllProductCommonServices(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: FindManyProductCommonServiceMappingDto,
  ) {
    return this.productMappingService.findAllProductCommonServicePagination(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @ResolveField(() => CostProductCommonServiceEntity)
  async costCommonServiceByProductId(
    @CurrentUser() user: CurrentUserInterface,
    @Args() args: CostProductCommonServiceDto,
  ): Promise<CostProductCommonServiceEntity> {
    return this.productMappingService.getCostCommonServiceByProductId(
      user.orgId,
      args,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => ProductSpendOverTimeEntity, {
    name: 'productSpend',
  })
  async productSpend(
    @Args() dto: ProductSpendAndSavingDto,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ProductSpendOverTimeEntity> {
    return this.productMappingService.getProductSpend(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => ProductSavingsAllocationSummaryEntity, {
    name: 'productSavingsAllocation',
  })
  async getSavingAllocationById(
    @Args() dto: BaseProductDetailDto,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ProductSavingsAllocationSummaryEntity> {
    return this.productMappingService.getCurrentAndPrevSavingsAllocation(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [PerspectiveEntitySpendOvertime], {
    name: 'perspectiveEntitySpendOvertime',
  })
  async getPerspectiveEntitySpendOvertime(
    @Args() dto: PerspectiveEntitySpendOvertimeDto,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<PerspectiveEntitySpendOvertime[]> {
    return this.productMappingService.getPerspectiveEntitySpendOvertime(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [TopProductSpendAndSaving], {
    name: 'topOrgSpends',
  })
  async getTopOrgSpends(
    @Args() dto: BaseProductListDto,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<TopProductSpendAndSaving[]> {
    return this.productMappingService.getTopOrgSpends(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [ProductsSpendByPerspectiveEntity], {
    name: 'productsSpendByPerspective',
  })
  async getProductSpends(
    @Args() dto: ProductsSpendByProviderDto,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ProductsSpendByPerspectiveEntity[]> {
    return this.productMappingService.getProductSpends(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [ProductsSpendByProviderEntity], {
    name: 'productsSpendByProvider',
  })
  async getProductsSpendByProvider(
    @Args() dto: ProductsSpendByProviderDto,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ProductsSpendByProviderEntity[]> {
    return this.productMappingService.getProductsSpendByProvider(
      user.orgId,
      dto,
    )
  }

  @Query(() => TotalCostModel)
  @UseGuards(ExternalAuthGuard)
  async totalCostByPerspective(
    @Args('perspectiveId', { type: () => Int }) perspectiveId: number,
    @Args('orgId', { type: () => Int }) orgId: number,
    @Args('period', { type: () => DateRange }) period: DateRange,
  ) {
    return await this.productMappingService.totalCostByPerspective(
      orgId,
      perspectiveId,
      period,
    )
  }

  @Query(() => TotalCostModel)
  @UseGuards(ExternalAuthGuard)
  async totalCostByPerspectiveHierarchy(
    @Args('hierarchyVal', { type: () => String }) hierarchyVal: string,
    @Args('orgId', { type: () => Int }) orgId: number,
    @Args('period', { type: () => DateRange }) period: DateRange,
  ) {
    return await this.productMappingService.totalCostByPerspectiveHierachy(
      orgId,
      hierarchyVal,
      period,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERTIME)
  @UseGuards(PermissionsGuard)
  @Query(() => TotalCostModel)
  async totalCostByLastPeriodPerspectiveHierachy(
    @Args('filters', { nullable: true, type: () => [ScopeFilterDto] })
    filters: [ScopeFilterDto],
    @Args('frequency', { type: () => String }) frequency: string,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.productMappingService.totalCostByLastPeriodPerspectiveHierachy(
      user.orgId,
      filters,
      frequency,
    )
  }
}
