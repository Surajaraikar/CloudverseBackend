import { Module } from '@nestjs/common'
import AwsTrustedAdvisorService from '@modules/recommendations/advisor-check/aws/aws-trusted-advisor.service'
import { AdvisorCheckService } from '@modules/recommendations/advisor-check/advisor-check.service'
import { SecurityModule } from '../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [AdvisorCheckService, AwsTrustedAdvisorService],
  exports: [AdvisorCheckService],
})
export class AdvisorCheckModule {}
