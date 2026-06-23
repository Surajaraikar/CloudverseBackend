import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  DBSnapshot,
  DescribeDBSnapshotsCommand,
  RDSClient,
} from '@aws-sdk/client-rds'
import { Integration } from '@prisma/client'

import { AwsRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import { GetRdsDBSnapshotDto } from './dto/get-rds-db-snapshot.dto'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsRdsSnapshotService
  implements CloudApiMethodsInterface<DBSnapshot>
{
  private logger = new Logger(AwsRdsSnapshotService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<DBSnapshot>> {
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
          const rdsSnapshots = await this.getAwsRdsSnapshotsByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          DbSnapshots = [...DbSnapshots, ...rdsSnapshots]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current RDS Db Snapshot => ${DbSnapshots.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_RDS_DB_SNAPSHOT} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync DbSnapshots orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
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

  private async getAwsRdsSnapshotsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<DBSnapshot[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new RDSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsRdsSnapshots(client, [])
  }

  private async getAwsRdsSnapshots(
    client: RDSClient,
    results: DBSnapshot[],
    marker?: string,
  ): Promise<DBSnapshot[]> {
    const dto = new GetRdsDBSnapshotDto(marker)
    const command = new DescribeDBSnapshotsCommand(dto.toAwsParams())
    try {
      const { DBSnapshots, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(DBSnapshots)) {
        DBSnapshots.forEach((dbInstance) => {
          results = [...results, dbInstance]
        })
      }
      if (Marker) {
        return await this.getAwsRdsSnapshots(client, results, Marker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
