import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  DBSecurityGroup,
  DescribeDBSecurityGroupsCommand,
  ListTagsForResourceCommand,
  RDSClient,
} from '@aws-sdk/client-rds'
import { Integration } from '@prisma/client'

import { AwsRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import { GetRdsDBSecurityGroupDto } from './dto/get-rds-security-group.dto'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsRdsDBSecurityGroupService
  implements CloudApiMethodsInterface<DBSecurityGroup>
{
  private logger = new Logger(AwsRdsDBSecurityGroupService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<DBSecurityGroup>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let DBSecurityGroups = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const rdsDBSecurityGroups =
            await this.getAwsRdsDBSecurityGroupsByRegion(
              credentials as CipherData,
              region,
            )
          rdsDBSecurityGroups.forEach((item: any) => {
            item.regionId = region
          })
          listRegionSyncSuccess.push(region)
          DBSecurityGroups = [...DBSecurityGroups, ...rdsDBSecurityGroups]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current RDS Db Security Group => ${DBSecurityGroups.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_RDS_DB_SECURITY_GROUP} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync RDS Db Security Group orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: DBSecurityGroups,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsRdsDBSecurityGroupsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<DBSecurityGroup[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new RDSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsRdsDBSecurityGroups(client, [])
  }

  private async getAwsRdsDBSecurityGroups(
    client: RDSClient,
    results: DBSecurityGroup[],
    marker?: string,
  ): Promise<DBSecurityGroup[]> {
    const dto = new GetRdsDBSecurityGroupDto(marker)
    const command = new DescribeDBSecurityGroupsCommand(dto.toAwsParams())
    try {
      const { DBSecurityGroups, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(DBSecurityGroups)) {
        for (const dbSecurityGroup of DBSecurityGroups) {
          const listTagCommand = new ListTagsForResourceCommand({
            ResourceName: dbSecurityGroup.DBSecurityGroupArn,
          })
          let rs
          try {
            rs = await client.send(listTagCommand)
          } catch (error) {
            this.logger.warn('Get Aws Rds DB Security Group Tag failed ', error)
          }
          const dbSecurityGroupWithTag = dbSecurityGroup as any
          dbSecurityGroupWithTag.TagList = rs?.TagList || []

          results = [...results, dbSecurityGroupWithTag]
        }
      }
      if (Marker) {
        return await this.getAwsRdsDBSecurityGroups(client, results, Marker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
