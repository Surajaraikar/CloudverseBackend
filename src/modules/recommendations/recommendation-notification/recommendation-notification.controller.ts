import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Logger,
} from '@nestjs/common'
import { RecommendationNotificationService } from './recommendation-notification.service'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@Controller('recommendations/notifications')
export class RecommendationNotificationController {
  private readonly logger = new Logger(RecommendationNotificationController.name)

  constructor(
    private readonly recommendationNotificationService: RecommendationNotificationService,
  ) {}

  @Post('send')
  @HttpCode(HttpStatus.OK)
  async sendRecommendationNotification(
    @Body('orgId') orgId?: number,
    @Body('provider') provider?: CloudProvider,
  ) {
    try {
      if (orgId) {
        await this.recommendationNotificationService.sendRecommendationNotification(
          orgId,
          provider,
        )
      } else {
        await this.recommendationNotificationService.sendRecommendationNotificationsForAllOrgs(
          provider,
        )
      }
      return {
        success: true,
        message: 'Recommendation notification sent successfully',
      }
    } catch (e) {
      this.logger.error(
        `send-recommendation-notification error: ${e?.message}`,
      )
      return { success: false, message: 'failed', error: e?.message }
    }
  }
}

