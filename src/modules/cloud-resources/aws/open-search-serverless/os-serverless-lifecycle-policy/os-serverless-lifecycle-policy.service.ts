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
  OpenSearchServerlessClient,
  ListLifecyclePoliciesCommand,
  BatchGetLifecyclePolicyCommand,
  LifecyclePolicyDetail,
  LifecyclePolicySummary,
  LifecyclePolicyIdentifier,
  LifecyclePolicyType,
} from '@aws-sdk/client-opensearchserverless'

@Injectable()
export class OpenSearchServerlessLifecyclePolicyService
  implements CloudResourceInterface
{
  private logger = new Logger(OpenSearchServerlessLifecyclePolicyService.name)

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
        // List Stack from AWS (raw data)
        const response = await this.getListDataResources(integration, jobInfoId)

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

  async getListDataResources(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name, cloudIdentity } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching OpenSearch Serverless LifeCycle Policy with name ${name} and id ${id}`,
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
        const awsClient = new OpenSearchServerlessClient({
          region,
          credentials: decryptedCredentials,
        })
        const policiesSummary = await this.getListLifeCyclePolicyFromAWS(
          awsClient,
        )

        if (policiesSummary.length === 0) {
          continue
        }

        const policies = await this.getListLifeCyclePolicyDetailFromAWS(
          awsClient,
          policiesSummary.map((m) => ({ type: m.type, name: m.name })),
        )

        for (const po of policies) {
          const arn = `arn:aws:aoss:${region}:${cloudIdentity}:/lifecycle-policy/${po.name}`

          po['arn'] = arn
          po['region'] = region

          cloudData.push({
            cloudId: arn,
            name: po.name,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: po,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.warn(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching OpenSearch Serverless LifeCycle Policy with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching OpenSearch Serverless LifeCycle Policy with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
        )
        errorMessages.push(error.message)
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching OpenSearch Serverless LifeCycle Policy with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getListLifeCyclePolicyDetailFromAWS(
    client: OpenSearchServerlessClient,
    identifiers: LifecyclePolicyIdentifier[],
  ): Promise<LifecyclePolicyDetail[]> {
    const command = new BatchGetLifecyclePolicyCommand({
      identifiers,
    })
    const response = await client.send(command)
    return response.lifecyclePolicyDetails
  }

  private async getListLifeCyclePolicyFromAWS(
    client: OpenSearchServerlessClient,
  ): Promise<Array<LifecyclePolicySummary>> {
    const collections: Array<LifecyclePolicySummary> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListLifecyclePoliciesCommand({
        nextToken,
        type: LifecyclePolicyType.retention,
      })
      const response = await client.send(command)

      nextToken = response.nextToken

      collections.push(...response.lifecyclePolicySummaries)
    } while (nextToken)
    return collections
  }
}
