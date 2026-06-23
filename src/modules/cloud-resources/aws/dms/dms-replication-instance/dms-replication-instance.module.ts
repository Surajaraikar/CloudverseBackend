import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { DMSReplicationInstanceService } from './dms-replication-instance.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, DMSReplicationInstanceService],
  exports: [DMSReplicationInstanceService],
})
export class DMSReplicationInstanceModule {}
