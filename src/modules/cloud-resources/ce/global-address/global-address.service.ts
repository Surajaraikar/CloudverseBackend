import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import { GcpCeGlobalAddressService } from './gcp/gcp.service'
import GcpCeGlobalAddressTransform from '../../../../common/transforms/gcp/ce-global-address.transform'

@Injectable()
export class GlobalAddressService implements CloudResourceInterface {
  private logger = new Logger(GlobalAddressService.name)

  constructor(
    private readonly gcpCeGlobalAddressService: GcpCeGlobalAddressService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const gcpFirewalls = await this.gcpCeGlobalAddressService.fetchAll(
          integration,
        )
        return gcpFirewalls.map((firewall) => ({
          ...GcpCeGlobalAddressTransform(firewall),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
