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
import {
  IAMClient,
  SAMLProviderListEntry,
  ListServerCertificatesCommand,
  ServerCertificateMetadata,
  ListServerCertificatesRequest,
} from '@aws-sdk/client-iam'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@Injectable()
export class IAMServerCertificateService implements CloudResourceInterface {
  private logger = new Logger(IAMServerCertificateService.name)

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
        // List IAM Server Certificate from AWS (raw data)
        const response = await this.listServerCert(integration, jobInfoId)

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

  async listServerCert(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching IAM Server Certificate with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const region = AwsRegionsEnum.VIRGINIA

    try {
      const iamClient = new IAMClient({
        region,
        credentials: decryptedCredentials,
      })
      const certs = await this.listServerCertFromAWS(iamClient)

      for (const cert of certs) {
        const { Arn, ServerCertificateName } = cert

        cert['arn'] = Arn
        cert['region'] = region
        cert['Tags'] = await this.clientAccountService.listTagsByArn(
          integration,
          Arn,
          region,
        )

        const data = {
          cloudId: Arn,
          name: ServerCertificateName,
          resourceState: ResourceDataState.UNKNOWN,
          regionId: region,
          jobInfoId,
          variant: cert,
        }

        cloudData.push(data)
      }

      listRegionSyncSuccess.push(region)
    } catch (error) {
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching IAM Server Certificate with name ${name} and id ${id} in region ${region}`,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching IAM Server Certificate with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listServerCertFromAWS(
    iamClient: IAMClient,
  ): Promise<Array<ServerCertificateMetadata>> {
    const certs: Array<ServerCertificateMetadata> = []
    let nextMarker: string | undefined = undefined
    let isTruncated: boolean = false

    do {
      const params: ListServerCertificatesRequest = {
        // Use Marker only when paginating results and only after you receive a response indicating that the results are truncated
        ...(isTruncated && { Marker: nextMarker }),
      }

      const command = new ListServerCertificatesCommand(params)
      const response = await iamClient.send(command)

      nextMarker = response.Marker
      isTruncated = response.IsTruncated

      certs.push(...response.ServerCertificateMetadataList)
    } while (isTruncated)
    return certs
  }
}
