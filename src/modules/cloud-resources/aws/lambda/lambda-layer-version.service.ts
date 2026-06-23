import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { Injectable, Logger } from '@nestjs/common'
import { SecurityService } from '@modules/security/security.service'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import {
  CloudProvider,
  Integration,
  JobStatus,
  ResourceDataState as PrismaResourceDataState,
} from '@prisma/client'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import {
  LambdaClient,
  LayerVersionsListItem,
  ListLayersCommand,
  ListLayerVersionsCommand,
} from '@aws-sdk/client-lambda'
import { CipherData } from '@common/types/cipher-credentials'

@Injectable()
export class LambdaLayerVersionService implements CloudResourceInterface {
  private logger = new Logger(LambdaLayerVersionService.name)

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
        // List Lambda Layer Version from AWS (raw data)
        const response = await this.listLayersVersions(integration, jobInfoId)

        // Return the result to save to DB
        return {
          cloudData: response.cloudData,
          regions: response.regions,
          syncStatus: response.syncStatus,
        }
      }
      default:
        this.logger.debug(
          `Job ${jobInfoId} - discover Lambda Layer Version not implement in ${provider}`,
        )
        return {
          cloudData: [],
          syncStatus: JobStatus.ERROR,
        }
    }
  }

  async listLayersVersions(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    const enabledRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Lambda Layer Version with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    for (const region of enabledRegions) {
      try {
        const lambdaClient = new LambdaClient({
          region,
          credentials: decryptedCredentials,
        })
        const layerVersionsListItems = await this.listLayerVersionFromAWS(
          lambdaClient,
        )

        for (const layer of layerVersionsListItems) {
          layer['region'] = region

          cloudData.push({
            cloudId: layer.LayerVersionArn,
            name: layer.LayerVersionArn,
            resourceState: PrismaResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: layer,
          })
        }
        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Lambda Layer Version with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Lambda Layer Version with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listLayersFromAWS(
    lambdaClient: LambdaClient,
  ): Promise<Array<string>> {
    let nextMarker: string | undefined
    const layersNames: Array<string> = []

    do {
      const input = { Marker: nextMarker }
      const command = new ListLayersCommand(input)
      const response = await lambdaClient.send(command)
      const _layerNames = response.Layers.map((layer) => layer.LayerName)

      layersNames.push(..._layerNames)
      nextMarker = response.NextMarker
    } while (nextMarker)
    return layersNames
  }

  private async listLayerVersionFromAWS(
    lambdaClient: LambdaClient,
  ): Promise<Array<LayerVersionsListItem>> {
    const layersVersions: Array<LayerVersionsListItem> = []
    const layerNames = await this.listLayersFromAWS(lambdaClient)
    for (const layerName of layerNames) {
      let nextMarker: string | undefined

      do {
        const input = { Marker: nextMarker, LayerName: layerName }
        const command = new ListLayerVersionsCommand(input)
        const response = await lambdaClient.send(command)

        layersVersions.push(...response.LayerVersions)
        nextMarker = response.NextMarker
      } while (nextMarker)
    }
    return layersVersions
  }
}
