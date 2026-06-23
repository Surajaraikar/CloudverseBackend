import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { OpenSearchReservedInstanceService } from './open-search-reserved-instances.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, OpenSearchReservedInstanceService],
  exports: [OpenSearchReservedInstanceService],
})
export class OpenSearchReservedInstanceModule {}
