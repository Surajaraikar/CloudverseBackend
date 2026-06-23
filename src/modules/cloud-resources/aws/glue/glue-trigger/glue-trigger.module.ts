import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { GlueTriggerService } from './glue-trigger.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, GlueTriggerService],
  exports: [GlueTriggerService],
})
export class GlueTriggerModule {}
