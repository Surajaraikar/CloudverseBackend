import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CreditAllocationService } from './credit-allocation.service'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { UseGuards } from '@nestjs/common'
import { Permissions } from '@common/decorators/permissions.decorator'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CreditAllocationDetailArg } from './dto/credit-allocation-detail.dto'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CreditAllocationDetailEntity } from './entities/credit-allocation-detail.entity'
import { MutationMessageOutput } from '../../common/dtos/mutation-message.output'
import { CreditDiscountConfigDto } from './dto/credit-discount-config.input'
import { CreditAllocationSummaryCardEntity } from './entities/credit-allocation-summary-card.entity'
import { CreditAllocationSummaryCardArg } from './dto/credit-allocation-summary-card.dto'
import { PaginatedCreditAllocation } from './entities/paginated-credit-allocation.entity'
import { CreditAllocationArg } from './dto/credit-allocation.dto'

@Resolver()
export class CreditAllocationResolver {
  constructor(
    private readonly creditAllocationService: CreditAllocationService,
  ) {}

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => CreditAllocationDetailEntity)
  async creditAllocationDetail(
    @Args()
    arg: CreditAllocationDetailArg,
    @CurrentUser()
    user: CurrentUserInterface,
  ): Promise<CreditAllocationDetailEntity> {
    return this.creditAllocationService.getCreditAllocationDetail(
      user.orgId,
      arg,
    )
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ALLOCATION_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => MutationMessageOutput)
  async applyAllocationConfig(
    @Args('creditDiscountConfigDtoInput')
    arg: CreditDiscountConfigDto,
    @CurrentUser()
    user: CurrentUserInterface,
  ): Promise<MutationMessageOutput> {
    return this.creditAllocationService.applyCreditAllocationConfig(
      user.orgId,
      arg,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => CreditAllocationSummaryCardEntity)
  async creditAllocationSummaryCard(
    @Args()
    arg: CreditAllocationSummaryCardArg,
    @CurrentUser()
    user: CurrentUserInterface,
  ): Promise<CreditAllocationSummaryCardEntity> {
    return this.creditAllocationService.getCreditAllocationSummaryCard(
      user.orgId,
      arg,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedCreditAllocation)
  async creditAllocationList(
    @Args()
    arg: CreditAllocationArg,
    @CurrentUser()
    user: CurrentUserInterface,
  ): Promise<PaginatedCreditAllocation> {
    return this.creditAllocationService.creditAllocationList(user.orgId, arg)
  }
}
