import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { AwsNetworkHealthCheckService } from './aws/aws.service'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import AwsNetworkHealthCheckTransform from '@common/transforms/aws/network-health-check.transform'

@Injectable()
export class HealthCheckService implements CloudResourceInterface {
  constructor(
    private readonly awsNetworkHealthCheckService: AwsNetworkHealthCheckService,
  ) {}

  private logger = new Logger(HealthCheckService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsHealthChecks =
          await this.awsNetworkHealthCheckService.fetchAll(integration)

        return awsHealthChecks.map((healthCheck) => ({
          jobInfoId,
          ...AwsNetworkHealthCheckTransform(healthCheck),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
