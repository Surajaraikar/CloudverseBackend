import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { DMSEndpointService } from './dms-endpoint.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, DMSEndpointService],
  exports: [DMSEndpointService],
})
export class DMSEndpointModule {}
