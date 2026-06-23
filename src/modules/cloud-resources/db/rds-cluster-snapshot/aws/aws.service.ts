import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  DBClusterSnapshot,
  DescribeDBClusterSnapshotsCommand,
  RDSClient,
} from '@aws-sdk/client-rds'
import { Integration } from '@prisma/client'

import { AwsRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import { GetRdsClusterDBSnapshotDto } from './dto/get-rds-db-cluster-snapshot.dto'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsRdsClusterSnapshotService
  implements CloudApiMethodsInterface<DBClusterSnapshot>
{
  private logger = new Logger(AwsRdsClusterSnapshotService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<DBClusterSnapshot>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let DbSnapshots = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          let rdsClusterSnapshots =
            await this.getAwsRdsClusterSnapshotsByRegion(
              credentials as CipherData,
              region,
            )

          rdsClusterSnapshots = rdsClusterSnapshots.map((item: any) => {
            item.regionId = region
            return item
          })

          listRegionSyncSuccess.push(region)
          DbSnapshots = [...DbSnapshots, ...rdsClusterSnapshots]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current RDS Db Cluster Snapshot => ${DbSnapshots.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_RDS_DB_CLUSTER_SNAPSHOT} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync RDS Db Cluster Snapshot orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: DbSnapshots,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsRdsClusterSnapshotsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<DBClusterSnapshot[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new RDSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsRdsClusterSnapshots(client, [])
  }

  private async getAwsRdsClusterSnapshots(
    client: RDSClient,
    results: DBClusterSnapshot[],
    marker?: string,
  ): Promise<DBClusterSnapshot[]> {
    const dto = new GetRdsClusterDBSnapshotDto(marker)
    const command = new DescribeDBClusterSnapshotsCommand(dto.toAwsParams())
    try {
      const { DBClusterSnapshots, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(DBClusterSnapshots)) {
        DBClusterSnapshots.forEach((dbInstance) => {
          results = [...results, dbInstance]
        })
      }
      if (Marker) {
        return await this.getAwsRdsClusterSnapshots(client, results, Marker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
