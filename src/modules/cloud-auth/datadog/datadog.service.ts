import { ErrorMessage } from '@common/constants/error-message.constant'
import { DatadogCredentialsDto } from '@common/dtos/datadog-credentials.dto'
import { CipherData } from '@common/types/cipher-credentials'
import { v1, v2 } from '@datadog/datadog-api-client'
import { SecurityService } from '@modules/security/security.service'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import DatadogUtils from '@utils/datadog.utils'

@Injectable()
export class CloudAuthDatadogService {
  private logger = new Logger(CloudAuthDatadogService.name)

  constructor(private readonly securityService: SecurityService) {}

  async checkAccess(integration: Integration): Promise<boolean> {
    try {
      const { site, apiKey, applicationKeyId, applicationKey } =
        await this.decryptCredentials(integration.credentials as CipherData)

      if (!apiKey || !applicationKeyId || !applicationKey) return false

      const { authenticationApi } = this.createDatadogApiInstances(
        site,
        apiKey,
        applicationKey,
      )
      const { valid } = await authenticationApi.validate()

      return valid || false
    } catch (error) {
      this.logger.warn(error)
      return false
    }
  }

  async getCallerIdentity(credentials: CipherData) {
    try {
      const { site, apiKey, applicationKeyId, applicationKey } =
        await this.decryptCredentials(credentials)

      const { authenticationApi, keyManagementApi } =
        this.createDatadogApiInstances(site, apiKey, applicationKey)

      const { valid } = await authenticationApi.validate()
      if (!valid) {
        throw new BadRequestException(ErrorMessage.INVALID_CREDENTIALS)
      }

      const applicationKeyResponse =
        await keyManagementApi.getCurrentUserApplicationKey({
          appKeyId: applicationKeyId,
        })

      const isKeyValid =
        applicationKeyResponse?.data?.attributes?.key === applicationKey
      if (!isKeyValid) {
        throw new BadRequestException(ErrorMessage.INVALID_CREDENTIALS)
      }

      return applicationKeyResponse?.data?.id
    } catch (error) {
      this.logger.warn(error)
      throw new BadRequestException(ErrorMessage.INVALID_CREDENTIALS)
    }
  }

  private async decryptCredentials(
    credentials: CipherData,
  ): Promise<DatadogCredentialsDto> {
    return this.securityService.decrypt(
      credentials,
    ) as Promise<DatadogCredentialsDto>
  }

  private createDatadogApiInstances(
    site: string,
    apiKey: string,
    applicationKey: string,
  ) {
    const configuration = DatadogUtils.createDatadogConfiguration(
      site,
      apiKey,
      applicationKey,
    )
    return {
      authenticationApi: new v1.AuthenticationApi(configuration),
      keyManagementApi: new v2.KeyManagementApi(configuration),
    }
  }
}
