import { Logger } from '@nestjs/common'
import { Args, Int, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'

import { ReportService } from '../services/report.service'
import { ReportInstanceService } from '../services/report-instance.service'
import { ReportInstanceEntity } from '../entities/report-instance.entity'
import { ReportScheduleEntity } from '../entities/report-schedule.entity'
import { GenReportScheduleInput } from '../entities/gen-report-schedule.input'

@Resolver(() => ReportInstanceEntity)
export class ReportInstanceResolver {
  constructor(
    private readonly reportService: ReportService,
    private readonly reportInstanceService: ReportInstanceService,
  ) {}

  @Query(() => [ReportInstanceEntity], {
    name: 'reportInstances',
  })
  getReportInstances(
    @Args('reportDefinitionId', { type: () => Int }) reportDefinitionId: number,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.reportInstanceService.getListReportInstance(
      user.orgId,
      reportDefinitionId,
    )
  }

  @Query(() => ReportScheduleEntity, { name: 'downloadScheduleReport' })
  async downloadScheduleReport(
    @Args('genReportScheduleInput') dto: GenReportScheduleInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.reportService.generateReportSchedule(user, dto)
  }

  // private
  private logger = new Logger(this.constructor.name)
}
