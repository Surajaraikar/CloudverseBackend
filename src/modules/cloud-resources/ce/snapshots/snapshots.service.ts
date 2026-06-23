import { AlcCeSnapshotService } from './alc/alc.service'
import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { DoCeSnapshotService } from './do/do.service'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import DoCeSnapshotTransform from '@common/transforms/do/ce-snapshot.transform'
import AwsCeSnapshotTransform from '@common/transforms/aws/ce-snapshot.transform'
import { AwsCeSnapshotService } from './aws/aws.service'
import AlcCeSnapshotTransform from '@common/transforms/alc/ce-snapshot.transform'
import AzureCeSnapshotTransform from '@common/transforms/azure/ce-snapshot.transform'
import { AzureCeSnapshotService } from './azure/azure.service'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class SnapshotsService implements CloudResourceInterface {
  constructor(
    private readonly doCeSnapshotService: DoCeSnapshotService,
    private readonly awsCeSnapshotService: AwsCeSnapshotService,
    private readonly azureCeSnapshotService: AzureCeSnapshotService,
    private readonly alcCeSnapshotService: AlcCeSnapshotService,
  ) {}

  private logger = new Logger(SnapshotsService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsSnapshots = await this.awsCeSnapshotService.fetchAll(
          integration,
        )

        const awsTransformSnapshots = awsSnapshots?.cloudData?.map(
          (snapshot) => ({
            ...AwsCeSnapshotTransform(snapshot),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformSnapshots,
          regions: awsSnapshots.regions,
          syncStatus: awsSnapshots.syncStatus,
        }
      }

      case CloudProvider.DO: {
        const doSnapshots = await this.doCeSnapshotService.fetchAll(integration)

        return doSnapshots.map((snapshot) => ({
          ...DoCeSnapshotTransform(snapshot),
          jobInfoId,
        }))
      }

      case CloudProvider.AZURE: {
        const azureSnapshots = await this.azureCeSnapshotService.fetchAll(
          integration,
        )

        return azureSnapshots.map((snapshot) => ({
          ...AzureCeSnapshotTransform(snapshot),
          jobInfoId,
        }))
      }

      case CloudProvider.ALC: {
        const alcSnapshots = await this.alcCeSnapshotService.fetchAll(
          integration,
        )

        return alcSnapshots.map((snapshot) => ({
          ...AlcCeSnapshotTransform(snapshot),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
