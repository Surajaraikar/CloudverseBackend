import { Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { SecurityService } from '../../../security/security.service'
import moment from 'moment'
import { CipherData } from '@common/types/cipher-credentials'
import { GcpCredentialsInterface } from '@common/interfaces/gcp-credentials.interface'
import { GcpConfigsInterface } from '@common/interfaces/gcp-configs.interface'
import GcpUtils from '@utils/gcp.utils'
import { BigQuery } from '@google-cloud/bigquery'
import { DATE_FORMAT } from '@common/constants/time.constant'
import {
  DEFAULT_INTERVAL_HISTORICAL,
  GCP_TIME_ZONE,
} from '@common/constants/credit-gcp'
@Injectable()
export class GcpCreditDiscountApiService {
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(integration: Integration): Promise<any[]> {
    const oneYearAgo = moment()
      .utc()
      .subtract(DEFAULT_INTERVAL_HISTORICAL, 'year')
    const startTime = integration.isSyncHistorical
      ? oneYearAgo.format(DATE_FORMAT.YM)
      : undefined
    return this.fetchCostByCurrentDate(integration, startTime)
  }

  async fetchCostByCurrentDate(
    integration: Integration,
    startTime?: string,
  ): Promise<any[]> {
    try {
      const currentMonth = moment().utc().format(DATE_FORMAT.YM)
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
      const startMonth = startTime || currentMonth
      const sql = `SELECT
      credits[SAFE_OFFSET(0)].id,
      SUM(IFNULL((
        SELECT
          SUM(c.amount)
        FROM
          UNNEST(credits) c), 0)) AS total_credit,
      currency,
      SUM(SAFE_DIVIDE((
        SELECT
          SUM(c.amount)
        FROM
          UNNEST(credits) c), currency_conversion_rate)) AS creditInUsd,
      credits[SAFE_OFFSET(0)].type,
      FORMAT_DATE('%Y-%m', DATE(usage_start_time, '${GCP_TIME_ZONE}')) AS date,
    FROM
    \`${table}\`
    WHERE
      credits[SAFE_OFFSET(0)].id IS NOT NULL
      AND FORMAT_DATE('%Y-%m', DATE(usage_start_time, '${GCP_TIME_ZONE}')) >= '${startMonth}'
      AND FORMAT_DATE('%Y-%m', DATE(usage_start_time, '${GCP_TIME_ZONE}')) <= '${currentMonth}'
      AND project.id = '${projectId}'
    GROUP BY
      credits[SAFE_OFFSET(0)].id,
      currency,
      credits[SAFE_OFFSET(0)].type,
      date
    ORDER BY
      date DESC`
      const responseData = await bigQueryClient.query(sql)
      const formatResData = responseData.flat()
      const data = formatResData.map((item) => ({
        date: moment.utc(item.date).toDate(),
        name: item.id,
        amountInUsd: Math.abs(item.creditInUsd),
        currencyUnit: item.currency,
        amount: Math.abs(item.total_credit),
        orgId: integration.orgId,
        integrationId: integration.id,
        provider: integration.provider,
        type: item.type,
      }))
      return data
    } catch (error) {
      console.error('Error fetching cost by current date:', error)
      throw error
    }
  }
}
