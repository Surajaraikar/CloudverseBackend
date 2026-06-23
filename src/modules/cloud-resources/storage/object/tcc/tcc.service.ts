import { BadRequestException, Injectable } from '@nestjs/common'

const COS = require('cos-nodejs-sdk-v5')
import { Integration } from '@prisma/client'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { TccObjectStorageInterface } from '@common/interfaces/tencent/tcc-object-storage.interface'
import { TencentCredentialsInterface } from '@common/interfaces/tencent/tcc-credentials.interface'
import TccUtils from '@utils/tcc.utils'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class TccObjectStorageService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccObjectStorageInterface>
{
  constructor(securityService: SecurityService) {
    super(securityService)
  }

  async fetchAll(
    integration: Integration,
  ): Promise<TccObjectStorageInterface[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )

      const cosClient = new COS({
        SecretId: (decryptedCredentials as TencentCredentialsInterface)
          .secretId,
        SecretKey: (decryptedCredentials as TencentCredentialsInterface)
          .secretKey,
      })
      const regions = TccUtils.getAllRegions()
      const objectStorages: TccObjectStorageInterface[] = []
      for (const region of regions) {
        // getService only allow max 20 requests/second
        // TODO: handle send max 20 requests/second
        const res = await cosClient.getService({
          Region: region,
        })
        objectStorages.push(...res.Buckets)
      }
      return objectStorages
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_OBJECT_STORAGE,
      )
    }
  }
}
