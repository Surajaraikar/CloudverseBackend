import { AzureUtils } from '../../../../../utils'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { VirtualNetwork, NetworkManagementClient } from '@azure/arm-network'
import { SecurityService } from '../../../../security/security.service'
import { Injectable } from '@nestjs/common'

@Injectable()
export class AzureCeNetworkService
  implements CloudApiMethodsInterface<VirtualNetwork>
{
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(integration: Integration): Promise<VirtualNetwork[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const { subscriptionId, tenantId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface

    const networkClient = new NetworkManagementClient(
      AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
      subscriptionId,
    )

    return await (
      await networkClient.virtualNetworks.listAll().byPage().next()
    ).value
  }
}
