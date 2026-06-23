import {
  Logger,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  PackagingGroup,
  MediaPackageVodClient,
  ListPackagingGroupsCommand,
} from '@aws-sdk/client-mediapackage-vod'

import { ArrayUtils } from '@utils'
import { CipherData } from '@common/types/cipher-credentials'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { AwsMediaPackageVodRegions } from '@common/constants/region.constant'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
import { GetAwsMediaPackagePackagingGroupDto } from './dto/get-mediapackage-packaging-group.dto'

export interface AwsElementalMediaPackagePackagingGroupInterface
  extends PackagingGroup {
  regionId?: string
}

@Injectable()
export class AwsElementalMediaPackagePackagingGroupService
  implements
    CloudApiMethodsInterface<AwsElementalMediaPackagePackagingGroupInterface>
{
  private logger = new Logger(
    AwsElementalMediaPackagePackagingGroupService.name,
  )
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<
    CloudDataResponseInterface<AwsElementalMediaPackagePackagingGroupInterface>
  > {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudChannels = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsMediaPackageVodRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const packagingConfigurations =
            await this.listPackagingGroupsByRegion(
              credentials as CipherData,
              region,
            )

          listRegionSyncSuccess.push(region)
          cloudChannels = [...cloudChannels, ...packagingConfigurations]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current MediaPackage Packaging Group => ${cloudChannels.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_MEDIAPACKAGE_PACKAGING_GROUP}${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync MediaPackage Packaging Group orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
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

  private async listPackagingGroupsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<AwsElementalMediaPackagePackagingGroupInterface[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new MediaPackageVodClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.listPackagingGroups(client, [])
  }

  private async listPackagingGroups(
    client: MediaPackageVodClient,
    results: AwsElementalMediaPackagePackagingGroupInterface[],
    nextToken?: string,
  ): Promise<AwsElementalMediaPackagePackagingGroupInterface[]> {
    const dto = new GetAwsMediaPackagePackagingGroupDto(nextToken)
    const command = new ListPackagingGroupsCommand(dto.toAwsParams())
    try {
      const { PackagingGroups, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(PackagingGroups)) {
        results = [...results, ...PackagingGroups]
      }
      if (NextToken) {
        return await this.listPackagingGroups(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
