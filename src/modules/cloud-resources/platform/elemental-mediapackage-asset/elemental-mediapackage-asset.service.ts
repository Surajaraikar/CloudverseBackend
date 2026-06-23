import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsMediapackageAssetService } from './aws/aws.service'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { ResourceDataCustomInterface } from '@common/interfaces/resource-data.interface'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import AwsMediapackageAssetTransform from '@common/transforms/aws/platform/mediapackage-asset.transform'

@Injectable()
export class ElementalMediapackageAssetService
  implements CloudResourceInterface
{
  constructor(
    private readonly awsMediapackageAssetService: AwsMediapackageAssetService,
  ) {}

  private logger = new Logger(ElementalMediapackageAssetService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<
    ResourceMetricsDataCreateInterface[] | ResourceDataCustomInterface
  > {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        const awsAssets = await this.awsMediapackageAssetService.fetchAll(
          integration,
        )
        const res = []
        for (const channel of awsAssets.cloudData) {
          res.push({
            ...AwsMediapackageAssetTransform(channel),
            jobInfoId,
          })
        }

        return {
          cloudData: res,
          regions: awsAssets.regions,
          syncStatus: awsAssets.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
