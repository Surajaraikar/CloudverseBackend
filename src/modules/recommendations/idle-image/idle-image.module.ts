import { Module } from '@nestjs/common'
import { IdleImageService } from './idle-image.service'
import { GcpIdleImageRecommendationService } from './gcp/idle-image-gcp.service'
import { ZonesModule } from '../../cloud-resources/ce/zones/zones.module'
import { SecurityModule } from '../../security/security.module'

@Module({
  imports: [ZonesModule, SecurityModule],
  providers: [IdleImageService, GcpIdleImageRecommendationService],
  exports: [IdleImageService],
})
export class IdleImageModule {}
