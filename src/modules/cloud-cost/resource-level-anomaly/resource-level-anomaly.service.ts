import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '@modules/prisma/prisma.service'
import { ClickHouseService } from '@modules/clickhouse/clickhouse.service'

type IdentityIntegrationInfo = {
  name: string
  provider: string
  integrationId: number
}

@Injectable()
export class ResourceLevelAnomalyService {
  private readonly logger = new Logger(ResourceLevelAnomalyService.name)
  private readonly clickhouseTableExistsCache = new Map<string, boolean>()
  private readonly clickhouseColumnExistsCache = new Map<string, boolean>()
  private readonly clickhouseTableColumnsCache = new Map<string, Set<string>>()
  private readonly awsTagsExpressionCache = new Map<number, string>()
  
  constructor(
    private readonly prisma: PrismaService,
    private readonly clickhouseService: ClickHouseService,
  ) {}

  /**
   * Main sync method for resource-level anomaly detection
   * @param days Number of days to process (default: 7)
   * @param from Optional start date
   * @param to Optional end date
   */
  async sync(days: number = 7, from?: Date, to?: Date, orgId?: number) {
    // Determine date range
    let fromDate: Date
    let toDate: Date
    
    if (from && to) {
      // Parse dates as local dates to avoid timezone shifts
      fromDate = new Date(from)
      toDate = new Date(to)
      // Extract date components to avoid timezone issues
      const fromYear = fromDate.getFullYear()
      const fromMonth = fromDate.getMonth()
      const fromDay = fromDate.getDate()
      const toYear = toDate.getFullYear()
      const toMonth = toDate.getMonth()
      const toDay = toDate.getDate()
      
      fromDate = new Date(fromYear, fromMonth, fromDay, 0, 0, 0, 0)
      toDate = new Date(toYear, toMonth, toDay, 23, 59, 59, 999)
      this.logger.log(`(v2) Start resource-level anomaly workflow from ${fromDate.toISOString()} to ${toDate.toISOString()}`)
    } else {
      toDate = new Date()
      toDate.setHours(23, 59, 59, 999)
      fromDate = new Date(toDate)
      fromDate.setDate(fromDate.getDate() - days)
      fromDate.setHours(0, 0, 0, 0)
      this.logger.log(`(v2) Start resource-level anomaly workflow for ${days} days`)
    }
    
    // Use local date components to avoid timezone shifts
    const fromDateStr = `${fromDate.getFullYear()}-${String(fromDate.getMonth() + 1).padStart(2, '0')}-${String(fromDate.getDate()).padStart(2, '0')}`
    const toDateStr = `${toDate.getFullYear()}-${String(toDate.getMonth() + 1).padStart(2, '0')}-${String(toDate.getDate()).padStart(2, '0')}`
    
    try {
      // Step 1: Clear existing data window
      await this.clearDataWindow(fromDateStr, toDateStr, orgId)

      // Step 2-4: Sync provider data
      const useClickhouse = this.shouldUseClickhouseCur(orgId)

      if (!useClickhouse) {
        throw new BadRequestException(
          'Resource-level anomaly sync is ClickHouse-only. Set CUR_SOURCE=clickhouse and provide orgId.',
        )
      }

      const orgIdValue = orgId as number
      const identityInfoMap = await this.getIdentityInfoMap(orgIdValue)

      const awsCount = await this.syncAwsResourcesFromClickhouse(
        fromDateStr,
        toDateStr,
        orgIdValue,
        identityInfoMap,
      )

      const azureCount = await this.syncAzureResourcesFromClickhouse(
        fromDateStr,
        toDateStr,
        orgIdValue,
        identityInfoMap,
      )

      const gcpCount = await this.syncGcpResourcesFromClickhouse(
        fromDateStr,
        toDateStr,
        orgIdValue,
        identityInfoMap,
      )

      const ociCount = await this.syncOciResourcesFromClickhouse(
        fromDateStr,
        toDateStr,
        orgIdValue,
        identityInfoMap,
      )

      const tencentCount = await this.syncTencentResourcesFromClickhouse(
        fromDateStr,
        toDateStr,
        orgIdValue,
        identityInfoMap,
      )

      const huaweiCount = await this.syncHuaweiResourcesFromClickhouse(
        fromDateStr,
        toDateStr,
        orgIdValue,
        identityInfoMap,
      )
      
      const totalSynced =
        awsCount + azureCount + gcpCount + ociCount + tencentCount + huaweiCount
      this.logger.log(`(v2) Resource data sync completed: ${totalSynced} total records`)

      // Step 5: Calculate anomaly metrics
      const anomalyCount = await this.calculateAnomalyMetrics(fromDateStr, toDateStr, orgIdValue)
      this.logger.log(`(v2) Anomaly calculations: ${anomalyCount} records updated`)

      // Step 6: Calculate usage metrics
      const usageCount = await this.calculateUsageMetrics(fromDateStr, toDateStr, orgIdValue)
      this.logger.log(`(v2) Usage metrics calculated: ${usageCount} records updated`)

      // Step 7: Get summary statistics
      const summary = await this.getSummaryByProvider(fromDateStr, toDateStr, orgIdValue)
      this.logger.log(`(v2) Summary by provider: ${JSON.stringify(summary)}`)

      this.logger.log('(v2) Resource-level anomaly workflow finished successfully')
      
      return {
        message: 'done',
        days,
        from: fromDate,
        to: toDate,
        totalSynced,
        anomalyCount,
        usageCount,
        summary,
      }
    } catch (error) {
      this.logger.error('(v2) Resource-level anomaly workflow failed:', error)
      throw error
    }
  }

  private shouldUseClickhouseCur(orgId?: number): boolean {
    const source = (process.env.CUR_SOURCE || 'clickhouse').toLowerCase()
    if (source === 'postgres') {
      return false
    }
    if (!orgId || !Number.isFinite(orgId)) {
      throw new BadRequestException(
        'orgId is required for ClickHouse resource-level anomaly sync.',
      )
    }
    return true
  }

  private getClickhouseTableName(orgId: number, suffix: string): string {
    const normalizedOrgId = Number(orgId)
    if (!Number.isFinite(normalizedOrgId)) {
      throw new BadRequestException('Invalid orgId for ClickHouse query')
    }
    return `${normalizedOrgId}_${suffix}`
  }

  private escapeClickhouseLiteral(value: string): string {
    return value.replace(/'/g, "''")
  }

  private async clickhouseTableExists(
    database: string,
    table: string,
  ): Promise<boolean> {
    const cacheKey = `${database}.${table}`
    if (this.clickhouseTableExistsCache.has(cacheKey)) {
      return this.clickhouseTableExistsCache.get(cacheKey) as boolean
    }
    const query = `
      SELECT 1 AS exists
      FROM system.tables
      WHERE database = '${this.escapeClickhouseLiteral(database)}'
        AND name = '${this.escapeClickhouseLiteral(table)}'
      LIMIT 1
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      exists: number
    }>
    const exists = rows.length > 0
    this.clickhouseTableExistsCache.set(cacheKey, exists)
    return exists
  }

  private async clickhouseColumnExists(
    database: string,
    table: string,
    column: string,
  ): Promise<boolean> {
    const cacheKey = `${database}.${table}.${column}`
    if (this.clickhouseColumnExistsCache.has(cacheKey)) {
      return this.clickhouseColumnExistsCache.get(cacheKey) as boolean
    }
    const query = `
      SELECT 1 AS exists
      FROM system.columns
      WHERE database = '${this.escapeClickhouseLiteral(database)}'
        AND table = '${this.escapeClickhouseLiteral(table)}'
        AND name = '${this.escapeClickhouseLiteral(column)}'
      LIMIT 1
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      exists: number
    }>
    const exists = rows.length > 0
    this.clickhouseColumnExistsCache.set(cacheKey, exists)
    return exists
  }

  private async getClickhouseTableColumns(
    database: string,
    table: string,
  ): Promise<Set<string>> {
    const cacheKey = `${database}.${table}`
    if (this.clickhouseTableColumnsCache.has(cacheKey)) {
      return this.clickhouseTableColumnsCache.get(cacheKey) as Set<string>
    }
    const query = `
      SELECT name
      FROM system.columns
      WHERE database = '${this.escapeClickhouseLiteral(database)}'
        AND table = '${this.escapeClickhouseLiteral(table)}'
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      name: string
    }>
    const names = new Set(rows.map((row) => row.name))
    this.clickhouseTableColumnsCache.set(cacheKey, names)
    return names
  }

  private pickFirstExistingColumn(
    columns: Set<string>,
    candidates: string[],
  ): string | null {
    for (const candidate of candidates) {
      if (columns.has(candidate)) {
        return candidate
      }
    }
    return null
  }

  private normalizeIdentity(value: unknown): string | null {
    if (value === null || value === undefined) {
      return null
    }
    const text = String(value).trim()
    if (!text) {
      return null
    }
    return text.toLowerCase()
  }

  private identityNameKey(provider: string, identity: string): string {
    return `${String(provider).toUpperCase()}|${identity}`
  }

  private getIdentityInfoForProviders(
    map: Map<string, IdentityIntegrationInfo>,
    identity: string,
    providers: string[],
  ): IdentityIntegrationInfo | null {
    for (const provider of providers) {
      const info = map.get(this.identityNameKey(provider, identity))
      if (info) {
        return info
      }
    }
    return null
  }

  private async getIdentityInfoMap(
    orgId: number,
  ): Promise<Map<string, IdentityIntegrationInfo>> {
    const integrations = await this.prisma.integration.findMany({
      where: {
        orgId,
        isDeleted: false,
        provider: {
          in: ['AWS', 'AZURE', 'GCP', 'ORACLE', 'TCC', 'HUAWEI', 'HUAWEI_EU'],
        },
      },
      select: {
        id: true,
        provider: true,
        cloudIdentity: true,
        name: true,
      },
    })

    const map = new Map<string, IdentityIntegrationInfo>()
    for (const integration of integrations) {
      const identity = this.normalizeIdentity(integration.cloudIdentity)
      if (!identity) {
        continue
      }
      map.set(
        this.identityNameKey(integration.provider, identity),
        {
          name: integration.name || identity,
          provider: integration.provider,
          integrationId: integration.id,
        },
      )
    }
    return map
  }

  private toNumberOrNull(value: unknown): number | null {
    if (value === null || value === undefined) {
      return null
    }
    const num = Number(value)
    return Number.isFinite(num) ? num : null
  }

  private sumNumberOrNull(a: unknown, b: unknown): number | null {
    const aNum = this.toNumberOrNull(a)
    const bNum = this.toNumberOrNull(b)
    if (aNum === null && bNum === null) {
      return null
    }
    return (aNum ?? 0) + (bNum ?? 0)
  }

  private mergeResourceLevelRows(
    existing: {
      orgId: number
      provider: string
      identity: string
      identityName?: string | null
      integrationId?: number | null
      serviceName: string
      resourceId: string
      resourceName: string | null
      pricingModel: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    },
    incoming: {
      orgId: number
      provider: string
      identity: string
      identityName?: string | null
      integrationId?: number | null
      serviceName: string
      resourceId: string
      resourceName: string | null
      pricingModel: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    },
  ): void {
    existing.actualCost = this.sumNumberOrNull(existing.actualCost, incoming.actualCost)
    existing.actualCostInUsd = this.sumNumberOrNull(existing.actualCostInUsd, incoming.actualCostInUsd)
    existing.usageQuantity = this.sumNumberOrNull(existing.usageQuantity, incoming.usageQuantity)

    if (!existing.resourceName && incoming.resourceName) existing.resourceName = incoming.resourceName
    if (!existing.pricingModel && incoming.pricingModel) existing.pricingModel = incoming.pricingModel
    if (!existing.region && incoming.region) existing.region = incoming.region
    if (!existing.zone && incoming.zone) existing.zone = incoming.zone
    if (!existing.resourceGroup && incoming.resourceGroup) existing.resourceGroup = incoming.resourceGroup
    if (!existing.currencyUnit && incoming.currencyUnit) existing.currencyUnit = incoming.currencyUnit
    if (!existing.usageUnit && incoming.usageUnit) existing.usageUnit = incoming.usageUnit
    if (!existing.usageType && incoming.usageType) existing.usageType = incoming.usageType
    if (!existing.productFamily && incoming.productFamily) existing.productFamily = incoming.productFamily
    if (!existing.tags && incoming.tags) existing.tags = incoming.tags
    if (!existing.identityName && incoming.identityName) existing.identityName = incoming.identityName
  }

  private dedupeResourceLevelRows<T extends {
    orgId: number
    provider: string
    identity: string
    serviceName: string
    resourceId: string
    date: Date
  }>(rows: T[]): T[] {
    if (rows.length <= 1) {
      return rows
    }
    const map = new Map<string, T>()
    let duplicates = 0
    for (const row of rows) {
      const dateKey =
        row.date instanceof Date && Number.isFinite(row.date.valueOf())
          ? row.date.toISOString().slice(0, 10)
          : String(row.date)
      const key = `${row.orgId}|${row.provider}|${row.identity}|${row.resourceId}|${row.serviceName}|${dateKey}`
      const existing = map.get(key)
      if (!existing) {
        map.set(key, row)
        continue
      }
      duplicates += 1
      this.mergeResourceLevelRows(existing as any, row as any)
    }
    if (duplicates > 0) {
      this.logger.warn(
        `(v2) Detected ${duplicates} duplicate resource-level rows within the same batch; merged by key before insert.`,
      )
    }
    return Array.from(map.values())
  }

  private toPgFloatLiteral(value: unknown): Prisma.Sql {
    const num = this.toNumberOrNull(value)
    if (num === null) {
      return Prisma.sql`NULL`
    }
    return Prisma.raw(Number(num).toString())
  }

  private normalizeTagsJson(value: string | null): string | null {
    if (!value) {
      return null
    }
    const text = String(value).trim()
    if (!text) {
      return null
    }
    try {
      const parsed = JSON.parse(text)
      return JSON.stringify(parsed)
    } catch {
      // Store as a JSON string literal when input isn't valid JSON
      return JSON.stringify(text)
    }
  }

  private async getAwsTagsExpression(orgId: number): Promise<string> {
    if (this.awsTagsExpressionCache.has(orgId)) {
      return this.awsTagsExpressionCache.get(orgId) as string
    }
    const tableName = this.getClickhouseTableName(orgId, 'aws_cur')
    const query = `
      SELECT name
      FROM system.columns
      WHERE database = 'analytics'
        AND table = '${this.escapeClickhouseLiteral(tableName)}'
        AND name LIKE 'resource_tags_%'
      ORDER BY name
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      name: string
    }>
    if (!rows.length) {
      this.awsTagsExpressionCache.set(orgId, 'NULL')
      return 'NULL'
    }
    const pairs = rows
      .map((row) => {
        const key = this.escapeClickhouseLiteral(row.name)
        return `'${key}', ${row.name}`
      })
      .join(', ')
    const expr = `toJSONString(map(${pairs}))`
    this.awsTagsExpressionCache.set(orgId, expr)
    return expr
  }

  private parseClickhouseDate(dateValue: string | Date): Date {
    if (dateValue instanceof Date) {
      return dateValue
    }
    const value = String(dateValue)
    if (!value) {
      return new Date(0)
    }
    return new Date(`${value}T00:00:00.000Z`)
  }

  private async upsertResourceLevelRows(rows: Array<{
    orgId: number
    provider: string
    identity: string
    identityName?: string | null
    integrationId?: number | null
    serviceName: string
    resourceId: string
    resourceName: string | null
    pricingModel: string | null
    region: string | null
    zone: string | null
    resourceGroup: string | null
    date: Date
    actualCost: number | null
    actualCostInUsd: number | null
    currencyUnit: string | null
    usageQuantity: number | null
    usageUnit: string | null
    usageType: string | null
    productFamily: string | null
    tags: string | null
  }>): Promise<number> {
    if (!rows.length) {
      return 0
    }
    rows = this.dedupeResourceLevelRows(rows)
    const chunkSize = 500
    let affected = 0

    for (let i = 0; i < rows.length; i += chunkSize) {
      const chunk = rows.slice(i, i + chunkSize)
      const values = chunk.map((row) => {
        const actualCost = this.toPgFloatLiteral(row.actualCost)
        const actualCostInUsd = this.toPgFloatLiteral(row.actualCostInUsd)
        const usageQuantity = this.toPgFloatLiteral(row.usageQuantity)
        const dateValue = row.date instanceof Date && Number.isFinite(row.date.valueOf()) ? row.date : null
        return Prisma.sql`
          (
            ${row.orgId},
            ${Prisma.sql`${row.provider}::"CloudProvider"`},
            ${row.identity},
            ${row.identityName ?? null},
            ${row.integrationId ?? null},
            ${row.serviceName},
            ${row.resourceId},
            ${row.resourceName},
            ${row.pricingModel},
            ${row.region},
            ${row.zone},
            ${row.resourceGroup},
            ${dateValue},
            ${actualCost}::double precision,
            ${actualCostInUsd}::double precision,
            ${row.currencyUnit},
            ${usageQuantity}::double precision,
            ${row.usageUnit},
            ${row.usageType},
            ${row.productFamily},
            ${row.tags}::jsonb
          )
        `
      })

      try {
        const result = await this.prisma.$executeRaw(
          Prisma.sql`
            INSERT INTO cloud_provider_driver.resource_level_anomaly (
              "orgId",
              provider,
              identity,
              "identityName",
              "integrationId",
              "serviceName",
              "resourceId",
              "resourceName",
              "pricingModel",
              region,
              zone,
              "resourceGroup",
              date,
              "actualCost",
              "actualCostInUsd",
              "currencyUnit",
              "usageQuantity",
              "usageUnit",
              "usageType",
              "productFamily",
              tags
            )
            VALUES ${Prisma.join(values)}
            ON CONFLICT ("orgId", provider, identity, "resourceId", "serviceName", date)
            DO UPDATE SET
              "serviceName" = EXCLUDED."serviceName",
              "resourceId" = EXCLUDED."resourceId",
              "resourceName" = EXCLUDED."resourceName",
              "identityName" = EXCLUDED."identityName",
              "actualCost" = EXCLUDED."actualCost",
              "actualCostInUsd" = EXCLUDED."actualCostInUsd",
              "usageQuantity" = EXCLUDED."usageQuantity",
              "pricingModel" = EXCLUDED."pricingModel",
              "updatedAt" = NOW()
          `,
        )
        affected += Number(result)
      } catch (err) {
        this.logger.warn(
          `(v2) Bulk upsert failed for ${chunk.length} rows; falling back to row-by-row insert. ${(err as any)?.message || err}`,
        )
        for (const row of chunk) {
          try {
            const actualCost = this.toPgFloatLiteral(row.actualCost)
            const actualCostInUsd = this.toPgFloatLiteral(row.actualCostInUsd)
            const usageQuantity = this.toPgFloatLiteral(row.usageQuantity)
            const dateValue =
              row.date instanceof Date && Number.isFinite(row.date.valueOf()) ? row.date : null
            const singleValues = Prisma.sql`
              (
                ${row.orgId},
                ${Prisma.sql`${row.provider}::"CloudProvider"`},
                ${row.identity},
                ${row.identityName ?? null},
                ${row.integrationId ?? null},
                ${row.serviceName},
                ${row.resourceId},
                ${row.resourceName},
                ${row.pricingModel},
                ${row.region},
                ${row.zone},
                ${row.resourceGroup},
                ${dateValue},
                ${actualCost}::double precision,
                ${actualCostInUsd}::double precision,
                ${row.currencyUnit},
                ${usageQuantity}::double precision,
                ${row.usageUnit},
                ${row.usageType},
                ${row.productFamily},
                ${row.tags}::jsonb
              )
            `
            const singleResult = await this.prisma.$executeRaw(
              Prisma.sql`
                INSERT INTO cloud_provider_driver.resource_level_anomaly (
                  "orgId",
                  provider,
                  identity,
                  "identityName",
                  "integrationId",
                  "serviceName",
                  "resourceId",
                  "resourceName",
                  "pricingModel",
                  region,
                  zone,
                  "resourceGroup",
                  date,
                  "actualCost",
                  "actualCostInUsd",
                  "currencyUnit",
                  "usageQuantity",
                  "usageUnit",
                  "usageType",
                  "productFamily",
                  tags
                )
                VALUES ${singleValues}
                ON CONFLICT ("orgId", provider, identity, "resourceId", "serviceName", date)
                DO UPDATE SET
                  "serviceName" = EXCLUDED."serviceName",
                  "resourceId" = EXCLUDED."resourceId",
                  "resourceName" = EXCLUDED."resourceName",
                  "identityName" = EXCLUDED."identityName",
                  "actualCost" = EXCLUDED."actualCost",
                  "actualCostInUsd" = EXCLUDED."actualCostInUsd",
                  "usageQuantity" = EXCLUDED."usageQuantity",
                  "pricingModel" = EXCLUDED."pricingModel",
                  "updatedAt" = NOW()
              `,
            )
            affected += Number(singleResult)
          } catch (rowErr) {
            this.logger.error(
              `(v2) Failed to upsert row for identity=${row.identity}, service=${row.serviceName}, resourceId=${row.resourceId}, date=${row.date?.toISOString?.() ?? row.date}, usageQuantity=${String(
                row.usageQuantity,
              )}, usageUnit=${row.usageUnit ?? 'null'}, actualCost=${String(row.actualCost)}, actualCostInUsd=${String(
                row.actualCostInUsd,
              )}. ${(rowErr as any)?.message || rowErr}`,
            )
          }
        }
      }
    }

    return affected
  }

  private async getExchangeRateMap(
    fromDateStr: string,
    toDateStr: string,
    currencyCodes: string[],
  ): Promise<Map<string, number>> {
    const codes = Array.from(
      new Set(
        currencyCodes
          .map((code) => (code ? String(code).trim() : ''))
          .filter((code) => code && code.toUpperCase() !== 'USD'),
      ),
    )
    if (!codes.length) {
      return new Map()
    }
    const fromDate = new Date(`${fromDateStr}T00:00:00.000Z`)
    const toDate = new Date(`${toDateStr}T00:00:00.000Z`)
    const rows = (await this.prisma.$queryRaw<
      Array<{ currency_code: string; date: Date; exchange_rate: number }>
    >(Prisma.sql`
      SELECT currency_code, date::date AS date, exchange_rate
      FROM bill_ops.exchange_rate
      WHERE date >= ${fromDate}
        AND date <= ${toDate}
        AND currency_code IN (${Prisma.join(codes)})
    `)) as Array<{
      currency_code: string
      date: Date
      exchange_rate: number
    }>

    const map = new Map<string, number>()
    for (const row of rows) {
      const dateKey = row.date.toISOString().slice(0, 10)
      map.set(`${row.currency_code.toUpperCase()}|${dateKey}`, Number(row.exchange_rate))
    }
    return map
  }

  private async syncAwsResourcesFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
    identityInfoMap: Map<string, IdentityIntegrationInfo>,
  ): Promise<number> {
    const tableName = this.getClickhouseTableName(orgId, 'aws_cur')
    if (!(await this.clickhouseTableExists('analytics', tableName))) {
      this.logger.warn(
        `(v2) ClickHouse table analytics.${tableName} not found. Skipping AWS resource sync.`,
      )
      return 0
    }
    const hasReservationArn = await this.clickhouseColumnExists(
      'analytics',
      tableName,
      'reservation_arn',
    )
    const hasReservationArnV2 =
      !hasReservationArn &&
      (await this.clickhouseColumnExists(
        'analytics',
        tableName,
        'reservation_reservation_arn',
      ))
    const hasReservationArnLegacy =
      !hasReservationArn &&
      !hasReservationArnV2 &&
      (await this.clickhouseColumnExists(
        'analytics',
        tableName,
        'reservation_reservation_a_r_n',
      ))
    const hasSavingsPlanArn = await this.clickhouseColumnExists(
      'analytics',
      tableName,
      'savings_plan_savings_plan_arn',
    )
    const hasSavingsPlanArnLegacy =
      !hasSavingsPlanArn &&
      (await this.clickhouseColumnExists(
        'analytics',
        tableName,
        'savings_plan_savings_plan_a_r_n',
      ))

    if (
      hasReservationArnV2 ||
      hasReservationArnLegacy ||
      hasSavingsPlanArnLegacy
    ) {
      this.logger.warn(
        `(v2) AWS CUR table analytics.${tableName} is using non-default ARN columns; fallback enabled.`,
      )
    }

    const tableColumns = await this.getClickhouseTableColumns('analytics', tableName)
    const accountCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_usage_account_id',
    ])
    const dateCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_usage_start_date',
    ])
    const costCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_unblended_cost',
    ])
    const usageAmountCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_usage_amount',
    ])
    const usageUnitCol = this.pickFirstExistingColumn(tableColumns, ['pricing_unit'])
    const usageTypeCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_usage_type',
    ])
    const pricingTermCol = this.pickFirstExistingColumn(tableColumns, ['pricing_term'])
    const lineItemTypeCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_line_item_type',
    ])
    const productFamilyCol = this.pickFirstExistingColumn(tableColumns, [
      'product_product_family',
      'product_family',
      'line_item_product_code',
    ])
    const regionCol = this.pickFirstExistingColumn(tableColumns, [
      'product_region',
      'product_region_code',
    ])
    const zoneCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_availability_zone',
    ])
    const resourceIdCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_resource_id',
    ])
    const resourceNameCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_resource_id',
      'line_item_line_item_description',
    ])
    const identityLineItemIdCol = this.pickFirstExistingColumn(tableColumns, [
      'identity_line_item_id',
    ])
    const serviceCols = [
      'product_servicename',
      'product_name',
      'product_product_name',
      'line_item_product_code',
      'line_item_line_item_description',
    ].filter((col) => tableColumns.has(col))

    if (
      !accountCol ||
      !dateCol ||
      !costCol ||
      !usageAmountCol ||
      !usageTypeCol ||
      !pricingTermCol ||
      !lineItemTypeCol ||
      !serviceCols.length
    ) {
      this.logger.warn(
        `(v2) AWS CUR table analytics.${tableName} is missing required columns for resource sync. ` +
          `accountCol=${accountCol}, dateCol=${dateCol}, costCol=${costCol}, usageAmountCol=${usageAmountCol}, usageTypeCol=${usageTypeCol}, pricingTermCol=${pricingTermCol}, lineItemTypeCol=${lineItemTypeCol}, serviceCols=${serviceCols.join(',')}. Skipping AWS resource sync.`,
      )
      return 0
    }

    const reservationArnCondition = hasReservationArn
      ? 'reservation_arn IS NOT NULL'
      : hasReservationArnV2
        ? 'reservation_reservation_arn IS NOT NULL'
        : hasReservationArnLegacy
          ? 'reservation_reservation_a_r_n IS NOT NULL'
          : '0'
    const savingsPlanArnCondition = hasSavingsPlanArn
      ? 'savings_plan_savings_plan_arn IS NOT NULL'
      : hasSavingsPlanArnLegacy
      ? 'savings_plan_savings_plan_a_r_n IS NOT NULL'
      : '0'

    const accountExpr = `toString(${accountCol})`
    const dateExpr = `${dateCol}`
    const costExpr = `${costCol}`
    const usageAmountExpr = `${usageAmountCol}`
    const usageTypeExpr = `${usageTypeCol}`
    const pricingTermExpr = `${pricingTermCol}`
    const lineItemTypeExpr = `${lineItemTypeCol}`
    const usageUnitExpr = usageUnitCol ? `${usageUnitCol}` : `NULL`
    const productFamilyExpr = productFamilyCol ? `${productFamilyCol}` : `NULL`
    const regionExpr = regionCol ? `toString(${regionCol})` : `NULL`
    const zoneExpr = zoneCol ? `toString(${zoneCol})` : `NULL`
    const resourceNameExpr = resourceNameCol
      ? `nullIf(trimBoth(ifNull(toString(${resourceNameCol}), '')), '')`
      : `NULL`
    const resourceIdSourceExpr = resourceIdCol
      ? `nullIf(trimBoth(ifNull(toString(${resourceIdCol}), '')), '')`
      : `NULL`
    const fallbackResourceIdExpr = identityLineItemIdCol
      ? `concat('unknown-resource-', toString(${identityLineItemIdCol}))`
      : `concat('unknown-resource-', toString(cityHash64(concat(${accountExpr}, '-', toString(${dateExpr}), '-', coalesce(${resourceNameExpr}, 'na')))))`
    const resourceIdExpr = `coalesce(${resourceIdSourceExpr}, ${resourceNameExpr}, ${fallbackResourceIdExpr})`
    const serviceExprParts = serviceCols.map(
      (col) =>
        `nullIf(nullIf(trimBoth(ifNull(toString(${col}), '')), '\\\\N'), '')`,
    )
    const serviceExpr = `coalesce(${serviceExprParts.join(', ')})`

    const tagsExpr = await this.getAwsTagsExpression(orgId)
    const query = `
      WITH aggregated AS (
        SELECT
          ${accountExpr} AS account_id,
          ${serviceExpr} AS serviceName,
          ${resourceIdExpr} AS resourceId,
          ${resourceNameExpr} AS resourceName,
          ${regionExpr} AS region,
          ${zoneExpr} AS zone,
          toDate(${dateExpr}) AS date,
          sum(${costExpr}) AS actualCost,
          sum(${costExpr}) AS actualCostInUsd,
          'USD' AS currencyUnit,
          sum(${usageAmountExpr}) AS usageQuantity,
          argMax(
            multiIf(
              ${reservationArnCondition}, 'Reserved Instance',
              ${savingsPlanArnCondition}, 'Savings Plans',
              ${usageTypeExpr} LIKE '%SpotUsage%', 'Spot Instance',
              ${pricingTermExpr} = 'OnDemand', 'On-Demand',
              ${pricingTermExpr} = 'Reserved', 'Reserved Instance',
              ${lineItemTypeExpr} = 'DiscountedUsage', 'Reserved Instance',
              ${lineItemTypeExpr} = 'SavingsPlansUsage', 'Savings Plans',
              'On-Demand'
            ),
            ${costExpr}
          ) AS pricingModel,
          argMax(${usageUnitExpr}, ${costExpr}) AS usageUnit,
          argMax(${usageTypeExpr}, ${costExpr}) AS usageType,
          argMax(${productFamilyExpr}, ${costExpr}) AS productFamily,
          argMax(${tagsExpr}, ${costExpr}) AS tags
        FROM analytics.${tableName}
        WHERE toDate(${dateExpr}) >= toDate('${this.escapeClickhouseLiteral(
          fromDateStr,
        )}')
          AND toDate(${dateExpr}) <= toDate('${this.escapeClickhouseLiteral(
            toDateStr,
          )}')
          AND ${costExpr} > 0
          AND ${serviceExpr} IS NOT NULL
        GROUP BY account_id, serviceName, resourceId, resourceName, region, zone, date
      )
      SELECT * FROM aggregated
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      account_id: string
      serviceName: string
      resourceId: string
      resourceName: string | null
      pricingModel: string | null
      region: string | null
      zone: string | null
      date: string
      actualCost: number
      actualCostInUsd: number
      currencyUnit: string
      usageQuantity: number
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    }>

    let missing = 0
    const missingIdentities = new Set<string>()
    const mapped = rows
      .map((row) => {
        const identity = this.normalizeIdentity(row.account_id)
        if (!identity) {
          missing += 1
          return null
        }
        const info = identityInfoMap.get(this.identityNameKey('AWS', identity))
        const identityName = info?.name ?? identity
        return {
          orgId,
          provider: info?.provider ?? 'AWS',
          identity,
          identityName,
          integrationId: info?.integrationId ?? null,
          serviceName: row.serviceName,
          resourceId: row.resourceId,
          resourceName: row.resourceName ?? null,
          pricingModel: row.pricingModel ?? null,
          region: row.region ?? null,
          zone: row.zone ?? null,
          resourceGroup: null,
          date: this.parseClickhouseDate(row.date),
          actualCost: this.toNumberOrNull(row.actualCost),
          actualCostInUsd: this.toNumberOrNull(row.actualCostInUsd),
          currencyUnit: row.currencyUnit ?? 'USD',
          usageQuantity: this.toNumberOrNull(row.usageQuantity),
          usageUnit: row.usageUnit ?? null,
          usageType: row.usageType ?? null,
          productFamily: row.productFamily ?? null,
          tags: this.normalizeTagsJson(row.tags ?? null),
        }
      })
      .filter(Boolean) as Array<{
      orgId: number
      provider: string
      identity: string
      identityName: string
      integrationId: number | null
      serviceName: string
      resourceId: string
      resourceName: string | null
      pricingModel: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    }>

    if (missing) {
      this.logger.warn(
        `(v2) AWS ClickHouse rows skipped due to missing integration mapping: ${missing}`,
      )
      if (missingIdentities.size) {
        this.logger.warn(
          `(v2) AWS missing identities sample: ${Array.from(missingIdentities).join(', ')}`,
        )
      }
    }
    const affected = await this.upsertResourceLevelRows(mapped)
    this.logger.log(`(v2) AWS ClickHouse synced: ${mapped.length} rows`)
    return affected
  }

  private async syncAzureResourcesFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
    identityInfoMap: Map<string, IdentityIntegrationInfo>,
  ): Promise<number> {
    const tableName = this.getClickhouseTableName(orgId, 'azure_cur')
    if (!(await this.clickhouseTableExists('analytics', tableName))) {
      this.logger.warn(
        `(v2) ClickHouse table analytics.${tableName} not found. Skipping Azure resource sync.`,
      )
      return 0
    }
    const tableColumns = await this.getClickhouseTableColumns('analytics', tableName)
    const subscriptionCol = this.pickFirstExistingColumn(tableColumns, [
      'subscription_id',
      'subscription_guid',
      'subscriptionId',
      'subscriptionGuid',
    ])
    const serviceNameCols = [
      'meter_category',
      'consumed_service',
      'service_family',
      'product_name',
      'meterCategory',
      'consumedService',
      'serviceFamily',
      'productName',
    ].filter((col) => tableColumns.has(col))
    const dateCol = this.pickFirstExistingColumn(tableColumns, [
      'date',
      'service_period_start_date',
      'billing_period_start_date',
      'usage_date_time',
      'usageDateTime',
    ])
    const costCol = this.pickFirstExistingColumn(tableColumns, [
      'cost_in_billing_currency',
      'costInBillingCurrency',
      'cost',
      'pre_tax_cost',
      'preTaxCost',
    ])
    if (!subscriptionCol || !dateCol || !costCol) {
      this.logger.warn(
        `(v2) Azure CUR table analytics.${tableName} is missing required columns for resource sync. ` +
          `subscriptionCol=${subscriptionCol}, dateCol=${dateCol}, costCol=${costCol}. Skipping Azure resource sync.`,
      )
      return 0
    }

    const resourceIdCol = this.pickFirstExistingColumn(tableColumns, [
      'resource_id',
      'instance_id',
      'resourceId',
      'instanceId',
    ])
    const resourceNameCol = this.pickFirstExistingColumn(tableColumns, [
      'resource_name',
      'resourceName',
    ])
    const regionCol = this.pickFirstExistingColumn(tableColumns, [
      'resource_location',
      'resourceLocation',
      'location',
      'region',
    ])
    const zoneCol = this.pickFirstExistingColumn(tableColumns, [
      'availability_zone',
      'availabilityZone',
      'zone',
    ])
    const resourceGroupCol = this.pickFirstExistingColumn(tableColumns, [
      'resource_group',
      'resource_group_name',
      'resourceGroup',
      'resourceGroupName',
    ])
    const meterIdCol = this.pickFirstExistingColumn(tableColumns, [
      'meter_id',
      'meterId',
    ])
    const currencyCol = this.pickFirstExistingColumn(tableColumns, [
      'billing_currency_code',
      'billing_currency',
      'billingCurrencyCode',
      'billingCurrency',
      'currency',
    ])
    const quantityCol = this.pickFirstExistingColumn(tableColumns, [
      'usage_quantity',
      'quantity',
      'usageQuantity',
    ])
    const pricingModelCol = this.pickFirstExistingColumn(tableColumns, [
      'pricing_model',
      'pricingModel',
    ])
    const chargeTypeCol = this.pickFirstExistingColumn(tableColumns, [
      'charge_type',
      'chargeType',
    ])
    const frequencyCol = this.pickFirstExistingColumn(tableColumns, ['frequency'])
    const termCol = this.pickFirstExistingColumn(tableColumns, ['term'])
    const publisherTypeCol = this.pickFirstExistingColumn(tableColumns, [
      'publisher_type',
      'publisherType',
    ])
    const meterNameCol = this.pickFirstExistingColumn(tableColumns, [
      'meter_name',
      'meterName',
    ])
    const unitCol = this.pickFirstExistingColumn(tableColumns, [
      'unit_of_measure',
      'unitOfMeasure',
      'unit',
    ])
    const tagsCol = this.pickFirstExistingColumn(tableColumns, ['tags'])

    const subscriptionExpr = `toString(${subscriptionCol})`
    const serviceNameExprFromColumns = serviceNameCols.length
      ? `coalesce(${serviceNameCols
          .map(
            (col) =>
              `nullIf(nullIf(trimBoth(ifNull(toString(${col}), '')), '\\\\N'), '')`,
          )
          .join(', ')})`
      : `NULL`
    const chargeTypeExpr = chargeTypeCol
      ? `lower(ifNull(toString(${chargeTypeCol}), ''))`
      : `''`
    const frequencyExpr = frequencyCol
      ? `lower(ifNull(toString(${frequencyCol}), ''))`
      : `''`
    const termExpr = termCol ? `lower(ifNull(toString(${termCol}), ''))` : `''`
    const pricingModelLowerExpr = pricingModelCol
      ? `lower(ifNull(toString(${pricingModelCol}), ''))`
      : `''`
    const publisherTypeExpr = publisherTypeCol
      ? `lower(ifNull(toString(${publisherTypeCol}), ''))`
      : `''`
    const purchaseServiceExpr = `multiIf(
      ${chargeTypeExpr} = 'purchase' AND positionUTF8(${pricingModelLowerExpr}, 'saving') > 0, 'savings plan purchase',
      ${chargeTypeExpr} = 'purchase' AND positionUTF8(${pricingModelLowerExpr}, 'reservation') > 0, 'reservation purchase',
      ${chargeTypeExpr} = 'purchase' AND positionUTF8(${termExpr}, '3year') > 0 AND ${frequencyExpr} = 'monthly', 'savings plan purchase',
      ${chargeTypeExpr} = 'purchase' AND positionUTF8(${publisherTypeExpr}, 'market') > 0, 'marketplace purchase',
      ${chargeTypeExpr} = 'purchase', 'other billing charge',
      NULL
    )`
    const serviceNameExpr = serviceNameCols.length
      ? `coalesce(${purchaseServiceExpr}, ${serviceNameExprFromColumns})`
      : `coalesce(${purchaseServiceExpr}, 'other billing charge')`
    const dateExpr = `${dateCol}`
    const resourceNameExpr = resourceNameCol
      ? `nullIf(toString(${resourceNameCol}), '')`
      : `NULL`
    const resourceIdSourceExpr = resourceIdCol
      ? `nullIf(toString(${resourceIdCol}), '')`
      : `NULL`
    const meterIdExpr = meterIdCol ? `toString(${meterIdCol})` : `''`
    const fallbackResourceIdExpr = `concat('unknown-resource-', toString(cityHash64(concat(${subscriptionExpr}, '-', ${meterIdExpr}, '-', toString(${dateExpr})))) )`
    const resourceIdExpr = `coalesce(${resourceIdSourceExpr}, ${resourceNameExpr}, ${fallbackResourceIdExpr})`
    const regionExpr = regionCol ? `toString(${regionCol})` : `NULL`
    const zoneExpr = zoneCol ? `toString(${zoneCol})` : `NULL`
    const resourceGroupExpr = resourceGroupCol ? `toString(${resourceGroupCol})` : `NULL`
    const currencyExpr = currencyCol ? `toString(${currencyCol})` : `'USD'`
    const quantityExpr = quantityCol ? `${quantityCol}` : '0'
    const meterNameExpr = meterNameCol ? `ifNull(toString(${meterNameCol}), '')` : `''`
    const unitExpr = unitCol ? `toString(${unitCol})` : `NULL`
    const tagsExpr = tagsCol ? `${tagsCol}` : `NULL`

    const query = `
      WITH aggregated AS (
        SELECT
          ${subscriptionExpr} AS subscription_id,
          lower(${serviceNameExpr}) AS serviceName,
          ${resourceIdExpr} AS resourceId,
          ${resourceNameExpr} AS resourceName,
          ${regionExpr} AS region,
          ${zoneExpr} AS zone,
          ${resourceGroupExpr} AS resourceGroup,
          toDate(${dateExpr}) AS date,
          sum(${costCol}) AS actualCost,
          ${currencyExpr} AS currencyUnit,
          sum(${quantityExpr}) AS usageQuantity,
          argMax(
            multiIf(
              ${pricingModelLowerExpr} = 'ondemand', 'Pay-as-you-go',
              ${pricingModelLowerExpr} = 'reservation', 'Reserved Instance',
              ${pricingModelLowerExpr} = 'spot', 'Spot Instance',
              positionUTF8(${pricingModelLowerExpr}, 'saving') > 0, 'Savings Plan',
              positionUTF8(lower(${meterNameExpr}), 'reserved') > 0, 'Reserved Instance',
              positionUTF8(lower(${meterNameExpr}), 'spot') > 0, 'Spot Instance',
              'Pay-as-you-go'
            ),
            ${costCol}
          ) AS pricingModel,
          argMax(${unitExpr}, ${costCol}) AS usageUnit,
          argMax(${meterNameExpr}, ${costCol}) AS usageType,
          argMax(${serviceNameExpr}, ${costCol}) AS productFamily,
          argMax(${tagsExpr}, ${costCol}) AS tags
        FROM analytics.${tableName}
        WHERE toDate(${dateExpr}) >= toDate('${this.escapeClickhouseLiteral(fromDateStr)}')
          AND toDate(${dateExpr}) <= toDate('${this.escapeClickhouseLiteral(toDateStr)}')
          AND ${serviceNameExpr} IS NOT NULL
          AND ${costCol} > 0
        GROUP BY subscription_id, serviceName, resourceId, resourceName, region, zone, resourceGroup, date, currencyUnit
      )
      SELECT * FROM aggregated
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      subscription_id: string
      serviceName: string
      resourceId: string
      resourceName: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: string
      actualCost: number
      currencyUnit: string | null
      usageQuantity: number
      pricingModel: string | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    }>

    const exchangeMap = await this.getExchangeRateMap(
      fromDateStr,
      toDateStr,
      rows.map((row) => row.currencyUnit || 'USD'),
    )

    let missing = 0
    const missingIdentities = new Set<string>()
    const mapped = rows
      .map((row) => {
        const identity = this.normalizeIdentity(row.subscription_id)
        if (!identity) {
          missing += 1
          return null
        }
        const info = identityInfoMap.get(this.identityNameKey('AZURE', identity))
        const identityName = info?.name ?? identity
        const dateKey = String(row.date)
        const currency = row.currencyUnit ? row.currencyUnit.toUpperCase() : 'USD'
        const rate =
          currency === 'USD'
            ? 1
            : exchangeMap.get(`${currency}|${dateKey}`) || 0
        const actualCost = this.toNumberOrNull(row.actualCost) ?? 0
        const actualCostInUsd = rate > 0 ? actualCost / rate : 0

        return {
          orgId,
          provider: info?.provider ?? 'AZURE',
          identity,
          identityName,
          integrationId: info?.integrationId ?? null,
          serviceName: row.serviceName,
          resourceId: row.resourceId,
          resourceName: row.resourceName ?? null,
          pricingModel: row.pricingModel ?? null,
          region: row.region ?? null,
          zone: row.zone ?? null,
          resourceGroup: row.resourceGroup ?? null,
          date: this.parseClickhouseDate(row.date),
          actualCost,
          actualCostInUsd,
          currencyUnit: row.currencyUnit ?? null,
          usageQuantity: this.toNumberOrNull(row.usageQuantity),
          usageUnit: row.usageUnit ?? null,
          usageType: row.usageType ?? null,
          productFamily: row.productFamily ?? null,
          tags: this.normalizeTagsJson(row.tags ?? null),
        }
      })
      .filter(Boolean) as Array<{
      orgId: number
      provider: string
      identity: string
      identityName: string
      integrationId: number | null
      serviceName: string
      resourceId: string
      resourceName: string | null
      pricingModel: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    }>

    if (missing) {
      this.logger.warn(
        `(v2) Azure ClickHouse rows skipped due to missing integration mapping: ${missing}`,
      )
      if (missingIdentities.size) {
        this.logger.warn(
          `(v2) Azure missing identities sample: ${Array.from(missingIdentities).join(', ')}`,
        )
      }
    }
    const affected = await this.upsertResourceLevelRows(mapped)
    this.logger.log(`(v2) Azure ClickHouse synced: ${mapped.length} rows`)
    return affected
  }

  private async syncGcpResourcesFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
    identityInfoMap: Map<string, IdentityIntegrationInfo>,
  ): Promise<number> {
    const tableName = this.getClickhouseTableName(orgId, 'gcp_cur')
    if (!(await this.clickhouseTableExists('analytics', tableName))) {
      this.logger.warn(
        `(v2) ClickHouse table analytics.${tableName} not found. Skipping GCP resource sync.`,
      )
      return 0
    }
    const tableColumns = await this.getClickhouseTableColumns('analytics', tableName)
    const projectCol = this.pickFirstExistingColumn(tableColumns, [
      'project_id',
      'projectId',
    ])
    const serviceCol = this.pickFirstExistingColumn(tableColumns, [
      'service_description',
      'serviceDescription',
    ])
    const dateCol = this.pickFirstExistingColumn(tableColumns, [
      'usage_start_time',
      'usageStartTime',
    ])
    const costCol = this.pickFirstExistingColumn(tableColumns, ['cost'])
    const currencyCol = this.pickFirstExistingColumn(tableColumns, ['currency'])
    const currencyRateCol = this.pickFirstExistingColumn(tableColumns, [
      'currency_conversion_rate',
      'currencyConversionRate',
    ])
    const resourceIdCol = this.pickFirstExistingColumn(tableColumns, [
      'resource_id',
      'resourceId',
      'global_resource_name',
      'globalResourceName',
    ])
    const resourceNameCol = this.pickFirstExistingColumn(tableColumns, [
      'resource_name',
      'resourceName',
    ])
    const usageAmountCol = this.pickFirstExistingColumn(tableColumns, [
      'usage_amount',
      'usageAmount',
    ])
    const usageUnitCol = this.pickFirstExistingColumn(tableColumns, [
      'usage_unit',
      'usageUnit',
      'pricingUnit',
    ])
    const costTypeCol = this.pickFirstExistingColumn(tableColumns, [
      'cost_type',
      'costType',
    ])
    const skuDescCol = this.pickFirstExistingColumn(tableColumns, [
      'sku_description',
      'skuDescription',
    ])
    const regionCol = this.pickFirstExistingColumn(tableColumns, ['region'])
    const zoneCol = this.pickFirstExistingColumn(tableColumns, ['zone'])
    const tagsCol = this.pickFirstExistingColumn(tableColumns, ['tags'])

    if (
      !projectCol ||
      !serviceCol ||
      !dateCol ||
      !costCol ||
      !usageAmountCol
    ) {
      this.logger.warn(
        `(v2) GCP CUR table analytics.${tableName} is missing required columns for resource sync. ` +
          `projectCol=${projectCol}, serviceCol=${serviceCol}, dateCol=${dateCol}, costCol=${costCol}, usageAmountCol=${usageAmountCol}. Skipping GCP resource sync.`,
      )
      return 0
    }

    const projectExpr = `toString(${projectCol})`
    const serviceExpr = `nullIf(nullIf(trimBoth(ifNull(toString(${serviceCol}), '')), '\\\\N'), '')`
    const dateExpr = `${dateCol}`
    const costExpr = `${costCol}`
    const currencyExpr = currencyCol ? `toString(${currencyCol})` : `'USD'`
    const currencyRateExpr = currencyRateCol ? `${currencyRateCol}` : '0'
    const resourceNameExpr = resourceNameCol
      ? `nullIf(trimBoth(ifNull(toString(${resourceNameCol}), '')), '')`
      : `NULL`
    const resourceIdSourceExpr = resourceIdCol
      ? `nullIf(trimBoth(ifNull(toString(${resourceIdCol}), '')), '')`
      : `NULL`
    const resourceIdExpr = `coalesce(${resourceIdSourceExpr}, ${resourceNameExpr}, concat(${projectExpr}, '/', ${serviceExpr}))`
    const usageAmountExpr = `${usageAmountCol}`
    const usageUnitExpr = usageUnitCol ? `${usageUnitCol}` : `NULL`
    const costTypeExpr = costTypeCol ? `${costTypeCol}` : `''`
    const skuDescExpr = skuDescCol ? `${skuDescCol}` : `''`
    const regionExpr = regionCol ? `${regionCol}` : `NULL`
    const zoneExpr = zoneCol ? `${zoneCol}` : `NULL`
    const tagsExpr = tagsCol ? `${tagsCol}` : `NULL`

    const query = `
      WITH aggregated AS (
        SELECT
          ${projectExpr} AS project_id,
          ${serviceExpr} AS serviceName,
          ${resourceIdExpr} AS resourceId,
          ${resourceNameExpr} AS resourceName,
          ${regionExpr} AS region,
          ${zoneExpr} AS zone,
          ${projectExpr} AS resourceGroup,
          toDate(${dateExpr}) AS date,
          sum(${costExpr}) AS actualCost,
          sum(
            multiIf(
              ${currencyExpr} = 'USD', ${costExpr},
              ${currencyRateExpr} > 0, ${costExpr} / ${currencyRateExpr},
              0
            )
          ) AS actualCostInUsd,
          argMax(${currencyExpr}, ${costExpr}) AS currencyUnit,
          sum(${usageAmountExpr}) AS usageQuantity,
          argMax(
            multiIf(
              ${costTypeExpr} = 'regular', 'Standard',
              ${costTypeExpr} = 'tax', 'Tax',
              ${costTypeExpr} = 'adjustment', 'Credit/Adjustment',
              ${skuDescExpr} LIKE '%Preemptible%', 'Preemptible',
              ${skuDescExpr} LIKE '%Committed%', 'Committed Use Discount',
              ${skuDescExpr} LIKE '%Sustained%', 'Sustained Use Discount',
              'Standard'
            ),
            ${costExpr}
          ) AS pricingModel,
          argMax(${usageUnitExpr}, ${costExpr}) AS usageUnit,
          argMax(${skuDescExpr}, ${costExpr}) AS usageType,
          argMax(${serviceExpr}, ${costExpr}) AS productFamily,
          argMax(${tagsExpr}, ${costExpr}) AS tags
        FROM analytics.${tableName}
        WHERE toDate(${dateExpr}) >= toDate('${this.escapeClickhouseLiteral(fromDateStr)}')
          AND toDate(${dateExpr}) <= toDate('${this.escapeClickhouseLiteral(toDateStr)}')
          AND ${serviceExpr} IS NOT NULL
          AND ${costExpr} > 0
        GROUP BY project_id, serviceName, resourceId, resourceName, region, zone, resourceGroup, date
      )
      SELECT * FROM aggregated
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      project_id: string
      serviceName: string
      resourceId: string
      resourceName: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: string
      actualCost: number
      actualCostInUsd: number
      currencyUnit: string | null
      usageQuantity: number
      pricingModel: string | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    }>

    let missing = 0
    const missingIdentities = new Set<string>()
    const mapped = rows
      .map((row) => {
        const identity = this.normalizeIdentity(row.project_id)
        if (!identity) {
          missing += 1
          return null
        }
        const info = identityInfoMap.get(this.identityNameKey('GCP', identity))
        const identityName = info?.name ?? identity
        return {
          orgId,
          provider: info?.provider ?? 'GCP',
          identity,
          identityName,
          integrationId: info?.integrationId ?? null,
          serviceName: row.serviceName,
          resourceId: row.resourceId,
          resourceName: row.resourceName ?? null,
          pricingModel: row.pricingModel ?? null,
          region: row.region ?? null,
          zone: row.zone ?? null,
          resourceGroup: row.resourceGroup ?? null,
          date: this.parseClickhouseDate(row.date),
          actualCost: this.toNumberOrNull(row.actualCost),
          actualCostInUsd: this.toNumberOrNull(row.actualCostInUsd),
          currencyUnit: row.currencyUnit ?? null,
          usageQuantity: this.toNumberOrNull(row.usageQuantity),
          usageUnit: row.usageUnit ?? null,
          usageType: row.usageType ?? null,
          productFamily: row.productFamily ?? null,
          tags: this.normalizeTagsJson(row.tags ?? null),
        }
      })
      .filter(Boolean) as Array<{
      orgId: number
      provider: string
      identity: string
      identityName: string
      integrationId: number | null
      serviceName: string
      resourceId: string
      resourceName: string | null
      pricingModel: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    }>

    if (missing) {
      this.logger.warn(
        `(v2) GCP ClickHouse rows skipped due to missing integration mapping: ${missing}`,
      )
      if (missingIdentities.size) {
        this.logger.warn(
          `(v2) GCP missing identities sample: ${Array.from(missingIdentities).join(', ')}`,
        )
      }
    }
    const affected = await this.upsertResourceLevelRows(mapped)
    this.logger.log(`(v2) GCP ClickHouse synced: ${mapped.length} rows`)
    return affected
  }

  private async syncOciResourcesFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
    identityInfoMap: Map<string, IdentityIntegrationInfo>,
  ): Promise<number> {
    const tableName = this.getClickhouseTableName(orgId, 'oci_cur')
    if (!(await this.clickhouseTableExists('analytics', tableName))) {
      this.logger.warn(
        `(v2) ClickHouse table analytics.${tableName} not found. Skipping OCI resource sync.`,
      )
      return 0
    }
    const tableColumns = await this.getClickhouseTableColumns('analytics', tableName)
    const accountCol = this.pickFirstExistingColumn(tableColumns, [
      'subscription_id',
      'compartment_id',
      'cloud_account_name',
    ])
    const dateCol = this.pickFirstExistingColumn(tableColumns, [
      'time_usage_started_date',
      'time_usage_started',
    ])
    const costCol = this.pickFirstExistingColumn(tableColumns, [
      'computed_amount',
      'amount',
      'effective_cost',
    ])
    if (!accountCol || !dateCol || !costCol) {
      this.logger.warn(
        `(v2) OCI CUR table analytics.${tableName} is missing required columns for resource sync. ` +
          `accountCol=${accountCol}, dateCol=${dateCol}, costCol=${costCol}. Skipping OCI resource sync.`,
      )
      return 0
    }

    const serviceRawCol = this.pickFirstExistingColumn(tableColumns, [
      'service',
      'product_name',
      'sku_name',
    ])
    const resourceIdCol = this.pickFirstExistingColumn(tableColumns, ['resource_id'])
    const resourceNameCol = this.pickFirstExistingColumn(tableColumns, [
      'resource_name',
      'sku_name',
    ])
    const regionCol = this.pickFirstExistingColumn(tableColumns, ['region'])
    const zoneCol = this.pickFirstExistingColumn(tableColumns, ['ad'])
    const resourceGroupCol = this.pickFirstExistingColumn(tableColumns, [
      'compartment_name',
      'compartment_id',
    ])
    const usageQuantityCol = this.pickFirstExistingColumn(tableColumns, [
      'computed_quantity',
      'usage',
    ])
    const usageUnitCol = this.pickFirstExistingColumn(tableColumns, [
      'unit',
      'usage_measure_id',
    ])
    const usageTypeCol = this.pickFirstExistingColumn(tableColumns, [
      'sku_name',
      'sku_part_number',
      'shape',
    ])
    const productFamilyCol = this.pickFirstExistingColumn(tableColumns, [
      'service',
      'product_name',
      'platform',
    ])
    const currencyCol = this.pickFirstExistingColumn(tableColumns, ['currency'])
    const tagsCol = this.pickFirstExistingColumn(tableColumns, ['tags'])
    const overageCol = this.pickFirstExistingColumn(tableColumns, [
      'overages_flag',
      'overage',
    ])
    const discountCol = this.pickFirstExistingColumn(tableColumns, ['discount'])

    const accountExpr = `toString(${accountCol})`
    const dateExpr = `${dateCol}`
    const costExpr = `${costCol}`
    const serviceRawExpr = serviceRawCol
      ? `nullIf(nullIf(trimBoth(ifNull(toString(${serviceRawCol}), '')), '\\\\N'), '')`
      : `NULL`
    const overageExpr = overageCol
      ? `lower(ifNull(toString(${overageCol}), ''))`
      : `''`
    const discountExpr = discountCol
      ? `ifNull(toFloat64OrNull(toString(${discountCol})), 0)`
      : `0`
    const serviceExpr = `multiIf(
      ${serviceRawExpr} IS NOT NULL, ${serviceRawExpr},
      ${overageExpr} IN ('1', 'true', 'yes', 'y'), 'overage charge',
      ${discountExpr} < 0, 'discount adjustment',
      'other billing charge'
    )`
    const resourceNameExpr = resourceNameCol
      ? `nullIf(trimBoth(ifNull(toString(${resourceNameCol}), '')), '')`
      : `NULL`
    const resourceIdSourceExpr = resourceIdCol
      ? `nullIf(trimBoth(ifNull(toString(${resourceIdCol}), '')), '')`
      : `NULL`
    const resourceIdExpr = `coalesce(${resourceIdSourceExpr}, ${resourceNameExpr}, concat('unknown-resource-', toString(cityHash64(concat(${accountExpr}, '-', toString(${dateExpr}), '-', coalesce(${serviceExpr}, 'na'))))))`
    const regionExpr = regionCol ? `toString(${regionCol})` : `NULL`
    const zoneExpr = zoneCol ? `toString(${zoneCol})` : `NULL`
    const resourceGroupExpr = resourceGroupCol ? `toString(${resourceGroupCol})` : `NULL`
    const currencyExpr = currencyCol ? `toString(${currencyCol})` : `'USD'`
    const usageQuantityExpr = usageQuantityCol ? `${usageQuantityCol}` : `0`
    const usageUnitExpr = usageUnitCol ? `toString(${usageUnitCol})` : `NULL`
    const usageTypeExpr = usageTypeCol ? `toString(${usageTypeCol})` : `NULL`
    const productFamilyExpr = productFamilyCol ? `toString(${productFamilyCol})` : `NULL`
    const tagsExpr = tagsCol ? `${tagsCol}` : `NULL`
    const pricingModelExpr = `multiIf(
      ${overageExpr} IN ('1', 'true', 'yes', 'y'), 'Overage',
      ${discountExpr} < 0, 'Discount',
      'Standard'
    )`

    const query = `
      WITH aggregated AS (
        SELECT
          ${accountExpr} AS account_id,
          lower(${serviceExpr}) AS serviceName,
          ${resourceIdExpr} AS resourceId,
          ${resourceNameExpr} AS resourceName,
          ${regionExpr} AS region,
          ${zoneExpr} AS zone,
          ${resourceGroupExpr} AS resourceGroup,
          toDate(${dateExpr}) AS date,
          sum(${costExpr}) AS actualCost,
          argMax(${currencyExpr}, ${costExpr}) AS currencyUnit,
          sum(${usageQuantityExpr}) AS usageQuantity,
          argMax(${pricingModelExpr}, ${costExpr}) AS pricingModel,
          argMax(${usageUnitExpr}, ${costExpr}) AS usageUnit,
          argMax(${usageTypeExpr}, ${costExpr}) AS usageType,
          argMax(${productFamilyExpr}, ${costExpr}) AS productFamily,
          argMax(${tagsExpr}, ${costExpr}) AS tags
        FROM analytics.${tableName}
        WHERE toDate(${dateExpr}) >= toDate('${this.escapeClickhouseLiteral(fromDateStr)}')
          AND toDate(${dateExpr}) <= toDate('${this.escapeClickhouseLiteral(toDateStr)}')
          AND ${costExpr} > 0
          AND ${serviceExpr} IS NOT NULL
        GROUP BY account_id, serviceName, resourceId, resourceName, region, zone, resourceGroup, date
      )
      SELECT * FROM aggregated
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      account_id: string
      serviceName: string
      resourceId: string
      resourceName: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: string
      actualCost: number
      currencyUnit: string | null
      usageQuantity: number
      pricingModel: string | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    }>

    const exchangeMap = await this.getExchangeRateMap(
      fromDateStr,
      toDateStr,
      rows.map((row) => row.currencyUnit || 'USD'),
    )

    let missing = 0
    const missingIdentities = new Set<string>()
    const mapped = rows
      .map((row) => {
        const identity = this.normalizeIdentity(row.account_id)
        if (!identity) {
          missing += 1
          return null
        }
        const info = this.getIdentityInfoForProviders(identityInfoMap, identity, [
          'ORACLE',
        ])
        if (!info) {
          missing += 1
          if (missingIdentities.size < 10) {
            missingIdentities.add(identity)
          }
        }
        const dateKey = String(row.date)
        const currency = row.currencyUnit ? row.currencyUnit.toUpperCase() : 'USD'
        const rate =
          currency === 'USD' ? 1 : exchangeMap.get(`${currency}|${dateKey}`) || 0
        const actualCost = this.toNumberOrNull(row.actualCost) ?? 0
        const actualCostInUsd = rate > 0 ? actualCost / rate : 0
        return {
          orgId,
          provider: info?.provider ?? 'ORACLE',
          identity,
          identityName: info?.name ?? identity,
          integrationId: info?.integrationId ?? null,
          serviceName: row.serviceName,
          resourceId: row.resourceId,
          resourceName: row.resourceName ?? null,
          pricingModel: row.pricingModel ?? null,
          region: row.region ?? null,
          zone: row.zone ?? null,
          resourceGroup: row.resourceGroup ?? null,
          date: this.parseClickhouseDate(row.date),
          actualCost,
          actualCostInUsd,
          currencyUnit: row.currencyUnit ?? null,
          usageQuantity: this.toNumberOrNull(row.usageQuantity),
          usageUnit: row.usageUnit ?? null,
          usageType: row.usageType ?? null,
          productFamily: row.productFamily ?? null,
          tags: this.normalizeTagsJson(row.tags ?? null),
        }
      })
      .filter(Boolean) as Array<{
      orgId: number
      provider: string
      identity: string
      identityName: string
      integrationId: number | null
      serviceName: string
      resourceId: string
      resourceName: string | null
      pricingModel: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    }>

    if (missing) {
      this.logger.warn(
        `(v2) OCI ClickHouse rows skipped due to missing integration mapping: ${missing}`,
      )
      if (missingIdentities.size) {
        this.logger.warn(
          `(v2) OCI missing identities sample: ${Array.from(missingIdentities).join(', ')}`,
        )
      }
    }
    const affected = await this.upsertResourceLevelRows(mapped)
    this.logger.log(`(v2) OCI ClickHouse synced: ${mapped.length} rows`)
    return affected
  }

  private async syncTencentResourcesFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
    identityInfoMap: Map<string, IdentityIntegrationInfo>,
  ): Promise<number> {
    const tableName = this.getClickhouseTableName(orgId, 'tencent_cur')
    if (!(await this.clickhouseTableExists('analytics', tableName))) {
      this.logger.warn(
        `(v2) ClickHouse table analytics.${tableName} not found. Skipping Tencent resource sync.`,
      )
      return 0
    }
    const tableColumns = await this.getClickhouseTableColumns('analytics', tableName)
    const accountCol = this.pickFirstExistingColumn(tableColumns, [
      'sub_account_id',
      'billing_account_id',
      'x_owner_account_id',
    ])
    const dateCol = this.pickFirstExistingColumn(tableColumns, [
      'charge_period_start',
      'billing_period_start',
    ])
    const costCol = this.pickFirstExistingColumn(tableColumns, [
      'effective_cost',
      'billed_cost',
      'contracted_cost',
      'list_cost',
    ])
    if (!accountCol || !dateCol || !costCol) {
      this.logger.warn(
        `(v2) Tencent CUR table analytics.${tableName} is missing required columns for resource sync. ` +
          `accountCol=${accountCol}, dateCol=${dateCol}, costCol=${costCol}. Skipping Tencent resource sync.`,
      )
      return 0
    }

    const serviceRawCol = this.pickFirstExistingColumn(tableColumns, [
      'service_name',
      'service_category',
      'service_subcategory',
    ])
    const chargeCategoryCol = this.pickFirstExistingColumn(tableColumns, [
      'charge_category',
      'pricing_category',
      'commitment_discount_type',
      'charge_class',
    ])
    const publisherCol = this.pickFirstExistingColumn(tableColumns, [
      'publisher_name',
      'provider_name',
    ])
    const resourceIdCol = this.pickFirstExistingColumn(tableColumns, ['resource_id'])
    const resourceNameCol = this.pickFirstExistingColumn(tableColumns, ['resource_name'])
    const regionCol = this.pickFirstExistingColumn(tableColumns, ['region_name'])
    const zoneCol = this.pickFirstExistingColumn(tableColumns, ['availability_zone'])
    const resourceGroupCol = this.pickFirstExistingColumn(tableColumns, [
      'service_subcategory',
      'resource_type',
      'service_category',
    ])
    const usageQuantityCol = this.pickFirstExistingColumn(tableColumns, [
      'consumed_quantity',
      'pricing_quantity',
    ])
    const usageUnitCol = this.pickFirstExistingColumn(tableColumns, [
      'consumed_unit',
      'pricing_unit',
    ])
    const usageTypeCol = this.pickFirstExistingColumn(tableColumns, [
      'resource_type',
      'charge_description',
    ])
    const productFamilyCol = this.pickFirstExistingColumn(tableColumns, [
      'service_category',
      'service_name',
    ])
    const currencyCol = this.pickFirstExistingColumn(tableColumns, [
      'billing_currency',
    ])
    const tagsCol = this.pickFirstExistingColumn(tableColumns, ['tags'])

    const accountExpr = `toString(${accountCol})`
    const dateExpr = `${dateCol}`
    const costExpr = `${costCol}`
    const serviceRawExpr = serviceRawCol
      ? `nullIf(nullIf(trimBoth(ifNull(toString(${serviceRawCol}), '')), '\\\\N'), '')`
      : `NULL`
    const chargeCategoryExpr = chargeCategoryCol
      ? `lower(ifNull(toString(${chargeCategoryCol}), ''))`
      : `''`
    const publisherExpr = publisherCol
      ? `lower(ifNull(toString(${publisherCol}), ''))`
      : `''`
    const serviceExpr = `multiIf(
      ${serviceRawExpr} IS NOT NULL, ${serviceRawExpr},
      positionUTF8(${chargeCategoryExpr}, 'reservation') > 0 OR positionUTF8(${chargeCategoryExpr}, 'reserved') > 0, 'reserved instance fee',
      positionUTF8(${chargeCategoryExpr}, 'saving') > 0 OR positionUTF8(${chargeCategoryExpr}, 'commit') > 0, 'savings plan fee',
      positionUTF8(${chargeCategoryExpr}, 'market') > 0 OR ${publisherExpr} != '', 'marketplace purchase',
      'other billing charge'
    )`
    const resourceNameExpr = resourceNameCol
      ? `nullIf(trimBoth(ifNull(toString(${resourceNameCol}), '')), '')`
      : `NULL`
    const resourceIdSourceExpr = resourceIdCol
      ? `nullIf(trimBoth(ifNull(toString(${resourceIdCol}), '')), '')`
      : `NULL`
    const resourceIdExpr = `coalesce(${resourceIdSourceExpr}, ${resourceNameExpr}, concat('unknown-resource-', toString(cityHash64(concat(${accountExpr}, '-', toString(${dateExpr}), '-', coalesce(${serviceExpr}, 'na'))))))`
    const regionExpr = regionCol ? `toString(${regionCol})` : `NULL`
    const zoneExpr = zoneCol ? `toString(${zoneCol})` : `NULL`
    const resourceGroupExpr = resourceGroupCol ? `toString(${resourceGroupCol})` : `NULL`
    const currencyExpr = currencyCol ? `toString(${currencyCol})` : `'USD'`
    const usageQuantityExpr = usageQuantityCol ? `${usageQuantityCol}` : `0`
    const usageUnitExpr = usageUnitCol ? `toString(${usageUnitCol})` : `NULL`
    const usageTypeExpr = usageTypeCol ? `toString(${usageTypeCol})` : `NULL`
    const productFamilyExpr = productFamilyCol ? `toString(${productFamilyCol})` : `NULL`
    const tagsExpr = tagsCol ? `${tagsCol}` : `NULL`
    const pricingModelExpr = `multiIf(
      positionUTF8(${chargeCategoryExpr}, 'reservation') > 0 OR positionUTF8(${chargeCategoryExpr}, 'reserved') > 0, 'Reserved Instance',
      positionUTF8(${chargeCategoryExpr}, 'saving') > 0 OR positionUTF8(${chargeCategoryExpr}, 'commit') > 0, 'Savings Plan',
      positionUTF8(${chargeCategoryExpr}, 'spot') > 0, 'Spot',
      'Pay-as-you-go'
    )`

    const query = `
      WITH aggregated AS (
        SELECT
          ${accountExpr} AS account_id,
          lower(${serviceExpr}) AS serviceName,
          ${resourceIdExpr} AS resourceId,
          ${resourceNameExpr} AS resourceName,
          ${regionExpr} AS region,
          ${zoneExpr} AS zone,
          ${resourceGroupExpr} AS resourceGroup,
          toDate(${dateExpr}) AS date,
          sum(${costExpr}) AS actualCost,
          argMax(${currencyExpr}, ${costExpr}) AS currencyUnit,
          sum(${usageQuantityExpr}) AS usageQuantity,
          argMax(${pricingModelExpr}, ${costExpr}) AS pricingModel,
          argMax(${usageUnitExpr}, ${costExpr}) AS usageUnit,
          argMax(${usageTypeExpr}, ${costExpr}) AS usageType,
          argMax(${productFamilyExpr}, ${costExpr}) AS productFamily,
          argMax(${tagsExpr}, ${costExpr}) AS tags
        FROM analytics.${tableName}
        WHERE toDate(${dateExpr}) >= toDate('${this.escapeClickhouseLiteral(fromDateStr)}')
          AND toDate(${dateExpr}) <= toDate('${this.escapeClickhouseLiteral(toDateStr)}')
          AND ${costExpr} > 0
          AND ${serviceExpr} IS NOT NULL
        GROUP BY account_id, serviceName, resourceId, resourceName, region, zone, resourceGroup, date
      )
      SELECT * FROM aggregated
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      account_id: string
      serviceName: string
      resourceId: string
      resourceName: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: string
      actualCost: number
      currencyUnit: string | null
      usageQuantity: number
      pricingModel: string | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    }>

    const exchangeMap = await this.getExchangeRateMap(
      fromDateStr,
      toDateStr,
      rows.map((row) => row.currencyUnit || 'USD'),
    )

    let missing = 0
    const missingIdentities = new Set<string>()
    const mapped = rows
      .map((row) => {
        const identity = this.normalizeIdentity(row.account_id)
        if (!identity) {
          missing += 1
          return null
        }
        const info = this.getIdentityInfoForProviders(identityInfoMap, identity, ['TCC'])
        if (!info) {
          missing += 1
          if (missingIdentities.size < 10) {
            missingIdentities.add(identity)
          }
        }
        const dateKey = String(row.date)
        const currency = row.currencyUnit ? row.currencyUnit.toUpperCase() : 'USD'
        const rate =
          currency === 'USD' ? 1 : exchangeMap.get(`${currency}|${dateKey}`) || 0
        const actualCost = this.toNumberOrNull(row.actualCost) ?? 0
        const actualCostInUsd = rate > 0 ? actualCost / rate : 0
        return {
          orgId,
          provider: info?.provider ?? 'TCC',
          identity,
          identityName: info?.name ?? identity,
          integrationId: info?.integrationId ?? null,
          serviceName: row.serviceName,
          resourceId: row.resourceId,
          resourceName: row.resourceName ?? null,
          pricingModel: row.pricingModel ?? null,
          region: row.region ?? null,
          zone: row.zone ?? null,
          resourceGroup: row.resourceGroup ?? null,
          date: this.parseClickhouseDate(row.date),
          actualCost,
          actualCostInUsd,
          currencyUnit: row.currencyUnit ?? null,
          usageQuantity: this.toNumberOrNull(row.usageQuantity),
          usageUnit: row.usageUnit ?? null,
          usageType: row.usageType ?? null,
          productFamily: row.productFamily ?? null,
          tags: this.normalizeTagsJson(row.tags ?? null),
        }
      })
      .filter(Boolean) as Array<{
      orgId: number
      provider: string
      identity: string
      identityName: string
      integrationId: number | null
      serviceName: string
      resourceId: string
      resourceName: string | null
      pricingModel: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    }>

    if (missing) {
      this.logger.warn(
        `(v2) Tencent ClickHouse rows skipped due to missing integration mapping: ${missing}`,
      )
      if (missingIdentities.size) {
        this.logger.warn(
          `(v2) Tencent missing identities sample: ${Array.from(missingIdentities).join(', ')}`,
        )
      }
    }
    const affected = await this.upsertResourceLevelRows(mapped)
    this.logger.log(`(v2) Tencent ClickHouse synced: ${mapped.length} rows`)
    return affected
  }

  private async syncHuaweiResourcesFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
    identityInfoMap: Map<string, IdentityIntegrationInfo>,
  ): Promise<number> {
    const tableName = this.getClickhouseTableName(orgId, 'huawei_cur')
    if (!(await this.clickhouseTableExists('analytics', tableName))) {
      this.logger.warn(
        `(v2) ClickHouse table analytics.${tableName} not found. Skipping Huawei resource sync.`,
      )
      return 0
    }
    const tableColumns = await this.getClickhouseTableColumns('analytics', tableName)
    const accountCol = this.pickFirstExistingColumn(tableColumns, [
      'cloud_account_name',
      'customer_id',
    ])
    const dateCol = this.pickFirstExistingColumn(tableColumns, [
      'bill_date',
      'consume_time',
    ])
    const costCol = this.pickFirstExistingColumn(tableColumns, [
      'amount',
      'official_amount',
      'cash_amount',
    ])
    if (!accountCol || !dateCol || !costCol) {
      this.logger.warn(
        `(v2) Huawei CUR table analytics.${tableName} is missing required columns for resource sync. ` +
          `accountCol=${accountCol}, dateCol=${dateCol}, costCol=${costCol}. Skipping Huawei resource sync.`,
      )
      return 0
    }

    const serviceRawCol = this.pickFirstExistingColumn(tableColumns, [
      'cloud_service_type_name',
      'product_name',
      'cloud_service_type',
    ])
    const resourceIdCol = this.pickFirstExistingColumn(tableColumns, [
      'resource_id',
      'sub_resource_id',
      'record_id',
    ])
    const resourceNameCol = this.pickFirstExistingColumn(tableColumns, [
      'resource_name',
      'sub_resource_name',
    ])
    const regionCol = this.pickFirstExistingColumn(tableColumns, [
      'region_name',
      'region',
    ])
    const zoneCol = this.pickFirstExistingColumn(tableColumns, ['zone'])
    const resourceGroupCol = this.pickFirstExistingColumn(tableColumns, [
      'enterprise_project_name',
      'enterprise_project_id',
    ])
    const usageQuantityCol = this.pickFirstExistingColumn(tableColumns, [
      'usage',
      'ri_usage',
    ])
    const usageUnitCol = this.pickFirstExistingColumn(tableColumns, [
      'unit',
      'usage_measure_id',
    ])
    const usageTypeCol = this.pickFirstExistingColumn(tableColumns, [
      'resource_type_name',
      'sub_resource_type_name',
      'product_spec_desc',
    ])
    const productFamilyCol = this.pickFirstExistingColumn(tableColumns, [
      'cloud_service_type_name',
      'product_name',
    ])
    const currencyCol = this.pickFirstExistingColumn(tableColumns, ['currency'])
    const tagsCol = this.pickFirstExistingColumn(tableColumns, ['resource_tag', 'tags'])
    const chargeModeCol = this.pickFirstExistingColumn(tableColumns, ['charge_mode'])
    const periodTypeCol = this.pickFirstExistingColumn(tableColumns, ['period_type'])
    const billTypeCol = this.pickFirstExistingColumn(tableColumns, ['bill_type'])

    const accountExpr = `toString(${accountCol})`
    const dateExpr = `${dateCol}`
    const costExpr = `${costCol}`
    const serviceRawExpr = serviceRawCol
      ? `nullIf(nullIf(trimBoth(ifNull(toString(${serviceRawCol}), '')), '\\\\N'), '')`
      : `NULL`
    const chargeModeExpr = chargeModeCol
      ? `lower(ifNull(toString(${chargeModeCol}), ''))`
      : `''`
    const periodTypeExpr = periodTypeCol
      ? `lower(ifNull(toString(${periodTypeCol}), ''))`
      : `''`
    const billTypeExpr = billTypeCol
      ? `lower(ifNull(toString(${billTypeCol}), ''))`
      : `''`
    const serviceExpr = `multiIf(
      ${serviceRawExpr} IS NOT NULL, ${serviceRawExpr},
      positionUTF8(${chargeModeExpr}, 'ri') > 0 OR positionUTF8(${chargeModeExpr}, 'reserved') > 0, 'reserved instance fee',
      positionUTF8(${periodTypeExpr}, 'month') > 0 OR positionUTF8(${periodTypeExpr}, 'year') > 0, 'subscription charge',
      positionUTF8(${billTypeExpr}, 'adjust') > 0, 'adjustment',
      'other billing charge'
    )`
    const resourceNameExpr = resourceNameCol
      ? `nullIf(trimBoth(ifNull(toString(${resourceNameCol}), '')), '')`
      : `NULL`
    const resourceIdSourceExpr = resourceIdCol
      ? `nullIf(trimBoth(ifNull(toString(${resourceIdCol}), '')), '')`
      : `NULL`
    const resourceIdExpr = `coalesce(${resourceIdSourceExpr}, ${resourceNameExpr}, concat('unknown-resource-', toString(cityHash64(concat(${accountExpr}, '-', toString(${dateExpr}), '-', coalesce(${serviceExpr}, 'na'))))))`
    const regionExpr = regionCol ? `toString(${regionCol})` : `NULL`
    const zoneExpr = zoneCol ? `toString(${zoneCol})` : `NULL`
    const resourceGroupExpr = resourceGroupCol ? `toString(${resourceGroupCol})` : `NULL`
    const currencyExpr = currencyCol ? `toString(${currencyCol})` : `'USD'`
    const usageQuantityExpr = usageQuantityCol ? `${usageQuantityCol}` : `0`
    const usageUnitExpr = usageUnitCol ? `toString(${usageUnitCol})` : `NULL`
    const usageTypeExpr = usageTypeCol ? `toString(${usageTypeCol})` : `NULL`
    const productFamilyExpr = productFamilyCol ? `toString(${productFamilyCol})` : `NULL`
    const tagsExpr = tagsCol ? `${tagsCol}` : `NULL`
    const pricingModelExpr = `multiIf(
      positionUTF8(${chargeModeExpr}, 'ri') > 0 OR positionUTF8(${chargeModeExpr}, 'reserved') > 0, 'Reserved Instance',
      positionUTF8(${periodTypeExpr}, 'month') > 0 OR positionUTF8(${periodTypeExpr}, 'year') > 0, 'Subscription',
      positionUTF8(${billTypeExpr}, 'adjust') > 0, 'Adjustment',
      'Pay-as-you-go'
    )`

    const query = `
      WITH aggregated AS (
        SELECT
          ${accountExpr} AS account_id,
          lower(${serviceExpr}) AS serviceName,
          ${resourceIdExpr} AS resourceId,
          ${resourceNameExpr} AS resourceName,
          ${regionExpr} AS region,
          ${zoneExpr} AS zone,
          ${resourceGroupExpr} AS resourceGroup,
          toDate(${dateExpr}) AS date,
          sum(${costExpr}) AS actualCost,
          argMax(${currencyExpr}, ${costExpr}) AS currencyUnit,
          sum(${usageQuantityExpr}) AS usageQuantity,
          argMax(${pricingModelExpr}, ${costExpr}) AS pricingModel,
          argMax(${usageUnitExpr}, ${costExpr}) AS usageUnit,
          argMax(${usageTypeExpr}, ${costExpr}) AS usageType,
          argMax(${productFamilyExpr}, ${costExpr}) AS productFamily,
          argMax(${tagsExpr}, ${costExpr}) AS tags
        FROM analytics.${tableName}
        WHERE toDate(${dateExpr}) >= toDate('${this.escapeClickhouseLiteral(fromDateStr)}')
          AND toDate(${dateExpr}) <= toDate('${this.escapeClickhouseLiteral(toDateStr)}')
          AND ${costExpr} > 0
          AND ${serviceExpr} IS NOT NULL
        GROUP BY account_id, serviceName, resourceId, resourceName, region, zone, resourceGroup, date
      )
      SELECT * FROM aggregated
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      account_id: string
      serviceName: string
      resourceId: string
      resourceName: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: string
      actualCost: number
      currencyUnit: string | null
      usageQuantity: number
      pricingModel: string | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    }>

    const exchangeMap = await this.getExchangeRateMap(
      fromDateStr,
      toDateStr,
      rows.map((row) => row.currencyUnit || 'USD'),
    )

    let missing = 0
    const missingIdentities = new Set<string>()
    const mapped = rows
      .map((row) => {
        const identity = this.normalizeIdentity(row.account_id)
        if (!identity) {
          missing += 1
          return null
        }
        const info = this.getIdentityInfoForProviders(identityInfoMap, identity, [
          'HUAWEI',
          'HUAWEI_EU',
        ])
        if (!info) {
          missing += 1
          if (missingIdentities.size < 10) {
            missingIdentities.add(identity)
          }
        }
        const dateKey = String(row.date)
        const currency = row.currencyUnit ? row.currencyUnit.toUpperCase() : 'USD'
        const rate =
          currency === 'USD' ? 1 : exchangeMap.get(`${currency}|${dateKey}`) || 0
        const actualCost = this.toNumberOrNull(row.actualCost) ?? 0
        const actualCostInUsd = rate > 0 ? actualCost / rate : 0
        return {
          orgId,
          provider: info?.provider ?? 'HUAWEI',
          identity,
          identityName: info?.name ?? identity,
          integrationId: info?.integrationId ?? null,
          serviceName: row.serviceName,
          resourceId: row.resourceId,
          resourceName: row.resourceName ?? null,
          pricingModel: row.pricingModel ?? null,
          region: row.region ?? null,
          zone: row.zone ?? null,
          resourceGroup: row.resourceGroup ?? null,
          date: this.parseClickhouseDate(row.date),
          actualCost,
          actualCostInUsd,
          currencyUnit: row.currencyUnit ?? 'USD',
          usageQuantity: this.toNumberOrNull(row.usageQuantity),
          usageUnit: row.usageUnit ?? null,
          usageType: row.usageType ?? null,
          productFamily: row.productFamily ?? null,
          tags: this.normalizeTagsJson(row.tags ?? null),
        }
      })
      .filter(Boolean) as Array<{
      orgId: number
      provider: string
      identity: string
      identityName: string
      integrationId: number | null
      serviceName: string
      resourceId: string
      resourceName: string | null
      pricingModel: string | null
      region: string | null
      zone: string | null
      resourceGroup: string | null
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
      usageType: string | null
      productFamily: string | null
      tags: string | null
    }>

    if (missing) {
      this.logger.warn(
        `(v2) Huawei ClickHouse rows skipped due to missing integration mapping: ${missing}`,
      )
      if (missingIdentities.size) {
        this.logger.warn(
          `(v2) Huawei missing identities sample: ${Array.from(missingIdentities).join(', ')}`,
        )
      }
    }
    const affected = await this.upsertResourceLevelRows(mapped)
    this.logger.log(`(v2) Huawei ClickHouse synced: ${mapped.length} rows`)
    return affected
  }

  /**
   * Step 1: Clear data window using SAFE parameterized query
   */
  private async clearDataWindow(fromDateStr: string, toDateStr: string, orgId?: number): Promise<void> {
    this.logger.log('(v2) Clearing existing data window...')
    
    const orgIdFilter = orgId ? `AND "orgId" = ${orgId}` : ''
    await this.prisma.$executeRawUnsafe(`
      DELETE FROM cloud_provider_driver.resource_level_anomaly 
      WHERE date >= '${fromDateStr}'::date AND date <= '${toDateStr}'::date
      ${orgIdFilter}
    `)
  }

  /**
   * Step 5: Calculate anomaly metrics (30-day rolling average)
   * OPTIMIZED: Only UPDATE records from recent days, but use ALL historical data for window calculation
   * Requires at least 7 days of history to calculate baseline
   * Severity is calculated based on impact percent from baseline (old formula)
   */
  private async calculateAnomalyMetrics(fromDateStr: string, toDateStr: string, orgId?: number): Promise<number> {
    this.logger.log('(v2) Calculating resource-level anomaly metrics...')
    
    const result = await this.prisma.$executeRawUnsafe(`
      WITH resource_costs AS (
        SELECT
          rla.id,
          rla."orgId",
          rla.provider,
          rla.identity,
          rla."serviceName",
          rla."resourceId",
          rla.date,
          COALESCE(rla."actualCostInUsd", 0) AS actual_usd,
          AVG(COALESCE(rla."actualCostInUsd", 0)) OVER (
            PARTITION BY rla."orgId", rla.provider, rla.identity, rla."serviceName", rla."resourceId"
            ORDER BY rla.date
            ROWS BETWEEN 30 PRECEDING AND 1 PRECEDING
          ) AS baseline_usd,
          COUNT(*) OVER (
            PARTITION BY rla."orgId", rla.provider, rla.identity, rla."serviceName", rla."resourceId"
            ORDER BY rla.date
            ROWS BETWEEN 30 PRECEDING AND 1 PRECEDING
          ) AS days_count
        FROM cloud_provider_driver.resource_level_anomaly rla
        ${orgId ? `WHERE rla."orgId" = ${orgId}` : ''}
      ),
      calculated_metrics AS (
        SELECT
          id,
          date,
          CASE 
            WHEN days_count >= 7 THEN ROUND(baseline_usd::numeric, 2)
            ELSE 0
          END AS calculated_average_usd,
          CASE 
            WHEN days_count >= 7 THEN ROUND((actual_usd - baseline_usd)::numeric, 2)
            ELSE ROUND(actual_usd::numeric, 2)
          END AS calculated_impact_cost,
          CASE
            WHEN days_count >= 7 AND baseline_usd > 0 
              THEN ROUND((((actual_usd - baseline_usd) / baseline_usd) * 100)::numeric, 2)
            ELSE NULL
          END AS calculated_impact_percent,
          CASE
            WHEN days_count < 7 THEN 'Low'
            WHEN baseline_usd IS NULL OR baseline_usd = 0 THEN 'Low'
            -- Old formula: severity based on impact percent from baseline
            WHEN baseline_usd > 0 AND ABS(((actual_usd - baseline_usd) / baseline_usd) * 100) >= 30 THEN 'High'
            WHEN baseline_usd > 0 AND ABS(((actual_usd - baseline_usd) / baseline_usd) * 100) >= 10 THEN 'Medium'
            ELSE 'Low'
          END AS calculated_severity
        FROM resource_costs
        WHERE actual_usd IS NOT NULL
          AND baseline_usd IS NOT NULL
          AND (actual_usd - baseline_usd) IS NOT NULL
          AND date >= '${fromDateStr}'::date AND date <= '${toDateStr}'::date
      )
      UPDATE cloud_provider_driver.resource_level_anomaly rla
      SET 
        "averageInUsd" = calculated_metrics.calculated_average_usd,
        "impactCost" = calculated_metrics.calculated_impact_cost,
        "impactPercent" = calculated_metrics.calculated_impact_percent,
        "severity" = calculated_metrics.calculated_severity,
        "updatedAt" = NOW()
      FROM calculated_metrics
      WHERE rla.id = calculated_metrics.id
    `)
    
    return Number(result)
  }

  /**
   * Step 6: Calculate usage metrics (30-day rolling average)
   * OPTIMIZED: Only UPDATE records from recent days, but use ALL historical data for window calculation
   */
  private async calculateUsageMetrics(fromDateStr: string, toDateStr: string, orgId?: number): Promise<number> {
    this.logger.log('(v2) Calculating resource usage metrics...')
    
    const result = await this.prisma.$executeRawUnsafe(`
      WITH usage_series AS (
        SELECT
          rla.id,
          rla."orgId",
          rla.provider,
          rla.identity,
          rla."serviceName",
          rla."resourceId",
          rla.date,
          COALESCE(rla."usageQuantity", 0) AS usage_qty,
          AVG(COALESCE(rla."usageQuantity", 0)) OVER (
            PARTITION BY rla."orgId", rla.provider, rla.identity, rla."serviceName", rla."resourceId"
            ORDER BY rla.date
            ROWS BETWEEN 30 PRECEDING AND 1 PRECEDING
          ) AS baseline_usage
        FROM cloud_provider_driver.resource_level_anomaly rla
        ${orgId ? `WHERE rla."orgId" = ${orgId}` : ''}
      ), metrics AS (
        SELECT
          usage_series.id,
          usage_series.date,
          ROUND(usage_series.baseline_usage::numeric, 6) AS avg_usage,
          ROUND((usage_series.usage_qty - usage_series.baseline_usage)::numeric, 6) AS impact_usage,
          CASE
            WHEN usage_series.baseline_usage > 0 THEN ROUND((((usage_series.usage_qty - usage_series.baseline_usage) / usage_series.baseline_usage) * 100)::numeric, 2)
            ELSE NULL
          END AS impact_pct
        FROM usage_series
        WHERE usage_series.baseline_usage IS NOT NULL
          AND usage_series.date >= '${fromDateStr}'::date AND usage_series.date <= '${toDateStr}'::date
      )
      UPDATE cloud_provider_driver.resource_level_anomaly rla
      SET 
        "averageUsage" = metrics.avg_usage,
        "usageImpact" = metrics.impact_usage,
        "usageImpactPercent" = metrics.impact_pct,
        "updatedAt" = NOW()
      FROM metrics
      WHERE rla.id = metrics.id
    `)
    
    return Number(result)
  }

  /**
   * Step 7: Get summary statistics by provider
   */
  private async getSummaryByProvider(fromDateStr: string, toDateStr: string, orgId: number) {
    if (!orgId || !Number.isFinite(orgId)) {
      throw new BadRequestException('orgId is required for resource anomaly summary')
    }
    const summary = await this.prisma.$queryRawUnsafe(`
      SELECT 
        rla.provider,
        COUNT(*) as total_resources,
        COUNT(DISTINCT rla."orgId") as orgs,
        COUNT(DISTINCT rla."serviceName") as services,
        COUNT(DISTINCT rla."resourceId") as unique_resources,
        SUM(rla."actualCostInUsd") as total_cost_usd,
        COUNT(CASE WHEN rla."impactCost" IS NOT NULL THEN 1 END) as resources_with_calculations,
        COUNT(CASE WHEN rla."severity" = 'High' THEN 1 END) as high_severity,
        COUNT(CASE WHEN rla."severity" = 'Medium' THEN 1 END) as medium_severity,
        COUNT(CASE WHEN rla."severity" = 'Low' THEN 1 END) as low_severity
      FROM cloud_provider_driver.resource_level_anomaly rla
      WHERE rla.date >= '${fromDateStr}'::date AND rla.date <= '${toDateStr}'::date
        AND rla."orgId" = ${orgId}
      GROUP BY rla.provider
      ORDER BY total_cost_usd DESC
    `) as any[]
    
    return summary
  }

  /**
   * Get top resource anomalies by impact
   */
  async getTopResourceAnomalies(orgId: number, days: number = 7, limit: number = 15) {
    if (!orgId || !Number.isFinite(orgId)) {
      throw new BadRequestException('orgId is required for top resource anomalies')
    }
    const anomalies = await this.prisma.$queryRaw<any[]>`
      SELECT 
        rla.provider,
        rla."serviceName",
        rla."resourceId",
        rla."resourceName",
        rla.identity AS "identity",
        rla.date,
        ROUND(rla."actualCostInUsd"::numeric, 2) as actual_usd,
        ROUND(rla."averageInUsd"::numeric, 2) as baseline_usd,
        ROUND(rla."impactCost"::numeric, 2) as impact_cost,
        ROUND(rla."impactPercent"::numeric, 2) as impact_percent,
        rla."severity",
        rla."pricingModel"
      FROM cloud_provider_driver.resource_level_anomaly rla
      WHERE rla.date >= CURRENT_DATE - INTERVAL '${Prisma.raw(`${days} days`)}'
        AND rla."orgId" = ${orgId}
        AND rla."impactCost" IS NOT NULL
        AND rla."averageInUsd" IS NOT NULL
      ORDER BY ABS(rla."impactCost") DESC
      LIMIT ${limit}
    `
    
    return anomalies
  }

  /**
   * Get resource cost breakdown by pricing model
   */
  async getPricingModelSummary(orgId: number, days: number = 7, limit: number = 20) {
    if (!orgId || !Number.isFinite(orgId)) {
      throw new BadRequestException('orgId is required for pricing model summary')
    }
    const summary = await this.prisma.$queryRaw<any[]>`
      SELECT 
        rla.provider,
        rla."pricingModel",
        COUNT(*) as resource_count,
        SUM(rla."actualCostInUsd") as total_cost_usd,
        COUNT(CASE WHEN rla."severity" IN ('High', 'Medium') THEN 1 END) as anomalies
      FROM cloud_provider_driver.resource_level_anomaly rla
      WHERE rla.date >= CURRENT_DATE - INTERVAL '${Prisma.raw(`${days} days`)}'
        AND rla."orgId" = ${orgId}
        AND rla."pricingModel" IS NOT NULL
      GROUP BY rla.provider, rla."pricingModel"
      ORDER BY total_cost_usd DESC
      LIMIT ${limit}
    `
    
    return summary
  }
} 
