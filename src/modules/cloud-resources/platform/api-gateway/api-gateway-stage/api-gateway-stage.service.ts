import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsApiGatewayStageService } from './aws/aws.service'
import AwsApiGatewayStageTransform from '@common/transforms/aws/api-gateway-stage.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class ApiGatewayStageService implements CloudResourceInterface {
  private logger = new Logger(ApiGatewayStageService.name)
  constructor(
    private readonly awsApiGatewayStageService: AwsApiGatewayStageService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const stages = await this.awsApiGatewayStageService.fetchAll(
          integration,
        )
        const awsTransform = stages?.cloudData.map((item) => ({
          ...AwsApiGatewayStageTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: stages.regions,
          syncStatus: stages.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
