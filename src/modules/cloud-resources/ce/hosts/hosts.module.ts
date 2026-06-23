import { AwsCeHostService } from './aws/aws.service'
import { Module } from '@nestjs/common'
import { HostsService } from './hosts.service'
import { AzureCeHostService } from './azure/azure.service'
import { AlcCeHostService } from './alc/alc.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    HostsService,
    AwsCeHostService,
    AzureCeHostService,
    AlcCeHostService,
  ],
  exports: [HostsService],
})
export class HostsModule {}
