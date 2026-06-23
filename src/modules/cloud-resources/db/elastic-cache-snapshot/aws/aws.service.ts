import { Integration } from '@prisma/client'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  Snapshot,
  ElastiCacheClient,
  DescribeSnapshotsCommand,
  Tag,
  ListTagsForResourceCommand,
} from '@aws-sdk/client-elasticache'
import { ArrayUtils } from '@utils'
import { AwsRegions } from '@common/constants/region.constant'
import { GetElastiCacheSnapshotDto } from './dto/get-elastic-cache-snapshot.dto'
import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsElastiCacheSnapshotService
  implements CloudApiMethodsInterface<Snapshot>
{
  private logger = new Logger(AwsElastiCacheSnapshotService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<Snapshot>> {
    const { id, orgId, credentials, name } = integration
    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let elastiCacheSnapshots = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const snapshots = await this.getAwsCachesByRegion(
            credentials as CipherData,
            region,
          )

          snapshots.forEach((item: any) => {
            item.regionId = region
          })
          listRegionSyncSuccess.push(region)
          elastiCacheSnapshots = [...elastiCacheSnapshots, ...snapshots]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Elastic Cache Snapshot => ${elastiCacheSnapshots.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_ELASTIC_CACHE_SNAPSHOT} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Elastic Cache Snapshot orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: elastiCacheSnapshots,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCachesByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<Snapshot[]> {
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new ElastiCacheClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getElastiCacheSnapshots(client, [])
  }

  private async getElastiCacheSnapshots(
    client: ElastiCacheClient,
    results: Snapshot[],
    marker?: string,
  ): Promise<Snapshot[]> {
    const dto = new GetElastiCacheSnapshotDto(marker)
    const command = new DescribeSnapshotsCommand(dto.toAwsParams())
    try {
      const { Snapshots, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(Snapshots)) {
        for (const Snapshot of Snapshots) {
          const customSnapshot = Snapshot as unknown as any

          let tags
          try {
            tags = await this.getAwsTagElastiCacheByResourceId(
              client,
              customSnapshot.ARN,
            )
          } catch (error) {
            this.logger.warn(
              `Get tag for aws elastic cache snapshot faild: `,
              error,
            )
          }

          customSnapshot.Tags = tags
          results = [...results, customSnapshot]
        }
      }

      if (Marker) {
        return await this.getElastiCacheSnapshots(client, results, Marker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getAwsTagElastiCacheByResourceId(
    client: ElastiCacheClient,
    resourceName: string,
  ): Promise<Tag[]> {
    const command = new ListTagsForResourceCommand({
      ResourceName: resourceName,
    })
    try {
      const { TagList } = await client.send(command)

      if (TagList) {
        return TagList
      }
    } catch (e) {
      this.logger.warn(
        `Get tag for aws elastic cache snapshot id ${resourceName} => faild: `,
        e,
      )
    }
    return []
  }
}
