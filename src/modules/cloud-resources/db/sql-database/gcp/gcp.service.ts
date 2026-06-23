import { sqladmin_v1beta4 } from 'googleapis'
import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'

import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import GcpUtils from '@utils/gcp.utils'
import Schema$DatabaseInstance = sqladmin_v1beta4.Schema$DatabaseInstance
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class GcpSQLDatabaseService implements CloudApiMethodsInterface<any> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<Schema$DatabaseInstance[]> {
    try {
      let arrData = []
      const { cloudIdentity: project, credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const auth = GcpUtils.GoogleAPIAuth(decryptedCredentials)
      const client = new sqladmin_v1beta4.Sqladmin({
        auth: auth,
      })

      const responseData = await client.instances.list({
        project: project,
      })
      const instances = responseData?.data?.items || []
      for (const instance of instances) {
        const option = {
          project: project,
          instance: instance.name,
        }
        const db = await this.getDatabaseByInstance(client, option)
        arrData = [...arrData, ...db]
      }

      return arrData
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.GCP_FAIL_TO_SQL_DATABASE)
    }
  }

  async getDatabaseByInstance(client: sqladmin_v1beta4.Sqladmin, option: any) {
    const responseData = await client.databases.list(option)
    return responseData?.data?.items || []
  }
}
