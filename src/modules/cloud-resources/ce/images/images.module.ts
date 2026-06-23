import { Module } from '@nestjs/common'
import { ImagesService } from './images.service'
import { DoCeImageService } from './do/do.service'
import { AwsCeImageService } from './aws/aws.service'
import { GcpCeImageService } from './gcp/gcp.service'
import { AzureCeImageService } from './azure/azure.service'
import { AlcCeImageService } from './alc/alc.service'
import { TccCeImageService } from './tcc/tcc.service'
import { HuaweiCeImageService } from './huawei/huawei.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    ImagesService,
    DoCeImageService,
    AwsCeImageService,
    GcpCeImageService,
    AzureCeImageService,
    AlcCeImageService,
    TccCeImageService,
    HuaweiCeImageService,
  ],
  exports: [ImagesService],
})
export class ImagesModule {}
