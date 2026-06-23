import { Module } from '@nestjs/common'
import { SnapshotsService } from './snapshots.service'
import { SnapshotsResolver } from './snapshots.resolver'
import { DoCeSnapshotService } from './do/do.service'
import { AwsCeSnapshotService } from './aws/aws.service'
import { AlcCeSnapshotService } from './alc/alc.service'
import { AzureCeSnapshotService } from './azure/azure.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    SnapshotsResolver,
    SnapshotsService,
    DoCeSnapshotService,
    AwsCeSnapshotService,
    AlcCeSnapshotService,
    AzureCeSnapshotService,
  ],
  exports: [SnapshotsService],
})
export class SnapshotsModule {}
