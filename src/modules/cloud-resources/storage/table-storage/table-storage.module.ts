import { Module } from '@nestjs/common'
import { TableStorageService } from './table-storage.service'
import { TableStorageResolver } from './table-storage.resolver'
import { AzureTableStorageService } from './azure/azure.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    TableStorageResolver,
    TableStorageService,
    AzureTableStorageService,
  ],
  exports: [TableStorageService],
})
export class TableStorageModule {}
