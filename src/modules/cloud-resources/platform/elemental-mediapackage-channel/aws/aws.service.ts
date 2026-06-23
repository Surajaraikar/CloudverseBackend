import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  MediaPackageClient,
  ListChannelsCommand,
  Channel,
} from '@aws-sdk/client-mediapackage'

import { AwsMediapackageRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
import { GetAwsMediapackageChannelDto } from './dto/get-mediapackage-channel.dto'

@Injectable()
export class AwsMediapackageChannelService
  implements CloudApiMethodsInterface<Channel>
{
  private logger = new Logger(AwsMediapackageChannelService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<Channel>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudChannels = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsMediapackageRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const channels = await this.getAwsMediapackageChanelByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          cloudChannels = [...cloudChannels, ...channels]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Mediapackage Channel => ${cloudChannels.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_MEDIAPACKAGE_CHANNEL}${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Mediapackage Channel orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudChannels,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsMediapackageChanelByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<Channel[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new MediaPackageClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsMediapackageChannels(client, [])
  }

  private async getAwsMediapackageChannels(
    client: MediaPackageClient,
    results: Channel[],
    nextToken?: string,
  ): Promise<Channel[]> {
    const dto = new GetAwsMediapackageChannelDto(nextToken)
    const command = new ListChannelsCommand(dto.toAwsParams())
    try {
      const { Channels, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(Channels)) {
        results = [...results, ...Channels]
      }
      if (NextToken) {
        return await this.getAwsMediapackageChannels(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
