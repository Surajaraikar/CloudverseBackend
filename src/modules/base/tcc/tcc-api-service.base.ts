import { Injectable, Logger } from '@nestjs/common'
import {
  ClientConfig as IClientConfig,
  Credential as ICredential,
} from 'tencentcloud-sdk-nodejs/tencentcloud/common/interface'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'

@Injectable()
export class TccApiServiceBase {
  protected logger = new Logger(this.constructor.name)
  constructor(protected readonly securityService: SecurityService) {}
  async getBaseClientConfig(
    credentials: CipherData,
    region = '',
  ): Promise<IClientConfig> {
    const descryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    return {
      // Tencent Cloud authentication information
      credential: {
        ...(descryptedCredentials as unknown as ICredential),
      },
      // Product region
      region,
      // Optional instance configuration
      profile: {
        signMethod: 'HmacSHA256', // Signature algorithm
        httpProfile: {
          reqMethod: 'POST', // Request method
          reqTimeout: 30, // Request timeout period in seconds, which is 60s by default
        },
      },
    }
  }
}
