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
  EventSourceMappingConfiguration,
  LambdaClient,
  ListEventSourceMappingsCommand,
} from '@aws-sdk/client-lambda'
import { CipherData } from '@common/types/cipher-credentials'

@Injectable()
export class LambdaEventSourceMappingService implements CloudResourceInterface {
  private logger = new Logger(LambdaEventSourceMappingService.name)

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
        // List Lambda Event Source Mapping from AWS (raw data)
        const response = await this.listEventSourceMappings(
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
        this.logger.debug(
          `Job ${jobInfoId} - discover Lambda Event Source Mapping not implement in ${provider}`,
        )
        return {
          cloudData: [],
          syncStatus: JobStatus.ERROR,
        }
    }
  }

  async listEventSourceMappings(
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
      `Job ${jobInfoId} - Fetching Lambda Event Source Mapping with name ${name} and id ${id}`,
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
        const eventSourceMappingConfigurations =
          await this.listEventSourceMappingsFromAWS(lambdaClient)

        for (const eventSourceMappingConfiguration of eventSourceMappingConfigurations) {
          eventSourceMappingConfiguration['region'] = region

          cloudData.push({
            cloudId: eventSourceMappingConfiguration.EventSourceArn,
            name: eventSourceMappingConfiguration.EventSourceArn,
            resourceState: PrismaResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: eventSourceMappingConfiguration,
          })
        }
        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Lambda Event Source Mapping with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Lambda Event Source Mapping with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listEventSourceMappingsFromAWS(
    lambdaClient: LambdaClient,
  ): Promise<Array<EventSourceMappingConfiguration>> {
    const eventSourceMappings: Array<EventSourceMappingConfiguration> = []
    let nextMarker: string | undefined

    do {
      const input = { Marker: nextMarker }
      const command = new ListEventSourceMappingsCommand(input)
      const response = await lambdaClient.send(command)

      eventSourceMappings.push(...response.EventSourceMappings)
      nextMarker = response.NextMarker
    } while (nextMarker)

    return eventSourceMappings
  }
}
