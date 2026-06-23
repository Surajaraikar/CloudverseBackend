import {
  buildClient,
  CommitmentPolicy,
  KmsKeyringNode,
} from '@aws-crypto/client-node'
import { randomBytes } from 'crypto'
import { CipherData } from '@common/types/cipher-credentials'
import _ from 'lodash'
import { InternalServerErrorException } from '@nestjs/common'

namespace AwsKmsUtils {
  export const encryptKey = async (data: any): Promise<CipherData> => {
    try {
      const oldData = _.cloneDeep(data)
      const keyIds = [process.env.AWS_KMS_KEY_ID]
      const generatorKeyId = process.env.AWS_KMS_GENERATOR_KEY_ID

      const { encrypt } = buildClient(
        CommitmentPolicy.REQUIRE_ENCRYPT_REQUIRE_DECRYPT,
      )
      const keyring = new KmsKeyringNode({ generatorKeyId, keyIds })
      const salt = genSalt()

      const { result } = await encrypt(keyring, JSON.stringify(oldData), {
        encryptionContext: { salt },
      })

      return {
        salt,
        cipher: result.toString('base64') || '',
      }
    } catch (error) {
      console.error(`[encryptKey] Encryption failed: ${error.message}`, error)
      throw new InternalServerErrorException('Encryption failed')
    }
  }

  export const decryptKey = async (data: CipherData) => {
    const { salt, cipher } = data
    const keyIds = [process.env.AWS_KMS_KEY_ID]
    const generatorKeyId = process.env.AWS_KMS_GENERATOR_KEY_ID

    const { decrypt } = buildClient(
      CommitmentPolicy.REQUIRE_ENCRYPT_REQUIRE_DECRYPT,
    )
    const keyring = new KmsKeyringNode({ generatorKeyId, keyIds })

    const { plaintext, messageHeader } = await decrypt(
      keyring,
      Buffer.from(cipher, 'base64'),
    )
    const { encryptionContext } = messageHeader
    if (encryptionContext.salt !== salt) {
      throw new Error('Encryption Context does not match expected values')
    }

    return JSON.parse(plaintext.toString())
  }

  const genSalt = (length = 32) => {
    return randomBytes(length).toString('hex')
  }

  export const buildKeyFromCipher = (decryptedData: CipherData) => {
    return !_.isEmpty(decryptedData) &&
      decryptedData?.salt &&
      decryptedData?.cipher
      ? `CLOUD-PROVIDER-DRIVER-cipher-${decryptedData?.salt}-${decryptedData?.cipher}`
      : null
  }
}

export default AwsKmsUtils
