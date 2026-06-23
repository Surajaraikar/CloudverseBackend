import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '../client-account/client-account.service'
import { ConfigRuleService } from '@modules/cloud-resources/aws/config/config-rule.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, ConfigRuleService],
  exports: [ConfigRuleService],
})
export class ConfigModule {}
