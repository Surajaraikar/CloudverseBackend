import { Query, Resolver, ResolveField, Args } from '@nestjs/graphql'
import {
  ReportOverview,
  ReportOverviewEntity,
} from '../entities/report-summary-card.entity'
import { ReportService } from '@modules/report/services/report.service'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { ReportCategoryType } from '@common/enums/report-category.enum'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { PaginatedCombinedReportLooker } from '../entities/paginated-combined-report-looker.entity'
import { QueryCombinedReportLookerInput } from '../inputs/query-combined-report-looker.input'

// TODO: permission
@Resolver(() => ReportOverview)
export class ReportOverviewResolver {
  constructor(private readonly reportService: ReportService) {}

  @Query(() => ReportOverview, { name: 'reportOverview' })
  async reportOverview() {
    return {}
  }

  @Query(() => PaginatedCombinedReportLooker)
  async getCombinedReportWithLooker(
    @CurrentUser() user: CurrentUserInterface,
    @Args() input: QueryCombinedReportLookerInput,
  ): Promise<PaginatedCombinedReportLooker> {
    return this.reportService.getCombinedReportWithLooker(user, input)
  }

  @ResolveField(() => ReportOverviewEntity, {
    name: 'untaggedAssets',
    nullable: true,
  })
  async getReportOverview(@CurrentUser() user: CurrentUserInterface) {
    return this.reportService.getReportOverview(
      user,
      ReportCategoryType.UNTAGGED_ASSETS,
    )
  }

  @ResolveField(() => ReportOverviewEntity, {
    name: 'newAssets',
    nullable: true,
  })
  async getNewAssetsReportOverview(@CurrentUser() user: CurrentUserInterface) {
    return this.reportService.getReportOverview(
      user,
      ReportCategoryType.NEW_ASSETS,
    )
  }

  @ResolveField(() => ReportOverviewEntity, {
    name: 'uptimeAssets',
    nullable: true,
  })
  async getUptimeAssetsReportOverview(
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.reportService.getReportOverview(
      user,
      ReportCategoryType.UPTIME_ASSETS,
    )
  }

  @ResolveField(() => ReportOverviewEntity, {
    name: 'perspective',
    nullable: true,
  })
  async getPerspectiveReportOverview(
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.reportService.getReportOverview(
      user,
      ReportCategoryType.PERSPECTIVE,
    )
  }
}
