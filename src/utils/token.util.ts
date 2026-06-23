import { sign, verify, JwtPayload } from 'jsonwebtoken'
import * as crypto from 'crypto'

class TokenUtil {
  static readonly key: Buffer = process.env.AES_KEY_32
    ? Buffer.from(process.env.AES_KEY_32)
    : crypto.randomBytes(32)
  static readonly iv: Buffer = process.env.AES_IV_16
    ? Buffer.from(process.env.AES_IV_16)
    : crypto.randomBytes(16)

  static decodeTokenJwt(token: string, key: string): string | JwtPayload {
    try {
      return verify(token, key)
    } catch (err) {
      throw new Error('Invalid Token')
    }
  }

  static createTokenJwt(
    payload: Record<any, any>,
    secret: string,
    expire = true,
  ): string {
    return sign(
      {
        ...payload,
      },
      secret,
      expire
        ? { expiresIn: process.env.JWT_MAX_AGE_SESSION || '24h' }
        : undefined,
    )
  }

  //Encrypting text
  static encryptTokenAes(plaintext: string): string {
    const cipher = crypto.createCipheriv(
      'aes-256-cbc',
      TokenUtil.key,
      TokenUtil.iv,
    )
    let encrypted = cipher.update(plaintext, 'utf8', 'hex')
    encrypted += cipher.final('hex')
    return encrypted
  }

  // Decrypting text
  static decryptTokenAes(ciphertext: string): string {
    const decipher = crypto.createDecipheriv(
      'aes-256-cbc',
      TokenUtil.key,
      TokenUtil.iv,
    )
    let decrypted = decipher.update(ciphertext, 'hex', 'utf8')
    decrypted += decipher.final('utf8')
    return decrypted
  }
}

export default TokenUtil
