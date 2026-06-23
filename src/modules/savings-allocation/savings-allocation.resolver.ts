import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { UseGuards } from '@nestjs/common'

import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'
import { SavingsAllocationSummaryEntity } from './entities/savings-allocation-summary.entity'
import {
  SavingsAllocationEntity,
  SavingsAllocationResult,
} from './entities/savings-allocation.entity'
import { SavingsAllocationArg } from './dto/savings-allocation.dto'
import { SavingsAllocationService } from './savings-allocation.service'
import { ApplySavingsAllocationArg } from './dto/apply-savings-allocation.dto'
import { ApplySavingsAllocationEntity } from './entities/apply-savings-allocation.entity'

@Resolver(() => SavingsAllocationEntity)
export class SavingsAllocationResolver {
  constructor(
    private readonly savingsAllocationService: SavingsAllocationService,
  ) {}

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => SavingsAllocationResult, {
    name: 'listSavingsAllocation',
  })
  async list(
    @Args() dto: SavingsAllocationArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<SavingsAllocationResult> {
    return this.savingsAllocationService.list(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => SavingsAllocationSummaryEntity, {
    name: 'summarySavingsAllocation',
  })
  async summary(
    @Args() dto: SavingsAllocationArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<SavingsAllocationSummaryEntity> {
    return this.savingsAllocationService.summary(user.orgId, dto)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ALLOCATION_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => ApplySavingsAllocationEntity, {
    name: 'applySavingsAllocation',
  })
  async apply(
    @Args() dto: ApplySavingsAllocationArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ApplySavingsAllocationEntity> {
    return this.savingsAllocationService.apply(user.orgId, dto)
  }
}
