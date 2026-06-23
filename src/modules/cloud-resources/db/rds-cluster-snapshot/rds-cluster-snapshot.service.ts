import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { AwsRdsClusterSnapshotService } from './aws/aws.service'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import AwsRdsClusterSnapshotTransform from '@common/transforms/aws/rds-cluster-snapshot.transform'

@Injectable()
export class RdsClusterSnapshotService implements CloudResourceInterface {
  private logger = new Logger(RdsClusterSnapshotService.name)
  constructor(
    private readonly awsRdsClusterSnapshotService: AwsRdsClusterSnapshotService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const dbSnapshots = await this.awsRdsClusterSnapshotService.fetchAll(
          integration,
        )

        const awsTransformDbSnapshots = dbSnapshots?.cloudData.map(
          (dbSnapshot) => ({
            ...AwsRdsClusterSnapshotTransform(dbSnapshot),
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
