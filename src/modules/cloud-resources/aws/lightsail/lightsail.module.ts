import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '../client-account/client-account.service'
import { LightsailInstanceService } from '@modules/cloud-resources/aws/lightsail/lightsail-instance.service'
import { LightsailDatabaseService } from '@modules/cloud-resources/aws/lightsail/lightsail-database.service'
import { LightsailDiskService } from '@modules/cloud-resources/aws/lightsail/lightsail-disk.service'
import { LightsailBucketService } from '@modules/cloud-resources/aws/lightsail/lightsail-bucket.service'
import { LightsailCertificateService } from '@modules/cloud-resources/aws/lightsail/lightsail-certificate.service'
import { LightsailAlarmService } from '@modules/cloud-resources/aws/lightsail/lightsail-alarm.service'
import { LightsailLoadBalancerService } from '@modules/cloud-resources/aws/lightsail/lightsail-load-balancer.service'
import { LightsailContainerService } from '@modules/cloud-resources/aws/lightsail/lightsail-container.service'
import { LightsailDistributionService } from '@modules/cloud-resources/aws/lightsail/lightsail-distribution.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ClientAccountService,
    LightsailInstanceService,
    LightsailDatabaseService,
    LightsailDiskService,
    LightsailBucketService,
    LightsailCertificateService,
    LightsailContainerService,
    LightsailAlarmService,
    LightsailDistributionService,
    LightsailLoadBalancerService,
  ],
  exports: [
    LightsailInstanceService,
    LightsailDatabaseService,
    LightsailDiskService,
    LightsailBucketService,
    LightsailCertificateService,
    LightsailAlarmService,
    LightsailContainerService,
    LightsailDistributionService,
    LightsailLoadBalancerService,
  ],
})
export class LightsailModule {}
