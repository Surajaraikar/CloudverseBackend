import { AzureNetworkDNSZoneService } from './azure/azure.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import HuaweiDnsPublicTransform from '../../../../common/transforms/huawei/network-dns-public.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { Integration } from '../../../integrations/entities/integration.entity'
import { HuaweiDnsPublicService } from './huawei/huawei.service'
import AzureNetworkDNSZoneTransform from '@common/transforms/azure/network-dns-zone.transform'

@Injectable()
export class DnsPublicService implements CloudResourceInterface {
  constructor(
    private readonly huaweiDnsService: HuaweiDnsPublicService,
    private readonly azureNetworkDNSZoneService: AzureNetworkDNSZoneService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(DnsPublicService.name)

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
            ...HuaweiDnsPublicTransform(dns),
            jobInfoId,
          })
        return res
      }

      case CloudProvider.AZURE: {
        const azureDNSZones = await this.azureNetworkDNSZoneService.fetchAll(
          integration,
        )
        return azureDNSZones.map((zone) => ({
          jobInfoId,
          ...AzureNetworkDNSZoneTransform(zone),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
