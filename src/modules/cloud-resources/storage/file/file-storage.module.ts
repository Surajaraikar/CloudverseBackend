import { Module } from '@nestjs/common'
import { SecurityModule } from '../../../security/security.module'
import { AwsFileSystemService } from './aws/aws.service'
import { AzureFileService } from './azure/azure.service'
import { FileStorageService } from './file-storage.service'
import { HuaweiFileStorageService } from './huawei/huawei.service'

@Module({
  imports: [SecurityModule],
  providers: [
    FileStorageService,
    HuaweiFileStorageService,
    AwsFileSystemService,
    AzureFileService,
  ],
  exports: [FileStorageService],
})
export class FileStorageModule {}
