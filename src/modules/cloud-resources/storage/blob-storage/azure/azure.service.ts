import { ErrorMessage } from '@common/constants/error-message.constant'
import { StorageManagementClient, BlobContainer } from '@azure/arm-storage'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { AzureUtils, StringUtils } from '@utils'
import { SecurityService } from '../../../../security/security.service'

@Injectable()
export class AzureBlobStorageService
  implements CloudApiMethodsInterface<BlobContainer>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AzureBlobStorageService.name)

  async fetchAll(integration: Integration): Promise<BlobContainer[]> {
    try {
      const decryptedCredentials = await this.securityService.decrypt(
        integration.credentials,
      )
      const storageAccounts =
        await AzureUtils.listStorageAccountsBySubscriptionId(
          decryptedCredentials,
        )

      let blobContainers = []

      for (const storageAccount of storageAccounts) {
        const { id, name, location } = storageAccount
        const resourceGroupName = StringUtils.getResourceGroupNameById(id)
        const cloudBlobContainers = await this.getBlobContainersByResourceGroup(
          integration,
          resourceGroupName,
          name,
        )
        cloudBlobContainers.forEach((i: any) => (i.location = location))
        blobContainers = [...blobContainers, ...cloudBlobContainers]
      }

      return blobContainers
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_BLOB_STORAGE,
      )
    }
  }

  async getBlobContainersByResourceGroup(
    integration: Integration,
    resourceGroupName: string,
    accountName: string,
  ): Promise<BlobContainer[]> {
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
        await client.blobContainers
          .list(resourceGroupName, accountName)
          .byPage()
          .next()
      ).value
    } catch (e) {
      this.logger.warn(
        `Fetch all blob container subscriptionId ${subscriptionId} faild`,
        e,
      )
      return []
    }
  }
}
