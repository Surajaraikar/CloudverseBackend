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
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  CognitoIdentityProviderClient,
  ListUserPoolsCommand,
  DescribeUserPoolCommand,
  DescribeUserPoolCommandInput,
  UserPoolDescriptionType,
  UserPoolType,
} from '@aws-sdk/client-cognito-identity-provider'

@Injectable()
export class CognitoUserPoolService implements CloudResourceInterface {
  private logger = new Logger(CognitoUserPoolService.name)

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
        // List Workspace from AWS (raw data)
        const response = await this.listUserPools(integration, jobInfoId)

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

  async listUserPools(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Cognito User Pool with name ${name} and id ${id}`,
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
        const client = new CognitoIdentityProviderClient({
          region,
          credentials: decryptedCredentials,
        })
        const userPools = await this.listUserPoolsFromAWS(client)

        for (const userPool of userPools) {
          // describe user pool
          const userPoolAttribute = await this.describeUserPoolFromAWS(
            client,
            userPool.Id,
          )

          cloudData.push({
            cloudId: userPoolAttribute.Arn,
            name: userPool.Name,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: {
              ...userPool,
              ...userPoolAttribute,
              region,
              arn: userPoolAttribute.Arn,
              Tags: userPoolAttribute.UserPoolTags,
            },
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          this.logger.warn(
            `Job ${jobInfoId} - Error when fetching Cognito User Pool with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Cognito User Pool with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Cognito User Pool with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listUserPoolsFromAWS(
    client: CognitoIdentityProviderClient,
  ): Promise<Array<UserPoolDescriptionType>> {
    const userPools: Array<UserPoolDescriptionType> = []
    let nextToken: string | undefined = undefined

    do {
      const params = {
        NextToken: nextToken,
        MaxResults: 50,
      }

      const command = new ListUserPoolsCommand(params)
      const response = await client.send(command)

      nextToken = response.NextToken

      userPools.push(...response.UserPools)
    } while (nextToken)
    return userPools
  }

  private async describeUserPoolFromAWS(
    client: CognitoIdentityProviderClient,
    userPoolId: string,
  ): Promise<UserPoolType> {
    const params: DescribeUserPoolCommandInput = {
      UserPoolId: userPoolId,
    }

    const command = new DescribeUserPoolCommand(params)
    const response = await client.send(command)

    return response.UserPool
  }
}
