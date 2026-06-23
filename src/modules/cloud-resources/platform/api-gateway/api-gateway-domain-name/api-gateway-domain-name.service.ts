import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsApiGatewayDomainNameService } from './aws/aws.service'
import AwsApiGatewayDomainNameTransform from '@common/transforms/aws/api-gateway-domain-name.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class ApiGatewayDomainNameService implements CloudResourceInterface {
  private logger = new Logger(ApiGatewayDomainNameService.name)
  constructor(
    private readonly awsApiGatewayDomainNameService: AwsApiGatewayDomainNameService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const domains = await this.awsApiGatewayDomainNameService.fetchAll(
          integration,
        )
        const awsTransform = domains?.cloudData.map((item) => ({
          ...AwsApiGatewayDomainNameTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: domains.regions,
          syncStatus: domains.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
