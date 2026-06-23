import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CryptoUtils } from '../../../src/utils'

export namespace UserFaker {
  export const getOne = (): CurrentUserInterface => {
    return {
      id: 1,
      orgId: 7,
      orgName: 'vng-campus',
      email: 'test@vng.com.vn',
      accessToken: '',
    }
  }

  export const generateString = (len: number): string => {
    let result = ''
    const characters =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    const charactersLength = characters.length
    for (let i = 0; i < len; i++) {
      result += characters.charAt(
        Math.floor(CryptoUtils.randomNumber(0, charactersLength)),
      )
    }
    return result
  }
}
