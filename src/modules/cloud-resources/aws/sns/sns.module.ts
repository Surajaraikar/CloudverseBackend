import { Module } from '@nestjs/common'
import { SNSTopicService } from '@modules/cloud-resources/aws/sns/sns-topic.service'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SNSSubscriptionService } from '@modules/cloud-resources/aws/sns/sns-subscription.service'

@Module({
  imports: [SecurityModule],
  providers: [SNSTopicService, SNSSubscriptionService, ClientAccountService],
  exports: [SNSTopicService, SNSSubscriptionService],
})
export class SNSModule {}
