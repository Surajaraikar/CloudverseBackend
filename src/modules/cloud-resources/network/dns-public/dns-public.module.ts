import { Module } from '@nestjs/common'
import { DnsPublicService } from './dns-public.service'
import { HuaweiDnsPublicService } from './huawei/huawei.service'
import { AzureNetworkDNSZoneService } from './azure/azure.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    DnsPublicService,
    HuaweiDnsPublicService,
    AzureNetworkDNSZoneService,
  ],
  exports: [DnsPublicService],
})
export class DnsPublicModule {}
