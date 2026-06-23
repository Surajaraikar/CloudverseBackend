import { VirtualMachine } from '@azure/arm-compute'
import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { HuaweiCredentialsInterface } from '../../../../../common/interfaces/huawei/huawei-credentials.interface'
import { HttpUtils } from '../../../../../utils'
import { HuaweiUtils } from '../../../../../utils/huawei.utils'
import { SecurityService } from '../../../../security/security.service'

enum HuaweiCloudInstance {
  INTERNATIONAL = 'International',
  CHINA = 'China',
  EUROPE = 'Europe',
}

@Injectable()
export class HuaweiFileStorageService
  implements CloudApiMethodsInterface<VirtualMachine>
{
  constructor(private readonly securityService: SecurityService) {}

  /**
   * Get the appropriate SFS Turbo domain based on cloud instance
   */
  private getSfsTurboDomain(cloudInstance: string): string {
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
      const sfsTurboDomain = this.getSfsTurboDomain(cloudInstance)

      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )
      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const regionProjects = variant?.regionProjects || []
      const sfsList = []

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      await Promise.allSettled(
        regionProjects.map(async (project) => {
          const listSFSRequest = {
            method: 'GET',
            url: `https://sfs-turbo.${project.name}.${sfsTurboDomain}/v1/${project.id}/sfs-turbo/shares/detail`,
          }
          const op = signer.sign(
            signer.makeHttpRequest(listSFSRequest.method, listSFSRequest.url),
          )

          const response = await HttpUtils.getJson(
            listSFSRequest.url,
            {},
            op.headers,
          )
          if (response?.shares && response?.shares?.length > 0) {
            sfsList.push(
              ...response.shares.map((sfs) => ({
                ...sfs,
                regionId: project.name,
              })),
            )
          }
        }),
      )
      return sfsList
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.HUAWEI_FAIL_TO_SYNC_FILE_STORAGE,
      )
    }
  }
}
