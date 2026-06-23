import { BadRequestException, Injectable } from '@nestjs/common'
import { HttpUtils, AzureUtils } from '@utils'
import { Integration } from '@prisma/client'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AzureDatabaseSQLService implements CloudApiMethodsInterface<any> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<any[]> {
    try {
      const { cloudIdentity } = integration

      const decryptedCredentials = await this.securityService.decrypt(
        integration.credentials as CipherData,
      )
      // Get access token
      const accessToken = await AzureUtils.getAccessToken(decryptedCredentials)
      let hasNext = null
      let sqlDatabases = []
      do {
        const res = await HttpUtils.getJson(
          hasNext
            ? hasNext
            : `${process.env.AZURE_MANAGEMENT_REST_API}/subscriptions/${cloudIdentity}/providers/Microsoft.Sql/servers?api-version=2022-05-01-preview`,
          {},
          {
            Authorization: `Bearer ${accessToken}`,
          },
        )
        const { nextLink, value } = res

        sqlDatabases = [...sqlDatabases, ...value]
        hasNext = nextLink
      } while (hasNext)

      return sqlDatabases
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_SQL_DATABASE,
      )
    }
  }
}
