import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'
import { CosmosDBManagementClient, ClusterResource } from '@azure/arm-cosmosdb'
import { AzureUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { AzureCredentialsInterface } from '@common/interfaces/azure/azure-credentials.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AzureDBCassandraService
  implements CloudApiMethodsInterface<ClusterResource>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<ClusterResource[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { tenantId, subscriptionId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      const client = new CosmosDBManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await client.cassandraClusters.listBySubscription().byPage().next()
      ).value
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_CASSANDRA,
      )
    }
  }
}
