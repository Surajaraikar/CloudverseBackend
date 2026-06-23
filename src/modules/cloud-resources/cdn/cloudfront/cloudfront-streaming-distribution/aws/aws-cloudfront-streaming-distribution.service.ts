import { Injectable, Logger } from '@nestjs/common'
import {
  CloudFrontClient,
  StreamingDistributionSummary,
  ListStreamingDistributionsCommand,
} from '@aws-sdk/client-cloudfront'
import { Integration, JobStatus } from '@prisma/client'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { SecurityService } from '@modules/security/security.service'
import { AwsRegions } from '@common/constants/region.constant'

export type AwsCloudFrontStreamingDistributionSummaryInterface =
  StreamingDistributionSummary

@Injectable()
export class AwsCloudFrontStreamingDistributionService
  implements
    CloudApiMethodsInterface<AwsCloudFrontStreamingDistributionSummaryInterface>
{
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<
    CloudDataResponseInterface<AwsCloudFrontStreamingDistributionSummaryInterface>
  > {
    const { credentials, orgId, name } = integration
    const cfDistributions: AwsCloudFrontStreamingDistributionSummaryInterface[] =
      []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    this.logger.debug(`[${orgId}] Sync started`)
    try {
      const listDistributions =
        await this.getAwsCloudFrontStreamingDistributionByRegion(
          credentials as CipherData,
        )
      cfDistributions.push(...listDistributions)
    } catch (e) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync CloudFront Distribution - orgId - ${orgId} - ${name}: error ${e.message}`,
      )
    }

    return {
      syncStatus,
      cloudData: cfDistributions,
    }
  }

  private async getAwsCloudFrontStreamingDistributionByRegion(
    credentials: CipherData,
  ): Promise<AwsCloudFrontStreamingDistributionSummaryInterface[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const client = new CloudFrontClient({
      region: AwsRegions[0],
      credentials: decryptedCredentials,
    })
    // Handle pagination
    const data: AwsCloudFrontStreamingDistributionSummaryInterface[] = []
    let nextMarker: string | undefined
    do {
      const command = new ListStreamingDistributionsCommand({
        Marker: nextMarker,
      })
      const { StreamingDistributionList } = await client.send(command)
      if (StreamingDistributionList.Items?.length) {
        data.push(...StreamingDistributionList.Items)
      }
      nextMarker = StreamingDistributionList.NextMarker
    } while (nextMarker)

    return data
  }

  private logger = new Logger(AwsCloudFrontStreamingDistributionService.name)
}
