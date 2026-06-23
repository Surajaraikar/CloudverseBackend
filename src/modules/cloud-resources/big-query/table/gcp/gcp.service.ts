import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { Integration } from '@prisma/client'
import { BigQuery } from '@google-cloud/bigquery'
import { GcpCredentialsInterface } from '../../../../../common/interfaces/gcp-credentials.interface'
import { GcpConfigsInterface } from '@common/interfaces/gcp-configs.interface'
import { BadRequestException, Injectable } from '@nestjs/common'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class GcpBigQueryTableService implements CloudApiMethodsInterface<any> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<any[]> {
    try {
      const arrData = []
      const { cloudIdentity: projectId } = integration
      const variant = integration.variant as unknown as GcpConfigsInterface
      const decryptedCredentials = (await this.securityService.decrypt(
        integration.credentials as CipherData,
      )) as GcpCredentialsInterface
      const bigQueryClient = new BigQuery({
        credentials: decryptedCredentials,
        projectId: projectId || variant.billingProjectId,
      })

      const [datasets] = await bigQueryClient.getDatasets()
      for (const item of datasets) {
        const datasetId = item.id
        const dataset = await bigQueryClient.dataset(datasetId)
        const [tables] = await dataset.getTables({ autoPaginate: true })
        for (const table of tables) {
          const [, result] = await table.get()
          arrData.push(result)
        }
      }

      return arrData
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.GCP_FAIL_TO_SYNC_BIGQUERY_TABLE,
      )
    }
  }
}
