import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { HuaweiCredentialsInterface } from '@common/interfaces/huawei/huawei-credentials.interface'
import { HttpUtils } from '../../../../../utils'
import { HuaweiUtils } from '@utils/huawei.utils'
import { HuaweiCeImageInterface } from '../../../../../common/interfaces/huawei/huawei-ce-image.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

enum HuaweiCloudInstance {
  INTERNATIONAL = 'International',
  CHINA = 'China',
  EUROPE = 'Europe',
}

@Injectable()
export class HuaweiCeImageService
  implements CloudApiMethodsInterface<HuaweiCeImageInterface>
{
  constructor(private readonly securityService: SecurityService) {}

  /**
   * Get the appropriate IMS domain based on cloud instance
   */
  private getImsDomain(cloudInstance: string): string {
    const domains = {
      [HuaweiCloudInstance.INTERNATIONAL]: 'myhuaweicloud.com',
      [HuaweiCloudInstance.CHINA]: 'myhuaweicloud.com',
      [HuaweiCloudInstance.EUROPE]: 'myhuaweicloud.eu',
    }

    return domains[cloudInstance] || domains[HuaweiCloudInstance.INTERNATIONAL]
  }

  async fetchAll(integration: Integration): Promise<any[]> {
    try {
      const { credentials, variant } = integration
      const cloudInstance =
        variant?.cloudInstance || HuaweiCloudInstance.INTERNATIONAL
      const imsDomain = this.getImsDomain(cloudInstance)

      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const regionProjects = variant?.regionProjects || []
      const imagesList = []

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      await Promise.allSettled(
        regionProjects.map(async (project) => {
          const listImagesRequest = {
            method: 'GET',
            url: `https://ims.${project.name}.${imsDomain}/v2/cloudimages?__imagetype=private`,
          }
          const op = signer.sign(
            signer.makeHttpRequest(
              listImagesRequest.method,
              listImagesRequest.url,
            ),
          )

          const response = await HttpUtils.getJson(
            listImagesRequest.url,
            {},
            op.headers,
          )
          if (response?.images && response?.images?.length > 0) {
            imagesList.push(
              ...response.images.map((image) => ({
                ...image,
                regionId: project.name,
              })),
            )
          }
        }),
      )
      return imagesList
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.HUAWEI_FAIL_TO_SYNC_IMAGE)
    }
  }
}
