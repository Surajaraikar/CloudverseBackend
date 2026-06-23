import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common'
import { AwsBillingReportService } from './aws-billing-report.service'
import { CreateManyAwsBillingReportDto } from './dto/create-aws-billing-report.dto'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'

@Controller('aws-billing-report')
export class AwsBillingReportController {
  constructor(
    private readonly awsBillingReportService: AwsBillingReportService,
  ) {}

  @UseGuards(ExternalAuthGuard)
  @Post('sync-report')
  @HttpCode(HttpStatus.OK)
  create(@Body() body: CreateManyAwsBillingReportDto) {
    const { orgId, startDate, endDate } = body

    return this.awsBillingReportService.createMany(orgId, startDate, endDate)
  }
}
