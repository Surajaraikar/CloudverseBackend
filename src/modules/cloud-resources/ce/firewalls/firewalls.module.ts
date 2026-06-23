import { Module } from '@nestjs/common'
import { FirewallsService } from './firewalls.service'
import { DoCeFirewallService } from './do/do.service'
import { GcpCeFirewallService } from './gcp/gcp.service'
import { AzureCeFirewallService } from './azure/azure.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    FirewallsService,
    DoCeFirewallService,
    GcpCeFirewallService,
    AzureCeFirewallService,
  ],
  exports: [FirewallsService],
})
export class FirewallsModule {}
