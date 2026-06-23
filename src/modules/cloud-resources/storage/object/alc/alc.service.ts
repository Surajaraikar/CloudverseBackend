import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import OSS from 'ali-oss'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { SecurityService } from '../../../../security/security.service'

@Injectable()
export class AlcObjectStorageService implements CloudApiMethodsInterface<any> {
  constructor(private readonly securityService: SecurityService) {}

  private logger = new Logger(AlcObjectStorageService.name)
  async fetchAll(integration: Integration): Promise<any[]> {
    const { orgId, id, credentials } = integration
    let arrData = []
    try {
      arrData = await this.getByRegion(credentials as CipherData)
    } catch (e) {
      this.logger.warn(
        `${ErrorMessage.ALC_FAILED_TO_SYNC_STORAGE_OBJECT} ${id}: ${e.message}`,
      )
    }
    return arrData
  }

  async getByRegion(credentials: CipherData) {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const regionId = 'oss-cn-hangzhou'
    const client = new OSS({
      region: regionId,
      accessKeyId: decryptedCredentials.accessKeyId,
      accessKeySecret: decryptedCredentials.accessKeySecret,
    })
    const data = await client.listBuckets()
    return data.buckets || []
  }
}
