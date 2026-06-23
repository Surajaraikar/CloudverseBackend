import { ErrorMessage } from '@common/constants/error-message.constant'
import { StorageManagementClient, Table } from '@azure/arm-storage'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { AzureUtils, StringUtils } from '@utils'
import { SecurityService } from '../../../../security/security.service'

@Injectable()
export class AzureTableStorageService
  implements CloudApiMethodsInterface<Table>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AzureTableStorageService.name)

  async fetchAll(integration: Integration): Promise<Table[]> {
    try {
      const decryptedCredentials = await this.securityService.decrypt(
        integration.credentials,
      )
      const storageAccounts =
        await AzureUtils.listStorageAccountsBySubscriptionId(
          decryptedCredentials,
        )

      let tables = []

      for (const storageAccount of storageAccounts) {
        const { id, name, location } = storageAccount
        const resourceGroupName = StringUtils.getResourceGroupNameById(id)
        const cloudTables = await this.getTableStoragesByResourceGroup(
          integration,
          resourceGroupName,
          name,
        )
        cloudTables.forEach((i: any) => (i.location = location))
        tables = [...tables, ...cloudTables]
      }

      return tables
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_TABLE_STORAGE,
      )
    }
  }

  async getTableStoragesByResourceGroup(
    integration: Integration,
    resourceGroupName: string,
    accountName: string,
  ): Promise<Table[]> {
    const decryptedCredentials = await this.securityService.decrypt(
      integration.credentials,
    )
    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface

    try {
      const client = new StorageManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )
      return await (
        await client.tableOperations
          .list(resourceGroupName, accountName)
          .byPage()
          .next()
      ).value
    } catch (e) {
      this.logger.warn(
        `Fetch all table subscriptionId ${subscriptionId} faild`,
        e,
      )
      return []
    }
  }
}
