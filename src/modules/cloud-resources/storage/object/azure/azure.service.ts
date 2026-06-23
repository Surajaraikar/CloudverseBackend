import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { AzureUtils } from '@utils'
import { SecurityService } from '../../../../security/security.service'
import { StorageAccount } from '@azure/arm-storage'

@Injectable()
export class AzureObjectStorageService
  implements CloudApiMethodsInterface<StorageAccount>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AzureObjectStorageService.name)

  async fetchAll(integration: Integration): Promise<StorageAccount[]> {
    try {
      const decryptedCredentials = await this.securityService.decrypt(
        integration.credentials,
      )
      const storageAccounts =
        await AzureUtils.listStorageAccountsBySubscriptionId(
          decryptedCredentials,
        )

      return storageAccounts
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_ACCOUNT_STORAGE,
      )
    }
  }
}
