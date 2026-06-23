import { Integration } from '@prisma/client'
import {
  DoCeVolumeInterface,
  DoCredentialsInterface,
} from '../../../../../common/interfaces/do/index'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { HttpUtils } from '../../../../../utils'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { DOApiUri } from '../../../../../common/constants/cloudinit.constant'
import { BadRequestException, Injectable } from '@nestjs/common'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class DoCeVolumeService
  implements CloudApiMethodsInterface<DoCeVolumeInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<DoCeVolumeInterface[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = (await this.securityService.decrypt(
        credentials as CipherData,
      )) as DoCredentialsInterface

      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'volumes'),
        null,
        {
          Authorization: `Bearer ${decryptedCredentials.accessToken}`,
        },
      )

      return response.volumes || []
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.DO_FAIL_TO_SYNC_VOLUME)
    }
  }
}
