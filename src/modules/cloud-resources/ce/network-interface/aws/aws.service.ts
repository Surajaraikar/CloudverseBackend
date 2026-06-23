import { Integration } from '@prisma/client'
import {
  InternalServerErrorException,
  Logger,
  Injectable,
} from '@nestjs/common'
import {
  DescribeNetworkInterfacesCommand,
  EC2Client,
  NetworkInterface,
} from '@aws-sdk/client-ec2'
import { AwsRegions } from '@common/constants/region.constant'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { AwsCredentialsInterface } from '@common/interfaces/aws-credentials.interface'
import { GetNetworkInterfacesDto } from './dto/get-network-interfaces.dto'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { SecurityService } from '../../../../security/security.service'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeNetworkInterfaceService
  implements CloudApiMethodsInterface<NetworkInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  private readonly logger = new Logger(AwsCeNetworkInterfaceService.name)

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<NetworkInterface>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudNetworkInterfaces = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const snapshots = await this.getAwsCeNetworkInterfacesByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          cloudNetworkInterfaces = [...cloudNetworkInterfaces, ...snapshots]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Network Interface => ${cloudNetworkInterfaces.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_NETWORK_INTERFACE} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Network Interface orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudNetworkInterfaces,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeNetworkInterfacesByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<NetworkInterface[]> {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials as CipherData,
    )) as AwsCredentialsInterface
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsNetworkInterfaces(client, [])
  }

  private async getAwsNetworkInterfaces(
    client: EC2Client,
    results: NetworkInterface[],
    nextToken?: string,
  ): Promise<NetworkInterface[]> {
    const dto = new GetNetworkInterfacesDto(nextToken, [])
    const command = new DescribeNetworkInterfacesCommand(dto.toAwsParams())
    try {
      const { NetworkInterfaces, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(NetworkInterfaces)) {
        NetworkInterfaces.forEach((networkInterface) => {
          results = [...results, networkInterface]
        })
      }
      if (NextToken) {
        return await this.getAwsNetworkInterfaces(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
