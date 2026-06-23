import { Module, forwardRef } from '@nestjs/common'
import { RecommendationNotificationService } from './recommendation-notification.service'
import { RecommendationNotificationController } from './recommendation-notification.controller'
import { RecommendationsModule } from '../recommendations.module'
import { QueueModule } from '@modules/queue/queue.module'
import { PrismaModule } from '@modules/prisma/prisma.module'

@Module({
  imports: [
    forwardRef(() => RecommendationsModule),
    QueueModule,
    PrismaModule,
  ],
  controllers: [RecommendationNotificationController],
  providers: [RecommendationNotificationService],
  exports: [RecommendationNotificationService],
})
export class RecommendationNotificationModule {}

