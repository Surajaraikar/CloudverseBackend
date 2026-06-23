import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import AwsRdsDBSubnetGroupTransform from '@common/transforms/aws/rds-db-subnet-group.transfrom'
import { AwsRdsDBSubnetGroupService } from './aws/aws.service'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class RdsDbSubnetGroupService implements CloudResourceInterface {
  private logger = new Logger(RdsDbSubnetGroupService.name)
  constructor(
    private readonly awsRdsDBSubnetGroupService: AwsRdsDBSubnetGroupService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const dbSubnetGroups = await this.awsRdsDBSubnetGroupService.fetchAll(
          integration,
        )

        const awsTransformIDbSubnetGroups = dbSubnetGroups?.cloudData?.map(
          (dbSubnetGroup) => ({
            ...AwsRdsDBSubnetGroupTransform(dbSubnetGroup),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformIDbSubnetGroups,
          regions: dbSubnetGroups.regions,
          syncStatus: dbSubnetGroups.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
