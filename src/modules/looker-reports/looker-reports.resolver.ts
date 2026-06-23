import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CreateLookerDashboardScheduleInput } from './dto/create-looker-dashboard-schedule.input'
import { DeleteLookerDashboardInput } from './dto/delete-looker-dashboard.input'
import { GetLookerDashboardInput } from './dto/get-looker-dashboard.input'
import { GetMultipleLookerDashboardsInput } from './dto/get-multiple-looker-dashboards.input'
import { QueryLookerDashboardInput } from './dto/query-looker-dashboard.input'
import { CreateLookerDashboardScheduleEntity } from './entities/create-looker-dashboard-schedule.entity'
import { DataTransferDashboardEntity } from './entities/data-transfer-dashboard.entity'
import { DeleteLookerDashboardEntity } from './entities/delete-looker-dashboard.entity'
import { LookerDashboardEntity } from './entities/looker-dashboard.entity'
import { MultipleLookerDashboardsEntity } from './entities/multiple-looker-dashboards.entity'
import { PaginatedLookerDashboards } from './entities/paginated-looker-dashboards.entity'
import { LookerReportsService } from './looker-reports.service'

@Resolver('LookerReport')
export class LookerReportsResolver {
  constructor(private readonly lookerReportsService: LookerReportsService) {}

  @Query(() => PaginatedLookerDashboards)
  async getAllLookerDashboards(
    @CurrentUser() user: CurrentUserInterface,
    @Args() input: QueryLookerDashboardInput,
  ): Promise<PaginatedLookerDashboards> {
    return this.lookerReportsService.getAllLookerDashboards(user.orgId, input)
  }

  @Query(() => LookerDashboardEntity)
  async getLookerDashboard(
    @CurrentUser() user: CurrentUserInterface,
    @Args() input: GetLookerDashboardInput,
  ): Promise<LookerDashboardEntity> {
    return this.lookerReportsService.getLookerDashboard(user, input)
  }

  @Query(() => MultipleLookerDashboardsEntity)
  async getMultipleLookerDashboards(
    @CurrentUser() user: CurrentUserInterface,
    @Args() input: GetMultipleLookerDashboardsInput,
  ): Promise<MultipleLookerDashboardsEntity> {
    return this.lookerReportsService.getMultipleLookerDashboards(user, input)
  }

  @Query(() => [DataTransferDashboardEntity])
  async getDataTransferDashboards(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<DataTransferDashboardEntity[]> {
    return this.lookerReportsService.getDataTransferDashboards(user.orgId)
  }

  @Mutation(() => CreateLookerDashboardScheduleEntity)
  async createLookerDashboardSchedule(
    @CurrentUser() user: CurrentUserInterface,
    @Args() input: CreateLookerDashboardScheduleInput,
  ): Promise<CreateLookerDashboardScheduleEntity> {
    return this.lookerReportsService.createLookerDashboardSchedule(
      user.orgId,
      input,
    )
  }

  @Mutation(() => DeleteLookerDashboardEntity)
  async deleteLookerDashboard(
    @CurrentUser() user: CurrentUserInterface,
    @Args() input: DeleteLookerDashboardInput,
  ): Promise<DeleteLookerDashboardEntity> {
    return this.lookerReportsService.deleteLookerDashboard(
      user.orgId,
      input.ids,
    )
  }
}
