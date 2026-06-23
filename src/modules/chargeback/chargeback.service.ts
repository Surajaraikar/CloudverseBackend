import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import type { ClickHouseSettings } from '@clickhouse/client-common'
import moment from 'moment'

import { DURATION } from '@common/constants/time.constant'
import { ClickHouseService } from '@modules/clickhouse/clickhouse.service'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import RedisCacheUtils from '@utils/redis-cache.utils'
import { ChargebackOverviewInput } from './dto/chargeback-overview.input'
import {
  ChargebackOverviewTrendInput,
  ChargebackTrendGranularity,
} from './dto/chargeback-overview-trend.input'
import {
  ChargebackOverviewCardEntity,
  ChargebackOverviewEntity,
  ChargebackTopCostItemEntity,
  ChargebackTopSectionEntity,
} from './entities/chargeback-overview.entity'
import {
  ChargebackOverviewTrendEntity,
  ChargebackOverviewTrendPointEntity,
} from './entities/chargeback-overview-trend.entity'

interface SummaryRow {
  total_current: number | string
  total_last: number | string
  allocated_current: number | string
  allocated_last: number | string
  unallocated_current: number | string
  unallocated_last: number | string
  shared_current: number | string
  shared_last: number | string
}

interface TopRow {
  name: string
  current_cost: number | string
  last_cost: number | string
}

interface TrendByRangeRow {
  period_start: string
  total_cost: number | string
  allocated_cost: number | string
  unallocated_cost: number | string
  shared_cost: number | string
}

@Injectable()
export class ChargebackService {
  private readonly logger = new Logger(ChargebackService.name)
  private readonly tableExistenceCache = new Map<string, boolean>()
  private readonly overviewCacheTtl =
    Number(process.env.CHARGEBACK_OVERVIEW_CACHE_TTL_SEC) || DURATION._5_MIN_S
  private readonly trendCacheTtl =
    Number(process.env.CHARGEBACK_TREND_CACHE_TTL_SEC) || DURATION._5_MIN_S
  private readonly tableExistenceCacheTtl =
    Number(process.env.CHARGEBACK_TABLE_EXISTS_CACHE_TTL_SEC) ||
    DURATION._5_MIN_S
  private readonly maxTrendPoints =
    Number(process.env.CHARGEBACK_MAX_TREND_POINTS) || 120
  private readonly maxTopLimit = 20
  private readonly tagCostCenterRegex =
    '(?i)(?:cost\\s*cent(?:er|re))\\s*\\"?\\s*[:=]\\s*\\"?([^,\\"}]+)'

  constructor(
    private readonly clickhouseService: ClickHouseService,
    private readonly redisCacheService: RedisCacheService,
  ) {}

  async overview(
    user: CurrentUserInterface,
    input: ChargebackOverviewInput,
  ): Promise<ChargebackOverviewEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const now = moment.utc()
    const year = input.year || now.year()
    const month = input.month || now.month() + 1
    const topLimit = Math.min(
      Math.max(input.topLimit || 5, 1),
      this.maxTopLimit,
    )

    if (month < 1 || month > 12) {
      throw new BadRequestException('month must be from 1 to 12')
    }

    const provider = this.normalizeProvider(input.provider)
    const cacheKey = this.buildOverviewCacheKey(orgId, {
      year,
      month,
      provider,
      topLimit,
    })

    const cached = await this.redisCacheService
      .get<ChargebackOverviewEntity | null>(cacheKey)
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

    const [summaryRows, topCostRows, topSharedRows] = await Promise.all([
      this.getSummary(
        table,
        provider,
        currentMonthStart.toDate(),
        currentMonthEnd.toDate(),
        lastMonthStart.toDate(),
        lastMonthEnd.toDate(),
      ),
      this.getTopRows(
        table,
        provider,
        currentMonthStart.toDate(),
        currentMonthEnd.toDate(),
        lastMonthStart.toDate(),
        lastMonthEnd.toDate(),
        topLimit,
        false,
      ),
      this.getTopRows(
        table,
        provider,
        currentMonthStart.toDate(),
        currentMonthEnd.toDate(),
        lastMonthStart.toDate(),
        lastMonthEnd.toDate(),
        topLimit,
        true,
      ),
    ])

    const summaryRaw = summaryRows[0] || {
      total_current: 0,
      total_last: 0,
      allocated_current: 0,
      allocated_last: 0,
      unallocated_current: 0,
      unallocated_last: 0,
      shared_current: 0,
      shared_last: 0,
    }

    const totalCurrent = this.toNumber(summaryRaw.total_current)
    const totalLast = this.toNumber(summaryRaw.total_last)
    const allocatedCurrent = this.toNumber(summaryRaw.allocated_current)
    const allocatedLast = this.toNumber(summaryRaw.allocated_last)
    const unallocatedCurrent = this.toNumber(summaryRaw.unallocated_current)
    const unallocatedLast = this.toNumber(summaryRaw.unallocated_last)
    const sharedCurrent = this.toNumber(summaryRaw.shared_current)
    const sharedLast = this.toNumber(summaryRaw.shared_last)

    const summary = {
      totalCost: this.buildCard(totalCurrent, totalLast, totalCurrent),
      allocatedCost: this.buildShareCard(
        allocatedCurrent,
        allocatedLast,
        totalCurrent,
        totalLast,
      ),
      unallocatedCost: this.buildShareCard(
        unallocatedCurrent,
        unallocatedLast,
        totalCurrent,
        totalLast,
      ),
      sharedCost: this.buildShareCard(
        sharedCurrent,
        sharedLast,
        totalCurrent,
        totalLast,
      ),
    }

    const topCostCenters = this.buildTopSection(topCostRows, totalCurrent)
    const topSharedCosts = this.buildTopSection(topSharedRows, totalCurrent)

    const result = {
      orgId,
      year,
      month,
      provider,
      summary,
      topCostCenters,
      topSharedCosts,
    }

    void this.redisCacheService
      .set(cacheKey, result, { ttl: this.overviewCacheTtl })
      .catch((error) =>
        this.logger.warn(
          `Failed to cache chargeback overview for org ${orgId}: ${error?.message}`,
        ),
      )

    return result
  }

  async overviewTrend(
    user: CurrentUserInterface,
    input: ChargebackOverviewTrendInput,
  ): Promise<ChargebackOverviewTrendEntity> {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) {
      throw new BadRequestException('Invalid organization id')
    }

    const provider = this.normalizeProvider(input.provider)
    const granularity = input.granularity || ChargebackTrendGranularity.MONTHLY
    const from = moment.utc(input.from)
    const to = moment.utc(input.to)

    if (!from.isValid() || !to.isValid()) {
      throw new BadRequestException('Invalid from/to date')
    }
    if (to.isBefore(from)) {
      throw new BadRequestException('to must be greater than or equal to from')
    }
    const cacheKey = this.buildTrendCacheKey(orgId, {
      from: from.toISOString(),
      to: to.toISOString(),
      provider,
      granularity,
    })

    const cached = await this.getCachedTrend(cacheKey)
    if (cached) {
      return cached
    }

    const table = await this.resolveOrgTable(orgId)
    const fromBound = from
      .clone()
      .startOf(
        granularity === ChargebackTrendGranularity.MONTHLY ? 'month' : 'year',
      )
    const toBound = to
      .clone()
      .startOf(
        granularity === ChargebackTrendGranularity.MONTHLY ? 'month' : 'year',
      )
      .add(
        1,
        granularity === ChargebackTrendGranularity.MONTHLY ? 'month' : 'year',
      )
    const unit =
      granularity === ChargebackTrendGranularity.MONTHLY ? 'month' : 'year'
    const expectedPoints = to.clone().startOf(unit).diff(fromBound, unit) + 1
    if (expectedPoints > this.maxTrendPoints) {
      throw new BadRequestException(
        `Range is too large. Maximum ${this.maxTrendPoints} ${unit} points are allowed.`,
      )
    }

    const rows = await this.getTrendByRange(
      table,
      provider,
      fromBound.toDate(),
      toBound.toDate(),
      granularity,
    )
    const points = this.fillTrendByRange(granularity, fromBound, to, rows)

    const result = {
      orgId,
      provider,
      granularity,
      points,
    }

    void this.redisCacheService
      .set(cacheKey, result, { ttl: this.trendCacheTtl })
      .catch((error) =>
        this.logger.warn(
          `Failed to cache chargeback trend for org ${orgId}: ${error?.message}`,
        ),
      )

    return result
  }

  private async getSummary(
    table: string,
    provider: string | undefined,
    currentStart: Date,
    currentEnd: Date,
    lastStart: Date,
    lastEnd: Date,
  ): Promise<SummaryRow[]> {
    const dateFilter = `date >= toDateTime('${this.formatDate(
      lastStart,
    )}') AND date < toDateTime('${this.formatDate(currentEnd)}')`
    const providerFilter = this.buildProviderFilter(provider)

    const query = `
      SELECT
        sumIf(cost_in_usd, date >= toDateTime('${this.formatDate(
          currentStart,
        )}') AND date < toDateTime('${this.formatDate(
      currentEnd,
    )}')) AS total_current,
        sumIf(cost_in_usd, date >= toDateTime('${this.formatDate(
          lastStart,
        )}') AND date < toDateTime('${this.formatDate(
      lastEnd,
    )}')) AS total_last,
        sumIf(cost_in_usd, ${this.allocatedCondition()} AND date >= toDateTime('${this.formatDate(
      currentStart,
    )}') AND date < toDateTime('${this.formatDate(
      currentEnd,
    )}')) AS allocated_current,
        sumIf(cost_in_usd, ${this.allocatedCondition()} AND date >= toDateTime('${this.formatDate(
      lastStart,
    )}') AND date < toDateTime('${this.formatDate(
      lastEnd,
    )}')) AS allocated_last,
        sumIf(cost_in_usd, ${this.unallocatedCondition()} AND date >= toDateTime('${this.formatDate(
      currentStart,
    )}') AND date < toDateTime('${this.formatDate(
      currentEnd,
    )}')) AS unallocated_current,
        sumIf(cost_in_usd, ${this.unallocatedCondition()} AND date >= toDateTime('${this.formatDate(
      lastStart,
    )}') AND date < toDateTime('${this.formatDate(
      lastEnd,
    )}')) AS unallocated_last,
        sumIf(cost_in_usd, ${this.sharedCondition()} AND date >= toDateTime('${this.formatDate(
      currentStart,
    )}') AND date < toDateTime('${this.formatDate(
      currentEnd,
    )}')) AS shared_current,
        sumIf(cost_in_usd, ${this.sharedCondition()} AND date >= toDateTime('${this.formatDate(
      lastStart,
    )}') AND date < toDateTime('${this.formatDate(lastEnd)}')) AS shared_last
      FROM ${table}
      PREWHERE ${dateFilter}
      ${providerFilter}
      LIMIT 1
    `

    return (await this.clickhouseService.query(
      query,
      undefined,
      this.getChargebackQuerySettings(),
    )) as SummaryRow[]
  }

  private async getTopRows(
    table: string,
    provider: string | undefined,
    currentStart: Date,
    currentEnd: Date,
    lastStart: Date,
    lastEnd: Date,
    topLimit: number,
    sharedOnly: boolean,
  ): Promise<TopRow[]> {
    const providerFilter = this.buildProviderFilter(provider)
    const condition = sharedOnly
      ? this.sharedCondition()
      : this.allocatedCondition()
    const costCenterExpr = this.costCenterExpression()

    const query = `
      SELECT
        if(lengthUTF8(${costCenterExpr}) > 0, ${costCenterExpr}, ifNull(service, 'Others')) AS name,
        sumIf(cost_in_usd, ${condition} AND date >= toDateTime('${this.formatDate(
      currentStart,
    )}') AND date < toDateTime('${this.formatDate(
      currentEnd,
    )}')) AS current_cost,
        sumIf(cost_in_usd, ${condition} AND date >= toDateTime('${this.formatDate(
      lastStart,
    )}') AND date < toDateTime('${this.formatDate(lastEnd)}')) AS last_cost
      FROM ${table}
      PREWHERE date >= toDateTime('${this.formatDate(lastStart)}')
        AND date < toDateTime('${this.formatDate(currentEnd)}')
        ${providerFilter}
      GROUP BY name
      HAVING current_cost > 0
      ORDER BY current_cost DESC
      LIMIT ${topLimit}
    `

    return (await this.clickhouseService.query(
      query,
      undefined,
      this.getChargebackQuerySettings(),
    )) as TopRow[]
  }

  private async getTrendByRange(
    table: string,
    provider: string | undefined,
    from: Date,
    to: Date,
    granularity: ChargebackTrendGranularity,
  ): Promise<TrendByRangeRow[]> {
    const providerFilter = this.buildProviderFilter(provider)
    const groupExpr =
      granularity === ChargebackTrendGranularity.YEARLY
        ? 'toStartOfYear(date)'
        : 'toStartOfMonth(date)'

    const query = `
      SELECT
        ${groupExpr} AS period_start,
        sum(cost_in_usd) AS total_cost,
        sumIf(cost_in_usd, ${this.allocatedCondition()}) AS allocated_cost,
        sumIf(cost_in_usd, ${this.unallocatedCondition()}) AS unallocated_cost,
        sumIf(cost_in_usd, ${this.sharedCondition()}) AS shared_cost
      FROM ${table}
      PREWHERE date >= toDateTime('${this.formatDate(from)}')
        AND date < toDateTime('${this.formatDate(to)}')
        ${providerFilter}
      GROUP BY period_start
      ORDER BY period_start ASC
      LIMIT ${this.maxTrendPoints}
    `

    return (await this.clickhouseService.query(
      query,
      undefined,
      this.getChargebackQuerySettings(),
    )) as TrendByRangeRow[]
  }

  private buildTopSection(
    rows: TopRow[],
    totalCurrent: number,
  ): ChargebackTopSectionEntity {
    const items: ChargebackTopCostItemEntity[] = rows.map((row) => ({
      name: row.name || 'Others',
      currentCost: this.toNumber(row.current_cost),
      lastMonthCost: this.toNumber(row.last_cost),
      percentageOfTotal: this.percent(
        this.toNumber(row.current_cost),
        totalCurrent,
      ),
      percentageOfSection: 0,
      vsLastMonthPercentage: this.vsLastMonthPercent(
        this.toNumber(row.current_cost),
        this.toNumber(row.last_cost),
      ),
    }))

    const sectionCurrentTotal = items.reduce(
      (acc, item) => acc + item.currentCost,
      0,
    )
    const sectionLastTotal = items.reduce(
      (acc, item) => acc + item.lastMonthCost,
      0,
    )

    for (const item of items) {
      item.percentageOfSection = this.percent(
        item.currentCost,
        sectionCurrentTotal,
      )
    }

    return {
      currentTotal: sectionCurrentTotal,
      lastMonthTotal: sectionLastTotal,
      percentageOfTotal: this.percent(sectionCurrentTotal, totalCurrent),
      vsLastMonthPercentage: this.vsLastMonthPercent(
        sectionCurrentTotal,
        sectionLastTotal,
      ),
      items,
    }
  }

  private fillTrendByRange(
    granularity: ChargebackTrendGranularity,
    from: moment.Moment,
    to: moment.Moment,
    rows: TrendByRangeRow[],
  ): ChargebackOverviewTrendPointEntity[] {
    const rowMap: Record<string, TrendByRangeRow> = {}
    for (const row of rows || []) {
      const key = this.formatPeriodKey(
        granularity,
        moment.utc(row.period_start),
      )
      rowMap[key] = row
    }

    const result: ChargebackOverviewTrendPointEntity[] = []
    const cursor = from.clone()
    const end = to
      .clone()
      .startOf(
        granularity === ChargebackTrendGranularity.MONTHLY ? 'month' : 'year',
      )
    const unit =
      granularity === ChargebackTrendGranularity.MONTHLY ? 'month' : 'year'
    const expectedPoints = end.diff(cursor, unit) + 1
    if (expectedPoints > this.maxTrendPoints) {
      throw new BadRequestException(
        `Range is too large. Maximum ${this.maxTrendPoints} ${unit} points are allowed.`,
      )
    }

    while (cursor.isSameOrBefore(end)) {
      const key = this.formatPeriodKey(granularity, cursor)
      const row = rowMap[key]
      result.push({
        periodStart: cursor.toDate(),
        totalCost: this.toNumber(row?.total_cost),
        allocatedCost: this.toNumber(row?.allocated_cost),
        unallocatedCost: this.toNumber(row?.unallocated_cost),
        sharedCost: this.toNumber(row?.shared_cost),
      })
      cursor.add(1, unit)
    }

    return result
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

  private formatPeriodKey(
    granularity: ChargebackTrendGranularity,
    value: moment.Moment,
  ): string {
    return granularity === ChargebackTrendGranularity.YEARLY
      ? value.format('YYYY')
      : value.format('YYYY-MM')
  }

  private buildCard(
    current: number,
    lastMonth: number,
    totalCurrent: number,
  ): ChargebackOverviewCardEntity {
    return {
      current,
      lastMonth,
      percentageOfTotal: this.percent(current, totalCurrent),
      vsLastMonthPercentage: this.vsLastMonthPercent(current, lastMonth),
    }
  }

  private buildShareCard(
    current: number,
    lastMonth: number,
    totalCurrent: number,
    totalLast: number,
  ): ChargebackOverviewCardEntity {
    const currentPercent = this.percent(current, totalCurrent)
    const lastPercent = this.percent(lastMonth, totalLast)

    return {
      current,
      lastMonth,
      percentageOfTotal: currentPercent,
      vsLastMonthPercentage: this.percentPointDelta(
        currentPercent,
        lastPercent,
      ),
    }
  }

  private percent(value: number, total: number): number {
    if (!total || total <= 0) {
      return 0
    }
    return Number(((value / total) * 100).toFixed(2))
  }

  private vsLastMonthPercent(current: number, last: number): number {
    if (last <= 0) {
      return 0
    }
    return Number((((current - last) / last) * 100).toFixed(2))
  }

  private percentPointDelta(
    currentPercent: number,
    lastPercent: number,
  ): number {
    return Number((currentPercent - lastPercent).toFixed(2))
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
      this.logger.warn(`Missing chargeback table ${cacheKey}`)
      throw new BadRequestException(
        `Chargeback source table not found for org ${orgId}`,
      )
    }

    return cacheKey
  }

  private formatDate(value: Date): string {
    return moment.utc(value).format('YYYY-MM-DD HH:mm:ss')
  }

  private sharedCondition(): string {
    return `(
      positionCaseInsensitiveUTF8(ifNull(service_category, ''), 'shared') > 0
      OR positionCaseInsensitiveUTF8(ifNull(charge_type, ''), 'shared') > 0
      OR positionCaseInsensitiveUTF8(ifNull(tags, ''), 'shared') > 0
    )`
  }

  private unallocatedCondition(): string {
    return `(
      lengthUTF8(${this.costCenterExpression()}) = 0
      AND NOT ${this.sharedCondition()}
    )`
  }

  private allocatedCondition(): string {
    return `(NOT ${this.sharedCondition()} AND NOT ${this.unallocatedCondition()})`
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

  private buildOverviewCacheKey(
    orgId: number,
    payload: {
      year: number
      month: number
      provider?: string
      topLimit: number
    },
  ): string {
    return RedisCacheUtils.buildKey(
      'chargeback',
      orgId,
      'overview',
      payload.year,
      payload.month,
      payload.provider || 'ALL',
      payload.topLimit,
    )
  }

  private buildTrendCacheKey(
    orgId: number,
    payload: {
      from: string
      to: string
      provider?: string
      granularity: ChargebackTrendGranularity
    },
  ): string {
    return RedisCacheUtils.buildKey(
      'chargeback',
      orgId,
      'overview-trend',
      payload.from,
      payload.to,
      payload.provider || 'ALL',
      payload.granularity,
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

  private async getCachedTrend(
    key: string,
  ): Promise<ChargebackOverviewTrendEntity | null> {
    const cached = await this.redisCacheService
      .get<ChargebackOverviewTrendEntity | null>(key)
      .catch(() => null)
    if (!cached) {
      return null
    }

    return {
      ...cached,
      points: (cached.points || []).map((point) => ({
        ...point,
        periodStart: new Date(point.periodStart),
      })),
    }
  }
}
