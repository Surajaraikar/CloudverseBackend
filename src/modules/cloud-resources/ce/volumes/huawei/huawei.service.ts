import { VirtualMachine } from '@azure/arm-compute'
import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { HuaweiCredentialsInterface } from '../../../../../common/interfaces/huawei/huawei-credentials.interface'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { HttpUtils } from '../../../../../utils'
import { HuaweiUtils } from '../../../../../utils/huawei.utils'
import { SecurityService } from '../../../../security/security.service'

enum HuaweiCloudInstance {
  INTERNATIONAL = 'International',
  CHINA = 'China',
  EUROPE = 'Europe',
}

@Injectable()
export class HuaweiCeVolumeService
  implements CloudApiMethodsInterface<VirtualMachine>
{
  constructor(private readonly securityService: SecurityService) {}

  /**
   * Get the appropriate EVS domain based on cloud instance
   */
  private getEvsDomain(cloudInstance: string): string {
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
      const evsDomain = this.getEvsDomain(cloudInstance)

      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const regionProjects = variant?.regionProjects || []
      const volumeList = []

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      await Promise.allSettled(
        regionProjects.map(async (project) => {
          const listVlmRequest = {
            method: 'GET',
            url: `https://evs.${project.name}.${evsDomain}/v2/${project.id}/cloudvolumes/detail`,
          }
          const op = signer.sign(
            signer.makeHttpRequest(listVlmRequest.method, listVlmRequest.url),
          )

          const response = await HttpUtils.getJson(
            listVlmRequest.url,
            {},
            op.headers,
          )
          if (response?.volumes && response?.volumes?.length > 0) {
            volumeList.push(
              ...response.volumes.map((vm) => ({
                ...vm,
                regionId: project.name,
              })),
            )
          }
        }),
      )
      return volumeList
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.HUAWEI_FAIL_TO_SYNC_VOLUME)
    }
  }
}
