import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { OpenSearchServerlessCollectionService } from './os-serverless-collection.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, OpenSearchServerlessCollectionService],
  exports: [OpenSearchServerlessCollectionService],
})
export class OpenSearchServerlessCollectionModule {}
