import { Args, Query, ResolveField, Resolver } from '@nestjs/graphql'
import { UseGuards } from '@nestjs/common'

import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'

import { ReservationService } from './reservation.service'
import {
  ReservationListInput,
  ReservationUtilizationInput,
  RiSummaryArg,
} from './dto/reservation-list.input'
import { PaginatedReservationList } from './entities/paginated-reservation-list.entity'
import { ReservationEntity } from './entities/reservation.entity'
import { ReservationDetailInput } from './dto/reservation-detail.input'
import { ReservationDetailEntity } from './entities/reservation-detail.entity'
import { ReservationSummaryEntity } from './entities/reservation-summary-entity'
import { SpendOvertimeEntity } from '@common/entities/spend-overtime.entity'

@Resolver(() => ReservationEntity)
export class ReservationResolver {
  constructor(private readonly reservationService: ReservationService) {}

  @Permissions(ACTION.VIEW, RESOURCE.SAVINGS_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => PaginatedReservationList, { name: 'reservationList' })
  reservationList(
    @CurrentUser() user: CurrentUserInterface,
    @Args('input') input: ReservationListInput,
  ) {
    return this.reservationService.getReservationList(user.orgId, input)
  }

  @Permissions(ACTION.VIEW, RESOURCE.SAVINGS_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => ReservationEntity)
  reservation() {
    return {}
  }

  @Permissions(ACTION.VIEW, RESOURCE.SAVINGS_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @ResolveField(() => ReservationDetailEntity)
  detail(
    @CurrentUser() user: CurrentUserInterface,
    @Args('input') input: ReservationDetailInput,
  ) {
    return this.reservationService.getReservationDetail(user.orgId, input)
  }

  @Permissions(ACTION.VIEW, RESOURCE.SAVINGS_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => ReservationSummaryEntity, { name: 'ReservationInstanceSummary' })
  async getReservationInstanceSummary(
    @Args() dto: RiSummaryArg,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<ReservationSummaryEntity> {
    return this.reservationService.getReservationSummary(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.SAVINGS_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => [SpendOvertimeEntity], {
    name: 'ReservationUtilizationSummary',
  })
  async getReservationUtilizationSummary(
    @Args() input: ReservationUtilizationInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<SpendOvertimeEntity[]> {
    return this.reservationService.getUtilizationOvertimeSummary(
      user.orgId,
      input,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.SAVINGS_MANAGEMENT)
  @UseGuards(PermissionsGuard)
  @Query(() => [SpendOvertimeEntity], {
    name: 'ReservationCoverageOvertime',
  })
  async getReservationCoverageOvertime(
    @Args() input: ReservationUtilizationInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<SpendOvertimeEntity[]> {
    return this.reservationService.getCoverageOvertime(user.orgId, input)
  }
}
