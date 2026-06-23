import { Injectable, Logger } from '@nestjs/common'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudProvider,
  Integration,
  JobStatus,
  ResourceDataState,
} from '@prisma/client'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import {
  LightsailClient,
  GetDistributionsCommand,
  GetDistributionsRequest,
  LightsailDistribution,
} from '@aws-sdk/client-lightsail'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@Injectable()
export class LightsailDistributionService implements CloudResourceInterface {
  private logger = new Logger(LightsailDistributionService.name)

  constructor(
    private readonly clientAccountService: ClientAccountService,
    private readonly securityService: SecurityService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCustomInterface> {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        // List Lightsail Distribution from AWS (raw data)
        const response = await this.listDistribution(integration, jobInfoId)

        // Return the result to save to DB
        return {
          cloudData: response.cloudData,
          regions: response.regions,
          syncStatus: response.syncStatus,
        }
      }
      default:
        this.logger.debug(`Job ${jobInfoId} not implement in ${provider}`)
        return {
          cloudData: [],
          syncStatus: JobStatus.ERROR,
        }
    }
  }

  async listDistribution(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching LightSail Distributions with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    // Domain and distribution APIs are only available in the N. Virginia (us-east-1) Amazon Web Services Region.
    // Please set your Amazon Web Services Region configuration to us-east-1 to create, view, or edit these resources
    const DEFAULT_REGION = AwsRegionsEnum.VIRGINIA

    try {
      const lightsailClient = new LightsailClient({
        region: DEFAULT_REGION,
        credentials: decryptedCredentials,
      })
      const distributions = await this.listDistributionFromAWS(lightsailClient)

      for (const distribution of distributions) {
        const { arn, name } = distribution
        distribution['region'] = DEFAULT_REGION
        distribution['Tags'] = await this.clientAccountService.listTagsByArn(
          integration,
          arn,
          DEFAULT_REGION,
        )

        // We will use Tags for tagging, so we will remove the tags in the object so that the data is consistent
        if (Object.prototype.hasOwnProperty.call(distribution, 'tags')) {
          delete distribution.tags
        }

        const data = {
          cloudId: arn,
          name,
          resourceState: ResourceDataState.UNKNOWN,
          regionId: DEFAULT_REGION,
          jobInfoId,
          variant: distribution,
        }
        cloudData.push(data)
      }

      listRegionSyncSuccess.push(DEFAULT_REGION)
    } catch (error) {
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching LightSail Distributions with name ${name} and id ${id} in region ${DEFAULT_REGION}`,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching LightSail Distributions with name ${name} and id ${id}, error messages: ${errorMessages.join(
          ', ',
        )}`,
      )
    }

    return {
      cloudData,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async listDistributionFromAWS(
    lightsailClient: LightsailClient,
  ): Promise<Array<LightsailDistribution>> {
    const distributions: Array<LightsailDistribution> = []
    let nextPageToken: string | undefined = undefined

    do {
      const params: GetDistributionsRequest = {
        pageToken: nextPageToken,
      }

      const command = new GetDistributionsCommand(params)
      const response = await lightsailClient.send(command)

      const { nextPageToken: NextPageToken, distributions: listDistribution } =
        response
      nextPageToken = NextPageToken

      distributions.push(...listDistribution)
    } while (nextPageToken)
    return distributions
  }
}
