import { Module } from '@nestjs/common'
import { VolumesService } from './volumes.service'
import { VolumesResolver } from './volumes.resolver'
import { GcpCeVolumeService } from './gcp/gcp.service'
import { AwsCeVolumeService } from './aws/aws.service'
import { DoCeVolumeService } from './do/do.service'
import { AzureCeVolumeService } from './azure/azure.service'
import { AlcCeVolumeService } from './alc/alc.service'
import { HuaweiCeVolumeService } from './huawei/huawei.service'
import { TccCeVolumeService } from './tcc/tcc.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    VolumesResolver,
    VolumesService,
    GcpCeVolumeService,
    AwsCeVolumeService,
    DoCeVolumeService,
    AzureCeVolumeService,
    AlcCeVolumeService,
    HuaweiCeVolumeService,
    TccCeVolumeService,
  ],
  exports: [VolumesService],
})
export class VolumesModule {}
