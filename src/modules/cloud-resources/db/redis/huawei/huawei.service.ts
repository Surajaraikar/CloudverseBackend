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
export class HuaweiRedisService
  implements CloudApiMethodsInterface<VirtualMachine>
{
  constructor(private readonly securityService: SecurityService) {}

  /**
   * Get the appropriate GaussDB NoSQL domain based on cloud instance
   */
  private getGaussDbNoSqlDomain(cloudInstance: string): string {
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
      const gaussDbNoSqlDomain = this.getGaussDbNoSqlDomain(cloudInstance)

      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )
      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const regionProjects = variant?.regionProjects || []
      const redisList = []

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      await Promise.allSettled(
        regionProjects.map(async (project) => {
          const listRedisRequest = {
            method: 'GET',
            url: `https://gaussdb-nosql.${project.name}.${gaussDbNoSqlDomain}/v3/${project.id}/instances?datastore_type=redis`,
            headers: {
              'Content-Type': 'application/json',
            },
          }
          const op = signer.sign(
            signer.makeHttpRequest(
              listRedisRequest.method,
              listRedisRequest.url,
              listRedisRequest.headers,
            ),
          )
          const response = await HttpUtils.getJson(
            listRedisRequest.url,
            {},
            op.headers,
          )
          if (response?.instances && response?.instances?.length > 0) {
            redisList.push(
              ...response.instances.map((vm) => ({
                ...vm,
                regionId: project.name,
              })),
            )
          }
        }),
      )
      return redisList
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.HUAWEI_FAIL_TO_SYNC_REDIS)
    }
  }
}
