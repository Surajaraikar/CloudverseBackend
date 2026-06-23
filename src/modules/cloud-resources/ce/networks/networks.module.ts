import { Module } from '@nestjs/common'
import { NetworksService } from './networks.service'
import { AlcCeNetworkService } from './alc/alc.service'
import { GcpCeNetworkService } from './gcp/gcp.service'
import { AwsCeNetworkService } from './aws/aws.service'
import { DoCeNetworkService } from './do/do.service'
import { AzureCeNetworkService } from './azure/azure.service'
import { HuaweiCeNetworkService } from './huawei/huawei.service'
import { TccCeNetworkService } from './tcc/tcc.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    NetworksService,
    GcpCeNetworkService,
    AwsCeNetworkService,
    DoCeNetworkService,
    AzureCeNetworkService,
    AlcCeNetworkService,
    HuaweiCeNetworkService,
    TccCeNetworkService,
  ],
  exports: [NetworksService],
})
export class NetworksModule {}
