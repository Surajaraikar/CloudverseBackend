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
import {
  ChargebackLedgerArg,
  ChargebackLedgerChildrenArg,
} from './dto/chargeback-ledger.dto'
import { ChargebackLedgerEntity } from './entities/chargeback-ledger.entity'
import { ChargebackLedgerService } from './chargeback-ledger.service'

@Resolver()
@UseGuards(PermissionsGuard)
export class ChargebackLedgerResolver {
  constructor(private readonly chargebackLedgerService: ChargebackLedgerService) {}

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => ChargebackLedgerEntity)
  async chargebackLedger(
    @Args() arg: ChargebackLedgerArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackLedgerEntity> {
    return this.chargebackLedgerService.listLedger(user, arg)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => ChargebackLedgerEntity)
  async chargebackLedgerChildren(
    @Args() arg: ChargebackLedgerChildrenArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ChargebackLedgerEntity> {
    return this.chargebackLedgerService.listLedgerChildren(user, arg)
  }
}
