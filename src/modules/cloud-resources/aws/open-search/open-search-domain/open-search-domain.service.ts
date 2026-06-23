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
  OpenSearchClient,
  DomainInfo,
  DomainStatus,
  DescribeDomainsCommand,
  ListDomainNamesCommand,
} from '@aws-sdk/client-opensearch'
import { EnumEngineType } from '../enums'

@Injectable()
export class OpenSearchDomainService implements CloudResourceInterface {
  private logger = new Logger(OpenSearchDomainService.name)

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
        // List from AWS (raw data)
        const response = await this.getListDomains(integration, jobInfoId)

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

  async getListDomains(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching OpenSearch Domains with name ${name} and id ${id}`,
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
        const awsClient = new OpenSearchClient({
          region,
          credentials: decryptedCredentials,
        })
        const domainInfos = await this.getListDomainsFromAWS(awsClient)
        const domains = await this.getDescribeDomainsFromAWS(
          awsClient,
          domainInfos,
        )

        for (const domain of domains) {
          domain['region'] = region
          domain['arn'] = domain.ARN
          domain['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            domain.ARN,
            region,
          )

          cloudData.push({
            cloudId: domain.ARN,
            name: domain.DomainName,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: domain,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.log(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching OpenSearch Domains with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching OpenSearch Domains with name ${name} and id ${id} in region ${region}, error ${error}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching OpenSearch Domains with name ${name} and id ${id}, error messages: ${errorMessages.join(
          ', ',
        )}`,
      )
    }

    console.log({
      cloudData: JSON.stringify(cloudData),
    })

    return {
      cloudData,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getDescribeDomainsFromAWS(
    client: OpenSearchClient,
    doaminInfos: DomainInfo[],
  ): Promise<DomainStatus[]> {
    const command = new DescribeDomainsCommand({
      DomainNames: doaminInfos.map((m) => m.DomainName),
    })
    const response = await client.send(command)
    return response.DomainStatusList
  }

  private async getListDomainsFromAWS(
    client: OpenSearchClient,
  ): Promise<Array<DomainInfo>> {
    const command = new ListDomainNamesCommand({
      EngineType: EnumEngineType.OpenSearch,
    })
    const response = await client.send(command)
    return response.DomainNames
  }
}
