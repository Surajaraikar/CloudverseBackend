import { Injectable, Logger } from '@nestjs/common'
import {
  ChannelSummary,
  MediaLiveClient,
  ListChannelsCommand,
} from '@aws-sdk/client-medialive'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { Integration, JobStatus } from '@prisma/client'
import { SecurityService } from '@modules/security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { AwsMediaLiveRegions } from '@common/constants/region.constant'

export type AwsPlatformElementalMediaLiveChannelInterface = ChannelSummary

@Injectable()
export class AwsElementalMediaLiveChannelService
  implements
    CloudApiMethodsInterface<AwsPlatformElementalMediaLiveChannelInterface>
{
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<
    CloudDataResponseInterface<AwsPlatformElementalMediaLiveChannelInterface>
  > {
    const { credentials, orgId, id, name } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const data = []
    let syncStatus: JobStatus = JobStatus.SUCCESS
    const errorMessages = []
    const listRegionsSyncSuccess: string[] = []

    for (const region of AwsMediaLiveRegions) {
      this.logger.log(`[${orgId}] Region ID => ${region}`)
      try {
        const result = await this.getChannelsByRegion(
          region,
          decryptedCredentials,
        )
        listRegionsSyncSuccess.push(region)
        data.push(...result)
        this.logger.log
      } catch (e) {
        errorMessages.push({
          [region]: e.message,
        })
        this.logger.warn(
          `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
        )
      }
    }
    this.logger.log(
      `[${orgId}] Total Current Elemental MediaLive Channels => ${data.length}`,
    )
    if (listRegionsSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Elemental MediaLive Channels orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      syncStatus,
      cloudData: data,
      regions: listRegionsSyncSuccess,
    }
  }

  private async getChannelsByRegion(
    region: string = 'us-east-1',
    credentials: CipherData,
  ): Promise<AwsPlatformElementalMediaLiveChannelInterface[]> {
    const client = new MediaLiveClient({
      region,
      credentials: credentials as any,
    })
    // ? Handle pagination
    const data: AwsPlatformElementalMediaLiveChannelInterface[] = []
    let nextToken: string | undefined

    do {
      const cmd = new ListChannelsCommand({
        NextToken: nextToken,
      })
      const { Channels, NextToken } = await client.send(cmd)
      nextToken = NextToken
      data.push(...Channels)
    } while (nextToken)

    return data
  }

  private logger = new Logger(AwsElementalMediaLiveChannelService.name)
}
