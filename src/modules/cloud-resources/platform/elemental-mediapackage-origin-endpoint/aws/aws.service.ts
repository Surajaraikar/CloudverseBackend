import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  MediaPackageClient,
  ListOriginEndpointsCommand,
  OriginEndpoint,
} from '@aws-sdk/client-mediapackage'

import { AwsMediapackageRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
import { ListAwsMediapackageOriginEndpointDto } from './dto/list-mediapackage-origin-endpoint.dto'

@Injectable()
export class AwsMediapackageOriginEndpointService
  implements CloudApiMethodsInterface<OriginEndpoint>
{
  private logger = new Logger(AwsMediapackageOriginEndpointService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<OriginEndpoint>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudOriginEndpoints = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsMediapackageRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const originEndpoints =
            await this.getAwsMediapackageOriginEndpointByRegion(
              credentials as CipherData,
              region,
            )

          listRegionSyncSuccess.push(region)
          cloudOriginEndpoints = [...cloudOriginEndpoints, ...originEndpoints]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Mediapackage Origin Endpoint => ${cloudOriginEndpoints.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_MEDIAPACKAGE_ORIGIN_ENDPOINT} ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Mediapackage Origin Endpoint orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudOriginEndpoints,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsMediapackageOriginEndpointByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<OriginEndpoint[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new MediaPackageClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsMediapackageOriginEndpoints(client, [])
  }

  private async getAwsMediapackageOriginEndpoints(
    client: MediaPackageClient,
    results: OriginEndpoint[],
    nextToken?: string,
  ): Promise<OriginEndpoint[]> {
    const dto = new ListAwsMediapackageOriginEndpointDto(nextToken)
    const command = new ListOriginEndpointsCommand(dto.toAwsParams())
    try {
      const { OriginEndpoints, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(OriginEndpoints)) {
        results = [...results, ...OriginEndpoints]
      }
      if (NextToken) {
        return await this.getAwsMediapackageOriginEndpoints(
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
