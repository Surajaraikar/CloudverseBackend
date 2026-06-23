import { OpenApiResponseCommon } from './../../common/dtos/onpenapi-common-response'
import { Body, Controller, Logger, Post, UseGuards } from '@nestjs/common'
import { IPaginatedType } from '@common/abstractions/paginated.abstraction'
import { BigQueryRecommendationService } from './bigquery/bigquery.service'
import { ExternalAuthGuard } from '../../common/guards/external-auth.guard'

@Controller('custom-recommendations')
export class CustomRecommendationController {
  private readonly logger = new Logger(CustomRecommendationController.name)

  constructor(
    private readonly bigQueryRecommendationService: BigQueryRecommendationService,
  ) {}

  @UseGuards(ExternalAuthGuard)
  @Post('sync-bigquery-query-recommendation')
  async SyncBigqueryRecommendation(): Promise<any> {
    return this.bigQueryRecommendationService.generateRecommendation()
  }
}