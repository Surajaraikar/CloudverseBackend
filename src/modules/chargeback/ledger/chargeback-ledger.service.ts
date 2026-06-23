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
import { ChargebackAllocationMethod } from '../rules/dto/chargeback-rule.dto'
import {
  ChargebackLedgerArg,
  ChargebackLedgerChildrenArg,
  ChargebackLedgerFilterField,
  ChargebackLedgerFilterInput,
  ChargebackLedgerGroupBy,
} from './dto/chargeback-ledger.dto'
import {
  ChargebackLedgerEntity,
  ChargebackLedgerRowEntity,
  ChargebackLedgerTotalsEntity,
} from './entities/chargeback-ledger.entity'

interface ChargebackPoolRow {
  id: string
  type: ChargebackPoolType
  conditionsJson: Record<string, unknown>
}

interface ChargebackRuleRow {
  id: string
  sourcePoolId: string
  conditionsJson: Record<string, unknown>
}

interface RuleAllocationMeta {
  allocationMethod?: ChargebackAllocationMethod
  targetRecipients?: Array<{
    recipient?: string
    weightPercentage?: number
  }>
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

interface LedgerRowRaw {
  recipient: string
  usage: number | string
  allocation: number | string
  credits: number | string
  total_before: number | string
  net_after: number | string
}

interface LedgerCountRaw {
  total_count: number | string
}

interface LedgerTotalsRaw {
  usage: number | string
  allocation: number | string
  credits: number | string
  total_before: number | string
  net_after: number | string
}

@Injectable()
export class ChargebackLedgerService {
  private readonly logger = new Logger(ChargebackLedgerService.name)
  private readonly allocationMetaKey = '__allocationMeta'
  private readonly maxPageSize = 100
  private readonly maxRangeMonths = 24
  private readonly maxCountRows =
    Number(process.env.CHARGEBACK_LEDGER_MAX_COUNT_ROWS) || 10000
  private readonly tableExistenceCache = new Map<string, boolean>()
  private readonly ledgerCacheTtl =
    Number(process.env.CHARGEBACK_LEDGER_CACHE_TTL_SEC) || DURATION._5_MIN_S
  private readonly ledgerChildrenCacheTtl =
    Number(process.env.CHARGEBACK_LEDGER_CHILDREN_CACHE_TTL_SEC) ||
    DURATION._5_MIN_S
  private readonly tableExistenceCacheTtl =
    Number(process.env.CHARGEBACK_TABLE_EXISTS_CACHE_TTL_SEC) ||
    DURATION._5_MIN_S
  private readonly tagCostCenterRegex =
    '(?i)(?:cost\\s*cent(?:er|re))\\s*\\"?\\s*[:=]\\s*\\"?([^,\\"}]+)'
  private readonly tagEnvironmentRegex =
    '(?i)(?:env(?:ironment)?)\\s*\\"?\\s*[:=]\\s*\\"?([^,\\"}]+)'
  private readonly ledgerFilterFieldMap: Record<
    ChargebackLedgerFilterField,
    string
  > = {
    [ChargebackLedgerFilterField.ENVIRONMENT]: '__ENVIRONMENT__',
    [ChargebackLedgerFilterField.SERVICE]: 'service',
    [ChargebackLedgerFilterField.COST_CENTER]: '__COST_CENTER__',
    [ChargebackLedgerFilterField.AVAILABILITY_ZONE]: '__AVAILABILITY_ZONE__',
    [ChargebackLedgerFilterField.PROVIDER]: 'provider',
    [ChargebackLedgerFilterField.ACCOUNT_NAME]: 'account_name',
    [ChargebackLedgerFilterField.REGION]: 'region',
    [ChargebackLedgerFilterField.BILLING_ACCOUNT]: 'billing_account',
    [ChargebackLedgerFilterField.RESOURCE_GROUP]: 'resource_group',
  }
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

  async listLedger(
    user: CurrentUserInterface,
    arg: ChargebackLedgerArg,
  ): Promise<ChargebackLedgerEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const from = moment.utc(arg.from)
    const to = moment.utc(arg.to)
    if (!from.isValid() || !to.isValid()) {
      throw new BadRequestException('Invalid from/to date')
    }
    if (to.isBefore(from)) {
      throw new BadRequestException('to must be greater than or equal to from')
    }

    const toExclusive = to.clone().add(1, 'day').startOf('day')
    const rangeMonths = toExclusive.diff(
      from.clone().startOf('day'),
      'months',
      true,
    )
    if (rangeMonths > this.maxRangeMonths) {
      throw new BadRequestException(
        `Maximum supported range is ${this.maxRangeMonths} months`,
      )
    }

    const limit = Math.min(Math.max(arg.limit || 20, 1), this.maxPageSize)
    const explicitOffset = Number.isFinite(arg.offset as number)
      ? Math.max(arg.offset as number, 0)
      : undefined
    const page = Math.max(arg.page || 1, 1)
    const offset =
      explicitOffset !== undefined ? explicitOffset : (page - 1) * limit
    const provider = this.normalizeProvider(arg.provider)
    const search = arg.search?.trim()
    const groupBy = arg.groupBy || ChargebackLedgerGroupBy.COST_CENTER
    const filtersClause = this.buildLedgerFiltersClause(arg.filters)
    const cacheKey = this.buildLedgerCacheKey(orgId, {
      from: from.toISOString(),
      to: to.toISOString(),
      provider,
      search,
      groupBy,
      limit,
      offset,
      filters: arg.filters,
    })

    const cached = await this.redisCacheService
      .get<ChargebackLedgerEntity | null>(cacheKey)
      .catch(() => null)
    if (cached) {
      return cached
    }

    const activePools = await this.getActivePoolsByOrg(orgId)
    const activeRules = await this.getActiveRulesByOrg(orgId)
    const table = await this.resolveOrgTable(orgId)

    const recipientExpr = this.getRecipientExpression(groupBy)
    const searchExpr = search
      ? `AND positionCaseInsensitiveUTF8(recipient, '${this.escapeClickhouseLiteral(
          search,
        )}') > 0`
      : ''
    const providerFilter = this.buildProviderFilter(provider)
    const usageExpr = `sumIf(cost_in_usd, NOT ${this.sharedCondition()})`
    const allocationExpr = this.buildAllocationExpression(
      activeRules,
      activePools,
      recipientExpr,
    )
    const creditsExpr = this.buildCreditsExpression(activePools)

    const baseGroupedQuery = `
      SELECT
        ${recipientExpr} AS recipient,
        ${usageExpr} AS usage,
        ${allocationExpr} AS allocation,
        ${creditsExpr} AS credits
      FROM ${table}
      PREWHERE date >= toDateTime('${this.formatDate(
        from.startOf('day').toDate(),
      )}')
        AND date < toDateTime('${this.formatDate(toExclusive.toDate())}')
        ${providerFilter}
      WHERE 1 = 1
        ${filtersClause}
      GROUP BY recipient
      HAVING (usage != 0 OR allocation != 0 OR credits != 0)
        ${searchExpr}
    `

    const listQuery = `
      SELECT
        recipient,
        usage,
        allocation,
        credits,
        (usage + allocation) AS total_before,
        ((usage + allocation) - credits) AS net_after
      FROM (${baseGroupedQuery})
      ORDER BY net_after DESC
      LIMIT ${limit}
      OFFSET ${offset}
    `

    const countQuery = `
      SELECT count(*) AS total_count
      FROM (
        SELECT recipient
        FROM (${baseGroupedQuery})
        LIMIT ${this.maxCountRows}
      )
    `

    const totalsQuery = `
      SELECT
        ${usageExpr} AS usage,
        ${allocationExpr} AS allocation,
        ${creditsExpr} AS credits,
        (${usageExpr} + ${allocationExpr}) AS total_before,
        ((${usageExpr} + ${allocationExpr}) - ${creditsExpr}) AS net_after
      FROM ${table}
      PREWHERE date >= toDateTime('${this.formatDate(
        from.startOf('day').toDate(),
      )}')
        AND date < toDateTime('${this.formatDate(toExclusive.toDate())}')
        ${providerFilter}
      WHERE 1 = 1
        ${filtersClause}
      LIMIT 1
    `

    const rowsRaw = (await this.clickhouseService.query(
      listQuery,
      undefined,
      this.getChargebackQuerySettings(),
    )) as LedgerRowRaw[]
    const countRaw = (await this.clickhouseService.query(
      countQuery,
      undefined,
      this.getChargebackQuerySettings(),
    )) as LedgerCountRaw[]
    const totalsRaw = (await this.clickhouseService.query(
      totalsQuery,
      undefined,
      this.getChargebackQuerySettings(),
    )) as LedgerTotalsRaw[]

    const nodes: ChargebackLedgerRowEntity[] = (rowsRaw || []).map((row) => ({
      recipient: row.recipient || 'UNALLOCATED',
      usage: this.toNumber(row.usage),
      allocation: this.toNumber(row.allocation),
      credits: this.toNumber(row.credits),
      totalBefore: this.toNumber(row.total_before),
      netAfter: this.toNumber(row.net_after),
    }))

    const totalsSource = totalsRaw?.[0] || {
      usage: 0,
      allocation: 0,
      credits: 0,
      total_before: 0,
      net_after: 0,
    }
    const totals: ChargebackLedgerTotalsEntity = {
      usage: this.toNumber(totalsSource.usage),
      allocation: this.toNumber(totalsSource.allocation),
      credits: this.toNumber(totalsSource.credits),
      totalBefore: this.toNumber(totalsSource.total_before),
      netAfter: this.toNumber(totalsSource.net_after),
    }

    const result = {
      nodes,
      totals,
      totalCount: Math.trunc(this.toNumber(countRaw?.[0]?.total_count)),
      page:
        explicitOffset !== undefined ? Math.floor(offset / limit) + 1 : page,
      limit,
    }

    void this.redisCacheService
      .set(cacheKey, result, { ttl: this.ledgerCacheTtl })
      .catch((error) =>
        this.logger.warn(
          `Failed to cache chargeback ledger for org ${orgId}: ${error?.message}`,
        ),
      )

    return result
  }

  async listLedgerChildren(
    user: CurrentUserInterface,
    arg: ChargebackLedgerChildrenArg,
  ): Promise<ChargebackLedgerEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const from = moment.utc(arg.from)
    const to = moment.utc(arg.to)
    if (!from.isValid() || !to.isValid()) {
      throw new BadRequestException('Invalid from/to date')
    }
    if (to.isBefore(from)) {
      throw new BadRequestException('to must be greater than or equal to from')
    }

    const parentRecipient = String(arg.parentRecipient || '').trim()
    if (!parentRecipient) {
      throw new BadRequestException('parentRecipient is required')
    }

    const toExclusive = to.clone().add(1, 'day').startOf('day')
    const rangeMonths = toExclusive.diff(
      from.clone().startOf('day'),
      'months',
      true,
    )
    if (rangeMonths > this.maxRangeMonths) {
      throw new BadRequestException(
        `Maximum supported range is ${this.maxRangeMonths} months`,
      )
    }

    const limit = Math.min(Math.max(arg.limit || 20, 1), this.maxPageSize)
    const explicitOffset = Number.isFinite(arg.offset as number)
      ? Math.max(arg.offset as number, 0)
      : undefined
    const page = Math.max(arg.page || 1, 1)
    const offset =
      explicitOffset !== undefined ? explicitOffset : (page - 1) * limit
    const provider = this.normalizeProvider(arg.provider)
    const search = arg.search?.trim()
    const childGroupBy = arg.childGroupBy || ChargebackLedgerGroupBy.SERVICE
    const parentGroupBy =
      arg.parentGroupBy || ChargebackLedgerGroupBy.COST_CENTER
    const filtersClause = this.buildLedgerFiltersClause(arg.filters)
    const cacheKey = this.buildLedgerChildrenCacheKey(orgId, {
      from: from.toISOString(),
      to: to.toISOString(),
      provider,
      search,
      parentRecipient,
      parentGroupBy,
      childGroupBy,
      limit,
      offset,
      filters: arg.filters,
    })

    const cached = await this.redisCacheService
      .get<ChargebackLedgerEntity | null>(cacheKey)
      .catch(() => null)
    if (cached) {
      return cached
    }

    const activePools = await this.getActivePoolsByOrg(orgId)
    const activeRules = await this.getActiveRulesByOrg(orgId)
    const table = await this.resolveOrgTable(orgId)

    const childRecipientExpr = this.getRecipientExpression(childGroupBy)
    const parentRecipientExpr = this.getRecipientExpression(parentGroupBy)
    const escapedParentRecipient = this.escapeClickhouseLiteral(parentRecipient)
    const parentFilter = `AND (${parentRecipientExpr}) = '${escapedParentRecipient}'`
    const searchExpr = search
      ? `AND positionCaseInsensitiveUTF8(recipient, '${this.escapeClickhouseLiteral(
          search,
        )}') > 0`
      : ''
    const providerFilter = this.buildProviderFilter(provider)
    const usageExpr = `sumIf(cost_in_usd, NOT ${this.sharedCondition()})`
    const allocationExpr = this.buildAllocationExpression(
      activeRules,
      activePools,
      childRecipientExpr,
    )
    const creditsExpr = this.buildCreditsExpression(activePools)

    const baseGroupedQuery = `
      SELECT
        ${childRecipientExpr} AS recipient,
        ${usageExpr} AS usage,
        ${allocationExpr} AS allocation,
        ${creditsExpr} AS credits
      FROM ${table}
      PREWHERE date >= toDateTime('${this.formatDate(
        from.startOf('day').toDate(),
      )}')
        AND date < toDateTime('${this.formatDate(toExclusive.toDate())}')
        ${providerFilter}
      WHERE 1 = 1
        ${parentFilter}
        ${filtersClause}
      GROUP BY recipient
      HAVING (usage != 0 OR allocation != 0 OR credits != 0)
        ${searchExpr}
    `

    const listQuery = `
      SELECT
        recipient,
        usage,
        allocation,
        credits,
        (usage + allocation) AS total_before,
        ((usage + allocation) - credits) AS net_after
      FROM (${baseGroupedQuery})
      ORDER BY net_after DESC
      LIMIT ${limit}
      OFFSET ${offset}
    `

    const countQuery = `
      SELECT count(*) AS total_count
      FROM (
        SELECT recipient
        FROM (${baseGroupedQuery})
        LIMIT ${this.maxCountRows}
      )
    `

    const totalsQuery = `
      SELECT
        ${usageExpr} AS usage,
        ${allocationExpr} AS allocation,
        ${creditsExpr} AS credits,
        (${usageExpr} + ${allocationExpr}) AS total_before,
        ((${usageExpr} + ${allocationExpr}) - ${creditsExpr}) AS net_after
      FROM ${table}
      PREWHERE date >= toDateTime('${this.formatDate(
        from.startOf('day').toDate(),
      )}')
        AND date < toDateTime('${this.formatDate(toExclusive.toDate())}')
        ${providerFilter}
      WHERE 1 = 1
        ${parentFilter}
        ${filtersClause}
      LIMIT 1
    `

    const rowsRaw = (await this.clickhouseService.query(
      listQuery,
      undefined,
      this.getChargebackQuerySettings(),
    )) as LedgerRowRaw[]
    const countRaw = (await this.clickhouseService.query(
      countQuery,
      undefined,
      this.getChargebackQuerySettings(),
    )) as LedgerCountRaw[]
    const totalsRaw = (await this.clickhouseService.query(
      totalsQuery,
      undefined,
      this.getChargebackQuerySettings(),
    )) as LedgerTotalsRaw[]

    const nodes: ChargebackLedgerRowEntity[] = (rowsRaw || []).map((row) => ({
      recipient: row.recipient || 'UNALLOCATED',
      usage: this.toNumber(row.usage),
      allocation: this.toNumber(row.allocation),
      credits: this.toNumber(row.credits),
      totalBefore: this.toNumber(row.total_before),
      netAfter: this.toNumber(row.net_after),
    }))

    const totalsSource = totalsRaw?.[0] || {
      usage: 0,
      allocation: 0,
      credits: 0,
      total_before: 0,
      net_after: 0,
    }
    const totals: ChargebackLedgerTotalsEntity = {
      usage: this.toNumber(totalsSource.usage),
      allocation: this.toNumber(totalsSource.allocation),
      credits: this.toNumber(totalsSource.credits),
      totalBefore: this.toNumber(totalsSource.total_before),
      netAfter: this.toNumber(totalsSource.net_after),
    }

    const result = {
      nodes,
      totals,
      totalCount: Math.trunc(this.toNumber(countRaw?.[0]?.total_count)),
      page:
        explicitOffset !== undefined ? Math.floor(offset / limit) + 1 : page,
      limit,
    }

    void this.redisCacheService
      .set(cacheKey, result, { ttl: this.ledgerChildrenCacheTtl })
      .catch((error) =>
        this.logger.warn(
          `Failed to cache chargeback ledger children for org ${orgId}: ${error?.message}`,
        ),
      )

    return result
  }

  private async getActivePoolsByOrg(
    orgId: number,
  ): Promise<ChargebackPoolRow[]> {
    return this.prismaService.connectSlaveDB().$queryRaw<
      ChargebackPoolRow[]
    >(Prisma.sql`
      SELECT
        "id",
        "type",
        "conditionsJson"
      FROM cloud_provider_driver.chargeback_pool
      WHERE "orgId" = ${orgId}
        AND "isDeleted" = false
        AND "isActive" = true
    `)
  }

  private async getActiveRulesByOrg(
    orgId: number,
  ): Promise<ChargebackRuleRow[]> {
    return this.prismaService.connectSlaveDB().$queryRaw<
      ChargebackRuleRow[]
    >(Prisma.sql`
      SELECT
        "id",
        "sourcePoolId",
        "conditionsJson"
      FROM cloud_provider_driver.chargeback_rule
      WHERE "orgId" = ${orgId}
        AND "isDeleted" = false
        AND "isActive" = true
      ORDER BY "priority" ASC, "updatedAt" DESC
    `)
  }

  private buildAllocationExpression(
    rules: ChargebackRuleRow[],
    pools: ChargebackPoolRow[],
    recipientExpr: string,
  ): string {
    const poolMap: Record<string, ChargebackPoolRow> = {}
    const poolConditions: Record<string, string> = {}
    for (const pool of pools) {
      poolMap[pool.id] = pool
      try {
        poolConditions[pool.id] = this.buildDynamicCondition(
          pool.conditionsJson,
        )
      } catch {
        // Invalid pool conditions are skipped during allocation computation.
      }
    }

    const parts: string[] = []
    for (const rule of rules) {
      const pool = poolMap[rule.sourcePoolId]
      if (!pool || pool.type !== ChargebackPoolType.COST) {
        continue
      }

      const poolCondition = poolConditions[rule.sourcePoolId]
      if (!poolCondition) {
        continue
      }
      let ruleCondition = '0 = 1'
      const parsedRule = this.parseStoredRuleConditions(rule.conditionsJson)
      const targetRecipients = parsedRule.targetRecipients
      const allocationMethod = parsedRule.allocationMethod
      try {
        ruleCondition = this.buildDynamicCondition(parsedRule.conditions)
      } catch {
        continue
      }

      if (!targetRecipients.length) {
        parts.push(
          `sumIf(cost_in_usd, (${poolCondition}) AND (${ruleCondition}))`,
        )
        continue
      }

      if (allocationMethod === ChargebackAllocationMethod.CUSTOM_SPLIT) {
        for (const target of targetRecipients) {
          const recipient = this.escapeClickhouseLiteral(target.recipient)
          const weight = Math.max(Number(target.weightPercentage) || 0, 0)
          if (!weight) {
            continue
          }
          parts.push(
            `(sumIf(cost_in_usd, (${poolCondition}) AND (${ruleCondition}) AND (${recipientExpr}) = '${recipient}') * ${weight} / 100)`,
          )
        }
        continue
      }

      const equalWeight = 100 / targetRecipients.length
      for (const target of targetRecipients) {
        const recipient = this.escapeClickhouseLiteral(target.recipient)
        parts.push(
          `(sumIf(cost_in_usd, (${poolCondition}) AND (${ruleCondition}) AND (${recipientExpr}) = '${recipient}') * ${equalWeight} / 100)`,
        )
      }
    }

    if (!parts.length) {
      return '0'
    }
    return `(${parts.join(' + ')})`
  }

  private buildCreditsExpression(pools: ChargebackPoolRow[]): string {
    const parts: string[] = []
    for (const pool of pools) {
      if (pool.type !== ChargebackPoolType.CREDIT) {
        continue
      }

      let poolCondition = '0 = 1'
      try {
        poolCondition = this.buildDynamicCondition(pool.conditionsJson)
      } catch {
        continue
      }
      parts.push(`sumIf(cost_in_usd, (${poolCondition}))`)
    }

    if (!parts.length) {
      return '0'
    }
    return `abs(${parts.join(' + ')})`
  }

  private getRecipientExpression(groupBy: ChargebackLedgerGroupBy): string {
    switch (groupBy) {
      case ChargebackLedgerGroupBy.SERVICE:
        return `if(lengthUTF8(trim(BOTH ' ' FROM ifNull(service, ''))) > 0, trim(BOTH ' ' FROM ifNull(service, '')), 'UNKNOWN')`
      case ChargebackLedgerGroupBy.ACCOUNT_NAME:
        return `if(lengthUTF8(trim(BOTH ' ' FROM ifNull(account_name, ''))) > 0, trim(BOTH ' ' FROM ifNull(account_name, '')), 'UNKNOWN')`
      case ChargebackLedgerGroupBy.REGION:
        return `if(lengthUTF8(trim(BOTH ' ' FROM ifNull(region, ''))) > 0, trim(BOTH ' ' FROM ifNull(region, '')), 'UNKNOWN')`
      case ChargebackLedgerGroupBy.COST_CENTER:
      default:
        return `if(lengthUTF8(${this.costCenterExpression()}) > 0, ${this.costCenterExpression()}, 'UNALLOCATED')`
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

  private sharedCondition(): string {
    return `(
      positionCaseInsensitiveUTF8(ifNull(service_category, ''), 'shared') > 0
      OR positionCaseInsensitiveUTF8(ifNull(charge_type, ''), 'shared') > 0
      OR positionCaseInsensitiveUTF8(ifNull(tags, ''), 'shared') > 0
    )`
  }

  private toColumnExpression(key: string): string {
    if (key === '__COST_CENTER__') {
      return this.costCenterExpression()
    }
    if (key === '__ENVIRONMENT__') {
      return this.environmentExpression()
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

  private environmentExpression(): string {
    const rawTagEnvironment = `trim(BOTH ' ' FROM extract(ifNull(tags, ''), '${this.tagEnvironmentRegex}'))`
    return `if(
      lengthUTF8(${rawTagEnvironment}) = 0
      OR lowerUTF8(${rawTagEnvironment}) IN ('na', 'n/a', 'null', 'none', 'unknown', 'untagged', 'unallocated', '-'),
      '',
      ${rawTagEnvironment}
    )`
  }

  private buildLedgerFiltersClause(
    filters?: ChargebackLedgerFilterInput[],
  ): string {
    if (!Array.isArray(filters) || !filters.length) {
      return ''
    }

    const clauses = filters
      .map((filter) => this.buildSingleLedgerFilterClause(filter))
      .filter(Boolean)

    if (!clauses.length) {
      return ''
    }
    return `AND ${clauses.join(' AND ')}`
  }

  private buildSingleLedgerFilterClause(
    filter: ChargebackLedgerFilterInput,
  ): string {
    const key = this.ledgerFilterFieldMap[filter?.field]
    if (!key) {
      throw new BadRequestException(
        `Unsupported ledger filter field: ${filter?.field}`,
      )
    }

    const values = Array.isArray(filter?.values)
      ? filter.values
          .map((value) => String(value || '').trim())
          .filter((value) => value.length > 0)
      : []

    if (!values.length) {
      return ''
    }

    const columnExpr = this.toColumnExpression(key)
    const escapedValues = values
      .map((value) => `'${this.escapeClickhouseLiteral(value)}'`)
      .join(', ')

    return `${columnExpr} IN (${escapedValues})`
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

  private getChargebackClickhouseDatabase(): string {
    const database = (process.env.CLICKHOUSE_DATABASE || 'analytics').trim()
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(database)) {
      throw new BadRequestException('Invalid CLICKHOUSE_DATABASE value')
    }
    return database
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

  private buildLedgerCacheKey(
    orgId: number,
    payload: {
      from: string
      to: string
      provider?: string
      search?: string
      groupBy: ChargebackLedgerGroupBy
      limit: number
      offset: number
      filters?: ChargebackLedgerFilterInput[]
    },
  ): string {
    return RedisCacheUtils.buildKey(
      'chargeback',
      orgId,
      'ledger',
      payload.from,
      payload.to,
      payload.provider || 'ALL',
      (payload.search || '').toUpperCase(),
      payload.groupBy,
      payload.limit,
      payload.offset,
      JSON.stringify(payload.filters || []),
    )
  }

  private buildLedgerChildrenCacheKey(
    orgId: number,
    payload: {
      from: string
      to: string
      provider?: string
      search?: string
      parentRecipient: string
      parentGroupBy: ChargebackLedgerGroupBy
      childGroupBy: ChargebackLedgerGroupBy
      limit: number
      offset: number
      filters?: ChargebackLedgerFilterInput[]
    },
  ): string {
    return RedisCacheUtils.buildKey(
      'chargeback',
      orgId,
      'ledger-children',
      payload.from,
      payload.to,
      payload.provider || 'ALL',
      (payload.search || '').toUpperCase(),
      payload.parentRecipient,
      payload.parentGroupBy,
      payload.childGroupBy,
      payload.limit,
      payload.offset,
      JSON.stringify(payload.filters || []),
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
}
