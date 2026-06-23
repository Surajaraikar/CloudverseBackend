import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  MediaPackageVodClient,
  ListPackagingConfigurationsCommand,
  PackagingConfiguration,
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
import { ListAwsMediapackagePackagingConfigurationDto } from './dto/list-mediapackage-packaging-configuration.dto'

@Injectable()
export class AwsMediapackagePackagingConfigurationService
  implements CloudApiMethodsInterface<PackagingConfiguration>
{
  private logger = new Logger(AwsMediapackagePackagingConfigurationService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<PackagingConfiguration>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudPackagingConfigurations = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const packagingConfigurations =
            await this.getAwsMediapackagePackagingConfigurationByRegion(
              credentials as CipherData,
              region,
            )

          listRegionSyncSuccess.push(region)
          cloudPackagingConfigurations = [
            ...cloudPackagingConfigurations,
            ...packagingConfigurations,
          ]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Mediapackage Packaging Configuration => ${cloudPackagingConfigurations.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_MEDIAPACKAGE_PACKAGING_CONFIGURATION}${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Mediapackage Packaging Configuration orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudPackagingConfigurations,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsMediapackagePackagingConfigurationByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<PackagingConfiguration[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new MediaPackageVodClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsMediapackagePackagingConfigurations(client, [])
  }

  private async getAwsMediapackagePackagingConfigurations(
    client: MediaPackageVodClient,
    results: PackagingConfiguration[],
    nextToken?: string,
  ): Promise<PackagingConfiguration[]> {
    const dto = new ListAwsMediapackagePackagingConfigurationDto(nextToken)
    const command = new ListPackagingConfigurationsCommand(dto.toAwsParams())
    try {
      const { PackagingConfigurations, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(PackagingConfigurations)) {
        results = [...results, ...PackagingConfigurations]
      }
      if (NextToken) {
        return await this.getAwsMediapackagePackagingConfigurations(
          client,
          results,
          NextToken,
        )
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
