import { Module } from '@nestjs/common'
import { BlobStorageService } from './blob-storage.service'
import { BlobStorageResolver } from './blob-storage.resolver'
import { AzureBlobStorageService } from './azure/azure.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [BlobStorageResolver, BlobStorageService, AzureBlobStorageService],
  exports: [BlobStorageService],
})
export class BlobStorageModule {}
