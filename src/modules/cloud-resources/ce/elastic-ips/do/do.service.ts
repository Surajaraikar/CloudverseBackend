import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { DOApiUri } from '../../../../../common/constants/cloudinit.constant'
import {
  DoCredentialsInterface,
  DoCeElasticIpInterface,
} from '../../../../../common/interfaces/do/index'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { HttpUtils } from '../../../../../utils'
import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class DoCeElasticIpService
  implements CloudApiMethodsInterface<DoCeElasticIpInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<DoCeElasticIpInterface[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const doCredentials = decryptedCredentials as DoCredentialsInterface

      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'reserved_ips'),
        null,
        {
          Authorization: `Bearer ${doCredentials.accessToken}`,
        },
      )

      return response.reserved_ips || []
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.DO_FAIL_TO_SYNC_ELASTICIP)
    }
  }
}
