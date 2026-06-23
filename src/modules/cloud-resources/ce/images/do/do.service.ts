import { Integration } from '@prisma/client'
import { Injectable, InternalServerErrorException } from '@nestjs/common'
import { DOApiUri } from '../../../../../common/constants/cloudinit.constant'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { DoCeImageInterface } from '../../../../../common/interfaces/do/do-ce-image.interface'
import { ArrayUtils, HttpUtils } from '../../../../../utils'
import { DoCredentialsInterface } from '../../../../../common/interfaces/do/do-credentials.interface'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class DoCeImageService
  implements CloudApiMethodsInterface<DoCeImageInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<DoCeImageInterface[]> {
    const { credentials } = integration
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials as CipherData,
    )) as DoCredentialsInterface

    const results = await this.getDOImages([], decryptedCredentials.accessToken)

    return results || []
  }

  private async getDOImages(
    results: DoCeImageInterface[],
    accessToken: string,
    page: number = 1,
  ): Promise<DoCeImageInterface[]> {
    try {
      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'images'),
        {
          per_page: 200,
          page,
        },
        {
          Authorization: `Bearer ${accessToken}`,
        },
      )

      const images: DoCeImageInterface[] = response?.images || []
      if (!ArrayUtils.isEmpty(response?.images)) {
        const customImages = images.filter((img) => img.type === 'custom')
        customImages.forEach((image) => {
          results = [...results, image]
        })
      }
      if (response?.links?.pages?.next) {
        page = page + 1
        return await this.getDOImages(results, accessToken, page)
      }

      return results
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DO_FAIL_TO_SYNC_IMAGE,
      )
    }
  }
}
