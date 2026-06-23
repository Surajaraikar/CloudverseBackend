import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  DBSubnetGroup,
  DescribeDBSubnetGroupsCommand,
  ListTagsForResourceCommand,
  RDSClient,
} from '@aws-sdk/client-rds'
import { Integration } from '@prisma/client'

import { AwsRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import { GetRdsDBSubnetGroupDto } from './dto/get-rds-db-subnet-group.dto'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsRdsDBSubnetGroupService
  implements CloudApiMethodsInterface<DBSubnetGroup>
{
  private logger = new Logger(AwsRdsDBSubnetGroupService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<DBSubnetGroup>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let DBSubnetGroups = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const rdsDBSubnetGroups = await this.getAwsRdsDBSubnetGroupsByRegion(
            credentials as CipherData,
            region,
          )
          rdsDBSubnetGroups.forEach((item: any) => {
            item.regionId = region
          })
          listRegionSyncSuccess.push(region)
          DBSubnetGroups = [...DBSubnetGroups, ...rdsDBSubnetGroups]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current RDS Db Subnet Group => ${DBSubnetGroups.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_RDS_DB_SUBNET_GROUP} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync RDS Db Subnet Group orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: DBSubnetGroups,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsRdsDBSubnetGroupsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<DBSubnetGroup[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new RDSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsRdsDBSubnetGroups(client, [])
  }

  private async getAwsRdsDBSubnetGroups(
    client: RDSClient,
    results: DBSubnetGroup[],
    marker?: string,
  ): Promise<DBSubnetGroup[]> {
    const dto = new GetRdsDBSubnetGroupDto(marker)
    const command = new DescribeDBSubnetGroupsCommand(dto.toAwsParams())
    try {
      const { DBSubnetGroups, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(DBSubnetGroups)) {
        for (const dbSubnetGroup of DBSubnetGroups) {
          const listTagCommand = new ListTagsForResourceCommand({
            ResourceName: dbSubnetGroup.DBSubnetGroupArn,
          })
          let rs
          try {
            rs = await client.send(listTagCommand)
          } catch (error) {
            this.logger.warn('Get Aws Rds DB Subnet Group Tag failed ', error)
          }
          const dbSubnetGroupWithTag = dbSubnetGroup as any
          dbSubnetGroupWithTag.TagList = rs?.TagList || []

          results = [...results, dbSubnetGroupWithTag]
        }
      }
      if (Marker) {
        return await this.getAwsRdsDBSubnetGroups(client, results, Marker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
