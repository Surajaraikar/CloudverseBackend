import { NetworkManagementClient, PublicIPAddress } from '@azure/arm-network'
import { AzureUtils } from '../../../../../utils'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure'
import { SecurityService } from '../../../../security/security.service'
import { Injectable } from '@nestjs/common'

@Injectable()
export class AzureCeElasticIpService
  implements CloudApiMethodsInterface<PublicIPAddress>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<PublicIPAddress[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface

    const networkClient = new NetworkManagementClient(
      AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
      subscriptionId,
    )
    return await (
      await networkClient.publicIPAddresses.listAll().byPage().next()
    ).value
  }
}
