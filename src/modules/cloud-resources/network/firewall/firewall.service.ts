import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import HuaweiFirewallTransform from '../../../../common/transforms/huawei/network-firewall.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { Integration } from '../../../integrations/entities/integration.entity'
import { HuaweiFirewallService } from './huawei/huawei.service'

@Injectable()
export class FirewallService implements CloudResourceInterface {
  constructor(
    private readonly huaweiFirewallService: HuaweiFirewallService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(FirewallService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.HUAWEI: {
        const firewalls = await this.huaweiFirewallService.fetchAll(integration)
        const res = []
        for (const firewall of firewalls)
          res.push({
            ...HuaweiFirewallTransform(firewall),
            jobInfoId,
          })
        return res
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
