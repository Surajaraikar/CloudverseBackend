import { AwsRdsDBReservedInstanceService } from './aws/aws.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { Integration } from '../../../integrations/entities/integration.entity'
import AwsRdsDBReservedInstanceTransform from '@common/transforms/aws/rds-db-reserved-instance.transform'

@Injectable()
export class RdsDbReservedInstanceService implements CloudResourceInterface {
  constructor(
    private readonly awsRdsDBReservedInstanceService: AwsRdsDBReservedInstanceService,
  ) {}

  private logger = new Logger(RdsDbReservedInstanceService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsRdsReservedInstances =
          await this.awsRdsDBReservedInstanceService.fetchAll(integration)

        const awsTransformRdsReservedInstances =
          awsRdsReservedInstances?.cloudData?.map((item) => ({
            jobInfoId,
            ...AwsRdsDBReservedInstanceTransform(item),
          }))

        return {
          cloudData: awsTransformRdsReservedInstances,
          regions: awsRdsReservedInstances.regions,
          syncStatus: awsRdsReservedInstances.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
