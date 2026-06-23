import { Args, Query, Resolver } from '@nestjs/graphql'
import { UseGuards } from '@nestjs/common'

import { SavingsPlanService } from './savings-plan.service'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'
import {
  PaginatedSavingsPlanEntity,
  SavingsPlanEntity,
} from './entities/savings-plan.entity'
import { SavingsPlanDetailEntity } from './entities/savings-plan-detail.entity'
import { SavingsPlanSummaryEntity } from './entities/savings-plan-summary.entity'
import { SavingsPlanFindManyArg } from './dto/savings-plan-find-many-arg.dto'
import { SavingsPlanFindOneArg } from './dto/savings-plan-find-one.dto'
import { SavingsPlanSummaryInput } from './dto/savings-plan-summary.dto'
import { SavingsPlanOvertimeArg } from './dto/savings-plan-overtime.dto'
import { SpendOvertimeEntity } from '@common/entities/spend-overtime.entity'

@Resolver(() => SavingsPlanEntity)
export class SavingsPlanResolver {
  constructor(private readonly savingsPlanService: SavingsPlanService) {}

  @Permissions(ACTION.VIEW, RESOURCE.SAVINGS_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedSavingsPlanEntity, { name: 'savingsPlans' })
  async list(
    @Args() dto: SavingsPlanFindManyArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<PaginatedSavingsPlanEntity> {
    return this.savingsPlanService.list(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.SAVINGS_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => SavingsPlanDetailEntity, { name: 'savingsPlan' })
  async get(
    @Args() dto: SavingsPlanFindOneArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<SavingsPlanDetailEntity> {
    return this.savingsPlanService.getOneById(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.SAVINGS_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => SavingsPlanSummaryEntity, { name: 'savingsPlansSummary' })
  async summary(
    @Args('input') input: SavingsPlanSummaryInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<SavingsPlanSummaryEntity> {
    return this.savingsPlanService.getSummary(user.orgId, input)
  }

  @Permissions(ACTION.VIEW, RESOURCE.SAVINGS_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => [SpendOvertimeEntity], {
    name: 'savingsPlanUtilizationOvertime',
  })
  async utilizationOverTime(
    @Args() args: SavingsPlanOvertimeArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<SpendOvertimeEntity[]> {
    return this.savingsPlanService.utilizationOvertime(user.orgId, args)
  }
  @Permissions(ACTION.VIEW, RESOURCE.SAVINGS_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => [SpendOvertimeEntity], {
    name: 'savingsPlanCoverageOvertime',
  })
  async coverageOvertime(
    @Args() args: SavingsPlanOvertimeArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<SpendOvertimeEntity[]> {
    return this.savingsPlanService.coverageOvertime(user.orgId, args)
  }
}
