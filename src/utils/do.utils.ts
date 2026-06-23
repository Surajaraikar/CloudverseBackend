import { CloudProvider } from '@prisma/client'
import Base64Utils from './base64.utils'
import TokenUtil from './token.util'

namespace DOUtils {
  export const generateAuthorizationLink = async (integrationInfo) => {
    const authorizationHost = process.env.DO_AUTHORIZATION_HOST
    const clientId = process.env.DO_CLIENT_ID
    const redirectUri = process.env.DO_REDIRECT_URI
    const responseType = 'code'
    const scope = encodeURIComponent('read write')
    const callbackToken = TokenUtil.createTokenJwt(
      integrationInfo,
      process.env.JWT_SECRET,
    )

    const state = await Base64Utils.encode(
      JSON.stringify({
        callbackToken,
        provider: CloudProvider.DO,
      }),
    )

    return (
      `${authorizationHost}` +
      `?client_id=${clientId}` +
      `&redirect_uri=${redirectUri}` +
      `&state=${state}` +
      `&scope=${scope}` +
      `&response_type=${responseType}`
    )
  }
}

export default DOUtils
