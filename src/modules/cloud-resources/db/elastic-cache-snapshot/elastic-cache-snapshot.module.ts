import { AwsElastiCacheSnapshotService } from './aws/aws.service'
import { ElastiCacheSnapshotService } from './elastic-cache-snapshot.service'
import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [AwsElastiCacheSnapshotService, ElastiCacheSnapshotService],
  exports: [ElastiCacheSnapshotService],
})
export class ElasticCacheSnapshotsModule {}
