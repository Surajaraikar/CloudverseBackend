import { BadRequestException, Injectable } from '@nestjs/common'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { AzureUtils } from '@utils'
import { MariaDBManagementClient, Server } from '@azure/arm-mariadb'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'

@Injectable()
export class AzureDatabaseMariaDBService
  implements CloudApiMethodsInterface<Server>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<Server[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )
      const { tenantId, subscriptionId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      const client = new MariaDBManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await client.servers.list().byPage().next()
      ).value
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.AZURE_FAIL_TO_SYNC_MARIADB)
    }
  }
}
