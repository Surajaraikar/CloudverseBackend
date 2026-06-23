import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { OpenSearchServerlessVPCEndpointService } from './os-serverless-vpc-endpoint.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, OpenSearchServerlessVPCEndpointService],
  exports: [OpenSearchServerlessVPCEndpointService],
})
export class OpenSearchServerlessVPCEndpointModule {}
