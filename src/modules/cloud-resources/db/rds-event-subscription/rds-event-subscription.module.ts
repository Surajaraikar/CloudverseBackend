import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AwsRdsEventSubsciptionService } from './aws/aws.service'
import { RdsEventSubscriptionService } from './rds-event-subscription.service'

@Module({
  imports: [SecurityModule],
  providers: [RdsEventSubscriptionService, AwsRdsEventSubsciptionService],
  exports: [RdsEventSubscriptionService],
})
export class RdsEventSubscriptionModule {}
