import { Module } from '@nestjs/common'
import { DataShareService } from './data-share.service'
import { DataShareResolver } from './data-share.resolver'
import { AzureStorageDataShareService } from './azure/azure.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    DataShareResolver,
    DataShareService,
    AzureStorageDataShareService,
  ],
  exports: [DataShareService],
})
export class DataShareModule {}
