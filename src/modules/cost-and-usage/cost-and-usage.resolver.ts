import { Resolver, Query, Args, Mutation, Int } from '@nestjs/graphql'
import { CostAndUsageService } from './cost-and-usage.service'
import { CurrentUser } from '../../common/decorators/current-user.decorator'
import { CurrentUserInterface } from '../../common/interfaces/current-user.interface'
import { Permissions } from '../../common/decorators/permissions.decorator'
import { UseGuards } from '@nestjs/common'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '../../common/guards/permissions.guard'
import { CostAndUsageLineItem } from './entities/cost-and-usage.entity'
import {
  FindManyLineItemInput,
  FindManyLineItemSpendAnalyticsInput,
  SpendAnalyticByPerspectiveInput,
  getSummaryFromLineItemInput,
  FindManyLineItemByTenantInput,
} from '@modules/cost-and-usage/dto/find-many-line-item-input'
import { PaginatedCostAndUsageLineItems } from './entities/cost-and-usage.entity'
import { CostAnalyticSummary } from '@modules/cloud-cost/entities/cost-analytic-summary.entity'
import { PaginatedAssetCostCardView } from '@modules/cloud-cost/entities/asset-cost-card-view-by-integration.entity'
import { PaginatedCostAnalyticByIntegration } from '@modules/cloud-cost/entities/paginated-cost-analytic-by-integration.entity'
import { ConfigureCurInput } from './dto/configure-cur.input'
import { CurConfigDetailEntity } from './entities/cur-config-detail.entity'
import { UpdateCurConfigInput } from './dto/update-cur-config.input'
import { CheckConnectionToCurEntity } from './entities/check-connection-to-cur.entity'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@Resolver(() => CostAndUsageLineItem)
export class CostAndUsageResolver {
  constructor(private readonly costAndUsageService: CostAndUsageService) {}

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedCostAndUsageLineItems, {
    name: 'lineItemsByPerspective',
  })
  async getLineItemsByPerspective(
    @Args('input', { type: () => FindManyLineItemInput, nullable: true })
    input: FindManyLineItemInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costAndUsageService.getLineItemsByPerspectivePagination(
      input,
      user.orgId,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedCostAndUsageLineItems, {
    name: 'lineItemsSpendAnalytics',
  })
  async getLineItemsSpendAnalytics(
    @Args('input', {
      type: () => FindManyLineItemSpendAnalyticsInput,
      nullable: true,
    })
    input: FindManyLineItemSpendAnalyticsInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costAndUsageService.getLineItemsSpendAnalyticsPagination(
      input,
      user.orgId,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedCostAndUsageLineItems, {
    name: 'lineItemsByTenant',
  })
  async getLineItemsByTenant(
    @Args('input', {
      type: () => FindManyLineItemByTenantInput,
      nullable: true,
    })
    input: FindManyLineItemByTenantInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costAndUsageService.getLineItemsByTenantPagination(
      input,
      user.orgId,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => CostAnalyticSummary, {
    name: 'getSummaryFromLineItem',
  })
  async getSummaryFromLineItem(
    @Args('input', {
      type: () => getSummaryFromLineItemInput,
      nullable: true,
    })
    input: getSummaryFromLineItemInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costAndUsageService.getSummaryFromLineItem(
      input,
      user.orgId,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedAssetCostCardView, {
    name: 'getSpendAnalyticLineItemByService',
  })
  async getSpendAnalyticLineItemByService(
    @Args('input', {
      type: () => SpendAnalyticByPerspectiveInput,
      nullable: true,
    })
    input: SpendAnalyticByPerspectiveInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costAndUsageService.getSpendAnalyticLineItemByService(
      input,
      user.orgId,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedCostAnalyticByIntegration, {
    name: 'getSpendAnalyticLineItemByAccount',
  })
  async getSpendAnalyticLineItemByAccount(
    @Args('input', {
      type: () => SpendAnalyticByPerspectiveInput,
      nullable: true,
    })
    input: SpendAnalyticByPerspectiveInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costAndUsageService.getSpendAnalyticLineItemByAccount(
      input,
      user.orgId,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.INTEGRATION)
  @UseGuards(PermissionsGuard)
  @Query(() => String)
  async getCurConfigUrl(
    @Args('provider', { type: () => CloudProvider }) provider: CloudProvider,
  ) {
    return this.costAndUsageService.getCurConfigUrl(provider)
  }

  @Permissions(ACTION.VIEW, RESOURCE.INTEGRATION)
  @UseGuards(PermissionsGuard)
  @Query(() => CheckConnectionToCurEntity)
  async checkConnectionToCur(
    @Args('integrationId', { type: () => Int }) integrationId: number,
    @Args('provider', { type: () => CloudProvider }) provider: CloudProvider,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costAndUsageService.checkConnectionToCur(
      integrationId,
      provider,
      user.orgId,
    )
  }

  @Permissions(ACTION.MODIFY, RESOURCE.INTEGRATION)
  @UseGuards(PermissionsGuard)
  @Mutation(() => CurConfigDetailEntity)
  async configureCur(
    @Args('configureCurInput') configureCurInput: ConfigureCurInput,
  ) {
    return await this.costAndUsageService.configureCur(configureCurInput)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.INTEGRATION)
  @UseGuards(PermissionsGuard)
  @Mutation(() => CurConfigDetailEntity)
  async updateCurConfig(
    @Args('updateCurConfigInput') updateCurConfigInput: UpdateCurConfigInput,
  ) {
    return await this.costAndUsageService.updateCurConfig(updateCurConfigInput)
  }

  @Permissions(ACTION.VIEW, RESOURCE.INTEGRATION)
  @UseGuards(PermissionsGuard)
  @Query(() => CurConfigDetailEntity)
  async getCurConfigDetailById(
    @Args('integrationId', { type: () => Int }) integrationId: number,
  ) {
    return await this.costAndUsageService.getCurConfigDetailById(integrationId)
  }
}
