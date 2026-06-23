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
  IAMClient,
  ListOpenIDConnectProvidersCommand,
  OpenIDConnectProviderListEntry,
  GetOpenIDConnectProviderCommand,
  GetOpenIDConnectProviderRequest,
  GetOpenIDConnectProviderResponse,
} from '@aws-sdk/client-iam'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@Injectable()
export class IAMOpenIdConnectProviderService implements CloudResourceInterface {
  private logger = new Logger(IAMOpenIdConnectProviderService.name)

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
        // List IAM OpenId Connect Provider from AWS (raw data)
        const response = await this.listOpenIDConnectProvider(
          integration,
          jobInfoId,
        )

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

  async listOpenIDConnectProvider(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching IAM OpenId Connect Provider with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const region = AwsRegionsEnum.VIRGINIA

    try {
      const iamClient = new IAMClient({
        region,
        credentials: decryptedCredentials,
      })
      const providers = await this.listOpenIDConnectProviderFromAWS(iamClient)

      for (const provider of providers) {
        const { Arn } = provider
        const detail = await this.getOpenIDConnectProvider(iamClient, Arn)
        detail['arn'] = Arn
        detail['region'] = region
        detail['Tags'] = await this.clientAccountService.listTagsByArn(
          integration,
          Arn,
          region,
        )

        const data = {
          cloudId: Arn,
          name: Arn,
          resourceState: ResourceDataState.UNKNOWN,
          regionId: region,
          jobInfoId,
          variant: detail,
        }

        cloudData.push(data)
      }

      listRegionSyncSuccess.push(region)
    } catch (error) {
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching IAM OpenId Connect Provider with name ${name} and id ${id} in region ${region}`,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching IAM OpenId Connect Provider with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listOpenIDConnectProviderFromAWS(
    iamClient: IAMClient,
  ): Promise<Array<OpenIDConnectProviderListEntry>> {
    const command = new ListOpenIDConnectProvidersCommand({})
    const response = await iamClient.send(command)
    return response.OpenIDConnectProviderList
  }

  private async getOpenIDConnectProvider(
    iamClient: IAMClient,
    Arn: string,
  ): Promise<GetOpenIDConnectProviderResponse> {
    const input: GetOpenIDConnectProviderRequest = {
      OpenIDConnectProviderArn: Arn, // required
    }
    const command = new GetOpenIDConnectProviderCommand(input)
    return await iamClient.send(command)
  }
}
