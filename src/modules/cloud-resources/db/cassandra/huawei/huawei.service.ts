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
export class HuaweiCassandraService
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
        credentials as CipherData,
      )
      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const regionProjects = variant?.regionProjects || []
      const cassandraList = []

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      await Promise.allSettled(
        regionProjects.map(async (project) => {
          const listCassandraRequest = {
            method: 'GET',
            url: `https://gaussdb-nosql.${project.name}.${gaussDbNoSqlDomain}/v3/${project.id}/instances?datastore_type=cassandra`,
            headers: {
              'Content-Type': 'application/json',
            },
          }
          const op = signer.sign(
            signer.makeHttpRequest(
              listCassandraRequest.method,
              listCassandraRequest.url,
              listCassandraRequest.headers,
            ),
          )
          const response = await HttpUtils.getJson(
            listCassandraRequest.url,
            {},
            op.headers,
          )
          if (response?.instances && response?.instances?.length > 0) {
            cassandraList.push(
              ...response.instances.map((vm) => ({
                ...vm,
                regionId: project.name,
              })),
            )
          }
        }),
      )
      return cassandraList
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.HUAWEI_FAIL_TO_SYNC_CASSANDRA_DB,
      )
    }
  }
}
