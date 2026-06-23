import { Module } from '@nestjs/common'
import { AwsBillingReportService } from './aws-billing-report.service'
import { AwsBillingReportController } from './aws-billing-report.controller'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { SecurityService } from '@modules/security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'

@Module({
  imports: [RedisCacheModule],
  controllers: [AwsBillingReportController],
  providers: [AwsBillingReportService, CloudAuthAwsService, SecurityService],
})
export class AwsBillingReportModule {}
