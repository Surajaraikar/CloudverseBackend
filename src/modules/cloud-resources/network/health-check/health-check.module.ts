import { AwsNetworkHealthCheckService } from './aws/aws.service'
import { Module } from '@nestjs/common'
import { HealthCheckService } from './health-check.service'
import { HealthCheckResolver } from './health-check.resolver'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    HealthCheckResolver,
    HealthCheckService,
    AwsNetworkHealthCheckService,
  ],
  exports: [HealthCheckService],
})
export class HealthCheckModule {}
