import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  MediaPackageVodClient,
  ListAssetsCommand,
  AssetShallow,
} from '@aws-sdk/client-mediapackage-vod'

import { AwsRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
import { ListAwsMediapackageAssetDto } from './dto/list-mediapackage-asset.dto'

@Injectable()
export class AwsMediapackageAssetService
  implements CloudApiMethodsInterface<AssetShallow>
{
  private logger = new Logger(AwsMediapackageAssetService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<AssetShallow>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudAssets = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const assets = await this.getAwsMediapackageAssetByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          cloudAssets = [...cloudAssets, ...assets]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Mediapackage Asset => ${cloudAssets.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_MEDIAPACKAGE_ASSET}${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Mediapackage Asset orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudAssets,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsMediapackageAssetByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<AssetShallow[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new MediaPackageVodClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsMediapackageAssets(client, [])
  }

  private async getAwsMediapackageAssets(
    client: MediaPackageVodClient,
    results: AssetShallow[],
    nextToken?: string,
  ): Promise<AssetShallow[]> {
    const dto = new ListAwsMediapackageAssetDto(nextToken)
    const command = new ListAssetsCommand(dto.toAwsParams())
    try {
      const { Assets, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(Assets)) {
        results = [...results, ...Assets]
      }
      if (NextToken) {
        return await this.getAwsMediapackageAssets(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
