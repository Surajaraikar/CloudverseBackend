import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { ErrorMessage } from '../../../common/constants/error-message.constant'
import { HuaweiCredentialsDto } from '../../../common/dtos/huawei-credentials.dto'
import { CipherData } from '../../../common/types/cipher-credentials'
import { HttpUtils } from '../../../utils'
import { HuaweiUtils } from '../../../utils/huawei.utils'
import { Integration } from '../../integrations/entities/integration.entity'
import { SecurityService } from '../../security/security.service'

enum HuaweiCloudInstance {
  INTERNATIONAL = 'International',
  CHINA = 'China',
  EUROPE = 'Europe',
}

@Injectable()
export class CloudAuthHuaweiService {
  private logger = new Logger(CloudAuthHuaweiService.name)

  constructor(private readonly securityService: SecurityService) {}

  /**
   * Get the appropriate IAM endpoint based on cloud instance
   */
  private getIamEndpoint(cloudInstance: string): string {
    const endpoints = {
      [HuaweiCloudInstance.INTERNATIONAL]:
        'https://iam.ap-southeast-3.myhuaweicloud.com',
      [HuaweiCloudInstance.CHINA]: 'https://iam.cn-north-4.myhuaweicloud.com',
      [HuaweiCloudInstance.EUROPE]: 'https://iam.myhuaweicloud.eu',
    }

    return (
      endpoints[cloudInstance] || endpoints[HuaweiCloudInstance.INTERNATIONAL]
    )
  }

  async getRegionProjects(integration: Integration): Promise<any[]> {
    // Get list region and projects then map them together
    const decryptedCredentials = await this.securityService.decrypt(
      integration.credentials as CipherData,
    )
    const { accessKey, secretKey } = decryptedCredentials
    const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)

    const cloudInstance =
      (await this.securityService.decrypt(
        integration.variant?.cloudInstance,
      )) || HuaweiCloudInstance.INTERNATIONAL

    this.logger.log(
      'Getting region projects for Huawei Cloud integration',
      cloudInstance,
    )
    const iamEndpoint = this.getIamEndpoint(cloudInstance)

    const getListRegionRequest = {
      method: 'GET',
      url: `${iamEndpoint}/v3/regions`,
    }
    let op = signer.sign(
      signer.makeHttpRequest(
        getListRegionRequest.method,
        getListRegionRequest.url,
      ),
    )
    const listRegionResponse = await HttpUtils.getJson(
      getListRegionRequest.url,
      {},
      op.headers,
    )

    // List region ids
    const regionIdsDict = new Set()

    listRegionResponse?.regions?.forEach((region) => {
      regionIdsDict.add(region.id)
    })

    const getListProjectRequest = {
      method: 'GET',
      url: `${iamEndpoint}/v3/projects`,
    }
    op = signer.sign(
      signer.makeHttpRequest(
        getListProjectRequest.method,
        getListProjectRequest.url,
      ),
    )
    const listProjectResponse = await HttpUtils.getJson(
      getListProjectRequest.url,
      {},
      op.headers,
    )
    return listProjectResponse?.projects
      ?.filter((item) => regionIdsDict.has(item.name))
      .map((project) => ({
        id: project.id,
        name: project.name,
      }))
  }

  async checkAccess(integration: Integration): Promise<boolean> {
    try {
      await this.getRegionProjects(integration)
    } catch (e) {
      this.logger.warn(e)
      throw new BadRequestException(ErrorMessage.INVALID_CREDENTIALS)
    }
    return true
  }

  async getCallerIdentity(credentials: CipherData, cloudInstance?: string) {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as HuaweiCredentialsDto
    const { accessKey, secretKey } = decryptedCredentials
    const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)

    const iamEndpoint = this.getIamEndpoint(
      cloudInstance || HuaweiCloudInstance.INTERNATIONAL,
    )

    const request = {
      method: 'GET',
      url: `${iamEndpoint}/v3.0/OS-CREDENTIAL/credentials/${accessKey}`,
    }
    try {
      const op = signer.sign(
        signer.makeHttpRequest(request.method, request.url),
      )
      const response = await HttpUtils.getJson(request.url, {}, op.headers)
      return response?.credential?.user_id
    } catch (e) {
      this.logger.warn(e)
      throw new BadRequestException(ErrorMessage.INVALID_CREDENTIALS)
    }
  }
}
