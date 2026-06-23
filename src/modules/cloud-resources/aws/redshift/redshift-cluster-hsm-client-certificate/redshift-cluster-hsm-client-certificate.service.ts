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
  RedshiftClient,
  HsmClientCertificate,
  DescribeHsmClientCertificatesCommand,
} from '@aws-sdk/client-redshift'

@Injectable()
export class RedshiftClusterHSMClientCertificateService
  implements CloudResourceInterface
{
  private logger = new Logger(RedshiftClusterHSMClientCertificateService.name)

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
        // List resources from AWS (raw data)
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
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Redshift HSM Client Certificate with name ${name} and id ${id}`,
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
        const awsClient = new RedshiftClient({
          region,
          credentials: decryptedCredentials,
        })
        const paramaterGroups = await this.DescribeHsmClientCertificatesCommand(
          awsClient,
        )

        for (const group of paramaterGroups) {
          const arn = `arn:aws:redshift:${region}:${integration.cloudIdentity}:hsm-client-certificate:${group.HsmClientCertificateIdentifier}`

          group['region'] = region
          group['ResourceName'] = group.HsmClientCertificateIdentifier
          group['arn'] = arn

          cloudData.push({
            cloudId: arn,
            name: group.HsmClientCertificateIdentifier,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: group,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.warn(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching Redshift HSM Client Certificate with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching Redshift HSM Client Certificate with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
        )
        errorMessages.push(error.message)
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching Redshift HSM Client Certificate with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async DescribeHsmClientCertificatesCommand(
    client: RedshiftClient,
  ): Promise<Array<HsmClientCertificate>> {
    const groups: Array<HsmClientCertificate> = []
    let marker: string | undefined = undefined

    do {
      const command = new DescribeHsmClientCertificatesCommand({
        Marker: marker,
      })
      const response = await client.send(command)

      marker = response.Marker

      groups.push(...response.HsmClientCertificates)
    } while (marker)
    return groups
  }
}
