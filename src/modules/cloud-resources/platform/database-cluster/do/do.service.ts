import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'

import { DOApiUri } from '@common/constants/cloudinit.constant'
import { HttpUtils } from '@utils'
import { CipherData } from '@common/types/cipher-credentials'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import { DoCredentialsInterface } from '@common/interfaces/do'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { DoDatabaseClusterInterface } from '@common/interfaces/do/do-database-cluster.interface'

@Injectable()
export class DoDatabaseClusterService
  implements CloudApiMethodsInterface<DoDatabaseClusterInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<DoDatabaseClusterInterface[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const doCredentials = decryptedCredentials as DoCredentialsInterface

      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'databases'),
        null,
        {
          Authorization: `Bearer ${doCredentials.accessToken}`,
        },
      )

      return response.databases || []
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.DO_FAIL_TO_SYNC_DATABASE_CLUSTER,
      )
    }
  }
}
