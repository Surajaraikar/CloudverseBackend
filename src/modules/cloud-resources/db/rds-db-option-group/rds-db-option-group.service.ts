import { AwsRdsOptionGroupService } from './aws/aws.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { Integration } from '../../../integrations/entities/integration.entity'
import AwsRdsDBOptionGroupTransform from '@common/transforms/aws/rds-db-option-group.transform'

@Injectable()
export class RdsDbOptionGroupService implements CloudResourceInterface {
  constructor(
    private readonly awsRdsOptionGroupService: AwsRdsOptionGroupService,
  ) {}

  private logger = new Logger(RdsDbOptionGroupService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsRdsOptionGroups = await this.awsRdsOptionGroupService.fetchAll(
          integration,
        )
        const awsTransformRdsOptionGroups = awsRdsOptionGroups?.cloudData?.map(
          (item) => ({
            jobInfoId,
            ...AwsRdsDBOptionGroupTransform(item),
          }),
        )

        return {
          cloudData: awsTransformRdsOptionGroups,
          regions: awsRdsOptionGroups.regions,
          syncStatus: awsRdsOptionGroups.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
