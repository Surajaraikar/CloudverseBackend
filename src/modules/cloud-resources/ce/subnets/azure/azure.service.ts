import { BadRequestException, Injectable } from '@nestjs/common'
import {
  NetworkManagementClient,
  Subnet,
  VirtualNetwork,
} from '@azure/arm-network'
import { Integration } from '@prisma/client'
import { AzureUtils } from '../../../../../utils'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AzureCeSubnetInterface } from '../../../../../common/interfaces/azure/azure-subnet.interface'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure/azure-credentials.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AzureCeSubnetService
  implements CloudApiMethodsInterface<AzureCeSubnetInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<AzureCeSubnetInterface[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { tenantId, subscriptionId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      let subnets: AzureCeSubnetInterface[] = []
      const networkClient = new NetworkManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      const virtualNetworks: VirtualNetwork[] = await (
        await networkClient.virtualNetworks.listAll().byPage().next()
      ).value

      virtualNetworks.forEach((virtualNetwork) => {
        const virtualNetworkSubnets: AzureCeSubnetInterface[] =
          virtualNetwork?.subnets.map((subnet: Subnet) => ({
            ...subnet,
            location: virtualNetwork?.location,
          }))

        subnets = [...subnets, ...virtualNetworkSubnets]
      })

      return subnets
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.AZURE_FAIL_TO_SYNC_SUBNET)
    }
  }
}
