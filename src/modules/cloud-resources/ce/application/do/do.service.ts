import { Integration } from '@prisma/client'
import { Injectable, InternalServerErrorException } from '@nestjs/common'

import { DOApiUri } from '@common/constants/cloudinit.constant'
import { HttpUtils } from '@utils'
import { CipherData } from '@common/types/cipher-credentials'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import { DoCredentialsInterface } from '@common/interfaces/do'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { DoApplicationInterface } from '@common/interfaces/do'

@Injectable()
export class DoApplicationService
  implements CloudApiMethodsInterface<DoApplicationInterface>
{
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(integration: Integration): Promise<DoApplicationInterface[]> {
    const { credentials } = integration
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials as CipherData,
    )) as DoCredentialsInterface

    const results = await this.getDOApplications(
      [],
      decryptedCredentials.accessToken,
    )

    return results || []
  }

  private async getDOApplications(
    results: DoApplicationInterface[],
    accessToken: string,
    page: number = 1,
  ): Promise<DoApplicationInterface[]> {
    try {
      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'apps'),
        {
          per_page: 200,
          page,
        },
        {
          Authorization: `Bearer ${accessToken}`,
        },
      )

      const apps: DoApplicationInterface[] = response?.apps || []
      results = [...results, ...apps]

      if (response?.links?.pages?.next) {
        page = page + 1
        return await this.getDOApplications(results, accessToken, page)
      }

      return results
    } catch (e) {
      throw new InternalServerErrorException(
        `${ErrorMessage.DO_FAIL_TO_SYNC_APPLICATION} - ${e}`,
      )
    }
  }
}
