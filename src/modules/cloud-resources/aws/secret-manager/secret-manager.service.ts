import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { CloudProvider, Integration, JobStatus } from '@prisma/client'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import {
  SecretsManagerClient,
  ListSecretsCommand,
} from '@aws-sdk/client-secrets-manager'
import { SecurityService } from '@modules/security/security.service'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

@Injectable()
export class SecretManagerService implements CloudResourceInterface {
  private logger = new Logger(SecretManagerService.name)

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
        const items = await this.listItems(integration, jobInfoId)
        // Return the result to save to DB
        return {
          cloudData: items.cloudData,
          regions: items.regions,
          syncStatus: items.syncStatus,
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

  async listItems(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, orgId, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    const enableRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID with secret manager services => ${id} - ${name}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS
    try {
      for (const region of enableRegions) {
        const client = new SecretsManagerClient({
          region,
          credentials: decryptedCredentials,
        })
        let nextToken
        do {
          const params = { MaxResults: 100, NextToken: nextToken }
          const command = new ListSecretsCommand(params)
          const response = await client.send(command)
          const { NextToken, SecretList } = response
          for (const item of SecretList) {
            const cloudId = item.ARN
            const variant: any = item
            variant.region = region

            cloudData.push({
              cloudId,
              name: item.Name,
              jobInfoId,
              regionId: region,
              resourceState: ResourceDataState.UNKNOWN,
              resourceCreatedTime: item.CreatedDate
                ? new Date(item.CreatedDate)
                : undefined,
              variant,
            })
          }
          nextToken = NextToken
        } while (nextToken)
        listRegionSyncSuccess.push(region)
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_SECRET_MANAGER} ${id}: ${e.message}`,
      )
      errorMessages.push(e.message)
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync secret manager orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }
}
