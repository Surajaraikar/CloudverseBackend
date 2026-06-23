import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '../client-account/client-account.service'
import { AwsEmrService } from '@modules/cloud-resources/aws/emr/aws-emr.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, AwsEmrService],
  exports: [AwsEmrService],
})
export class AwsEmrModule {}
