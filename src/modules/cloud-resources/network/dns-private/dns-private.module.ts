import { Module } from '@nestjs/common'
import { DnsPrivateService } from './dns-private.service'
import { HuaweiDnsPrivateService } from './huawei/huawei.service'
import { AzureNetworkPrivateDNSZoneService } from './azure/azure.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    DnsPrivateService,
    HuaweiDnsPrivateService,
    AzureNetworkPrivateDNSZoneService,
  ],
  exports: [DnsPrivateService],
})
export class DnsPrivateModule {}
