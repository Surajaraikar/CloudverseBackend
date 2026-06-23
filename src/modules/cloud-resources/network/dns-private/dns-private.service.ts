import AzureNetworkPrivateDNSZoneTransform from '@common/transforms/azure/network-private-dns-zone.transform'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import HuaweiDnsPrivateTransform from '../../../../common/transforms/huawei/network-dns-private.transform'
import { Integration } from '../../../integrations/entities/integration.entity'
import { PrismaService } from '../../../prisma/prisma.service'
import { AzureNetworkPrivateDNSZoneService } from './azure/azure.service'
import { HuaweiDnsPrivateService } from './huawei/huawei.service'

@Injectable()
export class DnsPrivateService implements CloudResourceInterface {
  constructor(
    private readonly huaweiDnsService: HuaweiDnsPrivateService,
    private readonly azureNetworkPrivateDNSZoneService: AzureNetworkPrivateDNSZoneService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(DnsPrivateService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.HUAWEI: {
        const dnss = await this.huaweiDnsService.fetchAll(integration)
        const res = []
        for (const dns of dnss)
          res.push({
            ...HuaweiDnsPrivateTransform(dns),
            jobInfoId,
          })
        return res
      }

      case CloudProvider.AZURE: {
        const azureDNSZones =
          await this.azureNetworkPrivateDNSZoneService.fetchAll(integration)
        return azureDNSZones.map((zone) => ({
          jobInfoId,
          ...AzureNetworkPrivateDNSZoneTransform(zone),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
