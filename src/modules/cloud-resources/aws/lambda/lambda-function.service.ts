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
  GetFunctionCommand,
  GetFunctionCommandOutput,
  LambdaClient,
  ListFunctionsCommand,
} from '@aws-sdk/client-lambda'
import { CipherData } from '@common/types/cipher-credentials'

enum FunctionState {
  Active = 'Active',
  Failed = 'Failed',
  Inactive = 'Inactive',
  Pending = 'Pending',
  // Add other states as needed
}

@Injectable()
export class LambdaFunctionService implements CloudResourceInterface {
  private logger = new Logger(LambdaFunctionService.name)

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
        // List Lambda Function from AWS (raw data)
        const response = await this.listFunctions(integration, jobInfoId)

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

  async listFunctions(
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
      `Job ${jobInfoId} - Fetching Lambda Function with name ${name} and id ${id}`,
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
        const functionArns = await this.listFunctionsFromAWS(lambdaClient)

        for (const arn of functionArns) {
          // get the Function Attributes from arn
          const { Configuration, Tags } = await this.getFunctionFromAWS(
            lambdaClient,
            arn,
          )
          Configuration['Tags'] = Tags
          Configuration['region'] = region

          cloudData.push({
            cloudId: Configuration.FunctionArn,
            name: Configuration.FunctionName,
            status: Configuration.State,
            resourceState: this.getResourceState(
              Configuration.State as FunctionState,
            ),
            regionId: region,
            jobInfoId,
            variant: Configuration,
          })
        }
        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Lambda Function with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Lambda Function with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private getResourceState(State: FunctionState) {
    switch (State) {
      case FunctionState.Active:
        return PrismaResourceDataState.ACTIVE
      case FunctionState.Inactive:
        return PrismaResourceDataState.INACTIVE
      case FunctionState.Pending:
        return PrismaResourceDataState.PENDING
      case FunctionState.Failed:
        return PrismaResourceDataState.FAILED
      default:
        return PrismaResourceDataState.UNKNOWN
    }
  }

  private async listFunctionsFromAWS(
    lambdaClient: LambdaClient,
  ): Promise<Array<string>> {
    let nextToken: string | undefined
    const functionArns: string[] = []

    do {
      const command = new ListFunctionsCommand({ Marker: nextToken })
      const response = await lambdaClient.send(command)

      const arns = response.Functions.map((f) => f.FunctionArn)
      functionArns.push(...arns)

      nextToken = response.NextMarker
    } while (nextToken)

    return functionArns
  }

  private async getFunctionFromAWS(
    lambdaClient: LambdaClient,
    arn: string,
  ): Promise<GetFunctionCommandOutput> {
    const input = { FunctionName: arn }
    const command = new GetFunctionCommand(input)
    return await lambdaClient.send(command)
  }
}
