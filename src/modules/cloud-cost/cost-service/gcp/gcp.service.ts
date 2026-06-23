import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { GcpCredentialsInterface } from '../../../../common/interfaces/gcp-credentials.interface'
import { BigQuery } from '@google-cloud/bigquery'
import { GcpConfigsInterface } from '../../../../common/interfaces/gcp-configs.interface'
import GcpUtils from '../../../../utils/gcp.utils'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'
import { PrismaService } from '../../../prisma/prisma.service'
import { GcpServiceInterface } from '../../../../common/interfaces/gcp/service.interface'

// et to 2 days to re-sync yesterday cost for many reasons (job dead, system was break, ...)
const DEFAULT_INTERVAL_DAILY = '2 DAY'
const DEFAULT_INTERVAL_HISTORICAL = '1 YEAR'
const GCP_TIME_ZONE = 'America/Los_Angeles'

@Injectable()
export class GcpCloudCostService implements CloudApiMethodsInterface<any> {
  private logger = new Logger(GcpCloudCostService.name)
  constructor(
    private readonly securityService: SecurityService,
    protected readonly prisma: PrismaService,
  ) {}

  private createBigQueryClient(
    credentials: GcpCredentialsInterface,
    projectId: string,
  ): BigQuery {
    return new BigQuery({ credentials, projectId })
  }

  private async decryptCredentials(
    credentials: CipherData,
  ): Promise<GcpCredentialsInterface> {
    return await this.securityService.decrypt(credentials)
  }

  private buildSqlQueryGetGcpCostByPeriod(
    table: string,
    projectId: string,
    interval: string,
  ): string {
    return `
      SELECT
        sku.id AS skuId,
        service.description AS serviceName,
        FORMAT_DATE('%Y-%m-%d', DATE(usage_start_time, '${GCP_TIME_ZONE}')) AS date,
        SUM(cost) AS cost,
        SUM(SAFE_DIVIDE(cost, currency_conversion_rate)) AS costInUsd,
        COALESCE(SUM((SELECT SUM(c.amount) FROM UNNEST(credits) c)), 0) AS discount,
        COALESCE(SUM(SAFE_DIVIDE((SELECT SUM(c.amount) FROM UNNEST(credits) c), currency_conversion_rate)), 0) AS discountInUsd,
      FROM
        \`${table}\`
      WHERE
        DATE(usage_start_time, '${GCP_TIME_ZONE}') >= DATE_SUB(CURRENT_DATE(), INTERVAL ${interval})
        AND DATE(usage_start_time, '${GCP_TIME_ZONE}') < CURRENT_DATE()
        AND project.id = '${projectId}'
      GROUP BY
        date,
        service.description,
        sku.id
      ORDER BY
        date
    `
  }

  private async executeQuery(
    bigQueryClient: BigQuery,
    sql: string,
  ): Promise<GcpServiceInterface[]> {
    const response = await bigQueryClient.query(sql)
    return response?.[0] || []
  }

  private logCompletionStatus(
    results: GcpServiceInterface[],
    orgId: number,
    integrationId: number,
  ): void {
    if (results.length) {
      const from = results[0].date
      const to = results[results.length - 1].date
      this.logger.log(
        `Completed data retrieval from BigQuery with Org: ${orgId} - integrationId: ${integrationId} - period: (${from} -> ${to})`,
      )
    } else {
      this.logger.log(
        `Completed data retrieval from BigQuery with Org: ${orgId} - integrationId: ${integrationId} - status: Empty`,
      )
    }
  }

  private logRetrievalType(isSyncHistorical: boolean, integrationId: number) {
    const retrievalType = isSyncHistorical ? 'historical' : 'daily'
    return this.logger.log(
      `Pull service cost ${retrievalType} data - integrationId: ${integrationId}`,
    )
  }

  async getGcpCostByPeriod(
    integration: Integration,
    interval: string = DEFAULT_INTERVAL_DAILY,
  ): Promise<GcpServiceInterface[]> {
    const { cloudIdentity, orgId, id } = integration

    const variant = integration.variant as unknown as GcpConfigsInterface
    const credentials = integration.credentials as CipherData
    const projectId = cloudIdentity || variant.billingProjectId
    const decryptedCredentials = await this.decryptCredentials(credentials)
    const table = GcpUtils.buildGcpTable(variant)
    const bigQueryClient = this.createBigQueryClient(
      decryptedCredentials,
      projectId,
    )
    const sql = this.buildSqlQueryGetGcpCostByPeriod(table, projectId, interval)

    try {
      this.logger.log(
        `Starting data retrieval from BigQuery with Org: ${orgId} - integrationId: ${id}`,
      )
      const results = await this.executeQuery(bigQueryClient, sql)
      this.logCompletionStatus(results, orgId, id)
      return results
    } catch (error) {
      this.logger.error(
        `Failed to get data from BigQuery with Org:${orgId} - integrationId: ${id} - \nerror: ${error}}`,
      )
      return []
    }
  }

  async fetchAll(integration: Integration): Promise<GcpServiceInterface[]> {
    const { isSyncHistorical, id } = integration

    const interval = integration.isSyncHistorical
      ? DEFAULT_INTERVAL_HISTORICAL
      : DEFAULT_INTERVAL_DAILY

    this.logRetrievalType(isSyncHistorical, id)
    return this.getGcpCostByPeriod(integration, interval)
  }
}
