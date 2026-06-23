import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  StorageManagementClient,
  BlobServiceProperties,
} from '@azure/arm-storage'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { AzureUtils, StringUtils } from '@utils'
import { SecurityService } from '../../../../security/security.service'

@Injectable()
export class AzureBlobServiceStorageService
  implements CloudApiMethodsInterface<BlobServiceProperties>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AzureBlobServiceStorageService.name)

  async fetchAll(integration: Integration): Promise<BlobServiceProperties[]> {
    try {
      const decryptedCredentials = await this.securityService.decrypt(
        integration.credentials,
      )
      const storageAccounts =
        await AzureUtils.listStorageAccountsBySubscriptionId(
          decryptedCredentials,
        )

      let blobServices = []

      for (const storageAccount of storageAccounts) {
        const { id, name, location } = storageAccount
        const resourceGroupName = StringUtils.getResourceGroupNameById(id)
        const cloudBlobServices = await this.getBlobServicesByResourceGroup(
          integration,
          resourceGroupName,
          name,
        )
        cloudBlobServices.forEach((i: any) => (i.location = location))
        blobServices = [...blobServices, ...cloudBlobServices]
      }

      return blobServices
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_BLOB_SERVICE_STORAGE,
      )
    }
  }

  async getBlobServicesByResourceGroup(
    integration: Integration,
    resourceGroupName: string,
    accountName: string,
  ): Promise<BlobServiceProperties[]> {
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
        await client.blobServices
          .list(resourceGroupName, accountName)
          .byPage()
          .next()
      ).value
    } catch (e) {
      this.logger.warn(
        `Fetch all blob service subscriptionId ${subscriptionId} faild`,
        e,
      )
      return []
    }
  }
}
