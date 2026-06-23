import { Integration } from '@prisma/client'
import {
  DoCeNetworkInterface,
  DoCredentialsInterface,
} from '../../../../../common/interfaces/do/index'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { HttpUtils } from '../../../../../utils'
import { DOApiUri } from '../../../../../common/constants/cloudinit.constant'
import { BadRequestException, Injectable } from '@nestjs/common'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class DoCeNetworkService
  implements CloudApiMethodsInterface<DoCeNetworkInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<DoCeNetworkInterface[]> {
    try {
      const { credentials } = integration
      const doCredentials = (await this.securityService.decrypt(
        credentials as CipherData,
      )) as DoCredentialsInterface

      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'vpcs'),
        null,
        {
          Authorization: `Bearer ${doCredentials.accessToken}`,
        },
      )

      return response.vpcs || []
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.DO_FAIL_TO_SYNC_NETWORK)
    }
  }
}
