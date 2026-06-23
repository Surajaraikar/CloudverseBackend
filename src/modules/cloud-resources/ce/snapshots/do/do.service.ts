import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { HttpUtils } from '../../../../../utils'
import { DOApiUri } from '../../../../../common/constants/cloudinit.constant'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import {
  DoCredentialsInterface,
  DoCeSnapshotInterface,
} from '../../../../../common/interfaces/do'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class DoCeSnapshotService
  implements CloudApiMethodsInterface<DoCeSnapshotInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<DoCeSnapshotInterface[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const doCredentials = decryptedCredentials as DoCredentialsInterface

      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'snapshots'),
        null,
        {
          Authorization: `Bearer ${doCredentials.accessToken}`,
        },
      )

      return response.snapshots || []
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.DO_FAIL_TO_SYNC_SNAPSHOT)
    }
  }
}
