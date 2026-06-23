import { Module } from '@nestjs/common'
import { ZonesService } from './zones.service'
import { ZonesResolver } from './zones.resolver'
import { AwsCeZoneService } from './aws/aws.service'
import { GcpCeZonesService } from './gcp/gcp.service'
import { RedisCacheModule } from '../../../redis-cache/redis-cache.module'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [RedisCacheModule, SecurityModule],
  providers: [ZonesResolver, ZonesService, AwsCeZoneService, GcpCeZonesService],
  exports: [ZonesService],
})
export class ZonesModule {}
