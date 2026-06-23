import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { OpenSearchServerlessNetworkPolicyService } from './os-serverless-network-policy.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, OpenSearchServerlessNetworkPolicyService],
  exports: [OpenSearchServerlessNetworkPolicyService],
})
export class OpenSearchServerlessNetworkPolicyModule {}
