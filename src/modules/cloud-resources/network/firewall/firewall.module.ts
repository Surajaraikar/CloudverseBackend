import { Module } from '@nestjs/common'
import { FirewallService } from './firewall.service'
import { HuaweiFirewallService } from './huawei/huawei.service'

@Module({
  providers: [FirewallService, HuaweiFirewallService],
  exports: [FirewallService],
})
export class WafModule {}
