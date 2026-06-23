import { UseGuards } from '@nestjs/common'
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'

import { CurrentUser } from '@common/decorators/current-user.decorator'
import { Permissions } from '@common/decorators/permissions.decorator'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import {
  ChargebackCoverageStatusArg,
  ChargebackRuleListArg,
  CreateChargebackRuleInput,
  PreviewChargebackAllocationRuleInput,
  UpdateChargebackRuleInput,
} from './dto/chargeback-rule.dto'
import {
  ChargebackCoverageStatusEntity,
  ChargebackRuleEntity,
  ChargebackRuleListEntity,
  ChargebackRulePreviewEntity,
} from './entities/chargeback-rule.entity'
import { ChargebackRuleService } from './chargeback-rule.service'

@Resolver()
@UseGuards(PermissionsGuard)
export class ChargebackRuleResolver {
  constructor(private readonly chargebackRuleService: ChargebackRuleService) {}

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => ChargebackRuleListEntity)
  async chargebackAllocationRules(
    @Args() arg: ChargebackRuleListArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackRuleListEntity> {
    return this.chargebackRuleService.listRules(user, arg)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => ChargebackRuleEntity)
  async chargebackAllocationRule(
    @Args('id') id: string,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackRuleEntity> {
    return this.chargebackRuleService.getRule(user, id)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => ChargebackRulePreviewEntity)
  async previewChargebackAllocationRule(
    @Args('input') input: PreviewChargebackAllocationRuleInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackRulePreviewEntity> {
    return this.chargebackRuleService.previewRule(user, input)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => ChargebackCoverageStatusEntity)
  async chargebackCoverageStatus(
    @Args() arg: ChargebackCoverageStatusArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackCoverageStatusEntity> {
    return this.chargebackRuleService.coverageStatus(user, arg)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ALLOCATION_MANAGEMENT)
  @Mutation(() => ChargebackRuleEntity)
  async createChargebackAllocationRule(
    @Args('input') input: CreateChargebackRuleInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackRuleEntity> {
    return this.chargebackRuleService.createRule(user, input)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ALLOCATION_MANAGEMENT)
  @Mutation(() => ChargebackRuleEntity)
  async updateChargebackAllocationRule(
    @Args('id') id: string,
    @Args('input') input: UpdateChargebackRuleInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackRuleEntity> {
    return this.chargebackRuleService.updateRule(user, id, input)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ALLOCATION_MANAGEMENT)
  @Mutation(() => ChargebackRuleEntity)
  async toggleChargebackAllocationRule(
    @Args('id') id: string,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackRuleEntity> {
    return this.chargebackRuleService.toggleRule(user, id)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ALLOCATION_MANAGEMENT)
  @Mutation(() => Boolean)
  async deleteChargebackAllocationRule(
    @Args('id') id: string,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<boolean> {
    return this.chargebackRuleService.deleteRule(user, id)
  }
}
