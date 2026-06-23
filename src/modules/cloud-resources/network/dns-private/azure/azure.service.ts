import { Zone } from '@azure/arm-dns'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { AzureUtils, HttpUtils } from '@utils'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { SecurityService } from '../../../../security/security.service'

@Injectable()
export class AzureNetworkPrivateDNSZoneService
  implements CloudApiMethodsInterface<Zone>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<Zone[]> {
    try {
      const { cloudIdentity } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        integration.credentials as CipherData,
      )
      // Get access token
      const accessToken = await AzureUtils.getAccessToken(decryptedCredentials)
      let hasNext = null
      let privateDNSZones = []
      do {
        const res = await HttpUtils.getJson(
          hasNext
            ? hasNext
            : `${process.env.AZURE_MANAGEMENT_REST_API}/subscriptions/${cloudIdentity}/providers/Microsoft.Network/privateDnsZones?api-version=2018-09-01`,
          {},
          {
            Authorization: `Bearer ${accessToken}`,
          },
        )
        const { nextLink, value } = res

        privateDNSZones = [...privateDNSZones, ...value]
        hasNext = nextLink
      } while (hasNext)

      return privateDNSZones
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_PRIVATE_DNS_ZONE,
      )
    }
  }
}
