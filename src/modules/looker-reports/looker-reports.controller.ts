import {
  Body,
  Controller,
  HttpException,
  Logger,
  Post,
  UseGuards,
} from '@nestjs/common'
import { LookerReportsService } from './looker-reports.service'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'
import { TriggerDrlSpendTrendScheduleDto } from './dto/trigger-drl-spend-trend-schedule.dto'

@Controller('looker-reports')
export class LookerReportsController {
  private readonly logger = new Logger(LookerReportsController.name)

  constructor(private readonly lookerReportsService: LookerReportsService) {}

  @UseGuards(ExternalAuthGuard)
  @Post('trigger-drl-spend-trend')
  async triggerLookerSchedule(
    @Body() body: TriggerDrlSpendTrendScheduleDto,
  ): Promise<any> {
    const { type, orgId, financialYearPeriod, filters, emails, dashboardId } =
      body
    try {
      return await this.lookerReportsService.sendDrlSpendTrendEmail(
        orgId,
        emails,
        dashboardId,
        type,
        filters,
        financialYearPeriod,
      )
    } catch (e) {
      this.logger.error('Trigger DRL Spend Trend Error', e)
      throw new HttpException('Something went wrong', 500)
    }
  }
}
