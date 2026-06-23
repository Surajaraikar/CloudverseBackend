import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsApiGatewayAccountService } from './aws/aws.service'
import AwsApiGatewayAccountTransform from '@common/transforms/aws/api-gateway-account.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class ApiGatewayAccountService implements CloudResourceInterface {
  private logger = new Logger(ApiGatewayAccountService.name)
  constructor(
    private readonly awsApiGatewayAccountService: AwsApiGatewayAccountService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const account = await this.awsApiGatewayAccountService.fetchAll(
          integration,
        )
        const awsTransform = account?.cloudData.map((item) => ({
          ...AwsApiGatewayAccountTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: account.regions,
          syncStatus: account.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
