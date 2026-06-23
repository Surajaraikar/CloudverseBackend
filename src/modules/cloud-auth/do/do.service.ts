import { IntegrationMethod } from '../../../@generated/prisma-nestjs-graphql/prisma/integration-method.enum'
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  DoCredentialsInterface,
  DoAccountInfoInterface,
} from '../../../common/interfaces/do/index'
import { ArrayUtils, HttpUtils, Time } from '../../../utils'
import { DOApiUri } from '../../../common/constants/cloudinit.constant'
import { ErrorMessage } from '../../../common/constants/error-message.constant'
import { DOCallbackDto } from './dto/callback.dto'
import { DoCredentialsDto } from '../../../common/dtos/do-credential.dto'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'

@Injectable()
export class CloudAuthDoService {
  private logger = new Logger(CloudAuthDoService.name)
  private readonly doOauthURL = process.env.DO_API_OAUTH_URI

  constructor(private readonly securityService: SecurityService) {}

  async getCallerIdentity(credentials: CipherData): Promise<string> {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as DoCredentialsDto
    const { accessToken } = decryptedCredentials as DoCredentialsInterface

    // check personal token and cloud indentity exist
    const { team } = await this.getUserDoInfo(accessToken)

    return (team as any).uuid || ''
  }

  protected buildUriPostToken(data: DOCallbackDto) {
    const { code } = data
    const path = `${this.doOauthURL}/token?grant_type=authorization_code&code=${code}&client_id=${process.env.DO_CLIENT_ID}&client_secret=${process.env.DO_CLIENT_SECRET}&redirect_uri=${process.env.DO_REDIRECT_URI}`
    return path
  }

  protected buildUriPostRefreshToken(refreshToken: string) {
    const path = `${this.doOauthURL}/token?grant_type=refresh_token&refresh_token=${refreshToken}`
    return path
  }

  async getDoCredentials(
    integration: Integration,
  ): Promise<DoCredentialsInterface> {
    const { credentials, cloudIdentity, integrationMethod } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    if (
      !decryptedCredentials ||
      ArrayUtils.isEmpty(Object.keys(decryptedCredentials))
    ) {
      throw new BadRequestException(ErrorMessage.DO_CREDENTIALS_FAILED)
    }
    const currentCredentials =
      decryptedCredentials as unknown as DoCredentialsInterface

    // Check expire credentials if type OAUTH
    if (
      integrationMethod === IntegrationMethod.ADMIN_IDENTITY &&
      Time.isExpired(currentCredentials?.expiration)
    ) {
      return await this.getCredentialFromDoByRefreshToken(
        currentCredentials.refreshToken,
      )
    }

    const { team } = await this.getUserDoInfo(currentCredentials.accessToken)
    if ((team as any)?.uuid !== cloudIdentity) {
      this.logger.warn(
        `${ErrorMessage.INVALID_CREDENTIALS} - check cloud identity ${
          (team as any)?.uuid
        } # ${cloudIdentity}`,
      )
      throw new BadRequestException(ErrorMessage.INVALID_CREDENTIALS)
    }

    return currentCredentials
  }

  async getCredentialFromDoByCode(
    doCallback: DOCallbackDto,
  ): Promise<DoCredentialsInterface> {
    try {
      const data = await HttpUtils.postJson(
        this.buildUriPostToken(doCallback),
        {},
        {},
      )
      const { access_token, refresh_token, expires_in } = data
      return {
        accessToken: access_token,
        refreshToken: refresh_token,
        expiration: Time.calculateDateExpire(expires_in),
      }
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  async getCredentialFromDoByRefreshToken(
    refreshToken: string,
  ): Promise<DoCredentialsInterface> {
    try {
      const data = await HttpUtils.postJson(
        this.buildUriPostRefreshToken(refreshToken),
        {},
        {},
      )
      const { access_token, refresh_token, expires_in } = data
      return {
        accessToken: access_token,
        refreshToken: refresh_token,
        expiration: Time.calculateDateExpire(expires_in),
      }
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  async getUserDoInfo(personalToken: string): Promise<DoAccountInfoInterface> {
    try {
      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'account'),
        {},
        {
          Authorization: `Bearer ${personalToken}`,
        },
      )
      const accountInfo = response.account as DoAccountInfoInterface
      return accountInfo
    } catch (e) {
      this.logger.error(ErrorMessage.DO_PERSONAL_TOKEN_INVALID + ' ' + e)
      throw new BadRequestException(ErrorMessage.DO_PERSONAL_TOKEN_INVALID)
    }
  }
}
