import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { OpenSearchServerlessAccessPolicyService } from './os-serverless-access-policy.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, OpenSearchServerlessAccessPolicyService],
  exports: [OpenSearchServerlessAccessPolicyService],
})
export class OpenSearchServerlessAccessPolicyModule {}
