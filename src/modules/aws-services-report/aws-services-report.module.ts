import { Module } from '@nestjs/common'
import { AwsServicesReportService } from './aws-services-report.service'
import { AwsServicesReportController } from './aws-services-report.controller'

import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { SecurityService } from '@modules/security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'

@Module({
  imports: [RedisCacheModule],
  controllers: [AwsServicesReportController],
  providers: [AwsServicesReportService, CloudAuthAwsService, SecurityService],
})
export class AwsServicesReportModule {}
