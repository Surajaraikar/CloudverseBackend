import { Module } from '@nestjs/common'
import { AlcObjectStorageService } from './alc/alc.service'
import { HuaweiObjectStorageService } from './huawei/huawei.service'
import { AwsS3BucketService } from './aws/aws.service'
import { ObjectStorageService } from './object-storage.service'
import { TccObjectStorageService } from './tcc/tcc.service'
import { GcpObjectStorageService } from './gcp/gcp.service'
import { SecurityModule } from '../../../security/security.module'
import { AzureObjectStorageService } from './azure/azure.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ObjectStorageService,
    HuaweiObjectStorageService,
    AlcObjectStorageService,
    TccObjectStorageService,
    AwsS3BucketService,
    GcpObjectStorageService,
    AzureObjectStorageService,
  ],
  exports: [ObjectStorageService],
})
export class ObjectStorageModule {}
