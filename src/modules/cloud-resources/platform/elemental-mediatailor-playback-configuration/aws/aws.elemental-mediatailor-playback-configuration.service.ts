import { Injectable, Logger } from '@nestjs/common'
import {
  MediaTailorClient,
  PlaybackConfiguration,
  ListPlaybackConfigurationsCommand,
} from '@aws-sdk/client-mediatailor'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { Integration, JobStatus } from '@prisma/client'
import { CipherData } from '@common/types/cipher-credentials'
import { AwsMediaTailorRegions } from '@common/constants/region.constant'
import { SecurityService } from '@modules/security/security.service'

export interface AwsPlatformElementalMediaTailorPlaybackConfigurationInterface
  extends PlaybackConfiguration {
  regionId?: string
}

@Injectable()
export class AwsPlatformElementalMediaTailorPlaybackConfigurationService
  implements
    CloudApiMethodsInterface<AwsPlatformElementalMediaTailorPlaybackConfigurationInterface>
{
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<
    CloudDataResponseInterface<AwsPlatformElementalMediaTailorPlaybackConfigurationInterface>
  > {
    const { credentials, orgId, id, name } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const data = []
    let syncStatus: JobStatus = JobStatus.SUCCESS
    const errorMessages = []
    const listRegionsSyncSuccess: string[] = []

    for (const region of AwsMediaTailorRegions) {
      this.logger.log(`[${orgId}] Region ID => ${region}`)
      try {
        const result = await this.listConfigurationsByRegion(
          region,
          decryptedCredentials,
        )
        listRegionsSyncSuccess.push(region)
        data.push(
          ...result.map((item) => ({
            ...item,
            regionId: region,
          })),
        )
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
      `[${orgId}] Total Current Elemental MediaTailor Playback Configuration => ${data.length}`,
    )
    if (listRegionsSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Elemental MediaTailor Playback Configuration orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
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

  private async listConfigurationsByRegion(
    region: string = 'us-east-1',
    credentials: CipherData,
  ): Promise<AwsPlatformElementalMediaTailorPlaybackConfigurationInterface[]> {
    const client = new MediaTailorClient({
      region,
      credentials: credentials as any,
    })
    // ? Handle pagination
    const data: AwsPlatformElementalMediaTailorPlaybackConfigurationInterface[] =
      []
    let nextToken: string | undefined

    do {
      const cmd = new ListPlaybackConfigurationsCommand({
        NextToken: nextToken,
      })
      const { Items, NextToken } = await client.send(cmd)
      nextToken = NextToken
      data.push(...Items)
    } while (nextToken)

    return data
  }

  private logger = new Logger(
    AwsPlatformElementalMediaTailorPlaybackConfigurationService.name,
  )
}
