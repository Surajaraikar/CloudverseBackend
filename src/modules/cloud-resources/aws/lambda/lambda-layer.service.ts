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
import { LambdaClient, ListLayersCommand } from '@aws-sdk/client-lambda'
import { CipherData } from '@common/types/cipher-credentials'
import { LayersListItem } from '@aws-sdk/client-lambda/dist-types/models/models_0'

@Injectable()
export class LambdaLayerService implements CloudResourceInterface {
  private logger = new Logger(LambdaLayerService.name)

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
        // List Lambda Layer from AWS (raw data)
        const response = await this.listLayers(integration, jobInfoId)

        // Return the result to save to DB
        return {
          cloudData: response.cloudData,
          regions: response.regions,
          syncStatus: response.syncStatus,
        }
      }
      default:
        this.logger.debug(
          `Job ${jobInfoId} - discover Lambda Layer not implement in ${provider}`,
        )
        return {
          cloudData: [],
          syncStatus: JobStatus.ERROR,
        }
    }
  }

  async listLayers(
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
      `Job ${jobInfoId} - Fetching Lambda Layer with name ${name} and id ${id}`,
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
        const layersListItems = await this.listLayersFromAWS(lambdaClient)

        for (const layer of layersListItems) {
          layer['region'] = region

          cloudData.push({
            cloudId: layer.LayerArn,
            name: layer.LayerName,
            resourceState: PrismaResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: layer,
          })
        }
        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Lambda Layer with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Lambda Layer with name ${name} and id ${id}, error messages: ${errorMessages.join(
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
  ): Promise<Array<LayersListItem>> {
    let nextMarker: string | undefined
    const layers: Array<LayersListItem> = []

    do {
      const input = { Marker: nextMarker }
      const command = new ListLayersCommand(input)
      const response = await lambdaClient.send(command)

      layers.push(...response.Layers)
      nextMarker = response.NextMarker
    } while (nextMarker)

    return layers
  }
}
