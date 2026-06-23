import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { RedshiftClusterParamaterGroupService } from './redshift-cluster-paramater-group.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, RedshiftClusterParamaterGroupService],
  exports: [RedshiftClusterParamaterGroupService],
})
export class RedshiftClusterParamaterGroupModule {}
