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
export class HuaweiLoadBalancersElasticIPsService
  implements CloudApiMethodsInterface<VirtualMachine>
{
  constructor(private readonly securityService: SecurityService) {}

  /**
   * Get the appropriate ELB domain based on cloud instance
   */
  private getElbDomain(cloudInstance: string): string {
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
      const elbDomain = this.getElbDomain(cloudInstance)

      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const regionProjects = variant?.regionProjects || []
      const balancerList = []

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      await Promise.allSettled(
        regionProjects.map(async (project) => {
          const listBalancerRequest = {
            method: 'GET',
            url: `https://elb.${project.name}.${elbDomain}/v2/${project.id}/elb/loadbalancers`,
          }
          const op = signer.sign(
            signer.makeHttpRequest(
              listBalancerRequest.method,
              listBalancerRequest.url,
            ),
          )

          const response = await HttpUtils.getJson(
            listBalancerRequest.url,
            {},
            op.headers,
          )
          if (response?.loadbalancers && response?.loadbalancers?.length > 0) {
            balancerList.push(
              ...response.loadbalancers.map((sfs) => ({
                ...sfs,
                regionId: project.name,
              })),
            )
          }
        }),
      )
      return balancerList
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.HUAWEI_FAIL_TO_SYNC_BALANCER_ELASTIC_IPS,
      )
    }
  }
}
