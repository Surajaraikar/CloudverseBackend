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
  ListAdapterVersionsCommand,
  GetAdapterVersionResponse,
  GetAdapterVersionCommand,
  ListTagsForResourceCommand,
  AdapterVersionOverview,
} from '@aws-sdk/client-textract'

@Injectable()
export class TextractAdapterVersionService implements CloudResourceInterface {
  private logger = new Logger(TextractAdapterVersionService.name)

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
        // List Adapter Version from AWS (raw data)
        const response = await this.getAdapterVersions(integration, jobInfoId)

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

  async getAdapterVersions(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name, cloudIdentity } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Textract Adapter Version with name ${name} and id ${id}`,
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
        const adapterVersions = await this.getAdapterVersionsFromAWS(
          textractClient,
        )

        for (const adapterVersion of adapterVersions) {
          const adapterDetail = await this.getAdapterVersionCommandFromAWS(
            textractClient,
            adapterVersion.AdapterId,
            adapterVersion.AdapterVersion,
          )

          const adapterArn = `arn:aws:textract:${region}:${cloudIdentity}:/adapters/${adapterVersion.AdapterId}/versions/${adapterVersion.AdapterVersion}`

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
            name: adapterDetail.AdapterVersion,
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
            `Job ${jobInfoId} - [ENOTFOUND] Fetching Textract Adapter Version with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Textract Adapter Version with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Textract Adapter Version with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getAdapterVersionsFromAWS(
    textractClient: TextractClient,
  ): Promise<Array<AdapterVersionOverview>> {
    const documentList: Array<AdapterVersionOverview> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListAdapterVersionsCommand({
        NextToken: nextToken,
      })
      const response = await textractClient.send(command)

      nextToken = response.NextToken

      documentList.push(...response.AdapterVersions)
    } while (nextToken)
    return documentList
  }

  private async getAdapterVersionCommandFromAWS(
    textractClient: TextractClient,
    adapterId: string,
    adapterVersion: string,
  ): Promise<GetAdapterVersionResponse> {
    const params = {
      AdapterId: adapterId,
      AdapterVersion: adapterVersion,
    }

    const command = new GetAdapterVersionCommand(params)
    return textractClient.send(command)
  }
}
