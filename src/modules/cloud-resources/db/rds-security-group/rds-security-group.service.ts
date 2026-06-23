import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsRdsDBSecurityGroupService } from './aws/aws.service'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import AwsRdsDBSecurityGroupTransform from '@common/transforms/aws/rds-db-security-group.transfrom'

@Injectable()
export class RdsSecurityGroupService implements CloudResourceInterface {
  private logger = new Logger(RdsSecurityGroupService.name)
  constructor(
    private readonly awsRdsDBSecurityGroupService: AwsRdsDBSecurityGroupService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const dbSecurityGroups =
          await this.awsRdsDBSecurityGroupService.fetchAll(integration)

        const awsTransformSecurityGroups = dbSecurityGroups?.cloudData?.map(
          (dbSecurityGroup) => ({
            ...AwsRdsDBSecurityGroupTransform(dbSecurityGroup),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformSecurityGroups,
          regions: dbSecurityGroups.regions,
          syncStatus: dbSecurityGroups.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
