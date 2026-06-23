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
  CognitoIdentityClient,
  DescribeIdentityPoolCommand,
  IdentityPool,
  IdentityPoolShortDescription,
  ListIdentityPoolsCommand,
} from '@aws-sdk/client-cognito-identity'

@Injectable()
export class CognitoIdentityService implements CloudResourceInterface {
  private logger = new Logger(CognitoIdentityService.name)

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
        const response = await this.listIdentityPools(integration, jobInfoId)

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

  async listIdentityPools(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Cognito Identity with name ${name} and id ${id}`,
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
        const client = new CognitoIdentityClient({
          region,
          credentials: decryptedCredentials,
        })
        const identityPoolShortDescriptions =
          await this.listIdentityPoolsFromAWS(client)

        for (const identityPoolShortDescription of identityPoolShortDescriptions) {
          // Get ARN of the identity pool
          const arn = identityPoolShortDescription['IdentityPoolArn']

          let identityPoolAttribute = {
            ...identityPoolShortDescription,
            region,
          }

          const identityPool = await this.describeIdentityPoolFromAWS(
            client,
            identityPoolShortDescription.IdentityPoolId,
          )
          identityPoolAttribute = {
            ...identityPoolAttribute,
            ...identityPool,
          }
          identityPoolAttribute['arn'] = arn

          identityPoolAttribute['Tags'] = identityPool.IdentityPoolTags

          cloudData.push({
            cloudId: arn,
            name: identityPoolShortDescription.IdentityPoolName,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: identityPoolAttribute,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          this.logger.warn(
            `Job ${jobInfoId} - Error when fetching Cognito Identity with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Cognito Identity with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Cognito Identity with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listIdentityPoolsFromAWS(
    client: CognitoIdentityClient,
  ): Promise<Array<IdentityPoolShortDescription>> {
    const identityPools: Array<IdentityPoolShortDescription> = []
    let nextToken: string | undefined = undefined

    do {
      const params = {
        NextToken: nextToken,
        MaxResults: 50,
      }

      const command = new ListIdentityPoolsCommand(params)
      const response = await client.send(command)

      nextToken = response.NextToken

      identityPools.push(...response.IdentityPools)
    } while (nextToken)
    return identityPools
  }

  private async describeIdentityPoolFromAWS(
    client: CognitoIdentityClient,
    identityPoolId: string,
  ): Promise<IdentityPool> {
    const params = {
      IdentityPoolId: identityPoolId,
    }

    const command = new DescribeIdentityPoolCommand(params)
    return await client.send(command)
  }
}
