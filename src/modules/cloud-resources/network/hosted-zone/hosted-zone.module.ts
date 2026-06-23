import { Module } from '@nestjs/common'
import { HostedZoneService } from './hosted-zone.service'
import { HostedZoneResolver } from './hosted-zone.resolver'
import { AwsHostedZoneService } from './aws/aws.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [HostedZoneResolver, HostedZoneService, AwsHostedZoneService],
  exports: [HostedZoneService],
})
export class HostedZoneModule {}
