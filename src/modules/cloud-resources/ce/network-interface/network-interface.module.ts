import { Module } from '@nestjs/common'
import { NetworkInterfaceService } from './network-interface.service'
import { NetworkInterfaceResolver } from './network-interface.resolver'
import { AlcCeNetworkInterfaceService } from './alc/alc.service'
import { AwsCeNetworkInterfaceService } from './aws/aws.service'
import { AzureCeNetworkInterfaceService } from './azure/azure.service'
import { TccCeNetworkInterfaceService } from './tcc/tcc.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    NetworkInterfaceResolver,
    NetworkInterfaceService,
    AwsCeNetworkInterfaceService,
    AzureCeNetworkInterfaceService,
    AlcCeNetworkInterfaceService,
    TccCeNetworkInterfaceService,
  ],
  exports: [NetworkInterfaceService],
})
export class NetworkInterfaceModule {}
