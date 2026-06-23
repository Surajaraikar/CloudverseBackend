import { AwsRdsParamGroupService } from './aws/aws.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { Integration } from '../../../integrations/entities/integration.entity'
import AwsRdsDBParamGroupTransform from '@common/transforms/aws/rds-param-group.transform'

@Injectable()
export class RdsParamGroupService implements CloudResourceInterface {
  constructor(
    private readonly awsRdsParamGroupService: AwsRdsParamGroupService,
  ) {}

  private logger = new Logger(RdsParamGroupService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsRdsParamGroups = await this.awsRdsParamGroupService.fetchAll(
          integration,
        )
        const awsTransformRdsParamGroups = awsRdsParamGroups?.cloudData?.map(
          (item) => ({
            jobInfoId,
            ...AwsRdsDBParamGroupTransform(item),
          }),
        )

        return {
          cloudData: awsTransformRdsParamGroups,
          regions: awsRdsParamGroups.regions,
          syncStatus: awsRdsParamGroups.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
