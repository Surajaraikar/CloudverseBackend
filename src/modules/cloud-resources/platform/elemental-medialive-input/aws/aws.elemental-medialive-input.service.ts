import { Injectable, Logger } from '@nestjs/common'
import {
  Input,
  MediaLiveClient,
  ListInputsCommand,
} from '@aws-sdk/client-medialive'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { Integration, JobStatus } from '@prisma/client'
import { CipherData } from '@common/types/cipher-credentials'
import { AwsMediaLiveRegions } from '@common/constants/region.constant'
import { SecurityService } from '@modules/security/security.service'

export type AwsPlatformElementalMediaLiveInputInterface = Input

@Injectable()
export class AwsElementalMediaLiveInputService
  implements
    CloudApiMethodsInterface<AwsPlatformElementalMediaLiveInputInterface>
{
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<
    CloudDataResponseInterface<AwsPlatformElementalMediaLiveInputInterface>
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
        const result = await this.getInputsByRegion(
          region,
          decryptedCredentials,
        )
        listRegionsSyncSuccess.push(region)
        data.push(...result)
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
      `[${orgId}] Total Current Elemental MediaLive Inputs => ${data.length}`,
    )
    if (listRegionsSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Elemental MediaLive Inputs orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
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

  private async getInputsByRegion(
    region: string = 'us-east-1',
    credentials: CipherData,
  ): Promise<AwsPlatformElementalMediaLiveInputInterface[]> {
    const client = new MediaLiveClient({
      region,
      credentials: credentials as any,
    })
    // ? Handle pagination
    const data: AwsPlatformElementalMediaLiveInputInterface[] = []
    let nextToken: string | undefined

    do {
      const cmd = new ListInputsCommand({
        NextToken: nextToken,
      })
      const { Inputs, NextToken } = await client.send(cmd)
      nextToken = NextToken
      data.push(...Inputs)
    } while (nextToken)

    return data
  }

  private logger = new Logger(AwsElementalMediaLiveInputService.name)
}
