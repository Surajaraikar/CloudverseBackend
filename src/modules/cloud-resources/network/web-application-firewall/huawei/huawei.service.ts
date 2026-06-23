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
export class HuaweiWafService
  implements CloudApiMethodsInterface<VirtualMachine>
{
  constructor(private readonly securityService: SecurityService) {}

  private getWafDomain(cloudInstance: string): string {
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
      const wafDomain = this.getWafDomain(cloudInstance)

      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )

      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const regionProjects = variant?.regionProjects || []
      const wafList = []

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      await Promise.allSettled(
        regionProjects.map(async (project) => {
          const listWafRequest = {
            method: 'GET',
            url: `https://waf.${project.name}.${wafDomain}/v1/${project.id}/waf/policy`,
            headers: {
              'Content-Type': 'application/json;charset=utf8',
            },
          }
          const op = signer.sign(
            signer.makeHttpRequest(
              listWafRequest.method,
              listWafRequest.url,
              listWafRequest.headers,
            ),
          )
          const response = await HttpUtils.getJson(
            listWafRequest.url,
            {},
            op.headers,
          )
          if (response?.items && response?.items?.length > 0) {
            wafList.push(
              ...response.items.map((policy) => ({
                ...policy,
                regionId: project.name,
              })),
            )
          }
        }),
      )
      return wafList
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.HUAWEI_FAIL_TO_SYNC_WEB_APPLICATION_FIREWALL,
      )
    }
  }
}
