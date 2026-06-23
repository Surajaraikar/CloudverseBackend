import { Args, Query, Resolver } from '@nestjs/graphql'

import { DynamicPerspectiveService } from './dynamic-perspective.service'
import { Permissions } from '@common/decorators/permissions.decorator'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { UseGuards } from '@nestjs/common'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import {
  DynamicPerspectiveDetail,
  PerspectiveCostTrend,
  PerspectiveCostTrendArgs,
  PerspectiveInfo,
  PerspectiveInfoArgs,
} from './dto/dynamic-perspective.dto'
@Resolver()
export class DynamicPerspectiveResolver {
  constructor(
    private readonly dynamicPerspectiveService: DynamicPerspectiveService,
  ) {}

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => PerspectiveInfo, { name: 'getDynamicPerspectiveInfo' })
  async getInfo(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: PerspectiveInfoArgs,
  ): Promise<PerspectiveInfo> {
    return this.dynamicPerspectiveService.findDynamicPerspectiveInfo(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => DynamicPerspectiveDetail, {
    name: 'getDynamicPerspectiveDetail',
  })
  async getDetail(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: PerspectiveInfoArgs,
  ): Promise<DynamicPerspectiveDetail> {
    return this.dynamicPerspectiveService.getDynamicPerspectiveDetail(
      user.orgId,
      dto,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.PRODUCT)
  @UseGuards(PermissionsGuard)
  @Query(() => [PerspectiveCostTrend], {
    name: 'getDynamicPerspectiveCostTrend',
  })
  async getCostTrend(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: PerspectiveCostTrendArgs,
  ): Promise<PerspectiveCostTrend[]> {
    return this.dynamicPerspectiveService.getDynamicPerspectiveCostTrend(
      user.orgId,
      dto,
    )
  }

  // Add your GraphQL resolvers here
}
