import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { RedshiftClusterSubnetGroupService } from './redshift-cluster-subnet-group.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, RedshiftClusterSubnetGroupService],
  exports: [RedshiftClusterSubnetGroupService],
})
export class RedshiftClusterSubnetGroupModule {}
