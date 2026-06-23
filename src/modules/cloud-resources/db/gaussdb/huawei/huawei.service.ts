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
export class HuaweiGaussdbService
  implements CloudApiMethodsInterface<VirtualMachine>
{
  constructor(private readonly securityService: SecurityService) {}

  /**
   * Get the appropriate GaussDB OpenGauss domain based on cloud instance
   */
  private getGaussDbOpenGaussDomain(cloudInstance: string): string {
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
      const gaussDbOpenGaussDomain =
        this.getGaussDbOpenGaussDomain(cloudInstance)

      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )

      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const regionProjects = variant?.regionProjects || []
      const gaussdbList = []

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      await Promise.allSettled(
        regionProjects.map(async (project) => {
          const listGaussdbRequest = {
            method: 'GET',
            url: `https://gaussdb-opengauss.${project.name}.${gaussDbOpenGaussDomain}/v3/${project.id}/instances`,
            headers: {
              'Content-Type': 'application/json;charset=UTF-8',
            },
          }
          const op = signer.sign(
            signer.makeHttpRequest(
              listGaussdbRequest.method,
              listGaussdbRequest.url,
              listGaussdbRequest.headers,
            ),
          )
          const response = await HttpUtils.getJson(
            listGaussdbRequest.url,
            {},
            op.headers,
          )
          if (response?.instances && response?.instances?.length > 0) {
            gaussdbList.push(
              ...response.instances.map((vm) => ({
                ...vm,
                regionId: project.name,
              })),
            )
          }
        }),
      )
      return gaussdbList
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.HUAWEI_FAIL_TO_SYNC_GAUSSDB)
    }
  }
}
