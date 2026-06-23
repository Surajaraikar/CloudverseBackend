import { AzureUtils } from '../../../../../utils'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { NetworkInterface, NetworkManagementClient } from '@azure/arm-network'
import { BadRequestException, Injectable } from '@nestjs/common'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AzureCeNetworkInterfaceService
  implements CloudApiMethodsInterface<NetworkInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<NetworkInterface[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { subscriptionId, tenantId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      const networkClient = new NetworkManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await networkClient.networkInterfaces.listAll().byPage().next()
      ).value
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_NETWORK_INTERFACE,
      )
    }
  }
}
