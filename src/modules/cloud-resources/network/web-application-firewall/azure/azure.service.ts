import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { FrontDoorManagementClient } from '@azure/arm-frontdoor'
import { ResourceGroup, ResourceManagementClient } from '@azure/arm-resources'
import {
  NetworkManagementClient,
  WebApplicationFirewallPolicy,
} from '@azure/arm-network'
import { AzureUtils } from '@utils'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'

@Injectable()
export class AzureWafService
  implements CloudApiMethodsInterface<WebApplicationFirewallPolicy>
{
  private logger = new Logger(AzureWafService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<WebApplicationFirewallPolicy[]> {
    try {
      const resourceGroups = await this.listReourceGroupsBySubscriptionId(
        integration,
      )
      let wafPolicys = []
      const applicationGatewayWafs =
        await this.getApplicationGatewayWafPolicies(integration)

      const frontdoorWafPolicies = await this.getFrontdoorWafPolicies(
        integration,
        resourceGroups,
      )

      wafPolicys = [...applicationGatewayWafs, ...frontdoorWafPolicies]

      return wafPolicys
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_WEB_APPLICATION_FIREWALL,
      )
    }
  }

  async getFrontdoorWafPolicies(
    integration: Integration,
    resourceGroups: ResourceGroup[],
  ): Promise<WebApplicationFirewallPolicy[]> {
    let wafPolicies = []
    await Promise.allSettled(
      resourceGroups.map(async (resourceGroup) => {
        const policies = await this.getFrontdoorWafPoliciesByResourceGroup(
          integration,
          resourceGroup.name,
        )
        wafPolicies = [...wafPolicies, ...policies]
      }),
    )

    return wafPolicies
  }

  async getApplicationGatewayWafPolicies(
    integration: Integration,
  ): Promise<WebApplicationFirewallPolicy[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface

    try {
      const client = new NetworkManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )
      return await (
        await client.webApplicationFirewallPolicies.listAll().byPage().next()
      ).value
    } catch (e) {
      this.logger.error(
        `Fetch all Application Gateway Waf Policies subscriptionId ${subscriptionId} faild`,
        e,
      )
      return []
    }
  }

  async getFrontdoorWafPoliciesByResourceGroup(
    integration: Integration,
    resourceGroup: string,
  ): Promise<WebApplicationFirewallPolicy[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface

    try {
      const client = new FrontDoorManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )
      return await (
        await client.policies.list(resourceGroup).byPage().next()
      ).value
    } catch (e) {
      this.logger.error(
        `Fetch all Frontdoor Waf Policies subscriptionId ${subscriptionId} faild`,
        e,
      )
      return []
    }
  }

  async listReourceGroupsBySubscriptionId(
    integration: Integration,
  ): Promise<ResourceGroup[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface

    try {
      const client = new ResourceManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await client.resourceGroups.list().byPage().next()
      ).value
    } catch (e) {
      this.logger.error(
        `Fetch all resource group by subscriptionId ${subscriptionId} faild`,
        e,
      )
      return []
    }
  }
}
