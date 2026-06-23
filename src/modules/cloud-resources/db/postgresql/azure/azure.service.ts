import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { PostgreSQLManagementClient, Server } from '@azure/arm-postgresql'
import {
  PostgreSQLManagementFlexibleServerClient,
  Server as PostgreSQLFlexibleServer,
} from '@azure/arm-postgresql-flexible'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { AzureUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'

@Injectable()
export class AzureDatabasePostgreSQLService
  implements CloudApiMethodsInterface<Server>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AzureDatabasePostgreSQLService.name)

  async fetchAll(integration: Integration): Promise<Server[]> {
    try {
      const postgreSQLPromise = this.getPostgreSQLServers(integration)
      const postgreSQLFlexiblePromise =
        this.getPostgreSQLFlexibleServers(integration)

      const [postgreSQLs, postgreSQLFlexibles] = await Promise.all([
        postgreSQLPromise,
        postgreSQLFlexiblePromise,
      ])
      return [...postgreSQLs, ...postgreSQLFlexibles]
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_POSTGRESQL,
      )
    }
  }

  async getPostgreSQLServers(
    integration: Integration,
  ): Promise<PostgreSQLFlexibleServer[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface
    try {
      const client = new PostgreSQLManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await client.servers.list().byPage().next()
      ).value
    } catch (e) {
      this.logger.warn(
        `Failed to fetch PostgreSQL Server subscriptionId ${subscriptionId} `,
        e,
      )
      return []
    }
  }

  async getPostgreSQLFlexibleServers(
    integration: Integration,
  ): Promise<PostgreSQLFlexibleServer[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface
    try {
      const client = new PostgreSQLManagementFlexibleServerClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await client.servers.list().byPage().next()
      ).value
    } catch (e) {
      this.logger.warn(
        `Failed to fetch PostgreSQL Flexible Server subscriptionId ${subscriptionId} `,
        e,
      )
      return []
    }
  }
}
