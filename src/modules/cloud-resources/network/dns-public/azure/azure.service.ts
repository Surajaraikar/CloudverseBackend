import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'
import { Zone, DnsManagementClient } from '@azure/arm-dns'
import { AzureUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { AzureCredentialsInterface } from '@common/interfaces/azure/azure-credentials.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AzureNetworkDNSZoneService
  implements CloudApiMethodsInterface<Zone>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<Zone[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { tenantId, subscriptionId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      const client = new DnsManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await client.zones.list().byPage().next()
      ).value
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.AZURE_FAIL_TO_SYNC_DNS_ZONE)
    }
  }
}
