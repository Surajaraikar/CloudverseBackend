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
  CloudFormationClient,
  ListStackSetsCommand,
} from '@aws-sdk/client-cloudformation'
import { StackSetSummary } from '@aws-sdk/client-cloudformation/dist-types/models'

@Injectable()
export class CloudFormationStackSetService implements CloudResourceInterface {
  private logger = new Logger(CloudFormationStackSetService.name)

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
        // List StackSet from AWS (raw data)
        const response = await this.listLookupStackSets(integration, jobInfoId)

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

  async listLookupStackSets(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name, cloudIdentity } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching CloudFormation StackSet with name ${name} and id ${id}`,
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
        const cloudFormationClient = new CloudFormationClient({
          region,
          credentials: decryptedCredentials,
        })
        const lookupStackSets = await this.listLookupStackSetsFromAWS(
          cloudFormationClient,
        )

        for (const lookupStackSet of lookupStackSets) {
          const stackSetArn = `arn:aws:cloudformation:${region}:${cloudIdentity}:stackset/${lookupStackSet.StackSetId}`

          lookupStackSet['region'] = region
          lookupStackSet['Tags'] =
            await this.clientAccountService.listTagsByArn(
              integration,
              stackSetArn,
              region,
            )

          cloudData.push({
            cloudId: stackSetArn,
            name: lookupStackSet.StackSetName,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: lookupStackSet,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.error(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching CloudFormation StackSet with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.error(
          `Job ${jobInfoId} - Error when fetching CloudFormation StackSet with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching CloudFormation StackSet with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listLookupStackSetsFromAWS(
    cloudFormationClient: CloudFormationClient,
  ): Promise<Array<StackSetSummary>> {
    const stackList: Array<StackSetSummary> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListStackSetsCommand({ NextToken: nextToken })
      const response = await cloudFormationClient.send(command)

      nextToken = response.NextToken

      stackList.push(...response.Summaries)
    } while (nextToken)
    return stackList
  }
}
