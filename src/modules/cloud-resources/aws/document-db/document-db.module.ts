import { Module } from '@nestjs/common'
import { DocumentDbInstanceService } from '@modules/cloud-resources/aws/document-db/document-db-instance.service'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { DocumentDbClusterService } from './document-db-cluster.service'

@Module({
  imports: [SecurityModule],
  providers: [
    DocumentDbInstanceService,
    DocumentDbClusterService,
    ClientAccountService,
  ],
  exports: [DocumentDbInstanceService, DocumentDbClusterService],
})
export class DocumentDbModule {}
