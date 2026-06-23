import { Integration } from '@prisma/client'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  DescribeSecurityGroupsCommand,
  EC2Client,
  SecurityGroup,
} from '@aws-sdk/client-ec2'
import { AwsRegions } from '@common/constants/region.constant'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { GetSecurityGroupsDto } from './dto/get-security-group.dto'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeSecurityGroupService
  implements CloudApiMethodsInterface<SecurityGroup>
{
  constructor(private readonly securityService: SecurityService) {}
  private readonly logger = new Logger(AwsCeSecurityGroupService.name)

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<SecurityGroup>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudSecurityGroups = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const securityGroups = await this.getAwsCeSecurityGroupsByRegion(
            credentials as CipherData,
            region,
          )

          securityGroups.forEach((item: any) => {
            item.regionId = region
          })
          listRegionSyncSuccess.push(region)
          cloudSecurityGroups = [...cloudSecurityGroups, ...securityGroups]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Security Group => ${cloudSecurityGroups.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_SECURITY_GROUP} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Security Group orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudSecurityGroups,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeSecurityGroupsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<SecurityGroup[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsSecurityGroups(client, [])
  }

  private async getAwsSecurityGroups(
    client: EC2Client,
    results: SecurityGroup[],
    nextToken?: string,
  ): Promise<SecurityGroup[]> {
    const dto = new GetSecurityGroupsDto(nextToken, [], [])
    const command = new DescribeSecurityGroupsCommand(dto.toAwsParams())
    try {
      const { SecurityGroups, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(SecurityGroups)) {
        SecurityGroups.forEach((securityGroup) => {
          results = [...results, securityGroup]
        })
      }
      if (NextToken) {
        return await this.getAwsSecurityGroups(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
