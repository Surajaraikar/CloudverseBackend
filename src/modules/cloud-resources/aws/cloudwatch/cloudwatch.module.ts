import { Module } from '@nestjs/common'
import { CloudwatchDashboardService } from './cloudwatch-dashboard.service'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '../client-account/client-account.service'
import { CloudwatchAlarmService } from '@modules/cloud-resources/aws/cloudwatch/cloudwatch-alarm.service'
import { CloudwatchLogService } from '@modules/cloud-resources/aws/cloudwatch/cloudwatch-log.service'
import { CloudwatchEventRuleService } from '@modules/cloud-resources/aws/cloudwatch/cloudwatch-event-rule.service'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { TagModule } from '@modules/tag/tag.module'

@Module({
  imports: [SecurityModule, TagModule],
  providers: [
    ClientAccountService,
    CloudwatchDashboardService,
    CloudwatchAlarmService,
    CloudwatchLogService,
    CloudwatchEventRuleService,
    CloudAuthAwsService,
  ],
  exports: [
    CloudwatchDashboardService,
    CloudwatchAlarmService,
    CloudwatchLogService,
    CloudwatchEventRuleService,
  ],
})
export class CloudwatchModule {}
