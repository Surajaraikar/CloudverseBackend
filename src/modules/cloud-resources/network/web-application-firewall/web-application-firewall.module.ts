import { Module } from '@nestjs/common'
import { SecurityModule } from '../../../security/security.module'
import { AzureWafService } from './azure/azure.service'
import { HuaweiWafService } from './huawei/huawei.service'
import { WafService } from './web-application-firewall.service'

@Module({
  imports: [SecurityModule],
  providers: [WafService, HuaweiWafService, AzureWafService],
  exports: [WafService],
})
export class WafModule {}
