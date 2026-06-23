import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { MySQLManagementClient, Server } from '@azure/arm-mysql'
import {
  MySQLManagementFlexibleServerClient,
  Server as FlexibleServer,
} from '@azure/arm-mysql-flexible'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { AzureUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'

@Injectable()
export class AzureDatabaseMySQLService
  implements CloudApiMethodsInterface<Server>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AzureDatabaseMySQLService.name)

  async fetchAll(integration: Integration): Promise<Server[]> {
    try {
      const mySQLPromise = this.getMySQLServers(integration)
      const mySQLFlexiblePromise = await this.getMySQLFlexibleServers(
        integration,
      )
      const [mySQLs, mySQLFlexibles] = await Promise.all([
        mySQLPromise,
        mySQLFlexiblePromise,
      ])
      return [...mySQLs, ...mySQLFlexibles]
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.AZURE_FAIL_TO_SYNC_MYSQL)
    }
  }

  async getMySQLServers(integration: Integration): Promise<FlexibleServer[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface
    try {
      const client = new MySQLManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await client.servers.list().byPage().next()
      ).value
    } catch (e) {
      this.logger.warn(
        `Failed to fetch MySQL Server subscriptionId ${subscriptionId} `,
        e,
      )
      return []
    }
  }

  async getMySQLFlexibleServers(
    integration: Integration,
  ): Promise<FlexibleServer[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface
    try {
      const client = new MySQLManagementFlexibleServerClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await client.servers.list().byPage().next()
      ).value
    } catch (e) {
      this.logger.warn(
        `Failed to fetch MySQL Flexible Server subscriptionId ${subscriptionId} `,
        e,
      )
      return []
    }
  }
}
