import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  ListKeysCommand,
  DescribeKeyCommand,
  KMSClient,
  KeyMetadata,
  ListResourceTagsCommand,
} from '@aws-sdk/client-kms'

import { AwsRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
import { GetAWSKmsKeyDto } from './dto/get-kms-key.dto'
import { ArrayUtils, CloudTagUtils } from '@utils'

@Injectable()
export class AwsKmsKeyService implements CloudApiMethodsInterface<KeyMetadata> {
  private logger = new Logger(AwsKmsKeyService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<KeyMetadata>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let listItem = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const listItemRegion = await this.getAwsResourceByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          listItem = [...listItem, ...listItemRegion]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Kms Keys => ${listItem.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_KMS_KEY} ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Kms Keys orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: listItem,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsResourceByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<KeyMetadata[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new KMSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsKmsKey(client, [])
  }

  private async getAwsKmsKey(
    client: KMSClient,
    results: KeyMetadata[],
    nextToken?: string,
  ): Promise<KeyMetadata[]> {
    const dto = new GetAWSKmsKeyDto(nextToken)
    const command = new ListKeysCommand(dto.toAwsParams())
    try {
      const { Keys, NextMarker } = await client.send(command)
      if (!ArrayUtils.isEmpty(Keys)) {
        for (const key of Keys) {
          const detailCommand = new DescribeKeyCommand({
            KeyId: key.KeyArn,
          })
          const { KeyMetadata: detailItem } = await client.send(detailCommand)

          const listTagCommand = new ListResourceTagsCommand({
            KeyId: key.KeyArn,
          })
          let rs
          try {
            rs = await client.send(listTagCommand)
          } catch (error) {
            this.logger.warn('Get Aws KMS Tag failed ', error)
          }
          let tags = []
          if (rs?.Tags?.length) {
            tags = CloudTagUtils.transformTagKeyTagValue(rs.Tags)
          }

          const itemWithTag = detailItem as any
          itemWithTag.Tags = tags

          results = [...results, itemWithTag]
        }
      }
      if (NextMarker) {
        return await this.getAwsKmsKey(client, results, NextMarker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
