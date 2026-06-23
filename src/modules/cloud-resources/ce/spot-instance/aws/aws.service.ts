import { Integration } from '@prisma/client'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  DescribeSpotInstanceRequestsCommand,
  EC2Client,
  SpotInstanceRequest,
} from '@aws-sdk/client-ec2'
import { ArrayUtils } from '@utils'
import { AwsRegions } from '@common/constants/region.constant'
import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { GetSpotInstanceRequestsDto } from './dto/get-spot-instance-request.dto'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeSpotInstanceRequestService
  implements CloudApiMethodsInterface<SpotInstanceRequest>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AwsCeSpotInstanceRequestService.name)

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<SpotInstanceRequest>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudSpotInstances = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const spotInstances = await this.getAwsCeSpotInstancesByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          cloudSpotInstances = [...cloudSpotInstances, ...spotInstances]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Spot Instances => ${cloudSpotInstances.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_RESERVED_INSTANCE} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Spot Instances orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudSpotInstances,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeSpotInstancesByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<SpotInstanceRequest[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsSpotInstances(client, [])
  }

  private async getAwsSpotInstances(
    client: EC2Client,
    results: SpotInstanceRequest[],
    nextToken?: string,
  ): Promise<SpotInstanceRequest[]> {
    const dto = new GetSpotInstanceRequestsDto(nextToken, [])
    const command = new DescribeSpotInstanceRequestsCommand(dto.toAwsParams())
    try {
      const { SpotInstanceRequests, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(SpotInstanceRequests)) {
        SpotInstanceRequests.forEach((spotInstance) => {
          results = [...results, spotInstance]
        })
      }
      if (NextToken) {
        return await this.getAwsSpotInstances(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
