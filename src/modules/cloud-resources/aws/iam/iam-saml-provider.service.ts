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
  SAMLProviderListEntry,
  ListSAMLProvidersCommand,
  GetSAMLProviderResponse,
  GetSAMLProviderRequest,
  GetSAMLProviderCommand,
} from '@aws-sdk/client-iam'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@Injectable()
export class IAMSamlProviderServiceService implements CloudResourceInterface {
  private logger = new Logger(IAMSamlProviderServiceService.name)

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
        // List IAM SAML Provider from AWS (raw data)
        const response = await this.listSamlProvider(integration, jobInfoId)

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

  async listSamlProvider(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching IAM SAML Provider with name ${name} and id ${id}`,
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
      const providers = await this.listSamlProviderFromAWS(iamClient)

      for (const provider of providers) {
        const { Arn } = provider

        const detail = await this.getSAMLProvider(iamClient, Arn)

        detail['arn'] = Arn
        detail['region'] = region
        detail['Tags'] = await this.clientAccountService.listTagsByArn(
          integration,
          Arn,
          region,
        )

        const data = {
          cloudId: Arn,
          name: Arn.split('/').pop(),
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
        `Job ${jobInfoId} - Error when fetching IAM SAML Provider with name ${name} and id ${id} in region ${region}`,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching IAM SAML Provider with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listSamlProviderFromAWS(
    iamClient: IAMClient,
  ): Promise<Array<SAMLProviderListEntry>> {
    const command = new ListSAMLProvidersCommand({})
    const response = await iamClient.send(command)
    return response.SAMLProviderList
  }

  private async getSAMLProvider(
    iamClient: IAMClient,
    Arn: string,
  ): Promise<GetSAMLProviderResponse> {
    const input: GetSAMLProviderRequest = {
      SAMLProviderArn: Arn, // required
    }
    const command = new GetSAMLProviderCommand(input)
    return await iamClient.send(command)
  }
}
