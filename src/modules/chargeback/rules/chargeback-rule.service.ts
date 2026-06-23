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
import { ChargebackPoolType } from '../pools/dto/chargeback-pool.dto'
import {
  ChargebackAllocationMethod,
  ChargebackRuleTargetRecipientInput,
  ChargebackCoverageStatusArg,
  ChargebackRuleListArg,
  CreateChargebackRuleInput,
  PreviewChargebackAllocationRuleInput,
  UpdateChargebackRuleInput,
} from './dto/chargeback-rule.dto'
import {
  ChargebackCoverageStatusEntity,
  ChargebackCoverageStatusItemEntity,
  ChargebackRuleEntity,
  ChargebackRuleListEntity,
  ChargebackRuleListItemEntity,
  ChargebackRulePreviewEntity,
} from './entities/chargeback-rule.entity'

interface ChargebackPoolRow {
  id: string
  orgId: number
  name: string
  type: ChargebackPoolType
  category: string
  conditionsJson: Record<string, unknown>
  isActive: boolean
  isDeleted?: boolean
}

interface ChargebackRuleRow {
  id: string
  orgId: number
  name: string
  sourcePoolId: string
  conditionsJson: Record<string, unknown>
  priority: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
  sourcePoolName: string
  sourcePoolCategory: string
}

interface RuleMetrics {
  poolAmountByRule: Record<string, number>
  coveredAmountByRule: Record<string, number>
  itemsByRule: Record<string, number>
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

interface RuleAllocationMeta {
  allocationMethod: ChargebackAllocationMethod
  targetRecipients: Array<{
    recipient: string
    weightPercentage?: number
  }>
}

@Injectable()
export class ChargebackRuleService {
  private readonly allocationMetaKey = '__allocationMeta'
  private readonly logger = new Logger(ChargebackRuleService.name)
  private readonly maxRulesPerOrg =
    Number(process.env.CHARGEBACK_MAX_RULES) || 100
  private readonly maxPageSize = 100
  private readonly tableExistenceCache = new Map<string, boolean>()
  private readonly rulesListCacheTtl =
    Number(process.env.CHARGEBACK_RULES_LIST_CACHE_TTL_SEC) || DURATION._5_MIN_S
  private readonly rulePreviewCacheTtl =
    Number(process.env.CHARGEBACK_RULE_PREVIEW_CACHE_TTL_SEC) ||
    DURATION._5_MIN_S
  private readonly coverageStatusCacheTtl =
    Number(process.env.CHARGEBACK_COVERAGE_STATUS_CACHE_TTL_SEC) ||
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

  constructor(
    private readonly prismaService: PrismaService,
    private readonly clickhouseService: ClickHouseService,
    private readonly redisCacheService: RedisCacheService,
  ) {}

  async listRules(
    user: CurrentUserInterface,
    arg: ChargebackRuleListArg,
  ): Promise<ChargebackRuleListEntity> {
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
    const cacheKey = this.buildRulesListCacheKey(orgId, {
      year,
      month,
      page,
      limit,
      provider,
      search: arg.search,
      sourcePoolId: arg.sourcePoolId,
    })

    const cached = await this.getCachedRuleList(cacheKey)
    if (cached) {
      return cached
    }

    const whereParts: Prisma.Sql[] = [
      Prisma.sql`r."orgId" = ${orgId}`,
      Prisma.sql`r."isDeleted" = false`,
      Prisma.sql`p."isDeleted" = false`,
    ]

    if (arg.sourcePoolId) {
      whereParts.push(Prisma.sql`r."sourcePoolId" = ${arg.sourcePoolId}::uuid`)
    }

    if (arg.search?.trim()) {
      whereParts.push(Prisma.sql`r."name" ILIKE ${`%${arg.search.trim()}%`}`)
    }

    const whereSql = Prisma.sql`${Prisma.join(whereParts, ' AND ')}`
    const offset = (page - 1) * limit

    const countRows = await this.prismaService.connectSlaveDB().$queryRaw<
      { count: number }[]
    >(Prisma.sql`
        SELECT COUNT(*)::int AS count
        FROM cloud_provider_driver.chargeback_rule r
        JOIN cloud_provider_driver.chargeback_pool p ON p."id" = r."sourcePoolId"
        WHERE ${whereSql}
      `)
    const rows = await this.prismaService.connectSlaveDB().$queryRaw<
      ChargebackRuleRow[]
    >(Prisma.sql`
        SELECT
          r."id",
          r."orgId",
          r."name",
          r."sourcePoolId",
          r."conditionsJson",
          r."priority",
          r."isActive",
          r."createdAt",
          r."updatedAt",
          p."name" AS "sourcePoolName",
          p."category"::text AS "sourcePoolCategory"
        FROM cloud_provider_driver.chargeback_rule r
        JOIN cloud_provider_driver.chargeback_pool p ON p."id" = r."sourcePoolId"
        WHERE ${whereSql}
        ORDER BY r."priority" ASC, r."updatedAt" DESC
        LIMIT ${limit}
        OFFSET ${offset}
      `)

    const totalCount = countRows?.[0]?.count || 0
    if (!rows.length) {
      return { nodes: [], totalCount }
    }

    const poolRows = await this.getPoolsByIds(
      orgId,
      Array.from(new Set(rows.map((r) => r.sourcePoolId))),
    )
    const poolMap = this.toPoolMap(poolRows)

    const table = await this.resolveOrgTable(orgId)
    const currentMonthStart = moment
      .utc({ year, month: month - 1, date: 1 })
      .startOf('month')
    const currentMonthEnd = currentMonthStart.clone().add(1, 'month')

    const metrics = await this.computeRuleMetrics(
      table,
      rows,
      poolMap,
      provider,
      currentMonthStart.toDate(),
      currentMonthEnd.toDate(),
    )

    const nodes: ChargebackRuleListItemEntity[] = rows.map((row) => ({
      ...this.toEntity(row),
      poolAmount: metrics.poolAmountByRule[row.id] || 0,
      coverageAmount: metrics.coveredAmountByRule[row.id] || 0,
      coveragePercent: this.percent(
        metrics.coveredAmountByRule[row.id] || 0,
        metrics.poolAmountByRule[row.id] || 0,
      ),
    }))

    const result = { nodes, totalCount }
    void this.redisCacheService
      .set(cacheKey, result, { ttl: this.rulesListCacheTtl })
      .catch((error) =>
        this.logger.warn(
          `Failed to cache chargeback rules list for org ${orgId}: ${error?.message}`,
        ),
      )

    return result
  }

  async getRule(
    user: CurrentUserInterface,
    id: string,
  ): Promise<ChargebackRuleEntity> {
    const orgId = Number(user?.orgId)
    const row = await this.getRuleById(orgId, id)
    return this.toEntity(row)
  }

  async createRule(
    user: CurrentUserInterface,
    input: CreateChargebackRuleInput,
  ): Promise<ChargebackRuleEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    this.validateConditionTree(input.conditions)

    const countRows = await this.prismaService.connectSlaveDB().$queryRaw<
      { count: number }[]
    >(Prisma.sql`
        SELECT COUNT(*)::int AS count
        FROM cloud_provider_driver.chargeback_rule
        WHERE "orgId" = ${orgId}
          AND "isDeleted" = false
      `)
    const pool = await this.getActiveCostPool(orgId, input.sourcePoolId)

    const count = countRows?.[0]?.count || 0
    if (count >= this.maxRulesPerOrg) {
      throw new BadRequestException(
        `Maximum ${this.maxRulesPerOrg} rules are allowed per organization`,
      )
    }

    try {
      const rows = await this.prismaService.connectMasterDB().$queryRaw<
        ChargebackRuleRow[]
      >(Prisma.sql`
          INSERT INTO cloud_provider_driver.chargeback_rule (
            "orgId",
            "name",
            "sourcePoolId",
            "conditionsJson",
            "priority",
            "isActive",
            "createdBy",
            "updatedBy"
          )
          VALUES (
            ${orgId},
            ${input.name.trim()},
            ${pool.id}::uuid,
            ${this.composeStoredRuleConditions(
              input.conditions,
              input.allocationMethod,
              input.targetRecipients,
            )}::jsonb,
            ${input.priority ?? 100},
            ${input.isActive ?? true},
            ${Number(user.id) || null},
            ${Number(user.id) || null}
          )
          RETURNING
            "id",
            "orgId",
            "name",
            "sourcePoolId",
            "conditionsJson",
            "priority",
            "isActive",
            "createdAt",
            "updatedAt",
            ''::varchar AS "sourcePoolName",
            ''::varchar AS "sourcePoolCategory"
        `)

      await this.invalidateChargebackOrgCache(orgId)
      const detail = await this.getRuleById(orgId, rows[0].id)
      return this.toEntity(detail)
    } catch (error) {
      this.handleRuleWriteError(error, 'Failed to create rule')
    }
  }

  async updateRule(
    user: CurrentUserInterface,
    id: string,
    input: UpdateChargebackRuleInput,
  ): Promise<ChargebackRuleEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const existing = await this.getRuleById(orgId, id)
    if (input.conditions) {
      this.validateConditionTree(input.conditions)
    }

    const sourcePoolId = input.sourcePoolId || existing.sourcePoolId
    const sourcePool = await this.getActiveCostPool(orgId, sourcePoolId)
    const parsedExisting = this.parseStoredRuleConditions(
      existing.conditionsJson,
    )

    const payload = {
      name: input.name?.trim() ?? existing.name,
      sourcePoolId: sourcePool.id,
      conditions: this.composeStoredRuleConditions(
        input.conditions ?? parsedExisting.conditions,
        input.allocationMethod ?? parsedExisting.allocationMethod,
        input.targetRecipients ?? parsedExisting.targetRecipients,
      ),
      priority: input.priority ?? existing.priority,
      isActive: input.isActive ?? existing.isActive,
      updatedBy: Number(user.id) || null,
    }

    try {
      const rows = await this.prismaService.connectMasterDB().$queryRaw<
        ChargebackRuleRow[]
      >(Prisma.sql`
          UPDATE cloud_provider_driver.chargeback_rule
          SET
            "name" = ${payload.name},
            "sourcePoolId" = ${payload.sourcePoolId}::uuid,
            "conditionsJson" = ${payload.conditions}::jsonb,
            "priority" = ${payload.priority},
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
            "sourcePoolId",
            "conditionsJson",
            "priority",
            "isActive",
            "createdAt",
            "updatedAt",
            ''::varchar AS "sourcePoolName",
            ''::varchar AS "sourcePoolCategory"
        `)

      if (!rows.length) {
        throw new BadRequestException('Rule not found')
      }

      await this.invalidateChargebackOrgCache(orgId)
      const detail = await this.getRuleById(orgId, rows[0].id)
      return this.toEntity(detail)
    } catch (error) {
      this.handleRuleWriteError(error, 'Failed to update rule')
    }
  }

  async toggleRule(
    user: CurrentUserInterface,
    id: string,
  ): Promise<ChargebackRuleEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const rows = await this.prismaService.connectMasterDB().$queryRaw<
      ChargebackRuleRow[]
    >(Prisma.sql`
        UPDATE cloud_provider_driver.chargeback_rule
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
          "sourcePoolId",
          "conditionsJson",
          "priority",
          "isActive",
          "createdAt",
          "updatedAt",
          ''::varchar AS "sourcePoolName",
          ''::varchar AS "sourcePoolCategory"
      `)

    if (!rows.length) {
      throw new BadRequestException('Rule not found')
    }

    await this.invalidateChargebackOrgCache(orgId)
    const detail = await this.getRuleById(orgId, rows[0].id)
    return this.toEntity(detail)
  }

  async deleteRule(user: CurrentUserInterface, id: string): Promise<boolean> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const result = await this.prismaService.connectMasterDB()
      .$executeRaw(Prisma.sql`
        UPDATE cloud_provider_driver.chargeback_rule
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

  async previewRule(
    user: CurrentUserInterface,
    input: PreviewChargebackAllocationRuleInput,
  ): Promise<ChargebackRulePreviewEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    this.validateConditionTree(input.conditions)

    const now = moment.utc()
    const year = input.year || now.year()
    const month = input.month || now.month() + 1
    const provider = this.normalizeProvider(input.provider)
    const cacheKey = this.buildRulePreviewCacheKey(orgId, {
      sourcePoolId: input.sourcePoolId,
      year,
      month,
      provider,
      conditions: input.conditions,
    })

    const cached = await this.redisCacheService
      .get<ChargebackRulePreviewEntity | null>(cacheKey)
      .catch(() => null)
    if (cached) {
      return cached
    }

    const sourcePool = await this.getActiveCostPool(orgId, input.sourcePoolId)

    const table = await this.resolveOrgTable(orgId)
    const currentMonthStart = moment
      .utc({ year, month: month - 1, date: 1 })
      .startOf('month')
    const currentMonthEnd = currentMonthStart.clone().add(1, 'month')

    const poolCondition = this.buildDynamicCondition(sourcePool.conditionsJson)
    const ruleCondition = this.buildDynamicCondition(input.conditions)
    const providerFilter = this.buildProviderFilter(provider)

    const query = `
      SELECT
        sumIf(cost_in_usd, (${poolCondition}) AND date >= toDateTime('${this.formatDate(
      currentMonthStart.toDate(),
    )}') AND date < toDateTime('${this.formatDate(
      currentMonthEnd.toDate(),
    )}')) AS pool_amount,
        sumIf(cost_in_usd, (${poolCondition}) AND (${ruleCondition}) AND date >= toDateTime('${this.formatDate(
      currentMonthStart.toDate(),
    )}') AND date < toDateTime('${this.formatDate(
      currentMonthEnd.toDate(),
    )}')) AS covered_amount,
        countIf((${poolCondition}) AND (${ruleCondition}) AND date >= toDateTime('${this.formatDate(
      currentMonthStart.toDate(),
    )}') AND date < toDateTime('${this.formatDate(
      currentMonthEnd.toDate(),
    )}')) AS matched_items
      FROM ${table}
      PREWHERE date >= toDateTime('${this.formatDate(
        currentMonthStart.toDate(),
      )}')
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
      pool_amount: number | string
      covered_amount: number | string
      matched_items: number | string
    }>

    const record = rows?.[0] || {
      pool_amount: 0,
      covered_amount: 0,
      matched_items: 0,
    }

    const result = {
      sourcePoolId: sourcePool.id,
      sourcePoolName: sourcePool.name,
      poolAmount: this.toNumber(record.pool_amount),
      coverageAmount: this.toNumber(record.covered_amount),
      coveragePercent: this.percent(
        this.toNumber(record.covered_amount),
        this.toNumber(record.pool_amount),
      ),
      matchedItems: Math.trunc(this.toNumber(record.matched_items)),
    }

    void this.redisCacheService
      .set(cacheKey, result, { ttl: this.rulePreviewCacheTtl })
      .catch((error) =>
        this.logger.warn(
          `Failed to cache chargeback rule preview for org ${orgId}: ${error?.message}`,
        ),
      )

    return result
  }

  async coverageStatus(
    user: CurrentUserInterface,
    arg: ChargebackCoverageStatusArg,
  ): Promise<ChargebackCoverageStatusEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const now = moment.utc()
    const year = arg.year || now.year()
    const month = arg.month || now.month() + 1
    const provider = this.normalizeProvider(arg.provider)
    const cacheKey = this.buildCoverageStatusCacheKey(orgId, {
      year,
      month,
      provider,
    })

    const cached = await this.redisCacheService
      .get<ChargebackCoverageStatusEntity | null>(cacheKey)
      .catch(() => null)
    if (cached) {
      return cached
    }

    const rules = await this.getActiveRulesByOrg(orgId)
    const pools = await this.getActivePoolsByOrg(orgId)

    if (!pools.length) {
      const emptyResult = { items: [] }
      void this.redisCacheService
        .set(cacheKey, emptyResult, { ttl: this.coverageStatusCacheTtl })
        .catch(() => null)
      return emptyResult
    }

    const poolMap = this.toPoolMap(pools)
    const table = await this.resolveOrgTable(orgId)

    const currentMonthStart = moment
      .utc({ year, month: month - 1, date: 1 })
      .startOf('month')
    const currentMonthEnd = currentMonthStart.clone().add(1, 'month')

    const metrics = await this.computeRuleMetrics(
      table,
      rules,
      poolMap,
      provider,
      currentMonthStart.toDate(),
      currentMonthEnd.toDate(),
    )

    const categories = ['DIRECT', 'SHARED', 'SYSTEM']
    const labels: Record<string, string> = {
      DIRECT: 'Direct Cost',
      SHARED: 'Shared / Common Services',
      SYSTEM: 'Unallocated / Untagged',
    }

    const items: ChargebackCoverageStatusItemEntity[] = categories.map(
      (key) => {
        let totalAmount = 0
        let coveredAmount = 0

        for (const rule of rules) {
          if (!rule.isActive) {
            continue
          }
          const pool = poolMap[rule.sourcePoolId]
          if (!pool || String(pool.category || '').toUpperCase() !== key) {
            continue
          }

          totalAmount += metrics.poolAmountByRule[rule.id] || 0
          coveredAmount += metrics.coveredAmountByRule[rule.id] || 0
        }

        return {
          key,
          label: labels[key],
          totalAmount,
          coveredAmount,
          coveragePercent: this.percent(coveredAmount, totalAmount),
        }
      },
    )

    const result = { items }
    void this.redisCacheService
      .set(cacheKey, result, { ttl: this.coverageStatusCacheTtl })
      .catch((error) =>
        this.logger.warn(
          `Failed to cache chargeback coverage status for org ${orgId}: ${error?.message}`,
        ),
      )
    return result
  }

  private async computeRuleMetrics(
    table: string,
    rules: ChargebackRuleRow[],
    poolMap: Record<string, ChargebackPoolRow>,
    provider: string | undefined,
    currentStart: Date,
    currentEnd: Date,
  ): Promise<RuleMetrics> {
    if (!rules.length) {
      return {
        poolAmountByRule: {},
        coveredAmountByRule: {},
        itemsByRule: {},
      }
    }

    const providerFilter = this.buildProviderFilter(provider)
    const selectParts: string[] = []
    const invalidConditionRuleIds: string[] = []

    for (let i = 0; i < rules.length; i += 1) {
      const rule = rules[i]
      const pool = poolMap[rule.sourcePoolId]
      if (!pool) {
        selectParts.push(`0 AS r${i}_pool_amount`)
        selectParts.push(`0 AS r${i}_covered_amount`)
        selectParts.push(`0 AS r${i}_items`)
        continue
      }

      let poolCondition = '0 = 1'
      let ruleCondition = '0 = 1'
      try {
        poolCondition = this.buildDynamicCondition(pool.conditionsJson)
        ruleCondition = this.buildDynamicCondition(rule.conditionsJson)
      } catch (e) {
        invalidConditionRuleIds.push(rule.id)
      }

      selectParts.push(
        `sumIf(cost_in_usd, (${poolCondition}) AND date >= toDateTime('${this.formatDate(
          currentStart,
        )}') AND date < toDateTime('${this.formatDate(
          currentEnd,
        )}')) AS r${i}_pool_amount`,
      )
      selectParts.push(
        `sumIf(cost_in_usd, (${poolCondition}) AND (${ruleCondition}) AND date >= toDateTime('${this.formatDate(
          currentStart,
        )}') AND date < toDateTime('${this.formatDate(
          currentEnd,
        )}')) AS r${i}_covered_amount`,
      )
      selectParts.push(
        `countIf((${poolCondition}) AND (${ruleCondition}) AND date >= toDateTime('${this.formatDate(
          currentStart,
        )}') AND date < toDateTime('${this.formatDate(
          currentEnd,
        )}')) AS r${i}_items`,
      )
    }

    if (invalidConditionRuleIds.length > 0) {
      this.logger.warn(
        `Invalid rule/pool condition JSON skipped for ${
          invalidConditionRuleIds.length
        } rule(s): ${invalidConditionRuleIds.join(', ')}`,
      )
    }

    const query = `
      SELECT
        ${selectParts.join(',\n        ')}
      FROM ${table}
      PREWHERE date >= toDateTime('${this.formatDate(currentStart)}')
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
    const poolAmountByRule: Record<string, number> = {}
    const coveredAmountByRule: Record<string, number> = {}
    const itemsByRule: Record<string, number> = {}

    for (let i = 0; i < rules.length; i += 1) {
      const rule = rules[i]
      poolAmountByRule[rule.id] = this.toNumber(record[`r${i}_pool_amount`])
      coveredAmountByRule[rule.id] = this.toNumber(
        record[`r${i}_covered_amount`],
      )
      itemsByRule[rule.id] = this.toNumber(record[`r${i}_items`])
    }

    return { poolAmountByRule, coveredAmountByRule, itemsByRule }
  }

  private async getRuleById(
    orgId: number,
    id: string,
  ): Promise<ChargebackRuleRow> {
    const rows = await this.prismaService.connectSlaveDB().$queryRaw<
      ChargebackRuleRow[]
    >(Prisma.sql`
        SELECT
          r."id",
          r."orgId",
          r."name",
          r."sourcePoolId",
          r."conditionsJson",
          r."priority",
          r."isActive",
          r."createdAt",
          r."updatedAt",
          p."name" AS "sourcePoolName",
          p."category"::text AS "sourcePoolCategory"
        FROM cloud_provider_driver.chargeback_rule r
        JOIN cloud_provider_driver.chargeback_pool p ON p."id" = r."sourcePoolId"
        WHERE r."id" = ${id}::uuid
          AND r."orgId" = ${orgId}
          AND r."isDeleted" = false
          AND p."isDeleted" = false
        LIMIT 1
      `)

    if (!rows.length) {
      throw new BadRequestException('Rule not found')
    }

    return rows[0]
  }

  private async getActiveRulesByOrg(
    orgId: number,
  ): Promise<ChargebackRuleRow[]> {
    return this.prismaService.connectSlaveDB().$queryRaw<
      ChargebackRuleRow[]
    >(Prisma.sql`
      SELECT
        r."id",
        r."orgId",
        r."name",
        r."sourcePoolId",
        r."conditionsJson",
        r."priority",
        r."isActive",
        r."createdAt",
        r."updatedAt",
        p."name" AS "sourcePoolName",
        p."category"::text AS "sourcePoolCategory"
      FROM cloud_provider_driver.chargeback_rule r
      JOIN cloud_provider_driver.chargeback_pool p ON p."id" = r."sourcePoolId"
      WHERE r."orgId" = ${orgId}
        AND r."isDeleted" = false
        AND p."isDeleted" = false
    `)
  }

  private async getActivePoolsByOrg(
    orgId: number,
  ): Promise<ChargebackPoolRow[]> {
    return this.prismaService.connectSlaveDB().$queryRaw<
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
        "isDeleted"
      FROM cloud_provider_driver.chargeback_pool
      WHERE "orgId" = ${orgId}
        AND "isDeleted" = false
    `)
  }

  private async getPoolsByIds(
    orgId: number,
    ids: string[],
  ): Promise<ChargebackPoolRow[]> {
    if (!ids.length) {
      return []
    }

    return this.prismaService.connectSlaveDB().$queryRaw<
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
        "isDeleted"
      FROM cloud_provider_driver.chargeback_pool
      WHERE "orgId" = ${orgId}
        AND "isDeleted" = false
        AND "id" IN (${Prisma.join(ids.map((id) => Prisma.sql`${id}::uuid`))})
    `)
  }

  private async getActiveCostPool(
    orgId: number,
    poolId: string,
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
          "isDeleted"
        FROM cloud_provider_driver.chargeback_pool
        WHERE "id" = ${poolId}::uuid
          AND "orgId" = ${orgId}
          AND "isDeleted" = false
        LIMIT 1
      `)

    if (!rows.length) {
      throw new BadRequestException('Source pool not found')
    }

    const pool = rows[0]
    if (pool.type !== ChargebackPoolType.COST) {
      throw new BadRequestException('Rules can only be linked to COST pools')
    }

    return pool
  }

  private toPoolMap(
    pools: ChargebackPoolRow[],
  ): Record<string, ChargebackPoolRow> {
    const result: Record<string, ChargebackPoolRow> = {}
    for (const pool of pools) {
      result[pool.id] = pool
    }
    return result
  }

  private toEntity(row: ChargebackRuleRow): ChargebackRuleEntity {
    const parsed = this.parseStoredRuleConditions(row.conditionsJson)
    return {
      id: row.id,
      orgId: row.orgId,
      name: row.name,
      sourcePoolId: row.sourcePoolId,
      sourcePoolName: row.sourcePoolName,
      sourcePoolCategory: row.sourcePoolCategory,
      conditions: parsed.conditions,
      priority: row.priority,
      isActive: row.isActive,
      allocationMethod: parsed.allocationMethod,
      targetRecipients: parsed.targetRecipients,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    }
  }

  private composeStoredRuleConditions(
    conditions: Record<string, unknown>,
    allocationMethod?: ChargebackAllocationMethod,
    targetRecipients?: ChargebackRuleTargetRecipientInput[],
  ): Record<string, unknown> {
    const method = allocationMethod || ChargebackAllocationMethod.COST_SHARE
    const recipients = (targetRecipients || [])
      .map((item) => ({
        recipient: String(item?.recipient || '').trim(),
        weightPercentage:
          item?.weightPercentage === undefined
            ? undefined
            : Number(item.weightPercentage),
      }))
      .filter((item) => item.recipient.length > 0)

    const baseConditions =
      conditions && typeof conditions === 'object'
        ? ({ ...(conditions as Record<string, unknown>) } as Record<
            string,
            unknown
          >)
        : {}
    delete baseConditions[this.allocationMetaKey]

    if (
      method === ChargebackAllocationMethod.CUSTOM_SPLIT &&
      recipients.length
    ) {
      const total = recipients.reduce(
        (acc, item) => acc + (Number(item.weightPercentage) || 0),
        0,
      )
      if (Math.abs(total - 100) > 0.01) {
        throw new BadRequestException(
          'For CUSTOM_SPLIT, target recipient percentages must sum to 100',
        )
      }
    }

    const meta: RuleAllocationMeta = {
      allocationMethod: method,
      targetRecipients: recipients.map((item) => ({
        recipient: item.recipient,
        weightPercentage:
          item.weightPercentage === undefined
            ? undefined
            : Number(item.weightPercentage),
      })),
    }

    return {
      ...baseConditions,
      [this.allocationMetaKey]: meta,
    }
  }

  private parseStoredRuleConditions(raw: Record<string, unknown>): {
    conditions: Record<string, unknown>
    allocationMethod: ChargebackAllocationMethod
    targetRecipients: Array<{ recipient: string; weightPercentage?: number }>
  } {
    const source =
      raw && typeof raw === 'object'
        ? ({ ...(raw as Record<string, unknown>) } as Record<string, unknown>)
        : {}
    const rawMeta = source[this.allocationMetaKey] as
      | RuleAllocationMeta
      | undefined
    delete source[this.allocationMetaKey]

    const allocationMethod =
      rawMeta?.allocationMethod || ChargebackAllocationMethod.COST_SHARE
    const targetRecipients = Array.isArray(rawMeta?.targetRecipients)
      ? rawMeta.targetRecipients
          .map((item) => ({
            recipient: String(item?.recipient || '').trim(),
            weightPercentage:
              item?.weightPercentage === undefined
                ? undefined
                : Number(item.weightPercentage),
          }))
          .filter((item) => item.recipient.length > 0)
      : []

    return {
      conditions: source,
      allocationMethod,
      targetRecipients,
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

  private handleRuleWriteError(error: any, fallbackMessage: string): never {
    if (error?.code === '23505') {
      throw new BadRequestException('Rule name already exists')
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

  private getChargebackClickhouseDatabase(): string {
    const database = (process.env.CLICKHOUSE_DATABASE || 'analytics').trim()

    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(database)) {
      throw new BadRequestException('Invalid CLICKHOUSE_DATABASE value')
    }

    return database
  }

  private buildRulesListCacheKey(
    orgId: number,
    payload: {
      year: number
      month: number
      page: number
      limit: number
      provider?: string
      search?: string
      sourcePoolId?: string
    },
  ): string {
    return RedisCacheUtils.buildKey(
      'chargeback',
      orgId,
      'rules-list',
      payload.year,
      payload.month,
      payload.page,
      payload.limit,
      payload.provider || 'ALL',
      (payload.search || '').toUpperCase(),
      payload.sourcePoolId || 'ALL',
    )
  }

  private buildRulePreviewCacheKey(
    orgId: number,
    payload: {
      sourcePoolId: string
      year: number
      month: number
      provider?: string
      conditions: Record<string, unknown>
    },
  ): string {
    return RedisCacheUtils.buildKey(
      'chargeback',
      orgId,
      'rule-preview',
      payload.sourcePoolId,
      payload.year,
      payload.month,
      payload.provider || 'ALL',
      JSON.stringify(payload.conditions || {}),
    )
  }

  private buildCoverageStatusCacheKey(
    orgId: number,
    payload: {
      year: number
      month: number
      provider?: string
    },
  ): string {
    return RedisCacheUtils.buildKey(
      'chargeback',
      orgId,
      'coverage-status',
      payload.year,
      payload.month,
      payload.provider || 'ALL',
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

  private buildChargebackOrgCachePattern(orgId: number): string {
    return RedisCacheUtils.buildKey('chargeback', orgId, '*')
  }

  private async invalidateChargebackOrgCache(orgId: number): Promise<void> {
    const pattern = this.buildChargebackOrgCachePattern(orgId)
    await this.redisCacheService.mdel(pattern).catch((error) => {
      this.logger.warn(
        `Failed to clear chargeback cache (${pattern}): ${error?.message}`,
      )
    })
  }

  private async getCachedRuleList(
    key: string,
  ): Promise<ChargebackRuleListEntity | null> {
    const cached = await this.redisCacheService
      .get<ChargebackRuleListEntity | null>(key)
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
      })),
    }
  }
}
