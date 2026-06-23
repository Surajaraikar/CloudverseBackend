import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration, IntegrationMethod } from '@prisma/client'
import * as TencentCloud from 'tencentcloud-sdk-nodejs'

import { ErrorMessage } from '@common/constants/error-message.constant'
import { TencentCredentialsDto } from '@common/dtos/tencent-credentials.dto'
import {
  ClientConfig,
  Credential,
} from 'tencentcloud-sdk-nodejs/tencentcloud/common/interface'
import { CipherData } from '../../../common/types/cipher-credentials'
import { SecurityService } from '../../security/security.service'

const CvmClient = TencentCloud.cvm.v20170312.Client
const StsClient = TencentCloud.sts.v20180813.Client

@Injectable()
export class CloudAuthTencentService {
  constructor(private readonly securityService: SecurityService) {}

  private logger = new Logger(CloudAuthTencentService.name)
  async getTencentCredentials(integration: Integration): Promise<CipherData> {
    const { credentials, integrationMethod, cloudIdentity } = integration

    if (integrationMethod === IntegrationMethod.ADMIN_IDENTITY) {
      // TODO: implement this when it's ready
    }

    const currentCredentials = credentials as unknown as CipherData

    try {
      const newCloudIdentity = await this.getCallerIdentity(currentCredentials)
      if (newCloudIdentity !== cloudIdentity) {
        this.logger.warn(
          `${ErrorMessage.INVALID_CREDENTIALS} - check cloud identity ${newCloudIdentity} # ${cloudIdentity}`,
        )
        throw new BadRequestException(ErrorMessage.INVALID_CREDENTIALS)
      }
    } catch (error) {
      this.logger.error(
        `Get Tencent Credentials ${ErrorMessage.INVALID_CREDENTIALS} - Integration: OrgId ${integration.orgId} - id ${integration.id} - name: ${integration.name} `,
      )
      throw new BadRequestException(ErrorMessage.INVALID_CREDENTIALS)
    }

    return currentCredentials
  }

  async getCallerIdentity(credentials: CipherData): Promise<string> {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as TencentCredentialsDto
    const clientConfig: ClientConfig = {
      // Tencent Cloud authentication information
      credential: {
        ...decryptedCredentials,
      },
      // Product region:
      region: 'ap-singapore',
      // Optional instance configuration
      profile: {
        signMethod: 'HmacSHA256', // Signature algorithm
        httpProfile: {
          reqMethod: 'POST', // Request method
          reqTimeout: 30, // Request timeout period in seconds, which is 60s by default
        },
      },
    }
    const client = new StsClient(clientConfig)

    try {
      const response = await client.GetCallerIdentity()
      return response.AccountId
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  async checkAccessStatus(integration: Integration): Promise<boolean> {
    const decryptedCredentials = (await this.securityService.decrypt(
      integration.credentials as CipherData,
    )) as Credential
    const clientConfig: ClientConfig = {
      // Tencent Cloud authentication information
      credential: decryptedCredentials,
      // Product region:
      region: 'ap-singapore',
      // Optional instance configuration
      profile: {
        signMethod: 'HmacSHA256', // Signature algorithm
        httpProfile: {
          reqMethod: 'POST', // Request method
          reqTimeout: 30, // Request timeout period in seconds, which is 60s by default
        },
      },
    }
    // Check access status validity based on the request reponse
    await new CvmClient(clientConfig).DescribeInstances({})

    return true
  }
}
