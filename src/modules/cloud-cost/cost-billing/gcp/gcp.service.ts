import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { GcpCredentialsInterface } from '../../../../common/interfaces/gcp-credentials.interface'
import { BigQuery } from '@google-cloud/bigquery'
import { GcpConfigsInterface } from '../../../../common/interfaces/gcp-configs.interface'
import GcpUtils from '../../../../utils/gcp.utils'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'

const DEFAULT_INTERVAL_DAILY = '2 DAY'
const DEFAULT_INTERVAL_HISTORICAL = '1 YEAR'
const GCP_TIME_ZONE = 'America/Los_Angeles'

@Injectable()
export class GcpCostBillingApiService implements CloudApiMethodsInterface<any> {
  private logger = new Logger(GcpCostBillingApiService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<any[]> {
    if (integration.isSyncHistorical) {
      return this.fetchCostByCurrentDate(
        integration,
        DEFAULT_INTERVAL_HISTORICAL,
      )
    } else {
      return this.fetchCostByCurrentDate(integration)
    }
  }

  async fetchCostByCurrentDate(
    integration: Integration,
    interval: string = DEFAULT_INTERVAL_DAILY,
  ): Promise<any[]> {
    const { cloudIdentity: projectId } = integration
    const variant = integration.variant
    const decryptedCredentials = (await this.securityService.decrypt(
      integration.credentials as CipherData,
    )) as GcpCredentialsInterface
    const decryptedVariant = (await this.securityService.decrypt(
      variant as CipherData,
    )) as GcpConfigsInterface
    const table = GcpUtils.buildGcpTable(decryptedVariant)
    const bigQueryClient = new BigQuery({
      credentials: decryptedCredentials,
      projectId: decryptedVariant.billingProjectId || projectId,
    })
    const sql = `SELECT
    SUM(cost) AS cost,
    currency,
    FORMAT_DATE('%Y-%m-%d', DATE(usage_start_time, '${GCP_TIME_ZONE}')) AS date,
    SUM(SAFE_DIVIDE(cost, currency_conversion_rate)) AS costInUsd,
    SUM(IFNULL((SELECT SUM(c.amount) FROM UNNEST(credits) c), 0)) as discount,
    SUM(SAFE_DIVIDE(IFNULL((SELECT SUM(c.amount) FROM UNNEST(credits) c), 0), currency_conversion_rate)) AS discountInUsd,
    project.id
    FROM
    \`${table}\`
    WHERE
      DATE(usage_start_time, '${GCP_TIME_ZONE}') >= DATE_SUB(CURRENT_DATE(), INTERVAL ${interval})
      AND DATE(usage_start_time, '${GCP_TIME_ZONE}') < CURRENT_DATE()
      AND project.id = '${projectId}'
    GROUP BY
    date,
    currency,
    project.id`
    this.logger.log(sql)
    return await bigQueryClient.query(sql)
  }
}
