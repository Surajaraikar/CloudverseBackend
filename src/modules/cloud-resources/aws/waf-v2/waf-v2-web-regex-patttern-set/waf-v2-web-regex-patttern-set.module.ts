import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { WAFV2RegexPatternSetService } from './waf-v2-web-regex-patttern-set.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, WAFV2RegexPatternSetService],
  exports: [WAFV2RegexPatternSetService],
})
export class WAFV2RegexPatternSetModule {}
