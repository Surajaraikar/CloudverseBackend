import { DescribeSubnetsCommand, EC2Client, Subnet } from '@aws-sdk/client-ec2'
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
import { GetSubnetsDto } from './dto/get-subnets.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeSubnetService implements CloudApiMethodsInterface<Subnet> {
  private logger = new Logger(AwsCeSubnetService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<Subnet>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudSubnets = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const subnets = await this.getAwsCeSubnetsByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          cloudSubnets = [...cloudSubnets, ...subnets]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Subnet => ${cloudSubnets.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_SUBNET} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Subnet orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudSubnets,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeSubnetsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<Subnet[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsSubnets(client, [])
  }

  private async getAwsSubnets(
    client: EC2Client,
    results: Subnet[],
    nextToken?: string,
  ): Promise<Subnet[]> {
    const dto = new GetSubnetsDto(nextToken, [])
    const command = new DescribeSubnetsCommand(dto.toAwsParams())
    try {
      const { Subnets, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(Subnets)) {
        Subnets.forEach((networkInterface) => {
          results = [...results, networkInterface]
        })
      }
      if (NextToken) {
        return await this.getAwsSubnets(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
