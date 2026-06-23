import { VirtualMachine } from '@azure/arm-compute'
import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { HuaweiCredentialsInterface } from '../../../../../common/interfaces/huawei/huawei-credentials.interface'
import { HuaweiUtils } from '../../../../../utils/huawei.utils'
import ObsClient from 'esdk-obs-nodejs'
import { SecurityService } from '../../../../security/security.service'

enum HuaweiCloudInstance {
  INTERNATIONAL = 'International',
  CHINA = 'China',
  EUROPE = 'Europe',
}

@Injectable()
export class HuaweiObjectStorageService
  implements CloudApiMethodsInterface<VirtualMachine>
{
  constructor(private readonly securityService: SecurityService) {}

  /**
   * Get the appropriate OBS domain based on cloud instance
   */
  private getObsDomain(cloudInstance: string): string {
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
      const obsDomain = this.getObsDomain(cloudInstance)

      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )
      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const regionProjects = variant?.regionProjects || []
      const bucketList = {}

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      await Promise.allSettled(
        regionProjects.map(async (project) => {
          const obsClient = new ObsClient({
            access_key_id: accessKey,
            secret_access_key: secretKey,
            server: `https://obs.${project.name}.${obsDomain}`,
          })
          const response = await obsClient.listBuckets()
          const {
            InterfaceResult: { Buckets },
          } = response

          if (Buckets && Buckets.length > 0) {
            Buckets.forEach((bucket) => {
              if (!bucketList[`${bucket.Location}@${bucket.BucketName}`]) {
                bucketList[`${bucket.Location}@${bucket.BucketName}`] = {
                  name: bucket.BucketName,
                  created: bucket.CreationDate,
                  regionId: bucket.Location,
                }
              }
            })
          }
        }),
      )
      return Object.values(bucketList)
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.HUAWEI_FAIL_TO_SYNC_OSS)
    }
  }
}
