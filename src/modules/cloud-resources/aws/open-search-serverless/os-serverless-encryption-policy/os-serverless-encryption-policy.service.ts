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
  ListSecurityPoliciesCommand,
  GetSecurityPolicyCommand,
  SecurityPolicySummary,
  SecurityPolicyDetail,
  SecurityPolicyType,
} from '@aws-sdk/client-opensearchserverless'

@Injectable()
export class OpenSearchServerlessEncryptionPolicyService
  implements CloudResourceInterface
{
  private logger = new Logger(OpenSearchServerlessEncryptionPolicyService.name)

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
      `Job ${jobInfoId} - Fetching OpenSearch Serverless Encryption Policy with name ${name} and id ${id}`,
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
        const policies = await this.getListEncryptionPolicyFromAWS(awsClient)

        for (const po of policies) {
          const detail = await this.getEncryptionPolicyDetailFromAWS(
            awsClient,
            po.name,
          )

          const arn = `arn:aws:aoss:${region}:${cloudIdentity}:/encryption-policy/${detail.name}`

          detail['arn'] = arn
          detail['region'] = region

          cloudData.push({
            cloudId: arn,
            name: detail.name,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: detail,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.warn(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching OpenSearch Serverless Encryption Policy with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching OpenSearch Serverless Encryption Policy with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
        )
        errorMessages.push(error.message)
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching OpenSearch Serverless Encryption Policy with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getEncryptionPolicyDetailFromAWS(
    client: OpenSearchServerlessClient,
    name: string,
  ): Promise<SecurityPolicyDetail> {
    const command = new GetSecurityPolicyCommand({
      type: SecurityPolicyType.encryption,
      name,
    })
    const response = await client.send(command)
    return response.securityPolicyDetail
  }

  private async getListEncryptionPolicyFromAWS(
    client: OpenSearchServerlessClient,
  ): Promise<Array<SecurityPolicySummary>> {
    const collections: Array<SecurityPolicySummary> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListSecurityPoliciesCommand({
        nextToken,
        type: SecurityPolicyType.encryption,
      })
      const response = await client.send(command)

      nextToken = response.nextToken

      collections.push(...response.securityPolicySummaries)
    } while (nextToken)
    return collections
  }
}
