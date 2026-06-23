import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { DMSEventSubscriptionService } from './dms-event-subscription.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, DMSEventSubscriptionService],
  exports: [DMSEventSubscriptionService],
})
export class DMSEventSubscriptionModule {}
