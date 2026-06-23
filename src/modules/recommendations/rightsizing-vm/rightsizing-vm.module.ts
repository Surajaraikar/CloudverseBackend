import { Module } from '@nestjs/common'
import { ZonesModule } from '../../cloud-resources/ce/zones/zones.module'
import { GcpRightSizingVmRecommendationService } from './gcp/rightsizing-vm-gcp.service'
import { RightSizingVmService } from './rightsizing-vm.service'
import { AwsRightsizingVmRecommendationService } from './aws/rightsizing-vm-aws.service'
import { SecurityModule } from '../../security/security.module'

@Module({
  imports: [ZonesModule, SecurityModule],
  providers: [
    RightSizingVmService,
    GcpRightSizingVmRecommendationService,
    AwsRightsizingVmRecommendationService,
  ],
  exports: [RightSizingVmService],
})
export class RightSizingVmModule {}
