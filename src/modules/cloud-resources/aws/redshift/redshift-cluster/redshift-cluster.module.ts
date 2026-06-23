import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { RedshiftClusterService } from './redshift-cluster.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, RedshiftClusterService],
  exports: [RedshiftClusterService],
})
export class RedshiftClusterModule {}
