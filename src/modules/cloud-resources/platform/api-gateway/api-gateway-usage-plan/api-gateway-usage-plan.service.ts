import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsApiGatewayUsagePlanService } from './aws/aws.service'
import AwsApiGatewayUsagePlanTransform from '@common/transforms/aws/api-gateway-usage-plan.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class ApiGatewayUsagePlanService implements CloudResourceInterface {
  private logger = new Logger(ApiGatewayUsagePlanService.name)
  constructor(
    private readonly awsApiGatewayUsagePlanService: AwsApiGatewayUsagePlanService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const plans = await this.awsApiGatewayUsagePlanService.fetchAll(
          integration,
        )
        const awsTransform = plans?.cloudData.map((item) => ({
          ...AwsApiGatewayUsagePlanTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: plans.regions,
          syncStatus: plans.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
