import { Injectable } from '@nestjs/common'
import { Location, SubscriptionClient } from '@azure/arm-subscriptions'
import { AzureUtils } from '../../../../../utils'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AzureCeRegionService
  implements CloudApiMethodsInterface<Location>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<Location[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const { subscriptionId, tenantId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface

    const subscriptionClient = new SubscriptionClient(
      AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
    )

    return await (
      await subscriptionClient.subscriptions
        .listLocations(subscriptionId)
        .byPage()
        .next()
    ).value
  }
}
