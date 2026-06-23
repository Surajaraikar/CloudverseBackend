import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { OpenSearchDomainService } from './open-search-domain.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, OpenSearchDomainService],
  exports: [OpenSearchDomainService],
})
export class OpenSearchDomainModule {}
