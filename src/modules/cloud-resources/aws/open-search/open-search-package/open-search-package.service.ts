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
  PackageDetails,
  PackageVersionHistory,
  DomainPackageDetails,
  GetPackageVersionHistoryCommand,
  DescribePackagesCommand,
  ListDomainsForPackageCommand,
} from '@aws-sdk/client-opensearch'

@Injectable()
export class OpenSearchPackageService implements CloudResourceInterface {
  private logger = new Logger(OpenSearchPackageService.name)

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
        const response = await this.getListPackages(integration, jobInfoId)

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

  async getListPackages(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name, cloudIdentity } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching OpenSearch Packages with name ${name} and id ${id}`,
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
        const packages = await this.getListPackagesFromAWS(awsClient)

        for (const pack of packages) {
          const associateDomains = await this.getListDomainByPackageIdFromAWS(
            awsClient,
            pack.PackageID,
          )
          const packageHistoryVersions =
            await this.getPackageHistoryVersionsByPackageIdFromAWS(
              awsClient,
              pack.PackageID,
            )

          const arn = `arn:aws:es:${region}:${cloudIdentity}:package/${pack.PackageID}`

          pack['arn'] = arn
          pack['region'] = region
          pack['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            arn,
            region,
          )
          pack['PackageHistoryVersions'] = packageHistoryVersions
          pack['AssociateDomains'] = associateDomains

          cloudData.push({
            cloudId: arn,
            name: pack.PackageName,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: pack,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.log(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching OpenSearch Packages with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching OpenSearch Packages with name ${name} and id ${id} in region ${region}, error ${error}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching OpenSearch Packages with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getPackageHistoryVersionsByPackageIdFromAWS(
    client: OpenSearchClient,
    packageID: string,
  ) {
    let nextToken: string | undefined = undefined
    const packageHistoryVersions: PackageVersionHistory[] = []
    do {
      const command = new GetPackageVersionHistoryCommand({
        PackageID: packageID,
        NextToken: nextToken,
      })

      const response = await client.send(command)

      nextToken = response.NextToken

      packageHistoryVersions.push(...response.PackageVersionHistoryList)
    } while (nextToken)
    return packageHistoryVersions
  }

  private async getListDomainByPackageIdFromAWS(
    client: OpenSearchClient,
    packageID: string,
  ): Promise<DomainPackageDetails[]> {
    const domains: DomainPackageDetails[] = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListDomainsForPackageCommand({
        PackageID: packageID,
        NextToken: nextToken,
      })

      const response = await client.send(command)

      nextToken = response.NextToken

      domains.push(...response.DomainPackageDetailsList)
    } while (nextToken)
    return domains
  }

  private async getListPackagesFromAWS(
    client: OpenSearchClient,
  ): Promise<Array<PackageDetails>> {
    const packages: Array<PackageDetails> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new DescribePackagesCommand({
        NextToken: nextToken,
      })
      const response = await client.send(command)

      nextToken = response.NextToken

      packages.push(...response.PackageDetailsList)
    } while (nextToken)
    return packages
  }
}
