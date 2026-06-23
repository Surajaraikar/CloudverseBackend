import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import AwsRdsSnapshotTransform from '@common/transforms/aws/rds-snapshot.transform'
import { AwsRdsSnapshotService } from './aws/aws.service'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class RdsSnapshotService implements CloudResourceInterface {
  private logger = new Logger(RdsSnapshotService.name)
  constructor(private readonly awsRdsSnapshotService: AwsRdsSnapshotService) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const dbSnapshots = await this.awsRdsSnapshotService.fetchAll(
          integration,
        )

        const awsTransformDbSnapshots = dbSnapshots?.cloudData?.map(
          (dbSnapshot) => ({
            ...AwsRdsSnapshotTransform(dbSnapshot),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformDbSnapshots,
          regions: dbSnapshots.regions,
          syncStatus: dbSnapshots.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
