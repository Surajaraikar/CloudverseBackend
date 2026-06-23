import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { WAFV2WebACLService } from './waf-v2-web-acl.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, WAFV2WebACLService],
  exports: [WAFV2WebACLService],
})
export class WAFV2WebACLModule {}
