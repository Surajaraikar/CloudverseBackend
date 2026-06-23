import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import {
  DoCeLoadBalancerInterface,
  DoCredentialsInterface,
} from '../../../../../common/interfaces/do/index'
import { DOApiUri } from '../../../../../common/constants/cloudinit.constant'
import { HttpUtils } from '../../../../../utils'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class DoCeLoadBalancerService
  implements CloudApiMethodsInterface<DoCeLoadBalancerInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<DoCeLoadBalancerInterface[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const doCredentials = decryptedCredentials as DoCredentialsInterface

      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'load_balancers'),
        null,
        {
          Authorization: `Bearer ${doCredentials.accessToken}`,
        },
      )
      return response.load_balancers || []
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.DO_FAIL_TO_SYNC_LOAD_BALANCER,
      )
    }
  }
}
