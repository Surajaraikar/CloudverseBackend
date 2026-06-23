import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { RedshiftClusterSecurityGroupService } from './redshift-cluster-security-group.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, RedshiftClusterSecurityGroupService],
  exports: [RedshiftClusterSecurityGroupService],
})
export class RedshiftClusterSecurityGroupModule {}
