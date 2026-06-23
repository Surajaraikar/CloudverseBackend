import { Args, Query, Resolver } from '@nestjs/graphql'
import { CostWeekly } from './entities/cost-weekly.entity'
import { CurrentUser } from '../../../common/decorators/current-user.decorator'
import { CurrentUserInterface } from '../../../common/interfaces/current-user.interface'
import { CostWeeklyService } from './cost-weekly.service'
import { FindManyCostWeeklyByRegionArgs } from '../../../@generated/prisma-nestjs-graphql/cost-weekly-by-region/find-many-cost-weekly-by-region.args'
import { CostWeeklyByRegion } from '../../../@generated/prisma-nestjs-graphql/cost-weekly-by-region/cost-weekly-by-region.model'
import { UseGuards } from '@nestjs/common'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'
import { SumCostDto } from '../base/dto/sum-cost.dto'

@UseGuards(PermissionsGuard)
@Resolver(() => CostWeekly)
export class CostWeeklyResolver {
  constructor(private readonly costWeeklyService: CostWeeklyService) {}

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [CostWeeklyByRegion], { name: 'costWeeklyByRegion' })
  async findByRegion(
    @Args() dto: FindManyCostWeeklyByRegionArgs,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costWeeklyService.findByRegion(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.COST_OVERVIEW)
  @Query(() => [CostWeeklyByRegion], { name: 'sumCostWeeklyByRegion' })
  async topSumByRegion(
    @Args() dto: SumCostDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.costWeeklyService.getSumByRegion(user.orgId, dto)
  }
}
