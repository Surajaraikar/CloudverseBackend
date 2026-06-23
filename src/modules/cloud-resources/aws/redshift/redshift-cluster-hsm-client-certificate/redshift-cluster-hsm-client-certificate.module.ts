import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { RedshiftClusterHSMClientCertificateService } from './redshift-cluster-hsm-client-certificate.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, RedshiftClusterHSMClientCertificateService],
  exports: [RedshiftClusterHSMClientCertificateService],
})
export class RedshiftClusterHSMClientCertificateModule {}
