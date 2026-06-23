import { Integration } from '@prisma/client'
import { BigQuery } from '@google-cloud/bigquery'
import { BadRequestException, Injectable } from '@nestjs/common'

import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { GcpCredentialsInterface } from '@common/interfaces/gcp-credentials.interface'
import { GcpConfigsInterface } from '@common/interfaces/gcp-configs.interface'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class GcpDataSetService implements CloudApiMethodsInterface<any> {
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
        const [, result] = await dataset.get()
        arrData.push(result)
      }

      return arrData
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.GCP_FAIL_TO_SYNC_BIGQUERY_DATASET,
      )
    }
  }
}
