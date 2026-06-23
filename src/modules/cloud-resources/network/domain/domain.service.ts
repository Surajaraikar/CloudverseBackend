import { AwsDomainService } from './aws/aws.service'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import AwsNetworkDomainTransform from '@common/transforms/aws/network-domain.transform'

@Injectable()
export class DomainService implements CloudResourceInterface {
  constructor(private readonly awsDomainService: AwsDomainService) {}

  private logger = new Logger(DomainService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsDomains = await this.awsDomainService.fetchAll(integration)

        return awsDomains.map((domain) => ({
          jobInfoId,
          ...AwsNetworkDomainTransform(domain),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
