import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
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
  TextractClient,
  ListAdaptersCommand,
  ListTagsForResourceCommand,
  AdapterOverview,
  GetAdapterResponse,
  GetAdapterCommand,
} from '@aws-sdk/client-textract'

@Injectable()
export class TextractAdapterService implements CloudResourceInterface {
  private logger = new Logger(TextractAdapterService.name)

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
        // List Textract Adapter from AWS (raw data)
        const response = await this.getTextractApader(integration, jobInfoId)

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

  async getTextractApader(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name, cloudIdentity } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Textract Adapter with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const enabledRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    for (const region of enabledRegions) {
      try {
        const textractClient = new TextractClient({
          region,
          credentials: decryptedCredentials,
        })
        const adapters = await this.getAdaptersFromAWS(textractClient)

        for (const adapter of adapters) {
          const adapterDetail = await this.getAdapterCommandFromAWS(
            textractClient,
            adapter.AdapterId,
          )

          const adapterArn = `arn:aws:textract:${region}:${cloudIdentity}:adapters/${adapter.AdapterId}`

          const resourceTags = await this.getListTagsResource(
            textractClient,
            adapterArn,
          )

          adapterDetail['region'] = region
          adapterDetail['arn'] = adapterArn
          adapterDetail['Tags'] = {
            ...adapterDetail.Tags,
            ...resourceTags,
          }

          cloudData.push({
            cloudId: adapterArn,
            name: adapterDetail.AdapterName,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: adapterDetail,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.log(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching Textract Adapter with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching Textract Adapter with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching Textract Adapter with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getListTagsResource(
    textractClient: TextractClient,
    resourceARN: string,
  ) {
    try {
      const command = new ListTagsForResourceCommand({
        ResourceARN: resourceARN,
      })

      const response = await textractClient.send(command)
      return response.Tags
    } catch (error) {
      this.logger.warn('Textract Tags Resource', error)
      return {}
    }
  }

  private async getAdaptersFromAWS(
    textractClient: TextractClient,
  ): Promise<Array<AdapterOverview>> {
    const documentList: Array<AdapterOverview> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListAdaptersCommand({
        NextToken: nextToken,
      })
      const response = await textractClient.send(command)

      nextToken = response.NextToken

      documentList.push(...response.Adapters)
    } while (nextToken)
    return documentList
  }

  private async getAdapterCommandFromAWS(
    textractClient: TextractClient,
    adapterId: string,
  ): Promise<GetAdapterResponse> {
    const params = {
      AdapterId: adapterId,
    }

    const command = new GetAdapterCommand(params)
    return textractClient.send(command)
  }
}
