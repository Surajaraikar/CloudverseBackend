import { AzureWafService } from './azure/azure.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import HuaweiWafTransform from '../../../../common/transforms/huawei/network-web-application-firewall.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { Integration } from '../../../integrations/entities/integration.entity'
import { HuaweiWafService } from './huawei/huawei.service'
import AzureNetworkWafPoliciesTransform from '@common/transforms/azure/network-web-application-firewall.transform'

@Injectable()
export class WafService implements CloudResourceInterface {
  constructor(
    private readonly huaweiWafService: HuaweiWafService,
    private readonly azureWafService: AzureWafService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(WafService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.HUAWEI: {
        const wafInstances = await this.huaweiWafService.fetchAll(integration)
        const res = []
        for (const policy of wafInstances)
          res.push({
            ...HuaweiWafTransform(policy),
            jobInfoId,
          })
        return res
      }

      case CloudProvider.AZURE: {
        const wafPolicies = await this.azureWafService.fetchAll(integration)
        return wafPolicies.map((wafPolicy) => ({
          jobInfoId,
          ...AzureNetworkWafPoliciesTransform(wafPolicy),
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
