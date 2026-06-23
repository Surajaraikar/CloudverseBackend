import { CurrentUser } from '@common/decorators/current-user.decorator'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { UseGuards } from '@nestjs/common'
import { Resolver, Mutation, Args, Query } from '@nestjs/graphql'
import { SnapshotProductService } from './snapshot-product.service'

import { Permissions } from '../../common/decorators/permissions.decorator'
import { GetPerspectiveCostOverviewEntity } from './entities/perspective-cost-overview.entity'
import { DateRange } from '@common/entities/date-range.entity'

@Resolver('SnapshotProduct')
export class SnapshotProductResolver {
  constructor(
    private readonly snapshotProductService: SnapshotProductService,
  ) {}

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => GetPerspectiveCostOverviewEntity, {
    name: 'getPerspectiveUserCostOverview',
  })
  async getPerspectiveUserCostOverview(
    @CurrentUser()
    user: CurrentUserInterface,
    @Args('input')
    dateRange: DateRange,
  ): Promise<GetPerspectiveCostOverviewEntity> {
    return await this.snapshotProductService.perspectiveUserCostOverview(
      user,
      dateRange,
    )
  }
}
