import {
  NetworkManagementClient,
  NetworkSecurityGroup,
} from '@azure/arm-network'
import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { AzureUtils } from '../../../../../utils'
import { SecurityService } from '../../../../security/security.service'

@Injectable()
export class AzureCeSecurityGroupService
  implements CloudApiMethodsInterface<NetworkSecurityGroup>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<NetworkSecurityGroup[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )
      const { subscriptionId, tenantId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      const networkClient = new NetworkManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await networkClient.networkSecurityGroups.listAll().byPage().next()
      ).value
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_SECURITY_GROUP,
      )
    }
  }
}
