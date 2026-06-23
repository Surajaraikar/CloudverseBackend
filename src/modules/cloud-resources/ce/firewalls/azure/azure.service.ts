import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'
import { AzureFirewall, NetworkManagementClient } from '@azure/arm-network'
import { AzureUtils } from '../../../../../utils'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure/azure-credentials.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AzureCeFirewallService
  implements CloudApiMethodsInterface<AzureFirewall>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<AzureFirewall[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { tenantId, subscriptionId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      const networkClient = new NetworkManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await networkClient.azureFirewalls.listAll().byPage().next()
      ).value
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.AZURE_FAIL_TO_SYNC_FIREWALL)
    }
  }
}
