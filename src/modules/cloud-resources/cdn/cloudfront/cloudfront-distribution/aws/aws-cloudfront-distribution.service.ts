import { Injectable, Logger } from '@nestjs/common'
import {
  CloudFrontClient,
  DistributionSummary,
  ListDistributionsCommand,
  ListTagsForResourceCommand,
} from '@aws-sdk/client-cloudfront'
import { Integration, JobStatus } from '@prisma/client'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { SecurityService } from '@modules/security/security.service'
import { AwsRegions } from '@common/constants/region.constant'

export type AwsCloudFrontDistributionSummaryInterface = DistributionSummary

@Injectable()
export class AwsCloudFrontDistributionService
  implements
    CloudApiMethodsInterface<AwsCloudFrontDistributionSummaryInterface>
{
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<
    CloudDataResponseInterface<AwsCloudFrontDistributionSummaryInterface>
  > {
    const { credentials, orgId, name } = integration
    const cfDistributions: AwsCloudFrontDistributionSummaryInterface[] = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    this.logger.debug(`[${orgId}] Sync started`)
    try {
      const listDistributions = await this.getAwsCloudFrontDistributionByRegion(
        credentials as CipherData,
      )
      cfDistributions.push(...listDistributions)
    } catch (e) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync CloudFront Streaming Distribution - orgId - ${orgId} - ${name}: error ${e.message}`,
      )
    }

    return {
      syncStatus,
      cloudData: cfDistributions,
    }
  }

  private async getAwsCloudFrontDistributionByRegion(
    credentials: CipherData,
  ): Promise<AwsCloudFrontDistributionSummaryInterface[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const client = new CloudFrontClient({
      region: AwsRegions[0],
      credentials: decryptedCredentials,
    })
    // ? Handle Pagination
    const data: AwsCloudFrontDistributionSummaryInterface[] = []
    let nextMarker: string | undefined
    do {
      const command = new ListDistributionsCommand({
        Marker: nextMarker,
      })
      const { DistributionList } = await client.send(command)
      if (DistributionList.Items?.length) {
        const distributions = DistributionList.Items

        let results = []
        for (const distribution of distributions) {
          const listTagCommand = new ListTagsForResourceCommand({
            Resource: distribution.ARN,
          })
          let rs
          try {
            rs = await client.send(listTagCommand)
          } catch (error) {
            this.logger.warn(
              'Get Aws CloudFront Distribution Tag failed ',
              error,
            )
          }

          const distributionWithTag = distribution as any
          distributionWithTag.Tags = rs?.Tags?.Items || []

          results = [...results, distributionWithTag]
        }
        data.push(...results)
      }
      nextMarker = DistributionList.NextMarker
    } while (nextMarker)

    return data
  }

  private logger = new Logger(AwsCloudFrontDistributionService.name)
}
