import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '.prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCustomInterface } from '@common/interfaces/resource-data.interface'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AwsElementalMediaPackagePackagingGroupService } from './aws/aws.service'
import AwsMediaPackagePackagingGroupTransform from '@common/transforms/aws/platform/mediapackage-packaging-group.transform'

@Injectable()
export class ElementalMediaPackagePackagingGroupService
  implements CloudResourceInterface
{
  constructor(
    private readonly awsElementalMediaPackagePackagingGroupService: AwsElementalMediaPackagePackagingGroupService,
  ) {}

  private logger = new Logger(ElementalMediaPackagePackagingGroupService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<
    ResourceMetricsDataCreateInterface[] | ResourceDataCustomInterface
  > {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        const awsChannels =
          await this.awsElementalMediaPackagePackagingGroupService.fetchAll(
            integration,
          )
        const res = []
        for (const packagingGroup of awsChannels.cloudData) {
          res.push({
            ...AwsMediaPackagePackagingGroupTransform(packagingGroup),
            jobInfoId,
          })
        }

        return {
          cloudData: res,
          regions: awsChannels.regions,
          syncStatus: awsChannels.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
