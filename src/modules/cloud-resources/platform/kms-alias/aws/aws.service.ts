import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  ListAliasesCommand,
  KMSClient,
  AliasListEntry,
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
import { GetAWSKmsAliasDto } from './dto/get-kms-alias.dto'
import { ArrayUtils } from '@utils'

@Injectable()
export class AwsKmsAliasService
  implements CloudApiMethodsInterface<AliasListEntry>
{
  private logger = new Logger(AwsKmsAliasService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<AliasListEntry>> {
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
          `[${orgId}] Total Current Kms Alias => ${listItem.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_KMS_ALIAS} ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Kms Alias orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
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
  ): Promise<AliasListEntry[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new KMSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsKmsAlias(client, [])
  }

  private async getAwsKmsAlias(
    client: KMSClient,
    results: AliasListEntry[],
    nextToken?: string,
  ): Promise<AliasListEntry[]> {
    const dto = new GetAWSKmsAliasDto(nextToken)
    const command = new ListAliasesCommand(dto.toAwsParams())
    try {
      const { Aliases, NextMarker } = await client.send(command)
      if (!ArrayUtils.isEmpty(Aliases)) {
        for (const alias of Aliases) {
          const aliasWithTag = alias as any
          aliasWithTag.Tags = []
          results = [...results, aliasWithTag]
        }
      }
      if (NextMarker) {
        return await this.getAwsKmsAlias(client, results, NextMarker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
