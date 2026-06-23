import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { WAFV2IPSetService } from './waf-v2-ipset.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, WAFV2IPSetService],
  exports: [WAFV2IPSetService],
})
export class WAFV2IPSetModule {}
