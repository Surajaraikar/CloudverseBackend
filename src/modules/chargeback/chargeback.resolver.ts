import { UseGuards } from '@nestjs/common'
import { Args, Query, Resolver } from '@nestjs/graphql'

import { CurrentUser } from '@common/decorators/current-user.decorator'
import { Permissions } from '@common/decorators/permissions.decorator'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { ChargebackOverviewInput } from './dto/chargeback-overview.input'
import { ChargebackOverviewTrendInput } from './dto/chargeback-overview-trend.input'
import { ChargebackOverviewEntity } from './entities/chargeback-overview.entity'
import { ChargebackOverviewTrendEntity } from './entities/chargeback-overview-trend.entity'
import { ChargebackService } from './chargeback.service'

@Resolver(() => ChargebackOverviewEntity)
export class ChargebackResolver {
  constructor(private readonly chargebackService: ChargebackService) {}

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => ChargebackOverviewEntity)
  async chargebackOverview(
    @Args() input: ChargebackOverviewInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackOverviewEntity> {
    return this.chargebackService.overview(user, input)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => ChargebackOverviewTrendEntity)
  async chargebackOverviewTrend(
    @Args() input: ChargebackOverviewTrendInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackOverviewTrendEntity> {
    return this.chargebackService.overviewTrend(user, input)
  }
}
