import { Module } from '@nestjs/common'
import { IdleIpAddressService } from './idle-ip-address.service'
import { GcpIdleIpAddressRecommendationService } from './gcp/idle-ip-address-gcp.service'
import { ZonesModule } from '../../cloud-resources/ce/zones/zones.module'
import { SecurityModule } from '../../security/security.module'

@Module({
  imports: [ZonesModule, SecurityModule],
  providers: [IdleIpAddressService, GcpIdleIpAddressRecommendationService],
  exports: [IdleIpAddressService],
})
export class IdleIpAddressModule {}
