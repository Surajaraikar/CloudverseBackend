import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsApiGatewayApiKeyService } from './aws/aws.service'
import AwsApiGatewayApiKeyTransform from '@common/transforms/aws/api-gateway-api-key.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class ApiGatewayApiKeyService implements CloudResourceInterface {
  private logger = new Logger(ApiGatewayApiKeyService.name)
  constructor(
    private readonly awsApiGatewayApiKeyService: AwsApiGatewayApiKeyService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const apiKeys = await this.awsApiGatewayApiKeyService.fetchAll(
          integration,
        )
        const awsTransform = apiKeys?.cloudData.map((item) => ({
          ...AwsApiGatewayApiKeyTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: apiKeys.regions,
          syncStatus: apiKeys.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
