import { Injectable, Logger } from '@nestjs/common'
import { CipherData } from '@common/types/cipher-credentials'
import AwsKmsUtils from '@utils/aws.kms.utils'
import { RedisCacheService } from '../redis-cache/redis-cache.service'
import moment from 'moment'
import { DURATION } from '@common/constants/time.constant'

@Injectable()
export class SecurityService {
  constructor(private readonly redisCacheService: RedisCacheService) {}

  private readonly logger = new Logger(SecurityService.name)

  async encrypt(data: any): Promise<CipherData> {
    let cipher = data
    if (data && !data?.cipher && !data?.salt) {
      cipher = await AwsKmsUtils.encryptKey(data)

      // Create key based on cipher, this key will be used to store the cipher in redis
      const key = AwsKmsUtils.buildKeyFromCipher(cipher)
      if (data) {
        try {
          await this.redisCacheService.set(key, data, {
            ttl: DURATION._1_DAY_S,
          })
        } catch (error) {
          this.logger.warn('Cache data encrypt failed! ', error)
        }
      }
    }

    return cipher
  }

  async decrypt(data?: CipherData) {
    let decryptedData: any = data
    if (data && data.cipher && data.salt) {
      const key = AwsKmsUtils.buildKeyFromCipher(data)
      const cacheData = await this.redisCacheService.get(key)

      if (cacheData) {
        if (cacheData?.expiration) {
          cacheData.expiration = moment.utc(cacheData.expiration).toDate()
        }
        return cacheData
      }

      decryptedData = await AwsKmsUtils.decryptKey(data)
      if (decryptedData) {
        try {
          if (decryptedData?.expiration) {
            decryptedData.expiration = moment
              .utc(decryptedData.expiration)
              .toDate()
          }
          await this.redisCacheService.set(key, decryptedData, {
            ttl: DURATION._1_DAY_S,
          })
        } catch (error) {
          this.logger.warn('Cache data decrypt failed! ', error)
        }
      }
    }
    return decryptedData
  }

  async decryptData(data?: CipherData) {
    let decryptedData = data
    if (data && data.cipher && data.salt) {
      const key = AwsKmsUtils.buildKeyFromCipher(data)
      const cacheData = await this.redisCacheService.get(key)

      if (cacheData) {
        return cacheData
      }

      decryptedData = (await AwsKmsUtils.decryptKey(data)) as CipherData
      if (decryptedData) {
        try {
          await this.redisCacheService.set(key, decryptedData, {
            ttl: DURATION._1_DAY_S,
          })
        } catch (error) {
          this.logger.warn('Cache data decrypt failed! ', error)
        }
      }
    }
    return decryptedData
  }

  async decryptMultiple(data: CipherData[]) {
    const keys = data.map((cipher) => AwsKmsUtils.buildKeyFromCipher(cipher))
    const cacheData = await this.redisCacheService.mget(keys)

    for (let i = 0; i < cacheData.length; i++) {
      if (!cacheData[i]) {
        cacheData[i] = await AwsKmsUtils.decryptKey(data[i])
        await this.redisCacheService.set(keys[i], cacheData[i], {
          ttl: DURATION._1_DAY_S,
        })
      }
    }
    return cacheData
  }
}
