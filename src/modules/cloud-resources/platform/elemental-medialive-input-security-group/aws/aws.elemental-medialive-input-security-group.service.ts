import { Injectable, Logger } from '@nestjs/common'
import {
  MediaLiveClient,
  InputSecurityGroup,
  ListInputSecurityGroupsCommand,
} from '@aws-sdk/client-medialive'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { Integration, JobStatus } from '@prisma/client'
import { CipherData } from '@common/types/cipher-credentials'
import { AwsMediaLiveRegions } from '@common/constants/region.constant'
import { SecurityService } from '@modules/security/security.service'

export type AwsPlatformElementalMediaLiveInputSecurityGroupInterface =
  InputSecurityGroup

@Injectable()
export class AwsElementalMediaLiveInputSecurityGroupService
  implements
    CloudApiMethodsInterface<AwsPlatformElementalMediaLiveInputSecurityGroupInterface>
{
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<
    CloudDataResponseInterface<AwsPlatformElementalMediaLiveInputSecurityGroupInterface>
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
        const result = await this.getInputSecurityGroupByRegion(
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
      `[${orgId}] Total Current Elemental MediaLive Input Security Group => ${data.length}`,
    )
    if (listRegionsSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Elemental MediaLive Input Security Group orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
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

  private async getInputSecurityGroupByRegion(
    region: string = 'us-east-1',
    credentials: CipherData,
  ): Promise<AwsPlatformElementalMediaLiveInputSecurityGroupInterface[]> {
    const client = new MediaLiveClient({
      region,
      credentials: credentials as any,
    })
    // ? Handle pagination
    const data: AwsPlatformElementalMediaLiveInputSecurityGroupInterface[] = []
    let nextToken: string | undefined

    do {
      const cmd = new ListInputSecurityGroupsCommand({
        NextToken: nextToken,
      })
      const { InputSecurityGroups, NextToken } = await client.send(cmd)
      nextToken = NextToken
      data.push(...InputSecurityGroups)
    } while (nextToken)

    return data
  }

  private logger = new Logger(
    AwsElementalMediaLiveInputSecurityGroupService.name,
  )
}
