import { StorageManagementClient, FileShare } from '@azure/arm-storage'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { AzureUtils, StringUtils } from '@utils'
import { SecurityService } from '../../../../security/security.service'

@Injectable()
export class AzureFileService implements CloudApiMethodsInterface<FileShare> {
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AzureFileService.name)

  async fetchAll(integration: Integration): Promise<FileShare[]> {
    try {
      const decryptedCredentials = await this.securityService.decrypt(
        integration.credentials,
      )
      const storageAccounts =
        await AzureUtils.listStorageAccountsBySubscriptionId(
          decryptedCredentials,
        )

      let fileShares = []

      for (const storageAccount of storageAccounts) {
        const { id, name, location } = storageAccount
        const resourceGroupName = StringUtils.getResourceGroupNameById(id)
        const files = await this.getFileSharesByResourceGroup(
          integration,
          resourceGroupName,
          name,
        )
        files.forEach((i: any) => (i.location = location))
        fileShares = [...fileShares, ...files]
      }

      return fileShares
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.AZURE_FAIL_TO_SYNC_FILE)
    }
  }

  async getFileSharesByResourceGroup(
    integration: Integration,
    resourceGroupName: string,
    accountName: string,
  ): Promise<FileShare[]> {
    const decryptedCredentials = await this.securityService.decrypt(
      integration.credentials,
    )
    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as unknown as AzureCredentialsInterface

    try {
      const client = new StorageManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )
      return await (
        await client.fileShares
          .list(resourceGroupName, accountName)
          .byPage()
          .next()
      ).value
    } catch (e) {
      this.logger.warn(
        `Fetch all file share subscriptionId ${subscriptionId} faild`,
        e,
      )
      return []
    }
  }
}
