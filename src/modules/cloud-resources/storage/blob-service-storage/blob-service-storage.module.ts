import { Module } from '@nestjs/common'
import { BlobServiceStorageService } from './blob-service-storage.service'
import { AzureBlobServiceStorageService } from './azure/azure.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [BlobServiceStorageService, AzureBlobServiceStorageService],
  exports: [BlobServiceStorageService],
})
export class BlobServiceStorageModule {}
