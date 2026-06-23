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
  ChargebackConditionValuesArg,
  ChargebackPoolListArg,
  CreateChargebackPoolInput,
  PreviewChargebackPoolInput,
  UpdateChargebackPoolInput,
} from './dto/chargeback-pool.dto'
import {
  ChargebackConditionFieldMetaEntity,
  ChargebackConditionValuesEntity,
  ChargebackPoolEntity,
  ChargebackPoolListEntity,
  ChargebackPoolPreviewEntity,
} from './entities/chargeback-pool.entity'
import { ChargebackPoolService } from './chargeback-pool.service'

@Resolver()
@UseGuards(PermissionsGuard)
export class ChargebackPoolResolver {
  constructor(private readonly chargebackPoolService: ChargebackPoolService) {}

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => ChargebackPoolListEntity)
  async chargebackPools(
    @Args() arg: ChargebackPoolListArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackPoolListEntity> {
    return this.chargebackPoolService.listPools(user, arg)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => ChargebackPoolEntity)
  async chargebackPool(
    @Args('id') id: string,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackPoolEntity> {
    return this.chargebackPoolService.getPool(user, id)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => ChargebackPoolPreviewEntity)
  async previewChargebackPool(
    @Args('input') input: PreviewChargebackPoolInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackPoolPreviewEntity> {
    return this.chargebackPoolService.previewPool(user, input)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => [ChargebackConditionFieldMetaEntity])
  async chargebackConditionFields(): Promise<ChargebackConditionFieldMetaEntity[]> {
    return this.chargebackPoolService.getConditionFields()
  }

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => ChargebackConditionValuesEntity)
  async chargebackConditionValues(
    @Args() arg: ChargebackConditionValuesArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackConditionValuesEntity> {
    return this.chargebackPoolService.getConditionValues(user, arg)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ALLOCATION_MANAGEMENT)
  @Mutation(() => ChargebackPoolEntity)
  async createChargebackPool(
    @Args('input') input: CreateChargebackPoolInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackPoolEntity> {
    return this.chargebackPoolService.createPool(user, input)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ALLOCATION_MANAGEMENT)
  @Mutation(() => ChargebackPoolEntity)
  async updateChargebackPool(
    @Args('id') id: string,
    @Args('input') input: UpdateChargebackPoolInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackPoolEntity> {
    return this.chargebackPoolService.updatePool(user, id, input)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ALLOCATION_MANAGEMENT)
  @Mutation(() => ChargebackPoolEntity)
  async toggleChargebackPool(
    @Args('id') id: string,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackPoolEntity> {
    return this.chargebackPoolService.togglePool(user, id)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ALLOCATION_MANAGEMENT)
  @Mutation(() => Boolean)
  async deleteChargebackPool(
    @Args('id') id: string,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<boolean> {
    return this.chargebackPoolService.deletePool(user, id)
  }
}
