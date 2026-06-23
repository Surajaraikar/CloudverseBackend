import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '../client-account/client-account.service'
import { CloudTrailService } from '@modules/cloud-resources/aws/cloudtrail/cloudtrail.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, CloudTrailService],
  exports: [CloudTrailService],
})
export class CloudtrailModule {}
