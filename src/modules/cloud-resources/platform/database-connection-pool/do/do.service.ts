import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'

import { DOApiUri } from '@common/constants/cloudinit.constant'
import { HttpUtils } from '@utils'
import { CipherData } from '@common/types/cipher-credentials'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import { DoCredentialsInterface } from '@common/interfaces/do'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { DoDatabaseConnectionPoolInterface } from '@common/interfaces/do/do-database-connection-pool.interface'

@Injectable()
export class DoDatabaseConnectionPoolService
  implements CloudApiMethodsInterface<DoDatabaseConnectionPoolInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<DoDatabaseConnectionPoolInterface[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const doCredentials = decryptedCredentials as DoCredentialsInterface
      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'databases'),
        null,
        {
          Authorization: `Bearer ${doCredentials.accessToken}`,
        },
      )
      let databases = []
      if (response?.databases && response?.databases?.length) {
        for (const database of response.databases) {
          let pools = await this.getDatabases(doCredentials, database.id)
          pools = pools.map((item) => {
            item.id = `${database.id}/${item.name}`
            item.region = database.region
            item.database_id = database.id
            return item
          })
          databases = [...databases, ...pools]
        }
      }
      return databases
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.DO_FAIL_TO_SYNC_DATABASE_CONNECTION_POOL,
      )
    }
  }

  async getDatabases(doCredentials, dbID: string): Promise<any[]> {
    try {
      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'databases', dbID, 'pools'),
        null,
        {
          Authorization: `Bearer ${doCredentials.accessToken}`,
        },
      )
      return response.pools || []
    } catch (e) {
      return []
    }
  }
}
