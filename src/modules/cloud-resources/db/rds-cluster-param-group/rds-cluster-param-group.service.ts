import { AwsRdsClusterParamGroupService } from './aws/aws.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { Integration } from '../../../integrations/entities/integration.entity'
import AwsRdsDBClusterParamGroupTransform from '@common/transforms/aws/rds-cluster-param-group.transform'

@Injectable()
export class RdsClusterParamGroupService implements CloudResourceInterface {
  constructor(
    private readonly awsRdsClusterParamGroupService: AwsRdsClusterParamGroupService,
  ) {}

  private logger = new Logger(RdsClusterParamGroupService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsRdsClusterParamGroups =
          await this.awsRdsClusterParamGroupService.fetchAll(integration)

        const awsTransformRdsClusterParamGroups =
          awsRdsClusterParamGroups?.cloudData?.map((item) => ({
            jobInfoId,
            ...AwsRdsDBClusterParamGroupTransform(item),
          }))

        return {
          cloudData: awsTransformRdsClusterParamGroups,
          regions: awsRdsClusterParamGroups.regions,
          syncStatus: awsRdsClusterParamGroups.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
