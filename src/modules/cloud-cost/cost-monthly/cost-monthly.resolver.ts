import { Args, Query, Resolver } from '@nestjs/graphql'
import { CostMonthlyService } from './cost-monthly.service'
import { CurrentUser } from '../../../common/decorators/current-user.decorator'
import { CurrentUserInterface } from '../../../common/interfaces/current-user.interface'
import { CostMonthlyByRegion } from '../../../@generated/prisma-nestjs-graphql/cost-monthly-by-region/cost-monthly-by-region.model'
import { FindManyCostMonthlyByRegionArgs } from '../../../@generated/prisma-nestjs-graphql/cost-monthly-by-region/find-many-cost-monthly-by-region.args'
import { CostSumModel } from '../base/dto/cost-sum.model'
import { CostOrderByDto } from '../base/dto/cost-orderby.dto'
import { UseGuards } from '@nestjs/common'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'
import { SumCostDto } from '../base/dto/sum-cost.dto'

@UseGuards(PermissionsGuard)
@Resolver(() => CostSumModel)
export class CostMonthlyResolver {
  constructor(private readonly costMonthlyService: CostMonthlyService) {}

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [CostMonthlyByRegion], { name: 'costMonthlyByRegion' })
  async findByRegion(
    @Args() dto: FindManyCostMonthlyByRegionArgs,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costMonthlyService.findByRegion(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [CostSumModel], { name: 'sumCostMonthly' })
  async sumCostMonthly(
    @Args() dto: SumCostDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costMonthlyService.sum(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [CostSumModel], { name: 'dashboardTopCostByProvider' })
  async dashboardTopCostByProvider(
    @Args('orderBy', { nullable: true, type: () => [CostOrderByDto] })
    orderBy: Array<CostOrderByDto>,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costMonthlyService.getTopCostByProvider(
      user.orgId,
      orderBy,
    )
  }
}
