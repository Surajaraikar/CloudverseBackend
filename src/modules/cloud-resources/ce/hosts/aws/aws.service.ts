import { Integration } from '@prisma/client'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { DescribeHostsCommand, EC2Client, Host } from '@aws-sdk/client-ec2'
import { ArrayUtils } from '@utils'
import { AwsRegions } from '@common/constants/region.constant'
import { GetHostsDto } from './dto/get-hosts.dto'
import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeHostService implements CloudApiMethodsInterface<Host> {
  private logger = new Logger(AwsCeHostService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<Host>> {
    const { id, orgId, credentials, name } = integration
    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudHosts = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const hosts = await this.getAwsCeHostsByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          cloudHosts = [...cloudHosts, ...hosts]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(`[${orgId}] Total Current Host => ${cloudHosts.length}`)
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_HOST} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Host orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudHosts,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeHostsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<Host[]> {
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsHosts(client, [])
  }

  private async getAwsHosts(
    client: EC2Client,
    results: Host[],
    nextToken?: string,
  ): Promise<Host[]> {
    const dto = new GetHostsDto(nextToken, [])
    const command = new DescribeHostsCommand(dto.toAwsParams())
    try {
      const { Hosts, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(Hosts)) {
        Hosts.forEach((networkInterface) => {
          results = [...results, networkInterface]
        })
      }
      if (NextToken) {
        return await this.getAwsHosts(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
