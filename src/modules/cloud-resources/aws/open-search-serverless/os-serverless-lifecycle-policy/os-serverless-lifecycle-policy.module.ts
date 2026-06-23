import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { OpenSearchServerlessLifecyclePolicyService } from './os-serverless-lifecycle-policy.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, OpenSearchServerlessLifecyclePolicyService],
  exports: [OpenSearchServerlessLifecyclePolicyService],
})
export class OpenSearchServerlessLifecyclePolicyModule {}
