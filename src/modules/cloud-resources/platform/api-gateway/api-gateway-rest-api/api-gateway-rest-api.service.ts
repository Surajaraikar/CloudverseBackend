import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsApiGatewayRestApiService } from './aws/aws.service'
import AwsApiGatewayRestApiTransform from '@common/transforms/aws/api-gateway-rest-api.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class ApiGatewayRestApiService implements CloudResourceInterface {
  private logger = new Logger(ApiGatewayRestApiService.name)
  constructor(
    private readonly awsApiGatewayRestApiService: AwsApiGatewayRestApiService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const restApi = await this.awsApiGatewayRestApiService.fetchAll(
          integration,
        )
        const awsTransform = restApi?.cloudData.map((item) => ({
          ...AwsApiGatewayRestApiTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: restApi.regions,
          syncStatus: restApi.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
