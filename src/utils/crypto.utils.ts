import * as crypto from 'crypto'

namespace CryptoUtils {
  export const isPrivateKey = (
    privateKey: string,
    algo = 'RSA-SHA256',
  ): boolean => {
    try {
      const signer = crypto.createSign(algo)
      signer.sign(privateKey, 'base64')
      return true
    } catch (e) {
      return false
    }
  }

  export const randomNumber = (min: number, max: number): number => {
    return (
      (parseInt(crypto.randomBytes(4).toString('hex'), 16) % (max - min)) + min
    )
  }
}

export default CryptoUtils
