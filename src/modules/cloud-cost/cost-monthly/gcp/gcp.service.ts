import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { GcpCredentialsInterface } from '../../../../common/interfaces/gcp-credentials.interface'
import { BigQuery } from '@google-cloud/bigquery'
import { GcpConfigsInterface } from '../../../../common/interfaces/gcp-configs.interface'
import GcpUtils from '../../../../utils/gcp.utils'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'

@Injectable()
export class GcpCostMonthlyService implements CloudApiMethodsInterface<any> {
  private logger = new Logger(GcpCostMonthlyService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<any[]> {
    const { cloudIdentity: projectId } = integration
    const variant = integration.variant as unknown as GcpConfigsInterface
    const decryptedCredentials = (await this.securityService.decrypt(
      integration.credentials as CipherData,
    )) as GcpCredentialsInterface
    const table = GcpUtils.buildGcpTable(variant)
    const bigQueryClient = new BigQuery({
      credentials: decryptedCredentials,
      projectId: variant.billingProjectId || projectId,
    })
    const sql =
      `SELECT SPLIT(resource.global_name, '/')[OFFSET(ARRAY_LENGTH(SPLIT(resource.global_name, '/'))-1)] as cloudId, SUM(cost) as cost, currency, 
      FORMAT_DATE("%Y-%m", _PARTITIONTIME) as date, SUM(SAFE_DIVIDE(cost, currency_conversion_rate)) AS costInUsd ` +
      `FROM \`${table}\` ` +
      `WHERE project.id='${projectId}' 
        GROUP BY date, cloudId, currency;`
    this.logger.log(sql)
    return await bigQueryClient.query(sql)
  }
}
