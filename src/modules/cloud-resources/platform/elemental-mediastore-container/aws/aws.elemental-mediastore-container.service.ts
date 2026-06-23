import { Injectable, Logger } from '@nestjs/common'
import {
  Container,
  MediaStoreClient,
  ListContainersCommand,
  ListTagsForResourceCommand,
} from '@aws-sdk/client-mediastore'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { Integration, JobStatus } from '@prisma/client'
import { CipherData } from '@common/types/cipher-credentials'
import { AwsMediaStoreRegions } from '@common/constants/region.constant'
import { SecurityService } from '@modules/security/security.service'

export interface AwsPlatformElementalMediaStoreContainerInterface
  extends Container {
  regionId?: string
}

@Injectable()
export class AwsPlatformElementalMediaStoreContainerService
  implements
    CloudApiMethodsInterface<AwsPlatformElementalMediaStoreContainerInterface>
{
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<
    CloudDataResponseInterface<AwsPlatformElementalMediaStoreContainerInterface>
  > {
    const { credentials, orgId, id, name } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const data = []
    let syncStatus: JobStatus = JobStatus.SUCCESS
    const errorMessages = []
    const listRegionsSyncSuccess: string[] = []

    for (const region of AwsMediaStoreRegions) {
      this.logger.log(`[${orgId}] Region ID => ${region}`)
      try {
        const result = await this.listContainersByRegion(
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
      `[${orgId}] Total Current Elemental MediaStore Container => ${data.length}`,
    )
    if (listRegionsSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Elemental MediaStore Container orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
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

  private async listContainersByRegion(
    region: string = 'us-east-1',
    credentials: CipherData,
  ): Promise<AwsPlatformElementalMediaStoreContainerInterface[]> {
    const client = new MediaStoreClient({
      region,
      credentials: credentials as any,
    })
    // ? Handle pagination
    const data: AwsPlatformElementalMediaStoreContainerInterface[] = []
    let nextToken: string | undefined

    do {
      const cmd = new ListContainersCommand({
        NextToken: nextToken,
      })
      const { Containers, NextToken } = await client.send(cmd)
      let results = []
      for (const container of Containers) {
        const listTagCommand = new ListTagsForResourceCommand({
          Resource: container.ARN,
        })
        let rs
        try {
          rs = await client.send(listTagCommand)
        } catch (error) {
          this.logger.warn('Get Aws MediaStore Container Tag failed ', error)
        }
        const containerWithTag = container as any
        containerWithTag.Tags = rs?.Tags || []

        results = [...results, containerWithTag]
      }
      nextToken = NextToken
      data.push(...results)
    } while (nextToken)

    return data
  }

  private logger = new Logger(
    AwsPlatformElementalMediaStoreContainerService.name,
  )
}
