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
export class HuaweiUgoEvaluationProjectService
  implements CloudApiMethodsInterface<VirtualMachine>
{
  constructor(private readonly securityService: SecurityService) {}

  private getUgoDomain(cloudInstance: string): string {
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
      const ugoDomain = this.getUgoDomain(cloudInstance)

      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )
      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const regionProjects = variant?.regionProjects || []
      const ugoEvaluationProjectList = []

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      await Promise.allSettled(
        regionProjects.map(async (project) => {
          const listUgoEvaluationProjectRequest = {
            method: 'GET',
            url: `https://ugo.${project.name}.${ugoDomain}/v1/${project.id}/evaluation-projects`,
            headers: {
              'Content-Type': 'application/json',
            },
          }
          const op = signer.sign(
            signer.makeHttpRequest(
              listUgoEvaluationProjectRequest.method,
              listUgoEvaluationProjectRequest.url,
              listUgoEvaluationProjectRequest.headers,
            ),
          )
          const response = await HttpUtils.getJson(
            listUgoEvaluationProjectRequest.url,
            {},
            op.headers,
          )
          if (response?.instances && response?.instances?.length > 0) {
            ugoEvaluationProjectList.push(
              ...response.instances.map((vm) => ({
                ...vm,
                regionId: project.name,
              })),
            )
          }
        }),
      )
      return ugoEvaluationProjectList
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.HUAWEI_FAIL_TO_SYNC_UGO_EVALUATION,
      )
    }
  }
}
