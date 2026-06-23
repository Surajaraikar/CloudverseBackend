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
export class HuaweiDdsService
  implements CloudApiMethodsInterface<VirtualMachine>
{
  constructor(private readonly securityService: SecurityService) {}

  /**
   * Get the appropriate DDS domain based on cloud instance
   */
  private getDdsDomain(cloudInstance: string): string {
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
      const ddsDomain = this.getDdsDomain(cloudInstance)

      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const regionProjects = variant?.regionProjects || []
      const DdsList = []

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      await Promise.allSettled(
        regionProjects.map(async (project) => {
          const listDdsRequest = {
            method: 'GET',
            url: `https://dds.${project.name}.${ddsDomain}/v3/${project.id}/instances`,
            headers: {
              'Content-Type': 'application/json',
            },
          }
          const op = signer.sign(
            signer.makeHttpRequest(
              listDdsRequest.method,
              listDdsRequest.url,
              listDdsRequest.headers,
            ),
          )
          const response = await HttpUtils.getJson(
            listDdsRequest.url,
            {},
            op.headers,
          )
          if (response?.instances && response?.instances?.length > 0) {
            DdsList.push(
              ...response.instances.map((dds) => ({
                ...dds,
                regionId: project.name,
              })),
            )
          }
        }),
      )
      return DdsList
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.HUAWEI_FAIL_TO_SYNC_DDS)
    }
  }
}
