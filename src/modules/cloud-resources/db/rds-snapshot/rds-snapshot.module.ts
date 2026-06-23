import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { RdsSnapshotService } from './rds-snapshot.service'
import { AwsRdsSnapshotService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [RdsSnapshotService, AwsRdsSnapshotService],
  exports: [RdsSnapshotService],
})
export class RdsSnapshotModule {}
