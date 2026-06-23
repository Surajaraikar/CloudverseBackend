import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { DMSReplicationSubnetGroupService } from './dms-replication-subnet-group.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, DMSReplicationSubnetGroupService],
  exports: [DMSReplicationSubnetGroupService],
})
export class DMSReplicationSubnetGroupModule {}
