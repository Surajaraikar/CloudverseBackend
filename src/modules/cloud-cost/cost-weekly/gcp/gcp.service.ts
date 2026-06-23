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
export class GcpCostWeeklyService implements CloudApiMethodsInterface<any> {
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(GcpCostWeeklyService.name)

  async fetchAll(integration: Integration): Promise<any[]> {
    const { cloudIdentity: projectId } = integration
    const variant = integration.variant as unknown as GcpConfigsInterface
    const credentials = (await this.securityService.decrypt(
      integration.credentials as CipherData,
    )) as GcpCredentialsInterface
    const table = GcpUtils.buildGcpTable(variant)
    const bigQueryClient = new BigQuery({
      credentials,
      projectId: variant.billingProjectId || projectId,
    })
    const sql =
      `SELECT SPLIT(resource.global_name, '/')[OFFSET(ARRAY_LENGTH(SPLIT(resource.global_name, '/'))-1)] as cloudId, SUM(cost) as cost, currency, 
       EXTRACT(ISOWEEK FROM _PARTITIONTIME) as weekOfYear, EXTRACT(YEAR FROM _PARTITIONTIME) as year, date_trunc(DATE(_PARTITIONTIME), WEEK) week_start, 
       LAST_DAY(DATE(_PARTITIONTIME), WEEK) as week_end, SUM(SAFE_DIVIDE(cost, currency_conversion_rate)) AS costInUsd ` +
      `FROM \`${table}\` ` +
      `WHERE project.id='${projectId}' 
        GROUP BY weekOfYear, year, week_start, week_end, cloudId, currency;`
    this.logger.log(sql)
    return await bigQueryClient.query(sql)
  }
}
