import { Module } from '@nestjs/common'

import { AzureCeInstanceService } from './azure/azure.service'
import { InstancesService } from './instances.service'
import { InstancesResolver } from './instances.resolver'
import { AwsCeInstanceService } from './aws/aws.service'
import { DoCeInstanceService } from './do/do.service'
import { GcpCeInstanceService } from './gcp/gcp.service'
import { TccCeInstanceService } from './tcc/tcc.services'
import { RegionMappingModule } from '../../../region-mapping/region-mapping.module'
import { HuaweiCeInstanceService } from './huawei/huawei.service'
import { AlcCeInstanceService } from './alc/alc.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [RegionMappingModule, SecurityModule],
  providers: [
    InstancesResolver,
    InstancesService,
    AwsCeInstanceService,
    GcpCeInstanceService,
    DoCeInstanceService,
    AzureCeInstanceService,
    TccCeInstanceService,
    HuaweiCeInstanceService,
    AlcCeInstanceService,
  ],
  exports: [InstancesService],
})
export class InstancesModule {}
