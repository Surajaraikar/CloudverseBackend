import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'
import { DOApiUri } from '../../../../../common/constants/cloudinit.constant'
import { HttpUtils } from '../../../../../utils'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import {
  DoCeFirewallInterface,
  DoCredentialsInterface,
} from '../../../../../common/interfaces/do'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class DoCeFirewallService
  implements CloudApiMethodsInterface<DoCeFirewallInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<DoCeFirewallInterface[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = (await this.securityService.decrypt(
        credentials as CipherData,
      )) as DoCredentialsInterface

      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'firewalls'),
        null,
        {
          Authorization: `Bearer ${decryptedCredentials.accessToken}`,
        },
      )

      return response.firewalls || []
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.DO_FAIL_TO_SYNC_FIREWALL)
    }
  }
}
