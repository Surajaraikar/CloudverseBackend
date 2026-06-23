import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import type { ClickHouseSettings } from '@clickhouse/client-common'
import { Prisma } from '@prisma/client'
import moment from 'moment'

import { DURATION } from '@common/constants/time.constant'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { ClickHouseService } from '@modules/clickhouse/clickhouse.service'
import { PrismaService } from '@modules/prisma/prisma.service'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import RedisCacheUtils from '@utils/redis-cache.utils'
import {
  ChargebackConditionField,
  ChargebackConditionValuesArg,
  ChargebackPoolCategory,
  ChargebackPoolListArg,
  ChargebackPoolType,
  CreateChargebackPoolInput,
  PreviewChargebackPoolInput,
  UpdateChargebackPoolInput,
} from './dto/chargeback-pool.dto'
import {
  ChargebackConditionFieldMetaEntity,
  ChargebackConditionValuesEntity,
  ChargebackPoolEntity,
  ChargebackPoolListEntity,
  ChargebackPoolListItemEntity,
  ChargebackPoolPreviewEntity,
} from './entities/chargeback-pool.entity'

interface ChargebackPoolRow {
  id: string
  orgId: number
  name: string
  type: ChargebackPoolType
  category: string
  conditionsJson: Record<string, unknown>
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

interface PoolMetrics {
  totalCurrent: number
  currentByPool: Record<string, number>
  lastByPool: Record<string, number>
  itemsByPool: Record<string, number>
}

interface PoolConditionNode {
  field: string
  operator: string
  value: unknown
}

interface PoolConditionGroup {
  operator?: 'AND' | 'OR'
  conditions?: PoolConditionNode[]
}

interface PoolConditionTree {
  operator?: 'AND' | 'OR'
  groups?: PoolConditionGroup[]
}

@Injectable()
export class ChargebackPoolService {
  private readonly logger = new Logger(ChargebackPoolService.name)
  private readonly maxPoolsPerOrg =
    Number(process.env.CHARGEBACK_MAX_POOLS) || 50
  private readonly maxPageSize = 100
  private readonly tableExistenceCache = new Map<string, boolean>()
  private readonly poolListCacheTtl =
    Number(process.env.CHARGEBACK_POOL_LIST_CACHE_TTL_SEC) || DURATION._5_MIN_S
  private readonly poolPreviewCacheTtl =
    Number(process.env.CHARGEBACK_POOL_PREVIEW_CACHE_TTL_SEC) ||
    DURATION._5_MIN_S
  private readonly conditionValuesCacheTtl =
    Number(process.env.CHARGEBACK_POOL_VALUES_CACHE_TTL_SEC) ||
    DURATION._5_MIN_S
  private readonly tableExistenceCacheTtl =
    Number(process.env.CHARGEBACK_TABLE_EXISTS_CACHE_TTL_SEC) ||
    DURATION._5_MIN_S
  private readonly tagCostCenterRegex =
    '(?i)(?:cost\\s*cent(?:er|re))\\s*\\"?\\s*[:=]\\s*\\"?([^,\\"}]+)'

  private readonly clickhouseFieldMap: Record<string, string> = {
    PROVIDER: 'provider',
    AVAILABILITY_ZONE: '__AVAILABILITY_ZONE__',
    ZONE: 'zone',
    COST_CENTRE: '__COST_CENTER__',
    COST_CENTER: '__COST_CENTER__',
    REGION: 'region',
    SERVICE: 'service',
    ACCOUNT_NAME: 'account_name',
    RESOURCE_GROUP: 'resource_group',
    BILLING_ACCOUNT: 'billing_account',
    CHARGE_TYPE: 'charge_type',
    SERVICE_CATEGORY: 'service_category',
    TAGS: 'tags',
    ACCOUNT_CLOUD_ID: 'account_cloud_id',
    RESOURCE_ID: 'resource_id',
  }
  private readonly fieldLabelMap: Record<ChargebackConditionField, string> = {
    [ChargebackConditionField.PROVIDER]: 'Provider',
    [ChargebackConditionField.AVAILABILITY_ZONE]: 'Availability Zone',
    [ChargebackConditionField.ZONE]: 'Zone',
    [ChargebackConditionField.COST_CENTRE]: 'Cost Centre',
    [ChargebackConditionField.COST_CENTER]: 'Cost Center',
    [ChargebackConditionField.REGION]: 'Region',
    [ChargebackConditionField.SERVICE]: 'Service',
    [ChargebackConditionField.ACCOUNT_NAME]: 'Account Name',
    [ChargebackConditionField.RESOURCE_GROUP]: 'Resource Group',
    [ChargebackConditionField.BILLING_ACCOUNT]: 'Billing Account',
    [ChargebackConditionField.CHARGE_TYPE]: 'Charge Type',
    [ChargebackConditionField.SERVICE_CATEGORY]: 'Service Category',
    [ChargebackConditionField.TAGS]: 'Tags',
    [ChargebackConditionField.ACCOUNT_CLOUD_ID]: 'Account Cloud Id',
    [ChargebackConditionField.RESOURCE_ID]: 'Resource Id',
  }

  private readonly fieldOperatorMap: Record<
    ChargebackConditionField,
    string[]
  > = {
    [ChargebackConditionField.PROVIDER]: ['IS', 'IS_NOT', 'IN', 'NOT_IN'],
    [ChargebackConditionField.AVAILABILITY_ZONE]: [
      'IS',
      'IS_NOT',
      'IN',
      'NOT_IN',
    ],
    [ChargebackConditionField.ZONE]: ['IS', 'IS_NOT', 'IN', 'NOT_IN'],
    [ChargebackConditionField.COST_CENTRE]: [
      'IS',
      'IS_NOT',
      'IN',
      'NOT_IN',
      'CONTAINS',
      'NOT_CONTAINS',
    ],
    [ChargebackConditionField.COST_CENTER]: [
      'IS',
      'IS_NOT',
      'IN',
      'NOT_IN',
      'CONTAINS',
      'NOT_CONTAINS',
    ],
    [ChargebackConditionField.REGION]: ['IS', 'IS_NOT', 'IN', 'NOT_IN'],
    [ChargebackConditionField.SERVICE]: [
      'IS',
      'IS_NOT',
      'IN',
      'NOT_IN',
      'CONTAINS',
      'NOT_CONTAINS',
    ],
    [ChargebackConditionField.ACCOUNT_NAME]: [
      'IS',
      'IS_NOT',
      'IN',
      'NOT_IN',
      'CONTAINS',
      'NOT_CONTAINS',
    ],
    [ChargebackConditionField.RESOURCE_GROUP]: [
      'IS',
      'IS_NOT',
      'IN',
      'NOT_IN',
      'CONTAINS',
      'NOT_CONTAINS',
    ],
    [ChargebackConditionField.BILLING_ACCOUNT]: [
      'IS',
      'IS_NOT',
      'IN',
      'NOT_IN',
    ],
    [ChargebackConditionField.CHARGE_TYPE]: ['IS', 'IS_NOT', 'IN', 'NOT_IN'],
    [ChargebackConditionField.SERVICE_CATEGORY]: [
      'IS',
      'IS_NOT',
      'IN',
      'NOT_IN',
    ],
    [ChargebackConditionField.TAGS]: ['CONTAINS', 'NOT_CONTAINS'],
    [ChargebackConditionField.ACCOUNT_CLOUD_ID]: [
      'IS',
      'IS_NOT',
      'IN',
      'NOT_IN',
    ],
    [ChargebackConditionField.RESOURCE_ID]: ['IS', 'IS_NOT', 'IN', 'NOT_IN'],
  }

  constructor(
    private readonly prismaService: PrismaService,
    private readonly clickhouseService: ClickHouseService,
    private readonly redisCacheService: RedisCacheService,
  ) {}

  async listPools(
    user: CurrentUserInterface,
    arg: ChargebackPoolListArg,
  ): Promise<ChargebackPoolListEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const now = moment.utc()
    const year = arg.year || now.year()
    const month = arg.month || now.month() + 1
    const page = Math.max(arg.page || 1, 1)
    const limit = Math.min(Math.max(arg.limit || 20, 1), this.maxPageSize)
    const provider = this.normalizeProvider(arg.provider)
    const cacheKey = this.buildPoolListCacheKey(orgId, {
      year,
      month,
      page,
      limit,
      provider,
      search: arg.search,
      type: arg.type,
    })

    const cachedResult = await this.getCachedPoolList(cacheKey)
    if (cachedResult) {
      return cachedResult
    }

    const whereParts: Prisma.Sql[] = [
      Prisma.sql`"orgId" = ${orgId}`,
      Prisma.sql`"isDeleted" = false`,
    ]

    if (arg.type) {
      whereParts.push(Prisma.sql`"type" = ${arg.type}::"ChargebackPoolType"`)
    }

    if (arg.search?.trim()) {
      whereParts.push(Prisma.sql`"name" ILIKE ${`%${arg.search.trim()}%`}`)
    }

    const whereSql = Prisma.sql`${Prisma.join(whereParts, ' AND ')}`
    const offset = (page - 1) * limit

    const countRows = await this.prismaService.connectSlaveDB().$queryRaw<
      { count: number }[]
    >(Prisma.sql`
        SELECT COUNT(*)::int AS count
        FROM cloud_provider_driver.chargeback_pool
        WHERE ${whereSql}
      `)
    const rows = await this.prismaService.connectSlaveDB().$queryRaw<
      ChargebackPoolRow[]
    >(Prisma.sql`
        SELECT
          "id",
          "orgId",
          "name",
          "type",
          "category"::text,
          "conditionsJson",
          "isActive",
          "createdAt",
          "updatedAt"
        FROM cloud_provider_driver.chargeback_pool
        WHERE ${whereSql}
        ORDER BY "updatedAt" DESC
        LIMIT ${limit}
        OFFSET ${offset}
      `)

    const totalCount = countRows?.[0]?.count || 0
    if (!rows.length) {
      return {
        nodes: [],
        totalCount,
        totalCost: 0,
      }
    }

    const table = await this.resolveOrgTable(orgId)
    const currentMonthStart = moment
      .utc({ year, month: month - 1, date: 1 })
      .startOf('month')
    const currentMonthEnd = currentMonthStart.clone().add(1, 'month')
    const lastMonthStart = currentMonthStart.clone().subtract(1, 'month')
    const lastMonthEnd = currentMonthStart.clone()

    const metrics = await this.computePoolMetrics(
      table,
      rows,
      provider,
      currentMonthStart.toDate(),
      currentMonthEnd.toDate(),
      lastMonthStart.toDate(),
      lastMonthEnd.toDate(),
    )

    const nodes: ChargebackPoolListItemEntity[] = rows.map((row) => {
      const currentRaw = metrics.currentByPool[row.id] || 0
      const lastRaw = metrics.lastByPool[row.id] || 0
      const current =
        row.type === ChargebackPoolType.CREDIT
          ? Math.abs(currentRaw)
          : currentRaw
      const last =
        row.type === ChargebackPoolType.CREDIT ? Math.abs(lastRaw) : lastRaw

      return {
        id: row.id,
        orgId: row.orgId,
        name: row.name,
        type: row.type,
        category: row.category as any,
        conditions: row.conditionsJson,
        isActive: row.isActive,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
        amount: current,
        percentageOfTotal: this.percent(current, metrics.totalCurrent),
        trendPercentage: this.vsLastMonthPercent(current, last),
        items: Math.trunc(metrics.itemsByPool[row.id] || 0),
        lastUpdated: row.updatedAt,
        allowAllocationActions: row.type !== ChargebackPoolType.CREDIT,
      }
    })

    const result = {
      nodes,
      totalCount,
      totalCost: metrics.totalCurrent,
    }

    void this.redisCacheService
      .set(cacheKey, result, { ttl: this.poolListCacheTtl })
      .catch((error) =>
        this.logger.warn(
          `Failed to cache chargeback pool list for org ${orgId}: ${error?.message}`,
        ),
      )

    return result
  }

  async getPool(
    user: CurrentUserInterface,
    id: string,
  ): Promise<ChargebackPoolEntity> {
    const orgId = Number(user?.orgId)
    const row = await this.getPoolById(orgId, id)
    return this.toEntity(row)
  }

  async createPool(
    user: CurrentUserInterface,
    input: CreateChargebackPoolInput,
  ): Promise<ChargebackPoolEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const countRows = await this.prismaService.connectSlaveDB().$queryRaw<
      { count: number }[]
    >(Prisma.sql`
        SELECT COUNT(*)::int AS count
        FROM cloud_provider_driver.chargeback_pool
        WHERE "orgId" = ${orgId}
          AND "isDeleted" = false
      `)

    const currentCount = countRows?.[0]?.count || 0
    if (currentCount >= this.maxPoolsPerOrg) {
      throw new BadRequestException(
        `Maximum ${this.maxPoolsPerOrg} pools are allowed per organization`,
      )
    }

    this.validateConditionTree(input.conditions)

    try {
      const rows = await this.prismaService.connectMasterDB().$queryRaw<
        ChargebackPoolRow[]
      >(Prisma.sql`
          INSERT INTO cloud_provider_driver.chargeback_pool (
            "orgId",
            "name",
            "type",
            "category",
            "conditionsJson",
            "isActive",
            "createdBy",
            "updatedBy"
          )
          VALUES (
            ${orgId},
            ${input.name.trim()},
            ${input.type}::"ChargebackPoolType",
            ${input.category}::"ChargebackPoolCategory",
            ${input.conditions}::jsonb,
            ${input.isActive ?? true},
            ${Number(user.id) || null},
            ${Number(user.id) || null}
          )
          RETURNING
            "id",
            "orgId",
            "name",
            "type",
            "category"::text,
            "conditionsJson",
            "isActive",
            "createdAt",
            "updatedAt"
        `)
      await this.invalidateChargebackOrgCache(orgId)
      return this.toEntity(rows[0])
    } catch (error) {
      this.handlePoolWriteError(error, 'Failed to create pool')
    }
  }

  async updatePool(
    user: CurrentUserInterface,
    id: string,
    input: UpdateChargebackPoolInput,
  ): Promise<ChargebackPoolEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const existed = await this.getPoolById(orgId, id)

    if (input.conditions) {
      this.validateConditionTree(input.conditions)
    }

    const payload = {
      name: input.name?.trim() ?? existed.name,
      type: input.type ?? existed.type,
      category: input.category ?? (existed.category as any),
      conditions: input.conditions ?? existed.conditionsJson,
      isActive: input.isActive ?? existed.isActive,
      updatedBy: Number(user.id) || null,
    }

    try {
      const rows = await this.prismaService.connectMasterDB().$queryRaw<
        ChargebackPoolRow[]
      >(Prisma.sql`
          UPDATE cloud_provider_driver.chargeback_pool
          SET
            "name" = ${payload.name},
            "type" = ${payload.type}::"ChargebackPoolType",
            "category" = ${payload.category}::"ChargebackPoolCategory",
            "conditionsJson" = ${payload.conditions}::jsonb,
            "isActive" = ${payload.isActive},
            "updatedBy" = ${payload.updatedBy},
            "updatedAt" = NOW()
          WHERE "id" = ${id}::uuid
            AND "orgId" = ${orgId}
            AND "isDeleted" = false
          RETURNING
            "id",
            "orgId",
            "name",
            "type",
            "category"::text,
            "conditionsJson",
            "isActive",
            "createdAt",
            "updatedAt"
        `)

      if (!rows.length) {
        throw new BadRequestException('Pool not found')
      }

      await this.invalidateChargebackOrgCache(orgId)
      return this.toEntity(rows[0])
    } catch (error) {
      this.handlePoolWriteError(error, 'Failed to update pool')
    }
  }

  async togglePool(
    user: CurrentUserInterface,
    id: string,
  ): Promise<ChargebackPoolEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const rows = await this.prismaService.connectMasterDB().$queryRaw<
      ChargebackPoolRow[]
    >(Prisma.sql`
        UPDATE cloud_provider_driver.chargeback_pool
        SET
          "isActive" = NOT "isActive",
          "updatedBy" = ${Number(user.id) || null},
          "updatedAt" = NOW()
        WHERE "id" = ${id}::uuid
          AND "orgId" = ${orgId}
          AND "isDeleted" = false
        RETURNING
          "id",
          "orgId",
          "name",
          "type",
          "category"::text,
          "conditionsJson",
          "isActive",
          "createdAt",
          "updatedAt"
      `)

    if (!rows.length) {
      throw new BadRequestException('Pool not found')
    }

    await this.invalidateChargebackOrgCache(orgId)
    return this.toEntity(rows[0])
  }

  async deletePool(user: CurrentUserInterface, id: string): Promise<boolean> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const result = await this.prismaService.connectMasterDB()
      .$executeRaw(Prisma.sql`
        UPDATE cloud_provider_driver.chargeback_pool
        SET
          "isDeleted" = true,
          "updatedBy" = ${Number(user.id) || null},
          "updatedAt" = NOW()
        WHERE "id" = ${id}::uuid
          AND "orgId" = ${orgId}
          AND "isDeleted" = false
      `)

    const deleted = result > 0
    if (deleted) {
      await this.invalidateChargebackOrgCache(orgId)
    }
    return deleted
  }

  async previewPool(
    user: CurrentUserInterface,
    input: PreviewChargebackPoolInput,
  ): Promise<ChargebackPoolPreviewEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    this.validateConditionTree(input.conditions)

    const now = moment.utc()
    const year = input.year || now.year()
    const month = input.month || now.month() + 1
    const provider = this.normalizeProvider(input.provider)
    const cacheKey = this.buildPoolPreviewCacheKey(orgId, {
      year,
      month,
      provider,
      type: input.type,
      category: input.category,
      conditions: input.conditions,
    })

    const cached = await this.redisCacheService
      .get<ChargebackPoolPreviewEntity | null>(cacheKey)
      .catch(() => null)
    if (cached) {
      return cached
    }

    const table = await this.resolveOrgTable(orgId)
    const currentMonthStart = moment
      .utc({ year, month: month - 1, date: 1 })
      .startOf('month')
    const currentMonthEnd = currentMonthStart.clone().add(1, 'month')
    const lastMonthStart = currentMonthStart.clone().subtract(1, 'month')
    const lastMonthEnd = currentMonthStart.clone()

    const condition = this.buildDynamicCondition(input.conditions)
    const effectiveCondition = this.buildPoolConditionByCategory(
      condition,
      input.category,
    )
    const providerFilter = this.buildProviderFilter(provider)

    const query = `
      SELECT
        sumIf(cost_in_usd, date >= toDateTime('${this.formatDate(
          currentMonthStart.toDate(),
        )}') AND date < toDateTime('${this.formatDate(
      currentMonthEnd.toDate(),
    )}')) AS total_current,
        sumIf(cost_in_usd, (${effectiveCondition}) AND date >= toDateTime('${this.formatDate(
      currentMonthStart.toDate(),
    )}') AND date < toDateTime('${this.formatDate(
      currentMonthEnd.toDate(),
    )}')) AS pool_current,
        sumIf(cost_in_usd, (${effectiveCondition}) AND date >= toDateTime('${this.formatDate(
      lastMonthStart.toDate(),
    )}') AND date < toDateTime('${this.formatDate(
      lastMonthEnd.toDate(),
    )}')) AS pool_last,
        countIf((${effectiveCondition}) AND date >= toDateTime('${this.formatDate(
      currentMonthStart.toDate(),
    )}') AND date < toDateTime('${this.formatDate(
      currentMonthEnd.toDate(),
    )}')) AS pool_items
      FROM ${table}
      PREWHERE date >= toDateTime('${this.formatDate(lastMonthStart.toDate())}')
        AND date < toDateTime('${this.formatDate(currentMonthEnd.toDate())}')
        ${providerFilter}
      LIMIT 1
      SETTINGS max_rows_to_read = 5000000
    `

    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      this.getChargebackQuerySettings(),
    )) as Array<{
      total_current: number | string
      pool_current: number | string
      pool_last: number | string
      pool_items: number | string
    }>

    const firstRow = rows?.[0] || {
      total_current: 0,
      pool_current: 0,
      pool_last: 0,
      pool_items: 0,
    }

    const totalCurrent = this.toNumber(firstRow.total_current)
    const rawCurrent = this.toNumber(firstRow.pool_current)
    const rawLast = this.toNumber(firstRow.pool_last)
    const poolCurrent =
      input.type === ChargebackPoolType.CREDIT
        ? Math.abs(rawCurrent)
        : rawCurrent
    const poolLast =
      input.type === ChargebackPoolType.CREDIT ? Math.abs(rawLast) : rawLast

    const costCenterExpr = this.costCenterExpression()
    const breakdownQuery = `
      SELECT
        if(lengthUTF8(${costCenterExpr}) > 0,
          ${costCenterExpr},
          ifNull(service, 'Others')
        ) AS name,
        sum(cost_in_usd) AS estimated_cost
      FROM ${table}
      PREWHERE date >= toDateTime('${this.formatDate(
        currentMonthStart.toDate(),
      )}')
        AND date < toDateTime('${this.formatDate(currentMonthEnd.toDate())}')
        ${providerFilter}
        AND (${effectiveCondition})
      GROUP BY name
      ORDER BY estimated_cost DESC
      LIMIT 5
    `

    const breakdownRows = (await this.clickhouseService.query(
      breakdownQuery,
      undefined,
      this.getChargebackQuerySettings(),
    )) as Array<{
      name: string
      estimated_cost: number | string
    }>

    const breakdown = breakdownRows.map((row) => {
      const raw = this.toNumber(row.estimated_cost)
      const value =
        input.type === ChargebackPoolType.CREDIT ? Math.abs(raw) : raw
      return {
        name: row.name || 'Others',
        estimatedCost: value,
        percentageOfPool: this.percent(value, poolCurrent),
      }
    })

    const result = {
      totalCost: totalCurrent,
      poolAmount: poolCurrent,
      percentageOfTotal: this.percent(poolCurrent, totalCurrent),
      trendPercentage: this.vsLastMonthPercent(poolCurrent, poolLast),
      items: Math.trunc(this.toNumber(firstRow.pool_items)),
      breakdown,
    }

    void this.redisCacheService
      .set(cacheKey, result, { ttl: this.poolPreviewCacheTtl })
      .catch((error) =>
        this.logger.warn(
          `Failed to cache chargeback pool preview for org ${orgId}: ${error?.message}`,
        ),
      )

    return result
  }

  getConditionFields(): ChargebackConditionFieldMetaEntity[] {
    const fields = Object.values(ChargebackConditionField)
    return fields.map((field) => ({
      field,
      label: this.fieldLabelMap[field],
      operators: this.fieldOperatorMap[field],
    }))
  }

  async getConditionValues(
    user: CurrentUserInterface,
    arg: ChargebackConditionValuesArg,
  ): Promise<ChargebackConditionValuesEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const now = moment.utc()
    const year = arg.year || now.year()
    const month = arg.month || now.month() + 1
    const provider = this.normalizeProvider(arg.provider)
    const search = arg.search?.trim()
    const limit = Math.min(Math.max(arg.limit || 50, 1), 200)
    const offset = Math.max(arg.offset || 0, 0)
    const cacheKey = this.buildConditionValuesCacheKey(orgId, {
      field: arg.field,
      year,
      month,
      provider,
      search,
      limit,
      offset,
    })

    const cached = await this.redisCacheService
      .get<ChargebackConditionValuesEntity | null>(cacheKey)
      .catch(() => null)
    if (cached) {
      return cached
    }

    const table = await this.resolveOrgTable(orgId)
    const monthStart = moment
      .utc({ year, month: month - 1, date: 1 })
      .startOf('month')
    const monthEnd = monthStart.clone().add(1, 'month')
    const providerFilter = this.buildProviderFilter(provider)
    const fieldKey = String(arg.field || '').toUpperCase()
    const mappedField = this.clickhouseFieldMap[fieldKey]
    if (!mappedField) {
      throw new BadRequestException(`Unsupported condition field: ${arg.field}`)
    }

    const expr = this.toColumnExpression(mappedField)
    const escapedSearch = this.escapeClickhouseLiteral(search || '')
    const searchFilter = search
      ? `AND positionCaseInsensitiveUTF8(${expr}, '${escapedSearch}') > 0`
      : ''

    const query = `
      SELECT
        ${expr} AS value
      FROM ${table}
      PREWHERE date >= toDateTime('${this.formatDate(monthStart.toDate())}')
        AND date < toDateTime('${this.formatDate(monthEnd.toDate())}')
        ${providerFilter}
      WHERE lengthUTF8(trim(BOTH ' ' FROM ${expr})) > 0
        AND lowerUTF8(trim(BOTH ' ' FROM ${expr})) NOT IN ('null', 'na', 'n/a', 'none', 'unknown', '-', 'untagged', 'unallocated')
        ${searchFilter}
      GROUP BY value
      ORDER BY value ASC
      LIMIT ${limit}
      OFFSET ${offset}
    `

    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      this.getChargebackQuerySettings(),
    )) as Array<{ value: string }>

    const result = {
      field: arg.field,
      values: rows.map((row) => String(row.value || '').trim()).filter(Boolean),
    }

    void this.redisCacheService
      .set(cacheKey, result, { ttl: this.conditionValuesCacheTtl })
      .catch((error) =>
        this.logger.warn(
          `Failed to cache chargeback condition values for org ${orgId}: ${error?.message}`,
        ),
      )

    return result
  }

  private async computePoolMetrics(
    table: string,
    pools: ChargebackPoolRow[],
    provider: string | undefined,
    currentStart: Date,
    currentEnd: Date,
    lastStart: Date,
    lastEnd: Date,
  ): Promise<PoolMetrics> {
    const providerFilter = this.buildProviderFilter(provider)
    const selectParts = [
      `sumIf(cost_in_usd, date >= toDateTime('${this.formatDate(
        currentStart,
      )}') AND date < toDateTime('${this.formatDate(
        currentEnd,
      )}')) AS total_current`,
    ]
    const invalidConditionPoolIds: string[] = []

    for (let i = 0; i < pools.length; i += 1) {
      let condition = '0 = 1'
      try {
        condition = this.buildDynamicCondition(pools[i].conditionsJson)
        condition = this.buildPoolConditionByCategory(
          condition,
          pools[i].category as ChargebackPoolCategory,
        )
      } catch (e) {
        invalidConditionPoolIds.push(pools[i].id)
      }

      selectParts.push(
        `sumIf(cost_in_usd, (${condition}) AND date >= toDateTime('${this.formatDate(
          currentStart,
        )}') AND date < toDateTime('${this.formatDate(
          currentEnd,
        )}')) AS p${i}_current`,
      )
      selectParts.push(
        `sumIf(cost_in_usd, (${condition}) AND date >= toDateTime('${this.formatDate(
          lastStart,
        )}') AND date < toDateTime('${this.formatDate(
          lastEnd,
        )}')) AS p${i}_last`,
      )
      selectParts.push(
        `countIf((${condition}) AND date >= toDateTime('${this.formatDate(
          currentStart,
        )}') AND date < toDateTime('${this.formatDate(
          currentEnd,
        )}')) AS p${i}_items`,
      )
    }

    if (invalidConditionPoolIds.length > 0) {
      this.logger.warn(
        `Invalid pool condition JSON skipped for ${
          invalidConditionPoolIds.length
        } pool(s): ${invalidConditionPoolIds.join(', ')}`,
      )
    }

    const query = `
      SELECT
        ${selectParts.join(',\n        ')}
      FROM ${table}
      PREWHERE date >= toDateTime('${this.formatDate(lastStart)}')
        AND date < toDateTime('${this.formatDate(currentEnd)}')
        ${providerFilter}
      LIMIT 1
    `

    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      this.getChargebackQuerySettings(),
    )) as Array<Record<string, number | string>>

    const record = rows?.[0] || {}
    const currentByPool: Record<string, number> = {}
    const lastByPool: Record<string, number> = {}
    const itemsByPool: Record<string, number> = {}

    for (let i = 0; i < pools.length; i += 1) {
      const id = pools[i].id
      currentByPool[id] = this.toNumber(record[`p${i}_current`])
      lastByPool[id] = this.toNumber(record[`p${i}_last`])
      itemsByPool[id] = this.toNumber(record[`p${i}_items`])
    }

    return {
      totalCurrent: this.toNumber(record.total_current),
      currentByPool,
      lastByPool,
      itemsByPool,
    }
  }

  private validateConditionTree(input: unknown) {
    if (!input || typeof input !== 'object') {
      throw new BadRequestException('conditions must be a valid JSON object')
    }
  }

  private buildDynamicCondition(input: unknown): string {
    const root = input as PoolConditionTree
    const rootOperator = root?.operator === 'OR' ? 'OR' : 'AND'
    const groups = Array.isArray(root?.groups) ? root.groups : []

    if (!groups.length) {
      return '1 = 1'
    }

    const groupExpressions = groups
      .map((group) => {
        const groupOperator = group?.operator === 'OR' ? 'OR' : 'AND'
        const conditions = Array.isArray(group?.conditions)
          ? group.conditions
          : []

        const conditionExpressions = conditions
          .map((condition) => this.buildConditionNode(condition))
          .filter(Boolean)

        if (!conditionExpressions.length) {
          return ''
        }

        return `(${conditionExpressions.join(` ${groupOperator} `)})`
      })
      .filter(Boolean)

    if (!groupExpressions.length) {
      return '1 = 1'
    }

    return `(${groupExpressions.join(` ${rootOperator} `)})`
  }

  private buildConditionNode(node: PoolConditionNode): string {
    const normalizedField = String(node?.field || '')
      .trim()
      .toUpperCase()
    const columnKey = this.clickhouseFieldMap[normalizedField]
    if (!columnKey) {
      throw new BadRequestException(
        `Unsupported condition field: ${node?.field}`,
      )
    }
    const column = this.toColumnExpression(columnKey)

    const operator = String(node?.operator || '')
      .trim()
      .toUpperCase()
    const rawValue = node?.value

    const toValue = (value: unknown): string =>
      this.escapeClickhouseLiteral(String(value ?? ''))

    switch (operator) {
      case 'IS':
        return `${column} = '${toValue(rawValue)}'`
      case 'IS_NOT':
        return `${column} != '${toValue(rawValue)}'`
      case 'CONTAINS':
        return `positionCaseInsensitiveUTF8(ifNull(${column}, ''), '${toValue(
          rawValue,
        )}') > 0`
      case 'NOT_CONTAINS':
        return `positionCaseInsensitiveUTF8(ifNull(${column}, ''), '${toValue(
          rawValue,
        )}') = 0`
      case 'IN': {
        const values = Array.isArray(rawValue) ? rawValue : [rawValue]
        if (!values.length) {
          return '0 = 1'
        }
        const escaped = values.map((item) => `'${toValue(item)}'`).join(', ')
        return `${column} IN (${escaped})`
      }
      case 'NOT_IN': {
        const values = Array.isArray(rawValue) ? rawValue : [rawValue]
        if (!values.length) {
          return '1 = 1'
        }
        const escaped = values.map((item) => `'${toValue(item)}'`).join(', ')
        return `${column} NOT IN (${escaped})`
      }
      default:
        throw new BadRequestException(
          `Unsupported condition operator: ${operator}`,
        )
    }
  }

  private async getPoolById(
    orgId: number,
    id: string,
  ): Promise<ChargebackPoolRow> {
    const rows = await this.prismaService.connectSlaveDB().$queryRaw<
      ChargebackPoolRow[]
    >(Prisma.sql`
        SELECT
          "id",
          "orgId",
          "name",
          "type",
          "category"::text,
          "conditionsJson",
          "isActive",
          "createdAt",
          "updatedAt"
        FROM cloud_provider_driver.chargeback_pool
        WHERE "id" = ${id}::uuid
          AND "orgId" = ${orgId}
          AND "isDeleted" = false
        LIMIT 1
      `)

    if (!rows.length) {
      throw new BadRequestException('Pool not found')
    }

    return rows[0]
  }

  private toEntity(row: ChargebackPoolRow): ChargebackPoolEntity {
    return {
      id: row.id,
      orgId: row.orgId,
      name: row.name,
      type: row.type,
      category: row.category as any,
      conditions: row.conditionsJson,
      isActive: row.isActive,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    }
  }

  private handlePoolWriteError(error: any, fallbackMessage: string): never {
    if (error?.code === '23505') {
      throw new BadRequestException('Pool name already exists')
    }

    this.logger.error(error)
    throw new BadRequestException(fallbackMessage)
  }

  private percent(value: number, total: number): number {
    if (!total || total <= 0) {
      return 0
    }
    return Number(((value / total) * 100).toFixed(2))
  }

  private vsLastMonthPercent(current: number, last: number): number {
    if (last === 0) {
      return current > 0 ? 100 : 0
    }
    return Number((((current - last) / last) * 100).toFixed(2))
  }

  private toNumber(value: number | string | undefined): number {
    if (value === undefined || value === null) {
      return 0
    }
    const converted = Number(value)
    if (!Number.isFinite(converted)) {
      return 0
    }
    return converted
  }

  private normalizeProvider(provider?: string): string | undefined {
    if (!provider) {
      return undefined
    }

    const normalized = provider.trim().toUpperCase()
    if (!normalized) {
      return undefined
    }

    if (!/^[A-Z0-9_-]+$/.test(normalized)) {
      throw new BadRequestException('Invalid provider format')
    }

    return normalized
  }

  private buildProviderFilter(provider?: string): string {
    if (!provider) {
      return ''
    }

    return `AND upper(provider) = '${provider}'`
  }

  private async resolveOrgTable(orgId: number): Promise<string> {
    const database = this.getChargebackClickhouseDatabase()
    const tableName = `${orgId}_cost_daily_dim_test`
    const cacheKey = `${database}.${tableName}`
    const redisKey = this.buildTableExistsCacheKey(orgId, cacheKey)

    if (this.tableExistenceCache.has(cacheKey)) {
      const exists = this.tableExistenceCache.get(cacheKey)
      if (!exists) {
        throw new BadRequestException(
          `Chargeback source table not found for org ${orgId}`,
        )
      }
      return cacheKey
    }

    const cachedExists = await this.redisCacheService
      .get<boolean | null>(redisKey)
      .catch(() => null)
    if (typeof cachedExists === 'boolean') {
      this.tableExistenceCache.set(cacheKey, cachedExists)
      if (!cachedExists) {
        throw new BadRequestException(
          `Chargeback source table not found for org ${orgId}`,
        )
      }
      return cacheKey
    }

    const query = `
      SELECT 1 AS table_exists
      FROM system.tables
      WHERE database = '${database}'
        AND name = '${tableName}'
      LIMIT 1
    `

    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      this.getChargebackQuerySettings(),
    )) as Array<{ table_exists: number }>

    const exists = rows.length > 0
    this.tableExistenceCache.set(cacheKey, exists)
    void this.redisCacheService
      .set(redisKey, exists, { ttl: this.tableExistenceCacheTtl })
      .catch((error) =>
        this.logger.warn(
          `Failed to cache table existence for ${cacheKey}: ${error?.message}`,
        ),
      )

    if (!exists) {
      throw new BadRequestException(
        `Chargeback source table not found for org ${orgId}`,
      )
    }

    return cacheKey
  }

  private formatDate(value: Date): string {
    return moment.utc(value).format('YYYY-MM-DD HH:mm:ss')
  }

  private escapeClickhouseLiteral(value: string): string {
    return value.replace(/'/g, "''")
  }

  private getChargebackQuerySettings(): ClickHouseSettings {
    const maxExecutionTime =
      Number(process.env.CHARGEBACK_CLICKHOUSE_MAX_EXECUTION_TIME_SEC) || 60
    const maxRowsToRead = 5000000
    const maxResultRows =
      Number(process.env.CHARGEBACK_CLICKHOUSE_MAX_RESULT_ROWS) || 20000
    const maxRowsToGroupBy =
      Number(process.env.CHARGEBACK_CLICKHOUSE_MAX_ROWS_TO_GROUP_BY) || 20000

    return {
      max_execution_time: maxExecutionTime,
      max_rows_to_read: String(maxRowsToRead),
      max_result_rows: String(maxResultRows),
      result_overflow_mode: 'break' as const,
      max_rows_to_group_by: String(maxRowsToGroupBy),
      group_by_overflow_mode: 'any' as const,
    }
  }

  private toColumnExpression(key: string): string {
    if (key === '__COST_CENTER__') {
      return this.costCenterExpression()
    }
    if (key === '__AVAILABILITY_ZONE__') {
      return `if(
        lengthUTF8(trim(BOTH ' ' FROM ifNull(zone, ''))) > 0,
        trim(BOTH ' ' FROM ifNull(zone, '')),
        trim(BOTH ' ' FROM ifNull(region, ''))
      )`
    }
    return `ifNull(${key}, '')`
  }

  private costCenterExpression(): string {
    const rawTagCostCenter = `trim(BOTH ' ' FROM extract(ifNull(tags, ''), '${this.tagCostCenterRegex}'))`
    return `if(
      lengthUTF8(${rawTagCostCenter}) = 0
      OR lowerUTF8(${rawTagCostCenter}) IN ('na', 'n/a', 'null', 'none', 'unknown', 'untagged', 'unallocated', '-'),
      '',
      ${rawTagCostCenter}
    )`
  }

  private buildPoolConditionByCategory(
    condition: string,
    category: ChargebackPoolCategory | string,
  ): string {
    const normalizedCategory = String(category || '')
      .trim()
      .toUpperCase() as ChargebackPoolCategory
    const baseCategoryCondition =
      this.getCategoryBaseCondition(normalizedCategory)
    return `(${baseCategoryCondition}) AND (${condition})`
  }

  private getCategoryBaseCondition(category: ChargebackPoolCategory): string {
    switch (category) {
      case ChargebackPoolCategory.SHARED:
        return this.sharedCondition()
      case ChargebackPoolCategory.DIRECT:
        return `NOT (${this.sharedCondition()})`
      case ChargebackPoolCategory.SYSTEM:
      default:
        return '1 = 1'
    }
  }

  private sharedCondition(): string {
    return `(
      positionCaseInsensitiveUTF8(ifNull(service_category, ''), 'shared') > 0
      OR positionCaseInsensitiveUTF8(ifNull(charge_type, ''), 'shared') > 0
      OR positionCaseInsensitiveUTF8(ifNull(tags, ''), 'shared') > 0
    )`
  }

  private getChargebackClickhouseDatabase(): string {
    const database = (process.env.CLICKHOUSE_DATABASE || 'analytics').trim()

    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(database)) {
      throw new BadRequestException('Invalid CLICKHOUSE_DATABASE value')
    }

    return database
  }

  private buildPoolListCacheKey(
    orgId: number,
    payload: {
      year: number
      month: number
      page: number
      limit: number
      provider?: string
      search?: string
      type?: ChargebackPoolType
    },
  ): string {
    return RedisCacheUtils.buildKey(
      'chargeback',
      orgId,
      'pool-list',
      payload.year,
      payload.month,
      payload.page,
      payload.limit,
      payload.provider || 'ALL',
      (payload.search || '').trim().toUpperCase(),
      payload.type || 'ALL',
    )
  }

  private buildPoolListCacheKeyPattern(orgId: number): string {
    return RedisCacheUtils.buildKey('chargeback', orgId, '*')
  }

  private buildPoolPreviewCacheKey(
    orgId: number,
    payload: {
      year: number
      month: number
      provider?: string
      type: ChargebackPoolType
      category: ChargebackPoolCategory
      conditions: Record<string, unknown>
    },
  ): string {
    return RedisCacheUtils.buildKey(
      'chargeback',
      orgId,
      'pool-preview',
      payload.year,
      payload.month,
      payload.provider || 'ALL',
      payload.type,
      payload.category,
      JSON.stringify(payload.conditions || {}),
    )
  }

  private buildConditionValuesCacheKey(
    orgId: number,
    payload: {
      field: ChargebackConditionField
      year: number
      month: number
      provider?: string
      search?: string
      limit: number
      offset: number
    },
  ): string {
    return RedisCacheUtils.buildKey(
      'chargeback',
      orgId,
      'condition-values',
      payload.field,
      payload.year,
      payload.month,
      payload.provider || 'ALL',
      (payload.search || '').toUpperCase(),
      payload.limit,
      payload.offset,
    )
  }

  private buildTableExistsCacheKey(orgId: number, cacheKey: string): string {
    return RedisCacheUtils.buildKey(
      'chargeback',
      orgId,
      'table-exists',
      cacheKey,
    )
  }

  private async invalidateChargebackOrgCache(orgId: number): Promise<void> {
    const pattern = this.buildPoolListCacheKeyPattern(orgId)
    await this.redisCacheService.mdel(pattern).catch((error) => {
      this.logger.warn(
        `Failed to clear chargeback cache (${pattern}): ${error?.message}`,
      )
    })
  }

  private async getCachedPoolList(
    key: string,
  ): Promise<ChargebackPoolListEntity | null> {
    const cached = await this.redisCacheService
      .get<ChargebackPoolListEntity | null>(key)
      .catch(() => null)

    if (!cached) {
      return null
    }

    return {
      ...cached,
      nodes: (cached.nodes || []).map((node) => ({
        ...node,
        createdAt: new Date(node.createdAt),
        updatedAt: new Date(node.updatedAt),
        lastUpdated: new Date(node.lastUpdated),
      })),
    }
  }
}
