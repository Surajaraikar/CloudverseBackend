import { OpenApiResponseCommon } from './../../common/dtos/onpenapi-common-response'
import { Body, Controller, Logger, Post, UseGuards } from '@nestjs/common'
import { OpenApiAuthGuard } from '@common/guards/openapi-auth.guard'
import { RecommendationsService } from './recommendations.service'
import { IPaginatedType } from '@common/abstractions/paginated.abstraction'
import { OpenApiFindAllRecommendationsArgs } from './dto/openapi-find-all-recommendations.args'
import { OpenApiSignApiKeyArgs } from './dto/openapi-sign-apikey.args'

@Controller('recommendations')
export class RecommendationController {
  private readonly logger = new Logger(RecommendationController.name)

  constructor(
    private readonly recommendationsService: RecommendationsService,
  ) {}

  @UseGuards(OpenApiAuthGuard)
  @Post()
  async FindAllRecommendations(
    @Body()
    openApiFindAllRecommendationsArgs: OpenApiFindAllRecommendationsArgs,
  ): Promise<IPaginatedType<any>> {
    return await this.recommendationsService.findAllAndMapping(
      openApiFindAllRecommendationsArgs.orgId,
      openApiFindAllRecommendationsArgs,
    )
  }

  @Post('/sign-api-key')
  async SignApiKey(
    @Body()
    openApiSignApiKeyArgs: OpenApiSignApiKeyArgs,
  ): Promise<OpenApiResponseCommon> {
    return this.recommendationsService.SignApiKey(openApiSignApiKeyArgs)
  }
}
