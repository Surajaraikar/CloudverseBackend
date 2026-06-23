import { Integration } from '@prisma/client'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCustomInterface } from '@common/interfaces/resource-data.interface'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { AwsMediapackagePackagingConfigurationService } from './aws/aws.service'
import AwsMediapackagePackagingConfigurationTransform from '@common/transforms/aws/platform/mediapackage-packaging-configuration.transform'

@Injectable()
export class MediapackagePackagingConfigurationService
  implements CloudResourceInterface
{
  constructor(
    private readonly awsMediapackagePackagingConfigurationService: AwsMediapackagePackagingConfigurationService,
  ) {}

  private logger = new Logger(MediapackagePackagingConfigurationService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<
    ResourceMetricsDataCreateInterface[] | ResourceDataCustomInterface
  > {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        const packagingConfigurations =
          await this.awsMediapackagePackagingConfigurationService.fetchAll(
            integration,
          )
        const res = []
        for (const packagingConfiguration of packagingConfigurations.cloudData) {
          res.push({
            ...AwsMediapackagePackagingConfigurationTransform(
              packagingConfiguration,
            ),
            jobInfoId,
          })
        }

        return {
          cloudData: res,
          regions: packagingConfigurations.regions,
          syncStatus: packagingConfigurations.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
