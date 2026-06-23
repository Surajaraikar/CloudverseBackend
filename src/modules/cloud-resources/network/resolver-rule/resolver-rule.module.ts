import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AwsRoute53ResolverRuleService } from './aws/aws.service'
import { ResolverRuleService } from './resolver-rule.service'

@Module({
  imports: [SecurityModule],
  providers: [ResolverRuleService, AwsRoute53ResolverRuleService],
  exports: [ResolverRuleService],
})
export class ResolverRuleModule {}
