import { DescribeVpcsCommand, EC2Client, Vpc } from '@aws-sdk/client-ec2'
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
import { SecurityService } from '../../../../security/security.service'
import { GetVpcsDto } from './dto/get-vpcs.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeNetworkService implements CloudApiMethodsInterface<Vpc> {
  private logger = new Logger(AwsCeNetworkService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<Vpc>> {
    const { credentials, orgId, id, name } = integration
    let cloudVpcs = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const vpcs = await this.getAwsCeVpcsByRegion(
            credentials as CipherData,
            region,
          )
          vpcs.forEach((item: any) => {
            item.regionId = region
          })

          listRegionSyncSuccess.push(region)
          cloudVpcs = [...cloudVpcs, ...vpcs]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(`[${orgId}] Total Current Vpc => ${cloudVpcs.length}`)
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAILED_TO_SYNC_INTEGRATION_ID}${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Vpc orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudVpcs,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeVpcsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<Vpc[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })

    return await this.recursivelyGetAwsCeVpcs(client, [])
  }

  /**
   *
   * @param client
   * @param nextToken
   * @param results
   */
  private async recursivelyGetAwsCeVpcs(
    client: EC2Client,
    results: Vpc[],
    nextToken?: string,
  ): Promise<Vpc[]> {
    const dto = new GetVpcsDto(nextToken)
    const command = new DescribeVpcsCommand(dto.toAwsParams())
    try {
      const { Vpcs: vpcs, NextToken } = await client.send(command)
      results = [...results, ...vpcs]
      if (NextToken) {
        return await this.recursivelyGetAwsCeVpcs(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
