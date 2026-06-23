import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { WAFV2RuleGroupService } from './waf-v2-rule-group.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, WAFV2RuleGroupService],
  exports: [WAFV2RuleGroupService],
})
export class WAFV2RuleGroupModule {}
