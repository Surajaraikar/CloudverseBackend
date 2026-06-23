import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { DMSReplicationTaskService } from './dms-replication-task.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, DMSReplicationTaskService],
  exports: [DMSReplicationTaskService],
})
export class DMSReplicationTaskModule {}
