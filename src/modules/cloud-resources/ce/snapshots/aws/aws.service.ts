import {
  DescribeSnapshotsCommand,
  EC2Client,
  Snapshot,
} from '@aws-sdk/client-ec2'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { AwsRegions } from '@common/constants/region.constant'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { ArrayUtils } from '@utils'
import { SecurityService } from '../../../../security/security.service'
import { GetSnapshotsDto } from './dto/get-snapshots.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeSnapshotService
  implements CloudApiMethodsInterface<Snapshot>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AwsCeSnapshotService.name)

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<Snapshot>> {
    const { id, orgId, credentials, cloudIdentity, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudSnapshots = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const snapshots = await this.getAwsCeSnapshotsByRegion(
            credentials as CipherData,
            region,
            cloudIdentity,
          )

          snapshots.forEach((item: any) => {
            item.regionId = region
          })
          listRegionSyncSuccess.push(region)
          cloudSnapshots = [...cloudSnapshots, ...snapshots]
        } catch (e) {
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Snapshot => ${cloudSnapshots.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_SNAPSHOT} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Snapshot orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudSnapshots,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeSnapshotsByRegion(
    credentials: CipherData,
    region: string,
    cloudIdentity: string,
  ): Promise<Snapshot[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsSnapshots(client, [], cloudIdentity)
  }

  private async getAwsSnapshots(
    client: EC2Client,
    results: Snapshot[],
    cloudIdentity: string,
    nextToken?: string,
  ): Promise<Snapshot[]> {
    const dto = new GetSnapshotsDto(nextToken, [cloudIdentity])
    const command = new DescribeSnapshotsCommand(dto.toAwsParams())
    try {
      const { Snapshots, NextToken } = await client.send(command)
      if (!ArrayUtils.isEmpty(Snapshots)) {
        Snapshots.forEach((snapshot) => {
          results = [...results, snapshot]
        })
      }
      if (NextToken) {
        return await this.getAwsSnapshots(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
