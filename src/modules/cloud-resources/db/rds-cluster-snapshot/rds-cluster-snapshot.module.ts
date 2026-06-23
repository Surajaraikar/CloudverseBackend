import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AwsRdsClusterSnapshotService } from './aws/aws.service'
import { RdsClusterSnapshotService } from './rds-cluster-snapshot.service'

@Module({
  imports: [SecurityModule],
  providers: [RdsClusterSnapshotService, AwsRdsClusterSnapshotService],
  exports: [RdsClusterSnapshotService],
})
export class RdsClusterSnapshotModule {}
