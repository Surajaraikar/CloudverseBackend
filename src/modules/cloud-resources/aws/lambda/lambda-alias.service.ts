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
  ListAliasesCommand,
  ListFunctionsCommand,
} from '@aws-sdk/client-lambda'
import { CipherData } from '@common/types/cipher-credentials'
import { AliasConfiguration } from '@aws-sdk/client-lambda/dist-types/models/models_0'

@Injectable()
export class LambdaAliasService implements CloudResourceInterface {
  private logger = new Logger(LambdaAliasService.name)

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
        // List Lambda Alias from AWS (raw data)
        const response = await this.listAliases(integration, jobInfoId)

        // Return the result to save to DB
        return {
          cloudData: response.cloudData,
          regions: response.regions,
          syncStatus: response.syncStatus,
        }
      }
      default:
        this.logger.debug(
          `Job ${jobInfoId} - discover Lambda Alias not implement in ${provider}`,
        )
        return {
          cloudData: [],
          syncStatus: JobStatus.ERROR,
        }
    }
  }

  async listAliases(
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
      `Job ${jobInfoId} - Fetching Lambda Alias with name ${name} and id ${id}`,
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
        const aliasConfigurations = await this.listAliasesFromAWS(lambdaClient)

        for (const aliasConfiguration of aliasConfigurations) {
          aliasConfiguration['region'] = region

          cloudData.push({
            cloudId: aliasConfiguration.AliasArn,
            name: aliasConfiguration.Name,
            resourceState: PrismaResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: aliasConfiguration,
          })
        }
        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Lambda Alias with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Lambda Alias with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listFunctionNamesFromAWS(
    lambdaClient: LambdaClient,
  ): Promise<Array<string>> {
    let nextMarker: string | undefined
    const functionNames: Array<string> = []

    do {
      const input = { Marker: nextMarker }
      const command = new ListFunctionsCommand(input)
      const response = await lambdaClient.send(command)
      const _functionNames =
        response.Functions?.map((f) => f.FunctionName) ?? []

      functionNames.push(..._functionNames)
      nextMarker = response.NextMarker
    } while (nextMarker)
    return functionNames
  }

  private async listAliasesFromAWS(
    lambdaClient: LambdaClient,
  ): Promise<Array<AliasConfiguration>> {
    const aliasConfigurations: Array<AliasConfiguration> = []
    const functionNames = await this.listFunctionNamesFromAWS(lambdaClient)
    for (const functionName of functionNames) {
      let nextMarker: string | undefined

      do {
        const input = { Marker: nextMarker, FunctionName: functionName }
        const command = new ListAliasesCommand(input)
        const response = await lambdaClient.send(command)

        aliasConfigurations.push(...response.Aliases)
        nextMarker = response.NextMarker
      } while (nextMarker)
    }
    return aliasConfigurations
  }
}
