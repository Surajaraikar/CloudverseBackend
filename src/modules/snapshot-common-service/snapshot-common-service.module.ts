import { Module } from '@nestjs/common'

import { SharedService } from '@modules/shared/shared.service'
import { SnapshotCommonServiceService } from './snapshot-common-service.service'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { SecurityService } from '@modules/security/security.service'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { RedisModule } from '@modules/cloud-resources/db/redis/redis.module'

@Module({
  imports: [RedisCacheModule, RedisModule],
  providers: [
    SnapshotCommonServiceService,
    SharedService,
    CloudAuthAwsService,
    SecurityService,
  ],
  exports: [SnapshotCommonServiceService, SharedService, CloudAuthAwsService],
})
export class SnapshotCommonServiceModule {}
