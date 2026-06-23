import _ from 'lodash'
import moment from 'moment'
import { BadRequestException, Inject, Injectable } from '@nestjs/common'
import {
  CloudProvider as CloudProviderEnum,
  Integration,
  Prisma,
  ResourceMetricsDaily,
} from '@prisma/client'

import { ResourceMetricsHourly } from '@generated/prisma-nestjs-graphql/resource-metrics-hourly/resource-metrics-hourly.model'

import { JobSyncBase } from '../base/job-sync.base'
import { ResourceCategoryEnum } from '@common/enums/resource-category.enum'
import { PrismaService } from '../prisma/prisma.service'
import { JobInfoService } from '../job-info/job-info.service'
import { ResourceMetricsFactory } from './factories/resource-metrics.factory'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { FindManyPerformanceMetricsDto } from './dto/find-many-perfomance-metrics.dto'
import { FindManyClickhouseMetricsDto } from './dto/find-many-clickhouse-metrics.dto'
import { FindManyClickhouseMetricsByCloudIdDto } from './dto/find-many-clickhouse-metrics-by-cloudid.dto'
import { FindManyClickhouseMetricTypesDto } from './dto/find-many-clickhouse-metric-types.dto'
import { FindManyClickhouseMetricsMultiDto } from './dto/find-many-clickhouse-metrics-multi.dto'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import { PerformanceMetricsEntity } from './entities/performance-metrics.entity'
import {
  ClickhouseMetricsByCloudIdEntity,
  ClickhouseMetricSeriesEntity,
} from './entities/clickhouse-metrics.entity'
import {
  ClickhouseMetricsMultiGranularityEntity,
  ClickhouseMetricSeriesWithGranularityEntity,
  ClickhouseMetricGranularitySeriesEntity,
} from './entities/clickhouse-metrics-multi.entity'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { SyncPerformanceMetricsOptionsDto } from './dto/sync-peformance-metrics-options.dto'
import {
  DEFAULT_METRICS_TIME_RANGE_MINUTES,
  DEFAULT_NUMBER_FORECAST_POINTS_DAILY,
  DEFAULT_NUMBER_POINTS_DAILY,
  DEFAULT_NUMBER_POINTS_HOURLY,
  DEFAULT_NUMBER_POINTS_MONTHLY,
  DEFAULT_NUMBER_POINTS_WEEKLY,
  DEFAULT_NUMBER_THRESHOLD_POINTS_DAILY,
} from '@common/constants/metrics-config.constant'
import { RecommendationChartGranularityEnum } from '@common/enums/recommendation-types.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { SyncOptionBaseType } from '@modules/base/types/sync-options.type'
import { QueueService } from '@modules/queue/queue.service'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { FindManyPerformanceMetricsMultipleDto } from './dto/find-many-perfomance-metrics-multiple.dto'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { FindManyThresholdMetricsDto } from '@modules/resource-metrics/dto/find-many-threshold-metrics.dto'
import { BigQueryService } from '@modules/data-warehouse/providers/bigquery/bigquery.service'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { IntegrationUtils } from '@utils'
import { ClickHouseService } from '@modules/clickhouse/clickhouse.service'

@Injectable()
export class ResourceMetricsService extends JobSyncBase {
  private readonly MAX_NUMBER_OF_DAYS_STORE_HOURLY_METRIC = 3
  @Inject()
  private readonly queueService: QueueService
  private readonly clickhouseTableExistsCache = new Map<string, boolean>()

  constructor(
    prisma: PrismaService,
    jobInfoService: JobInfoService,
    resourceMetricsFactory: ResourceMetricsFactory,
    private readonly redisCacheService: RedisCacheService,
    private readonly bigQueryService: BigQueryService,
    private readonly clickhouseService: ClickHouseService,
  ) {
    super(prisma, jobInfoService, resourceMetricsFactory, [
      ResourceCategoryEnum.METRICS,
    ])
  }

  /**
   * > It returns the name of the field that contains the value of the metric
   * @param {CloudProviderEnum} provider - CloudProviderEnum - the cloud provider you're using
   * @param {PerformanceMetricsTypeEnum} typeMetric - The type of metric you want to retrieve.
   * @returns the value of the field that will be used to calculate the average value of the metric.
   */
  private static getStatisticsField(
    provider: CloudProviderEnum,
    typeMetric: PerformanceMetricsTypeEnum,
  ): [
    'totalValue' | 'avgValue' | 'maxValue' | 'minValue',
    'total' | 'average' | 'min' | 'max',
  ] {
    switch (provider) {
      case CloudProviderEnum.AWS:
        switch (typeMetric) {
          case PerformanceMetricsTypeEnum.STORAGE_S3_GET_REQUEST:
          case PerformanceMetricsTypeEnum.STORAGE_S3_PUT_REQUEST:
            return ['totalValue', 'total']
          default:
            return ['avgValue', 'average']
        }
      case CloudProviderEnum.AZURE:
        switch (typeMetric) {
          case PerformanceMetricsTypeEnum.DISK_READ_BYTES:
          case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
          case PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_TRANSACTIONS_METRIC:
          case PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_INGRESS_METRIC:
          case PerformanceMetricsTypeEnum.AZURE_ACCOUNT_STORAGE_EGRESS_METRIC:
          case PerformanceMetricsTypeEnum.AZURE_STORAGE_TRANSACTIONS_METRIC:
          case PerformanceMetricsTypeEnum.AZURE_STORAGE_INGRESS_METRIC:
          case PerformanceMetricsTypeEnum.AZURE_STORAGE_EGRESS_METRIC:
          case PerformanceMetricsTypeEnum.LOAD_BALANCER_AZURE_BYTE_COUNT_METRIC:
            return ['totalValue', 'total']
          default:
            return ['avgValue', 'average']
        }
      default:
        return ['avgValue', 'average']
    }
  }

  private static getUnit(data: any[]): string {
    try {
      return data[0]?.unit || ''
    } catch (e) {
      return ''
    }
  }

  private getClickhouseMetricsTable(orgId: number): string {
    const normalizedOrgId = Number(orgId)
    if (!Number.isFinite(normalizedOrgId)) {
      throw new BadRequestException('Invalid orgId for ClickHouse query')
    }
    return `analytics.${normalizedOrgId}_metrics`
  }

  private getClickhouseMetricsTableName(orgId: number): string {
    const normalizedOrgId = Number(orgId)
    if (!Number.isFinite(normalizedOrgId)) {
      throw new BadRequestException('Invalid orgId for ClickHouse query')
    }
    return `${normalizedOrgId}_metrics`
  }

  private getClickhouseInventoryTable(orgId: number): string {
    const normalizedOrgId = Number(orgId)
    if (!Number.isFinite(normalizedOrgId)) {
      throw new BadRequestException('Invalid orgId for ClickHouse query')
    }
    return `analytics.${normalizedOrgId}_inventory`
  }

  private getClickhouseInventoryTableName(orgId: number): string {
    const normalizedOrgId = Number(orgId)
    if (!Number.isFinite(normalizedOrgId)) {
      throw new BadRequestException('Invalid orgId for ClickHouse query')
    }
    return `${normalizedOrgId}_inventory`
  }

  private getClickhouseProviderMetricsTableName(
    orgId: number,
    provider: string,
  ): string | null {
    const normalizedOrgId = Number(orgId)
    if (!Number.isFinite(normalizedOrgId)) {
      throw new BadRequestException('Invalid orgId for ClickHouse query')
    }
    const normalizedProvider = provider?.toLowerCase()
    if (!normalizedProvider) {
      return null
    }
    if (normalizedProvider.includes('azure')) {
      return `${normalizedOrgId}_azure_metrics`
    }
    if (normalizedProvider.includes('aws')) {
      return `${normalizedOrgId}_aws_metrics`
    }
    if (normalizedProvider.includes('gcp') || normalizedProvider.includes('google')) {
      return `${normalizedOrgId}_gcp_metrics`
    }
    return null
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
    const querySettings = { max_execution_time: 60 }
    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      querySettings,
    )) as Array<{
      exists: number
    }>
    const exists = rows.length > 0
    this.clickhouseTableExistsCache.set(cacheKey, exists)
    return exists
  }

  private escapeClickhouseLiteral(value: string): string {
    return value.replace(/'/g, "''")
  }

  private async resolveProviderFromCloudId(
    orgId: number,
    cloudId: string,
  ): Promise<string | null> {
    const inventoryName = this.getClickhouseInventoryTableName(orgId)
    const inventoryExists = await this.clickhouseTableExists(
      'analytics',
      inventoryName,
    )
    if (!inventoryExists) {
      return null
    }
    const inventoryTable = this.getClickhouseInventoryTable(orgId)
    const escapedCloudId = this.escapeClickhouseLiteral(cloudId)
    const query = `
      SELECT provider
      FROM ${inventoryTable}
      WHERE cloudId = '${escapedCloudId}'
      LIMIT 1
    `
    const querySettings = { max_execution_time: 60 }
    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      querySettings,
    )) as Array<{ provider: string }>
    return rows.length ? rows[0].provider : null
  }

  private async resolveClickhouseMetricsTable(
    orgId: number,
    provider: string | null,
  ): Promise<{ table: string | null; dateColumn: string; typeColumn: string }> {
    const providerTableName = provider
      ? this.getClickhouseProviderMetricsTableName(orgId, provider)
      : null
    if (providerTableName) {
      const providerExists = await this.clickhouseTableExists(
        'analytics',
        providerTableName,
      )
      if (providerExists) {
        const isAzure = providerTableName.includes('_azure_metrics')
        return {
          table: `analytics.${providerTableName}`,
          dateColumn: isAzure ? 'datetime' : 'date',
          typeColumn: isAzure ? 'type' : 'metricType',
        }
      }
    }

    const fallbackName = this.getClickhouseMetricsTableName(orgId)
    const fallbackExists = await this.clickhouseTableExists(
      'analytics',
      fallbackName,
    )
    if (!fallbackExists) {
      return { table: null, dateColumn: 'date', typeColumn: 'metricType' }
    }
    return {
      table: `analytics.${fallbackName}`,
      dateColumn: 'date',
      typeColumn: 'metricType',
    }
  }

  private async resolveCloudIdFromName(
    orgId: number,
    cloudName: string,
  ): Promise<string | null> {
    const name = cloudName?.trim()
    if (!name) {
      return null
    }
    const inventoryName = this.getClickhouseInventoryTableName(orgId)
    const inventoryExists = await this.clickhouseTableExists(
      'analytics',
      inventoryName,
    )
    if (!inventoryExists) {
      return null
    }
    const inventoryTable = this.getClickhouseInventoryTable(orgId)
    const normalized = name.toLowerCase()
    const escaped = this.escapeClickhouseLiteral(normalized)
    const query = `
      SELECT cloudId
      FROM ${inventoryTable}
      WHERE lower(cloudId) LIKE '%${escaped}%'
      ORDER BY cloudId
      LIMIT 1
    `
    const querySettings = { max_execution_time: 60 }
    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      querySettings,
    )) as Array<{ cloudId: string }>
    return rows.length ? rows[0].cloudId : null
  }

  private async resolveClickhouseCloudId(
    orgId: number,
    cloudIdInput: string,
  ): Promise<string> {
    const trimmed = cloudIdInput.trim()
    if (!trimmed) {
      throw new BadRequestException('cloudId is required')
    }
    const arnResourceId = this.extractArnResourceId(trimmed)
    const normalizedInput = arnResourceId ? arnResourceId : trimmed
    const suffix = (() => {
      if (!normalizedInput.includes('/')) {
        return normalizedInput.toLowerCase()
      }
      const trailingId = normalizedInput.split('/').pop()?.trim()
      return trailingId
        ? trailingId.toLowerCase()
        : normalizedInput.toLowerCase()
    })()
    const escapedSuffix = this.escapeClickhouseLiteral(suffix)
    const escapedTrimmed = this.escapeClickhouseLiteral(normalizedInput)
    const querySettings = { max_execution_time: 60 }

    const tableName = this.getClickhouseMetricsTableName(orgId)
    const tableExists = await this.clickhouseTableExists('analytics', tableName)
    if (tableExists) {
      const table = this.getClickhouseMetricsTable(orgId)
      const exactCandidates =
        normalizedInput === trimmed ? [normalizedInput] : [trimmed, normalizedInput]
      const exactWhere = exactCandidates
        .map((candidate) => `cloudId = '${this.escapeClickhouseLiteral(candidate)}'`)
        .join(' OR ')
      const exactQuery = `
        SELECT cloudId
        FROM ${table}
        WHERE ${exactWhere}
        LIMIT 1
      `
      const exactRows = (await this.clickhouseService.query(
        exactQuery,
        undefined,
        querySettings,
      )) as Array<{ cloudId: string }>
      if (exactRows.length) {
        return exactRows[0].cloudId
      }

      const fuzzyQuery = `
        SELECT cloudId
        FROM ${table}
        WHERE lower(cloudId) LIKE '%/${escapedSuffix}%'
           OR lower(cloudId) LIKE '%${escapedSuffix}%'
        ORDER BY length(cloudId) ASC
        LIMIT 1
      `
      const fuzzyRows = (await this.clickhouseService.query(
        fuzzyQuery,
        undefined,
        querySettings,
      )) as Array<{ cloudId: string }>
      if (fuzzyRows.length) {
        return fuzzyRows[0].cloudId
      }
    }

    const inventoryName = this.getClickhouseInventoryTableName(orgId)
    const inventoryExists = await this.clickhouseTableExists(
      'analytics',
      inventoryName,
    )

    if (inventoryExists) {
      const inventoryTable = this.getClickhouseInventoryTable(orgId)
      const exactQuery = `
        SELECT cloudId
        FROM ${inventoryTable}
        WHERE lower(cloudId) = '${escapedSuffix}'
        LIMIT 1
      `
      const exactRows = (await this.clickhouseService.query(
        exactQuery,
        undefined,
        querySettings,
      )) as Array<{ cloudId: string }>
      if (exactRows.length) {
        return exactRows[0].cloudId
      }

      const fuzzyQuery = `
        SELECT cloudId
        FROM ${inventoryTable}
        WHERE lower(cloudId) LIKE '%/${escapedSuffix}%'
           OR lower(cloudId) LIKE '%${escapedSuffix}%'
        ORDER BY length(cloudId) ASC
        LIMIT 1
      `
      const fuzzyRows = (await this.clickhouseService.query(
        fuzzyQuery,
        undefined,
        querySettings,
      )) as Array<{ cloudId: string }>
      if (fuzzyRows.length) {
        return fuzzyRows[0].cloudId
      }
    }

    return normalizedInput
  }

  private extractArnResourceId(value: string): string | null {
    if (!value.startsWith('arn:')) {
      return null
    }
    const parts = value.split(':')
    if (parts.length < 6) {
      return null
    }
    const resource = parts.slice(5).join(':')
    if (!resource) {
      return null
    }
    const slashIndex = resource.indexOf('/')
    const colonIndex = resource.indexOf(':')
    let separatorIndex = -1
    if (slashIndex !== -1 && colonIndex !== -1) {
      separatorIndex = Math.min(slashIndex, colonIndex)
    } else if (slashIndex !== -1) {
      separatorIndex = slashIndex
    } else if (colonIndex !== -1) {
      separatorIndex = colonIndex
    }
    const idWithTail =
      separatorIndex === -1 ? resource : resource.slice(separatorIndex + 1)
    if (!idWithTail) {
      return null
    }
    const trimmedId = idWithTail
      .split(/[/:]/)
      .map((segment) => segment.trim())
      .find((segment) => segment.length > 0)
    return trimmedId ? trimmedId.toLowerCase() : null
  }

  private resolveMetricsTimeRange(dto: {
    startTime?: Date
    endTime?: Date
  }): {
    startTime: moment.Moment
    endTime: moment.Moment
  } {
    const now = moment.utc()
    const endTime = dto.endTime ? moment.utc(dto.endTime) : now
    const startTime = dto.startTime
      ? moment.utc(dto.startTime)
      : now.clone().subtract(DEFAULT_METRICS_TIME_RANGE_MINUTES, 'minutes')
    if (startTime.isAfter(endTime)) {
      throw new BadRequestException('Start time should be less than end time')
    }
    return { startTime, endTime }
  }

  private getClickhouseMetricTypeCandidates(
    type: PerformanceMetricsTypeEnum,
  ): string[] {
    const typeValue = String(type)
    const upper = typeValue.toUpperCase()
    const candidates = new Set<string>([typeValue])
    if (upper.includes('CPU')) {
      candidates.add('CPU')
    }
    if (upper.includes('MEMORY')) {
      candidates.add('MEMORY')
    }
    if (
      upper.includes('DISK') ||
      upper.includes('VOLUME') ||
      upper.includes('STORAGE') ||
      upper.includes('IOPS') ||
      upper.includes('THROUGHPUT')
    ) {
      candidates.add('STORAGE')
    }
    if (
      upper.includes('NETWORK') ||
      upper.includes('LOAD_BALANCER') ||
      upper.includes('NAT_GATEWAY')
    ) {
      candidates.add('NETWORK')
    }
    return Array.from(candidates)
  }

  private isPerformanceMetricsDto(
    dto: FindManyPerformanceMetricsDto | FindManyClickhouseMetricsDto,
  ): dto is FindManyPerformanceMetricsDto {
    return (dto as FindManyPerformanceMetricsDto).type !== undefined
  }

  private resolveClickhouseGranularity(granularity?: string): string {
    return granularity || RecommendationChartGranularityEnum.DAILY
  }

  private resolveMetricsTimeRangeWithDefaultDays(
    dto: { startTime?: Date; endTime?: Date },
    defaultDays: number,
  ): { startTime: moment.Moment; endTime: moment.Moment } {
    const now = moment.utc()
    const endTime = dto.endTime ? moment.utc(dto.endTime) : now
    const startTime = dto.startTime
      ? moment.utc(dto.startTime)
      : now.clone().subtract(defaultDays, 'days')
    if (startTime.isAfter(endTime)) {
      throw new BadRequestException('Start time should be less than end time')
    }
    return { startTime, endTime }
  }

  private pickClickhouseValueColumn(metricType: string): {
    valueColumn: 'avgValue' | 'totalValue'
    statistic: 'average' | 'total'
  } {
    const normalized = metricType.toLowerCase()
    const totalish =
      normalized.includes('count') ||
      normalized.includes('total') ||
      normalized.includes('bytes') ||
      normalized.includes('egress') ||
      normalized.includes('ingress') ||
      normalized.includes('request') ||
      normalized.includes('transaction') ||
      normalized.includes('connection') ||
      normalized.includes('flow')
    return totalish
      ? { valueColumn: 'totalValue', statistic: 'total' }
      : { valueColumn: 'avgValue', statistic: 'average' }
  }

  private getClickhouseBucket(granularity: string): {
    bucketExpr: string
    limit: number
  } {
    switch (granularity.toLowerCase()) {
      case RecommendationChartGranularityEnum.HOURLY:
        return {
          bucketExpr: 'toStartOfHour(date)',
          limit: DEFAULT_NUMBER_POINTS_HOURLY,
        }
      case RecommendationChartGranularityEnum.DAILY:
        return {
          bucketExpr: 'toDate(date)',
          limit: DEFAULT_NUMBER_POINTS_DAILY,
        }
      case RecommendationChartGranularityEnum.WEEKLY:
        return {
          bucketExpr: 'toStartOfWeek(date)',
          limit: DEFAULT_NUMBER_POINTS_WEEKLY,
        }
      case RecommendationChartGranularityEnum.MONTHLY:
        return {
          bucketExpr: 'toStartOfMonth(date)',
          limit: DEFAULT_NUMBER_POINTS_MONTHLY,
        }
      default:
        throw new BadRequestException(
          `Granularity ${granularity} is not supported`,
        )
    }
  }

  private async pickClickhouseMetricType(
    table: string,
    cloudId: string,
    metricTypes: string[],
    startTime: moment.Moment,
    endTime: moment.Moment,
    preferredType: string,
  ): Promise<string | null> {
    if (!metricTypes.length) {
      return null
    }
    const escapedCloudId = this.escapeClickhouseLiteral(cloudId)
    const escapedPreferred = this.escapeClickhouseLiteral(preferredType)
    const typeList = metricTypes
      .map((value) => `'${this.escapeClickhouseLiteral(value)}'`)
      .join(',')
    const start = startTime.format(DATE_FORMAT.FULL_PG)
    const end = endTime.format(DATE_FORMAT.FULL_PG)
    const query = `
      SELECT metricType
      FROM ${table}
      WHERE cloudId = '${escapedCloudId}'
        AND metricType IN (${typeList})
        AND date >= toDateTime('${start}')
        AND date <= toDateTime('${end}')
      ORDER BY metricType = '${escapedPreferred}' DESC
      LIMIT 1
    `
    const querySettings = { max_execution_time: 60 }
    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      querySettings,
    )) as Array<{
      metricType: string
    }>
    return rows.length ? String(rows[0].metricType) : null
  }

  private async getClickhouseMetricTypesByCloudId(
    table: string,
    escapedCloudId: string,
    start: string,
    end: string,
    takeMetrics?: number,
  ): Promise<string[]> {
    const limitClause = takeMetrics ? `LIMIT ${takeMetrics}` : ''
    const query = `
      SELECT metricType, max(date) AS lastDate
      FROM ${table}
      WHERE cloudId = '${escapedCloudId}'
        AND date >= toDateTime('${start}')
        AND date <= toDateTime('${end}')
      GROUP BY metricType
      ORDER BY lastDate DESC
      ${limitClause}
    `
    const querySettings = { max_execution_time: 60 }
    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      querySettings,
    )) as Array<{ metricType: string }>
    return rows.map((row) => String(row.metricType))
  }

  private parseProvider(value?: string): CloudProviderEnum | null {
    if (!value) {
      return null
    }
    const normalized = value.toUpperCase()
    const candidates = Object.values(CloudProviderEnum) as string[]
    if (!candidates.includes(normalized)) {
      return null
    }
    return normalized as CloudProviderEnum
  }

  private async getMetricsFromClickhouse(
    orgId: number,
    dto: FindManyPerformanceMetricsDto | FindManyClickhouseMetricsDto,
  ): Promise<PerformanceMetricsEntity> {
    const cloudId = dto.cloudId?.trim()
    if (!cloudId) {
      throw new BadRequestException('cloudId is required')
    }

    const tableName = this.getClickhouseMetricsTableName(orgId)
    const table = this.getClickhouseMetricsTable(orgId)
    const exists = await this.clickhouseTableExists('analytics', tableName)
    if (!exists) {
      return { unit: '', statistic: 'average', data: [] }
    }

    const { startTime, endTime } = this.resolveMetricsTimeRange(dto)
    const requestedMetricType =
      !this.isPerformanceMetricsDto(dto) && dto.metricType
        ? String(dto.metricType)
        : String((dto as FindManyPerformanceMetricsDto).type)
    const metricTypeCandidates = this.isPerformanceMetricsDto(dto)
      ? this.getClickhouseMetricTypeCandidates(dto.type)
      : [requestedMetricType]
    const selectedMetricType = await this.pickClickhouseMetricType(
      table,
      cloudId,
      metricTypeCandidates,
      startTime,
      endTime,
      requestedMetricType,
    )
    if (!selectedMetricType) {
      return { unit: '', statistic: 'average', data: [] }
    }

    const { bucketExpr, limit } = this.getClickhouseBucket(dto.granularity)
    const start = startTime.format(DATE_FORMAT.FULL_PG)
    const end = endTime.format(DATE_FORMAT.FULL_PG)
    const escapedCloudId = this.escapeClickhouseLiteral(cloudId)
    const escapedMetricType = this.escapeClickhouseLiteral(selectedMetricType)
    const querySettings = { max_execution_time: 60 }
    const query = `
      SELECT
        ${bucketExpr} AS period,
        avg(avgValue) AS avgValue,
        sum(totalValue) AS totalValue,
        min(minValue) AS minValue,
        max(maxValue) AS maxValue,
        any(unit) AS unit,
        any(provider) AS provider
      FROM ${table}
      WHERE cloudId = '${escapedCloudId}'
        AND metricType = '${escapedMetricType}'
        AND date >= toDateTime('${start}')
        AND date <= toDateTime('${end}')
      GROUP BY period
      ORDER BY period DESC
      LIMIT ${limit}
    `
    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      querySettings,
    )) as Array<{
      period: string
      avgValue: number
      totalValue: number
      minValue: number
      maxValue: number
      unit: string
      provider: string
    }>

    if (!rows.length) {
      return { unit: '', statistic: 'average', data: [] }
    }

    const provider = this.parseProvider(rows[0]?.provider)
    const [valueColumn, statistic] =
      provider && this.isPerformanceMetricsDto(dto)
        ? ResourceMetricsService.getStatisticsField(provider, dto.type)
        : (['avgValue', 'average'] as [
            'totalValue' | 'avgValue' | 'maxValue' | 'minValue',
            'total' | 'average' | 'min' | 'max',
          ])

    const data = rows
      .map((row) => ({
        date: moment.utc(row.period).toDate(),
        requested: 0,
        used:
          row[valueColumn] !== null && row[valueColumn] !== undefined
            ? Number(row[valueColumn])
            : 0,
      }))
      .sort((a, b) => a.date.getTime() - b.date.getTime())

    return {
      unit: rows[0]?.unit || '',
      statistic,
      data,
    }
  }

  /**
   * Description: TCC need resources info; TCC pull metrics for each resource.
   * => If TCC, get resources and put it to options.
   *
   * @param jobId
   * @param integration
   * @param service
   * @param options
   */
  async preFetch(
    jobId: number,
    integration: Integration,
    service: CloudResourceInterface,
    options?: SyncOptionBaseType<any>,
  ): Promise<any> {
    if (integration.provider != CloudProviderEnum.TCC) return {}
    const resources = await this.prisma.withExtension().resourceData.findMany({
      where: {
        jobInfo: {
          integration: {
            ...VALID_INTEGRATION_WHERE,
            jobInfo: {
              some: {
                id: jobId,
              },
            },
          },
        },
      },
      include: {
        jobInfo: {
          include: {
            resourceType: true,
          },
        },
      },
    })
    return {
      resources,
    }
  }

  async syncToDb(
    orgId: number,
    jobInfoId: number,
    integration: Integration,
    cloudResources: ResourceMetricsDataCreateInterface[],
    resourceTypeName: ResourceTypeEnum,
    options: SyncPerformanceMetricsOptionsDto = {
      granularity: RecommendationChartGranularityEnum.HOURLY,
    },
  ): Promise<any> {
    if (!cloudResources || cloudResources?.length === 0) {
      return
    }
    if (
      !options.granularity ||
      options.granularity === RecommendationChartGranularityEnum.HOURLY
    ) {
      await this.executeSyncHourlyFlow(
        orgId,
        jobInfoId,
        integration,
        resourceTypeName,
        cloudResources,
        options,
      )
      return
    }

    const { firstDay, lastDay } = this.getDateRange(cloudResources)
    this.logger.log(
      `🐞 Integration ${
        integration.id
      } Org ${orgId} - Inserting data from ${firstDay.toISOString()} to ${lastDay.toISOString()}`,
    )

    switch (options.granularity) {
      case RecommendationChartGranularityEnum.DAILY:
        await this.deleteDaily(jobInfoId, firstDay, lastDay)
        await this.prisma.resourceMetricsDaily.createMany({
          data: cloudResources,
          skipDuplicates: true,
        })
        break
      case RecommendationChartGranularityEnum.WEEKLY:
        await this.deleteWeekly(jobInfoId, firstDay, lastDay)
        await this.prisma.resourceMetricsWeekly.createMany({
          data: cloudResources,
          skipDuplicates: true,
        })
        break
      case RecommendationChartGranularityEnum.MONTHLY:
        await this.deleteMonthly(jobInfoId, firstDay, lastDay)
        await this.prisma.resourceMetricsMonthly.createMany({
          data: cloudResources,
          skipDuplicates: true,
        })
        break
    }
  }

  private getDateRange(cloudResources: { datetime: string | Date }[]): {
    firstDay: Date
    lastDay: Date
  } {
    let rangeTime: Date[] = cloudResources.map(
      (item) => new Date(item.datetime),
    )
    rangeTime = _.uniqBy(rangeTime, (date) => date.getTime()).sort(
      (a, b) => a.getTime() - b.getTime(),
    )
    const firstDay = rangeTime[0]
    const lastDay = rangeTime[rangeTime.length - 1]

    return {
      firstDay,
      lastDay,
    }
  }

  async executeSyncHourlyFlow(
    orgId: number,
    jobInfoId: number,
    integration: Integration,
    resourceTypeName: ResourceTypeEnum,
    cloudResources: ResourceMetricsDataCreateInterface[],
    options: SyncPerformanceMetricsOptionsDto,
  ) {
    this.logger.debug(`🐞 >>> executeSyncHourlyFlow: ${cloudResources.length}`)
    await this.syncToDbHourly(orgId, jobInfoId, integration, cloudResources)
    const dataHourly = cloudResources as ResourceMetricsHourly[]
    try {
      const dataAggregatedDaily = this.aggregateHourlyDataToDaily(dataHourly)
      const { firstDay, lastDay } = this.getDateRange(dataAggregatedDaily)

      await this.deleteDaily(jobInfoId, firstDay, lastDay)
      const { count: countDaily } =
        await this.prisma.resourceMetricsDaily.createMany({
          data: dataAggregatedDaily,
          skipDuplicates: true,
        })
      this.logger.debug(`🐞 updated Daily count: ${countDaily}`)
    } catch (e) {
      this.logger.error(`🐞 error updating Daily ${e}`)
    }

    const dataDaily = await this.prisma.resourceMetricsDaily.findMany({
      where: {
        jobInfoId,
        isDeleted: false,
      },
      select: {
        id: true,
        label: true,
        type: true,
        cloudId: true,
        datetime: true,
        avgValue: true,
        minValue: true,
        maxValue: true,
        totalValue: true,
        unit: true,
        isDeleted: true,
        createdAt: true,
        updatedAt: true,
        regionId: true,
        jobInfoId: true,
        // ingestedAt is omitted
      },
    })

    this.syncToDbWeekly(jobInfoId, dataDaily).catch((e) => {
      this.logger.error(`🐞 error updating Weekly ${e}`)
    })

    this.syncToDbMonthly(jobInfoId, dataDaily).catch((e) => {
      this.logger.error(`🐞 error updating Monthly ${e}`)
    })

    // Delete old records
    const currentDate = moment
      .utc()
      .subtract(this.MAX_NUMBER_OF_DAYS_STORE_HOURLY_METRIC, 'days')
      .toDate()
    this.deleteOldRecord(jobInfoId, currentDate).catch((e) => {
      this.logger.error(`🐞 error deleting old records ${e}`)
    })
  }

  async syncToDbHourly(
    orgId: number,
    jobInfoId: number,
    integration: Integration,
    cloudResources: ResourceMetricsDataCreateInterface[],
  ) {
    return await this.prisma.resourceMetricsHourly.createMany({
      data: cloudResources,
      skipDuplicates: true,
    })
  }

  async syncToDbDaily(
    orgId: number,
    jobInfoId: number,
    integration: Integration,
    cloudResources: ResourceMetricsDataCreateInterface[],
  ) {
    return await this.prisma.resourceMetricsDaily.createMany({
      data: cloudResources,
      skipDuplicates: true,
    })
  }

  async syncToDbWeekly(
    jobInfoId: number,
    dataDaily: Omit<ResourceMetricsDaily, 'ingestedAt'>[],
  ) {
    const latestWeekly = await this.prisma.resourceMetricsWeekly.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        datetime: 'desc',
      },
    })

    const latestDate = latestWeekly?.datetime
    if (latestDate) {
      await this.prisma.resourceMetricsWeekly.deleteMany({
        where: {
          datetime: latestWeekly.datetime,
          jobInfoId,
        },
      })
    }

    const dataAggregatedWeekly = this.aggregateHourlyDataToWeekly(
      dataDaily as unknown as ResourceMetricsHourly[],
    )
    const { count: countWeekly } =
      await this.prisma.resourceMetricsWeekly.createMany({
        data: dataAggregatedWeekly,
        skipDuplicates: true,
      })
    this.logger.debug(`🐞 updated Weekly count: ${countWeekly}`)
  }

  async syncToDbMonthly(
    jobInfoId: number,
    dataDaily: Omit<ResourceMetricsDaily, 'ingestedAt'>[],
  ) {
    const latestMonthly = await this.prisma.resourceMetricsMonthly.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        datetime: 'desc',
      },
    })

    const latestDate = latestMonthly?.datetime
    if (latestDate) {
      await this.prisma.resourceMetricsMonthly.deleteMany({
        where: {
          datetime: latestMonthly.datetime,
          jobInfoId,
        },
      })
    }

    const dataAggregatedMonthly = this.aggregateHourlyDataToMonthly(
      dataDaily as unknown as ResourceMetricsHourly[],
    )
    const { count: countMonthly } =
      await this.prisma.resourceMetricsMonthly.createMany({
        data: dataAggregatedMonthly,
        skipDuplicates: true,
      })
    this.logger.debug(`🐞 updated Monthly count: ${countMonthly}`)
  }

  /**
   * Description: Get Metrics for viewing dashboard
   *
   * @param orgId
   * @param dto
   */
  async getMetrics(
    orgId: number,
    dto: FindManyPerformanceMetricsDto,
  ): Promise<PerformanceMetricsEntity> {
    let cloudId = dto.cloudId?.trim()
    if (!cloudId && dto.cloudName) {
      cloudId = await this.resolveCloudIdFromName(orgId, dto.cloudName)
    }
    if (cloudId) {
      const clickhouseDto = {
        ...dto,
        cloudId,
      }
      return this.getMetricsFromClickhouse(orgId, clickhouseDto)
    }
    if (dto.resourceId == null) {
      throw new BadRequestException(
        'resourceId or cloudId or cloudName is required',
      )
    }
    const resourceData = await this.prisma.resourceData.findFirst({
      where: {
        id: dto.resourceId,
        jobInfo: {
          integration: {
            orgId,
            ...VALID_INTEGRATION_WHERE,
          },
        },
      },
      select: {
        cloudId: true,
        jobInfo: {
          select: {
            integration: {
              select: {
                provider: true,
              },
            },
          },
        },
      },
    })
    if (!resourceData) {
      throw new BadRequestException('Resource not found')
    }

    let data = []
    const findManyArgs:
      | Prisma.ResourceMetricsHourlyFindManyArgs
      | Prisma.ResourceMetricsDailyFindManyArgs
      | Prisma.ResourceMetricsWeeklyFindManyArgs = {
      where: {
        type: dto.type,
        cloudId: resourceData.cloudId,
        jobInfo: {
          integration: {
            orgId,
            isDeleted: false,
          },
        },
        AND: [
          {
            datetime: {
              gte: dto.startTime,
            },
          },
          {
            datetime: {
              lte: dto.endTime,
            },
          },
        ],
        isDeleted: false,
      },
      orderBy: {
        datetime: 'desc',
      },
    }
    switch (dto.granularity.toLowerCase()) {
      case RecommendationChartGranularityEnum.HOURLY: {
        data = await this.prisma.resourceMetricsHourly.findMany({
          ...(findManyArgs as Prisma.ResourceMetricsHourlyFindManyArgs),
          take: DEFAULT_NUMBER_POINTS_HOURLY,
        })
        break
      }
      case RecommendationChartGranularityEnum.DAILY: {
        data = await this.prisma.resourceMetricsDaily.findMany({
          ...(findManyArgs as Prisma.ResourceMetricsDailyFindManyArgs),
          take: DEFAULT_NUMBER_POINTS_DAILY,
        })
        break
      }
      case RecommendationChartGranularityEnum.WEEKLY: {
        data = await this.prisma.resourceMetricsWeekly.findMany({
          ...(findManyArgs as Prisma.ResourceMetricsWeeklyFindManyArgs),
          take: DEFAULT_NUMBER_POINTS_WEEKLY,
        })
        break
      }
      case RecommendationChartGranularityEnum.MONTHLY: {
        data = await this.prisma.resourceMetricsMonthly.findMany({
          ...(findManyArgs as Prisma.ResourceMetricsMonthlyFindManyArgs),
          take: DEFAULT_NUMBER_POINTS_MONTHLY,
        })
        break
      }
      default: {
        throw new BadRequestException(
          `Granularity ${dto.granularity} is not supported`,
        )
      }
    }
    const [columnName, statistic] = ResourceMetricsService.getStatisticsField(
      resourceData.jobInfo.integration.provider,
      dto.type,
    )

    return {
      unit: ResourceMetricsService.getUnit(data),
      statistic,
      data: this.transformToDisplayMetricsData(columnName, data),
    }
  }

  async getClickhouseMetrics(
    orgId: number,
    dto: FindManyClickhouseMetricsDto,
  ): Promise<PerformanceMetricsEntity> {
    const cloudId = await this.resolveClickhouseCloudId(orgId, dto.cloudId)
    const metricType = dto.metricType?.trim()
    if (!metricType) {
      throw new BadRequestException('metricType is required')
    }
    const clickhouseDto = {
      ...dto,
      cloudId,
      metricType,
    }
    return this.getMetricsFromClickhouse(orgId, clickhouseDto)
  }

  async getClickhouseMetricsByCloudId(
    orgId: number,
    dto: FindManyClickhouseMetricsByCloudIdDto,
  ): Promise<ClickhouseMetricsByCloudIdEntity> {
    const cloudId = await this.resolveClickhouseCloudId(orgId, dto.cloudId)

    const tableName = this.getClickhouseMetricsTableName(orgId)
    const table = this.getClickhouseMetricsTable(orgId)
    const exists = await this.clickhouseTableExists('analytics', tableName)
    if (!exists) {
      return { cloudId, metrics: [] }
    }

    const granularity = this.resolveClickhouseGranularity(dto.granularity)
    const { bucketExpr, limit } = this.getClickhouseBucket(granularity)
    const { startTime, endTime } = this.resolveMetricsTimeRangeWithDefaultDays(
      dto,
      90,
    )
    const start = startTime.format(DATE_FORMAT.FULL_PG)
    const end = endTime.format(DATE_FORMAT.FULL_PG)
    const escapedCloudId = this.escapeClickhouseLiteral(cloudId)

    const metricTypes =
      dto.metricTypes?.map((type) => type.trim()).filter(Boolean) || []
    const requestedMetricTypes = metricTypes.length
      ? metricTypes
      : await this.getClickhouseMetricTypesByCloudId(
          table,
          escapedCloudId,
          start,
          end,
          dto.takeMetrics,
        )

    if (!requestedMetricTypes.length) {
      return { cloudId, metrics: [] }
    }

    const typeList = requestedMetricTypes
      .map((value) => `'${this.escapeClickhouseLiteral(value)}'`)
      .join(',')

    const query = `
      SELECT
        metricType,
        ${bucketExpr} AS period,
        avg(avgValue) AS avgValue,
        sum(totalValue) AS totalValue,
        min(minValue) AS minValue,
        max(maxValue) AS maxValue,
        any(unit) AS unit
      FROM ${table}
      WHERE cloudId = '${escapedCloudId}'
        AND metricType IN (${typeList})
        AND date >= toDateTime('${start}')
        AND date <= toDateTime('${end}')
      GROUP BY metricType, period
      ORDER BY metricType, period DESC
      LIMIT ${limit * requestedMetricTypes.length}
    `
    const querySettings = { max_execution_time: 60 }
    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      querySettings,
    )) as Array<{
      metricType: string
      period: string
      avgValue: number
      totalValue: number
      minValue: number
      maxValue: number
      unit: string
    }>

    const grouped = new Map<string, ClickhouseMetricSeriesEntity>()
    for (const row of rows) {
      const metricType = String(row.metricType)
      if (!grouped.has(metricType)) {
        const { statistic } = this.pickClickhouseValueColumn(metricType)
        grouped.set(metricType, {
          metricType,
          unit: row.unit || '',
          statistic,
          data: [],
        })
      }
      const series = grouped.get(metricType) as ClickhouseMetricSeriesEntity
      const { valueColumn } = this.pickClickhouseValueColumn(metricType)
      series.data.push({
        date: moment.utc(row.period).toDate(),
        requested: 0,
        used:
          row[valueColumn] !== null && row[valueColumn] !== undefined
            ? Number(row[valueColumn])
            : 0,
      })
    }

    const metrics = Array.from(grouped.values()).map((series) => ({
      ...series,
      data: series.data.sort((a, b) => a.date.getTime() - b.date.getTime()),
    }))

    return {
      cloudId,
      metrics,
    }
  }

  async getClickhouseMetricTypes(
    orgId: number,
    dto: FindManyClickhouseMetricTypesDto,
  ): Promise<string[]> {
    const cloudId = await this.resolveClickhouseCloudId(orgId, dto.cloudId)
    const tableName = this.getClickhouseMetricsTableName(orgId)
    const table = this.getClickhouseMetricsTable(orgId)
    const exists = await this.clickhouseTableExists('analytics', tableName)
    if (!exists) {
      return []
    }
    const { startTime, endTime } = this.resolveMetricsTimeRangeWithDefaultDays(
      dto,
      90,
    )
    const start = startTime.format(DATE_FORMAT.FULL_PG)
    const end = endTime.format(DATE_FORMAT.FULL_PG)
    const escapedCloudId = this.escapeClickhouseLiteral(cloudId)

    const query = `
      SELECT DISTINCT metricType
      FROM ${table}
      WHERE cloudId = '${escapedCloudId}'
        AND date >= toDateTime('${start}')
        AND date <= toDateTime('${end}')
      ORDER BY metricType
    `
    const querySettings = { max_execution_time: 60 }
    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      querySettings,
    )) as Array<{ metricType: string }>
    const metricTypes = rows.map((row) => String(row.metricType))
    const serviceType = await this.getClickhouseServiceTypeByCloudId(
      table,
      escapedCloudId,
      start,
      end,
    )
    return this.sortMetricTypesByServicePriority(metricTypes, serviceType)
  }

  private getServicePriorityMap(): Record<string, string[]> {
    return {
      VIRTUAL_MACHINE: [
        'Percentage CPU',
        'CPU',
        'Memory',
        'Available Memory Bytes',
        'Available Memory Percentage',
        'Network In',
        'Network Out',
        'Network In Total',
        'Network Out Total',
        'Disk Read Bytes',
        'Disk Write Bytes',
        'Disk Read Operations/Sec',
        'Disk Write Operations/Sec',
      ],
      RELATIONAL_DB: [
        'cpu_percent',
        'cpu_used',
        'memory_usage_percent',
        'storage',
        'storage_percent',
        'connection_successful',
        'connection_failed',
      ],
      OBJECT_STORAGE: [
        'Egress',
        'Ingress',
        'Transactions',
        'UsedCapacity',
        'Availability',
      ],
      NAT_GATEWAY: [
        'ByteCount',
        'PacketCount',
        'SNATConnectionCount',
        'TotalConnectionCount',
      ],
      LOAD_BALANCER: [
        'ByteCount',
        'PacketCount',
        'VipAvailability',
        'DipAvailability',
        'SnatConnectionCount',
      ],
      KUBERNETES: [
        'node_cpu_usage_percentage',
        'node_memory_working_set_percentage',
        'node_network_in_bytes',
        'node_network_out_bytes',
        'kube_pod_status_ready',
      ],
      DATA_WAREHOUSE: [
        'BuiltinSqlPoolRequestsEnded',
        'BuiltinSqlPoolLoginAttempts',
        'BuiltinSqlPoolDataProcessedBytes',
      ],
      BLOCK_STORAGE: [
        'Composite Disk Read Bytes/sec',
        'Composite Disk Write Bytes/sec',
        'Composite Disk Read Operations/sec',
        'Composite Disk Write Operations/sec',
      ],
      APP_SERVICE: [
        'Requests',
        'Http2xx',
        'Http4xx',
        'Http5xx',
        'CpuTime',
        'MemoryWorkingSet',
        'AverageResponseTime',
      ],
    }
  }

  private sortMetricTypesByServicePriority(
    metricTypes: string[],
    serviceType: string | null,
  ): string[] {
    if (!serviceType) {
      return metricTypes.sort((a, b) => a.localeCompare(b))
    }
    const priorities = this.getServicePriorityMap()[serviceType] || []
    if (!priorities.length) {
      return metricTypes.sort((a, b) => a.localeCompare(b))
    }
    const priorityIndex = new Map<string, number>()
    priorities.forEach((value, index) => {
      priorityIndex.set(value.toLowerCase(), index)
    })

    return metricTypes.sort((a, b) => {
      const aKey = a.toLowerCase()
      const bKey = b.toLowerCase()
      const aIdx = priorityIndex.has(aKey)
        ? (priorityIndex.get(aKey) as number)
        : Number.MAX_SAFE_INTEGER
      const bIdx = priorityIndex.has(bKey)
        ? (priorityIndex.get(bKey) as number)
        : Number.MAX_SAFE_INTEGER
      if (aIdx !== bIdx) {
        return aIdx - bIdx
      }
      return a.localeCompare(b)
    })
  }

  private async getClickhouseServiceTypeByCloudId(
    table: string,
    escapedCloudId: string,
    start: string,
    end: string,
  ): Promise<string | null> {
    const query = `
      SELECT serviceType
      FROM ${table}
      WHERE cloudId = '${escapedCloudId}'
        AND date >= toDateTime('${start}')
        AND date <= toDateTime('${end}')
      GROUP BY serviceType
      ORDER BY max(date) DESC
      LIMIT 1
    `
    const querySettings = { max_execution_time: 60 }
    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      querySettings,
    )) as Array<{ serviceType: string }>
    return rows.length ? String(rows[0].serviceType) : null
  }

  async getClickhouseMetricsMultiGranularity(
    orgId: number,
    dto: FindManyClickhouseMetricsMultiDto,
  ): Promise<ClickhouseMetricsMultiGranularityEntity> {
    const cloudId = await this.resolveClickhouseCloudId(orgId, dto.cloudId)
    const metricTypes =
      dto.metricTypes?.map((type) => type.trim()).filter(Boolean) || []
    if (!metricTypes.length) {
      throw new BadRequestException('metricTypes is required')
    }

    const tableName = this.getClickhouseMetricsTableName(orgId)
    const table = this.getClickhouseMetricsTable(orgId)
    const exists = await this.clickhouseTableExists('analytics', tableName)
    if (!exists) {
      return { cloudId, metrics: [] }
    }

    const { startTime, endTime } = this.resolveMetricsTimeRangeWithDefaultDays(
      dto,
      90,
    )
    const start = startTime.format(DATE_FORMAT.FULL_PG)
    const end = endTime.format(DATE_FORMAT.FULL_PG)
    const escapedCloudId = this.escapeClickhouseLiteral(cloudId)

    const typeList = metricTypes
      .map((value) => `'${this.escapeClickhouseLiteral(value)}'`)
      .join(',')

    const granularities = [
      RecommendationChartGranularityEnum.HOURLY,
      RecommendationChartGranularityEnum.DAILY,
      RecommendationChartGranularityEnum.WEEKLY,
    ]

    const metricsMap = new Map<string, ClickhouseMetricSeriesWithGranularityEntity>()

    for (const granularity of granularities) {
      const { bucketExpr, limit } = this.getClickhouseBucket(granularity)
      const query = `
        SELECT
          metricType,
          ${bucketExpr} AS period,
          avg(avgValue) AS avgValue,
          sum(totalValue) AS totalValue,
          min(minValue) AS minValue,
          max(maxValue) AS maxValue,
          any(unit) AS unit
        FROM ${table}
        WHERE cloudId = '${escapedCloudId}'
          AND metricType IN (${typeList})
          AND date >= toDateTime('${start}')
          AND date <= toDateTime('${end}')
        GROUP BY metricType, period
        ORDER BY metricType, period DESC
        LIMIT ${limit * metricTypes.length}
      `
      const querySettings = { max_execution_time: 60 }
      const rows = (await this.clickhouseService.query(
        query,
        undefined,
        querySettings,
      )) as Array<{
        metricType: string
        period: string
        avgValue: number
        totalValue: number
        minValue: number
        maxValue: number
        unit: string
      }>

      const seriesMap = new Map<string, ClickhouseMetricGranularitySeriesEntity>()
      for (const row of rows) {
        const metricType = String(row.metricType)
        const seriesKey = `${metricType}:${granularity}`
        if (!seriesMap.has(seriesKey)) {
          seriesMap.set(seriesKey, {
            granularity,
            data: [],
          })
        }
        const { valueColumn } = this.pickClickhouseValueColumn(metricType)
        const series = seriesMap.get(seriesKey) as ClickhouseMetricGranularitySeriesEntity
        series.data.push({
          date: moment.utc(row.period).toDate(),
          requested: 0,
          used:
            row[valueColumn] !== null && row[valueColumn] !== undefined
              ? Number(row[valueColumn])
              : 0,
        })

        if (!metricsMap.has(metricType)) {
          const { statistic } = this.pickClickhouseValueColumn(metricType)
          metricsMap.set(metricType, {
            metricType,
            unit: row.unit || '',
            statistic,
            series: [],
          })
        }
      }

      for (const [key, series] of seriesMap.entries()) {
        const metricType = key.split(':')[0]
        const target = metricsMap.get(metricType)
        if (!target) continue
        target.series.push({
          ...series,
          data: series.data.sort((a, b) => a.date.getTime() - b.date.getTime()),
        })
      }
    }

    return {
      cloudId,
      metrics: Array.from(metricsMap.values()),
    }
  }

  async getThresholdMetrics(
    orgId: number,
    dto: FindManyThresholdMetricsDto,
  ): Promise<PerformanceMetricsEntity> {
    if (!dto.resourceId && !dto.resourceCloudId) {
      throw new BadRequestException('resourceId or resourceCloudId is required')
    }

    if (dto.resourceCloudId) {
      return this.getThresholdMetricsFromClickhouse(orgId, dto)
    }

    if (!dto.type) {
      throw new BadRequestException('Type is required')
    }

    if (dto.forecastDays > DEFAULT_NUMBER_FORECAST_POINTS_DAILY) {
      this.logger.error(
        `Forecast days should be less than ${DEFAULT_NUMBER_FORECAST_POINTS_DAILY}`,
      )
      throw new BadRequestException(
        `Forecast days should be less than ${DEFAULT_NUMBER_FORECAST_POINTS_DAILY}`,
      )
    }

    if (dto.take > DEFAULT_NUMBER_THRESHOLD_POINTS_DAILY) {
      this.logger.error(
        `Take should be less than ${DEFAULT_NUMBER_THRESHOLD_POINTS_DAILY}`,
      )
      throw new BadRequestException(
        `Take should be less than ${DEFAULT_NUMBER_THRESHOLD_POINTS_DAILY}`,
      )
    }

    if (dto.startTime > dto.endTime) {
      this.logger.error('Start time should be less than end time')
      throw new BadRequestException('Start time should be less than end time')
    }

    const timeDifference = moment
      .utc(dto.endTime)
      .diff(moment.utc(dto.startTime), 'days')
    if (timeDifference > DEFAULT_NUMBER_THRESHOLD_POINTS_DAILY) {
      this.logger.error('Time range exceeds the allowed threshold')
      throw new BadRequestException('Time range exceeds the allowed threshold')
    }

    // Temporarily commenting this out for testing purposes
    // const cacheKeyPattern = RedisCacheUtils.buildKey(
    //   dto.resourceId,
    //   dto.type.toLowerCase(),
    //   orgId,
    //   '*',
    // )

    // try {
    //   const cachedValue = await this.redisCacheService.get(cacheKeyPattern)
    //   const parseCachedValue = cachedValue.map((item) => ({
    //     ...item,
    //     date: moment(item.date).toDate(),
    //   }))
    //   if (cachedValue) {
    //     return {
    //       unit: ResourceMetricsService.getUnit(cachedValue),
    //       statistic: '',
    //       data: parseCachedValue,
    //     }
    //   }
    // } catch (e) {
    //   this.logger.warn(`Failed to get cached of ${cacheKeyPattern}, err ${e}`)
    // }

    const resourceData = await this.prisma.resourceData.findFirst({
      where: {
        id: dto.resourceId,
        jobInfo: {
          integration: {
            orgId,
            ...VALID_INTEGRATION_WHERE,
          },
        },
      },
      select: {
        id: true,
        cloudId: true,
      },
    })

    if (!resourceData) {
      this.logger.error('Resource not found')
      throw new BadRequestException('Resource not found')
    }

    const thresholdResourceId = await this.prisma.thresholdResource.findFirst({
      where: {
        type: dto.type,
      },
      select: {
        id: true,
      },
    })

    let data = [],
      metricFromDb = [],
      metricFromBigQuery = []
    const findManyArgs: Prisma.ThresholdObservationFindManyArgs = {
      where: {
        thresholdResourceId: thresholdResourceId.id,
        resourceDataId: dto.resourceId,
        AND: [
          {
            datetime: {
              gte: dto.startTime,
            },
          },
          {
            datetime: {
              lte: dto.endTime,
            },
          },
        ],
      },
      orderBy: {
        datetime: 'desc',
      },
    }

    const dbRes = await this.prisma.thresholdObservation.findMany({
      ...(findManyArgs as Prisma.ThresholdObservationFindManyArgs),
      take: dto.take || DEFAULT_NUMBER_THRESHOLD_POINTS_DAILY,
    })

    metricFromDb = dbRes.map((item) => {
      const { datetime, value } = item
      return {
        date: new Date(datetime),
        used: value,
      }
    })

    try {
      const bigQueryRes = await this.bigQueryService.getMetrics(
        resourceData.cloudId,
        dto.type,
        dbRes[0]?.datetime?.toISOString(),
        dto.forecastDays,
      )

      // I'm not sure if the data returned from big-query is parallel, so I don't use revert, I use sort the result by forecast_timestamp
      bigQueryRes.sort((a, b) => {
        return (
          new Date(a.forecast_timestamp.value).getTime() -
          new Date(b.forecast_timestamp.value).getTime()
        )
      })

      // convert the result to the forecast data
      metricFromBigQuery = bigQueryRes.map((row) => {
        const { forecast_timestamp, forecast_value } = row
        return {
          date: new Date(forecast_timestamp.value),
          forecast: forecast_value,
        }
      })
    } catch (error) {
      this.logger.error(
        `Error when get metrics from BigQuery for resource ${resourceData.id}: ${error}`,
      )
    }

    // I'm not sure if the data after merge two array is parallel, so I don't use revert, I use sort the result by forecast_timestamp
    data = [...metricFromDb, ...metricFromBigQuery].sort((a, b) => {
      return new Date(a.date).getTime() - new Date(b.date).getTime()
    })

    // Temporarily commenting this out for testing purposes
    // for sure this cache will always be set to reduce the number of requests to BigQuery
    // try {
    //   await this.redisCacheService.set(cacheKeyPattern, data, {
    //     ttl: DURATION._1_DAY_S,
    //   })
    // } catch (e) {
    //   this.logger.warn(`Failed to set cached of ${cacheKeyPattern}, err ${e}`)
    // }

    return {
      unit: ResourceMetricsService.getUnit(data),
      statistic: '',
      data,
    }
  }

  private async getThresholdMetricsFromClickhouse(
    orgId: number,
    dto: FindManyThresholdMetricsDto,
  ): Promise<PerformanceMetricsEntity> {
    if (dto.take > DEFAULT_NUMBER_THRESHOLD_POINTS_DAILY) {
      this.logger.error(
        `Take should be less than ${DEFAULT_NUMBER_THRESHOLD_POINTS_DAILY}`,
      )
      throw new BadRequestException(
        `Take should be less than ${DEFAULT_NUMBER_THRESHOLD_POINTS_DAILY}`,
      )
    }

    const resourceCloudId = dto.resourceCloudId?.trim()
    if (!resourceCloudId) {
      throw new BadRequestException('resourceCloudId is required')
    }

    const provider = await this.resolveProviderFromCloudId(orgId, resourceCloudId)
    const { table, dateColumn, typeColumn } =
      await this.resolveClickhouseMetricsTable(orgId, provider)
    if (!table) {
      return {
        unit: '',
        statistic: '',
        data: [],
      }
    }

    const escapedCloudId = this.escapeClickhouseLiteral(resourceCloudId)
    const escapedType = dto.type
      ? this.escapeClickhouseLiteral(dto.type)
      : null
    const limit = dto.take || DEFAULT_NUMBER_THRESHOLD_POINTS_DAILY
    const typeFilter = escapedType
      ? `AND ${typeColumn} = '${escapedType}'`
      : ''

    const query = `
      SELECT ${dateColumn} AS date, avgValue AS used, unit
      FROM ${table}
      WHERE cloudId = '${escapedCloudId}'
        ${typeFilter}
        AND ${dateColumn} >= now() - INTERVAL 90 DAY
      ORDER BY ${dateColumn} ASC
      LIMIT ${limit}
    `
    const querySettings = { max_execution_time: 60 }
    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      querySettings,
    )) as Array<{ date: string; used: number; unit: string }>

    const data = rows.map((row) => ({
      date: new Date(row.date),
      used: row.used,
    }))

    return {
      unit: rows.length ? rows[0].unit || '' : '',
      statistic: '',
      data,
    }
  }

  async getTotalMetricsOfMultipleResources(
    orgId: number,
    dto: FindManyPerformanceMetricsMultipleDto,
  ): Promise<number> {
    const { cloudIds } = dto
    if (!cloudIds || cloudIds.length === 0) {
      this.logger.error('Resource cloud ids are empty')
      return 0
    }
    let data: any
    const aggregateArgs:
      | Prisma.ResourceMetricsHourlyAggregateArgs
      | Prisma.ResourceMetricsDailyAggregateArgs
      | Prisma.ResourceMetricsWeeklyAggregateArgs = {
      where: {
        type: dto.type,
        cloudId: {
          in: cloudIds,
        },
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            isDeleted: false,
          },
        },
        AND: [
          {
            datetime: {
              gte: dto.startTime,
            },
          },
          {
            datetime: {
              lte: dto.endTime,
            },
          },
        ],
        isDeleted: false,
      },
      _sum: {
        avgValue: true,
      },
    }
    switch (dto.granularity.toLowerCase()) {
      case RecommendationChartGranularityEnum.HOURLY: {
        data = await this.prisma.resourceMetricsHourly.aggregate({
          ...(aggregateArgs as Prisma.ResourceMetricsHourlyAggregateArgs),
          take: DEFAULT_NUMBER_POINTS_HOURLY,
        })
        break
      }
      case RecommendationChartGranularityEnum.DAILY: {
        data = await this.prisma.resourceMetricsDaily.aggregate({
          ...(aggregateArgs as Prisma.ResourceMetricsDailyAggregateArgs),
          take: DEFAULT_NUMBER_POINTS_DAILY,
        })
        break
      }
      case RecommendationChartGranularityEnum.WEEKLY: {
        data = await this.prisma.resourceMetricsWeekly.aggregate({
          ...(aggregateArgs as Prisma.ResourceMetricsWeeklyAggregateArgs),
          take: DEFAULT_NUMBER_POINTS_WEEKLY,
        })
        break
      }
      case RecommendationChartGranularityEnum.MONTHLY: {
        data = await this.prisma.resourceMetricsMonthly.aggregate({
          ...(aggregateArgs as Prisma.ResourceMetricsMonthlyAggregateArgs),
          take: DEFAULT_NUMBER_POINTS_MONTHLY,
        })
        break
      }
      default: {
        throw new BadRequestException(
          `Granularity ${dto.granularity} is not supported`,
        )
      }
    }

    return data._sum?.avgValue || 0
  }

  // FIXME: validate the options
  protected *generateLoop(options?: SyncPerformanceMetricsOptionsDto) {
    if (!options) {
      yield true
      return
    }

    let { start, end, granularity, daysDelta } = options

    if (!start || !end) {
      const now = moment().utc()
      const calculatedStart = daysDelta
        ? now.clone().subtract(daysDelta, 'days')
        : now.clone().subtract(DEFAULT_METRICS_TIME_RANGE_MINUTES, 'minutes')

      yield {
        start: calculatedStart,
        end: now,
      }
      return
    }

    const rangeStart = moment.utc(start)
    const rangeEnd = moment.utc(end)

    const unit: moment.unitOfTime.DurationConstructor =
      granularity === 'daily' ? 'day' : 'month'

    let current = rangeStart.clone()

    while (current.isBefore(rangeEnd)) {
      const next = current.clone().add(1, unit)
      yield {
        start: current.clone(),
        end: next.isAfter(rangeEnd) ? rangeEnd.clone() : next,
      }
      current = next
    }
  }

  private aggregateHourlyDataToDaily(
    dataHourly: ResourceMetricsHourly[],
  ): ResourceMetricsDataCreateInterface[] {
    const res: {
      [key: string]: ResourceMetricsDataCreateInterface
    } = {}

    // Counter to track total count of cloudId-type -> To calculate AVG
    const counter: {
      [key: string]: number
    } = {}

    for (const i of dataHourly) {
      const datetimeUTC = moment.utc(i.datetime).startOf('day')
      const key = `${datetimeUTC.format(DATE_FORMAT.DATE)}-${i.cloudId}-${
        i.type
      }-${i.jobInfoId}`
      if (!(key in res)) {
        res[key] = {
          ...i,
          type: i.type as PerformanceMetricsTypeEnum,
          datetime: datetimeUTC.toDate(),
        }
        counter[key] = 1
      } else {
        if (i.maxValue) {
          res[key].maxValue = Math.max(res[key].maxValue, i.maxValue)
        }

        if (i.minValue) {
          res[key].minValue = Math.min(res[key].minValue, i.minValue)
        }

        if (i.avgValue) {
          // Revert to total avg Value -> add new avg value -> calculate avg with the new total
          res[key].avgValue =
            (res[key].avgValue * counter[key] + i.avgValue) / (counter[key] + 1)
        }

        if (i.totalValue) {
          res[key].totalValue += i.totalValue
        }

        counter[key] += 1
      }
    }
    return Object.values(res)
  }

  /**
   *
   * Description: query all records which date is today
   * @private
   * @param jobInfoId
   */
  private async getDbToday(jobInfoId: number) {
    return await this.prisma.resourceMetricsDaily.findMany({
      where: {
        jobInfoId,
        datetime: {
          gte: moment().utc().startOf('day').toDate(),
          lte: moment().utc().endOf('day').toDate(),
        },
      },
    })
  }

  private transformToDisplayMetricsData(
    columnName: string,
    data: ResourceMetricsHourly[],
  ): Array<{
    date: Date
    requested: number
    used: number
  }> {
    this.logger.debug(`🐞 typeUsed: ${columnName}`)

    return data.reverse().map((metric) => ({
      date: metric.datetime,
      requested: 0,
      used: metric[columnName],
    }))
  }

  private aggregateHourlyDataToWeekly(
    dataHourly: ResourceMetricsHourly[],
  ): ResourceMetricsDataCreateInterface[] {
    // TODO: check
    const res: {
      [key: string]: ResourceMetricsDataCreateInterface
    } = {}

    // Counter to track total count of cloudId-type -> To calculate AVG
    const counter: {
      [key: string]: number
    } = {}

    for (const i of dataHourly) {
      const date = moment(i.datetime).weekday(1)
      const datetimeUTC = moment.utc(date.startOf('day').toDate())
      const key = `${datetimeUTC.format(DATE_FORMAT.DATE)}-${i.cloudId}-${
        i.type
      }-${i.jobInfoId}`
      if (!(key in res)) {
        res[key] = {
          ...i,
          type: i.type as PerformanceMetricsTypeEnum,
          datetime: datetimeUTC.toDate(),
        }
        counter[key] = 1
      } else {
        if (i.maxValue) {
          res[key].maxValue = Math.max(res[key].maxValue, i.maxValue)
        }

        if (i.minValue) {
          res[key].minValue = Math.min(res[key].minValue, i.minValue)
        }

        if (i.avgValue) {
          // Revert to total avg Value -> add new avg value -> calculate avg with the new total
          res[key].avgValue =
            (res[key].avgValue * counter[key] + i.avgValue) / (counter[key] + 1)
        }

        if (i.totalValue) {
          res[key].totalValue += i.totalValue
        }

        counter[key] += 1
      }
    }
    return Object.values(res)
  }

  private aggregateHourlyDataToMonthly(
    dataHourly: ResourceMetricsHourly[],
  ): ResourceMetricsDataCreateInterface[] {
    // TODO: check
    const res: {
      [key: string]: ResourceMetricsDataCreateInterface
    } = {}

    // Counter to track total count of cloudId-type -> To calculate AVG
    const counter: {
      [key: string]: number
    } = {}

    for (const i of dataHourly) {
      const date = moment(i.datetime).startOf('month')
      const datetimeUTC = moment.utc(date.startOf('day').toDate())
      const key = `${datetimeUTC.format(DATE_FORMAT.YM)}-${i.cloudId}-${
        i.type
      }-${i.jobInfoId}`
      if (!(key in res)) {
        res[key] = {
          ...i,
          type: i.type as PerformanceMetricsTypeEnum,
          datetime: datetimeUTC.toDate(),
        }
        counter[key] = 1
      } else {
        if (i.maxValue) {
          res[key].maxValue = Math.max(res[key].maxValue, i.maxValue)
        }

        if (i.minValue) {
          res[key].minValue = Math.min(res[key].minValue, i.minValue)
        }

        if (i.avgValue) {
          // Revert to total avg Value -> add new avg value -> calculate avg with the new total
          res[key].avgValue =
            (res[key].avgValue * counter[key] + i.avgValue) / (counter[key] + 1)
        }

        if (i.totalValue) {
          res[key].totalValue += i.totalValue
        }

        counter[key] += 1
      }
    }
    return Object.values(res)
  }

  private async getDbDataHourly(jobInfoId: number) {
    /**
     *  Get the latest time from raw: YYYY-MM-dd HH:mm:ss
     *  -> Find all record within YYYY-MM-dd
     */
    return await this.prisma.resourceMetricsHourly.findMany({
      where: {
        jobInfoId,
        isDeleted: false,
      },
      orderBy: {
        datetime: 'desc',
      },
    })
  }

  private async deleteDaily(jobInfoId: number, firstDay: Date, lastDay: Date) {
    await this.prisma.resourceMetricsDaily.deleteMany({
      where: {
        jobInfoId,
        datetime: {
          gte: firstDay,
          lte: lastDay,
        },
      },
    })
  }

  private async deleteOldRecord(jobInfoId: number, fromDate: Date) {
    await this.prisma.resourceMetricsHourly.deleteMany({
      where: {
        jobInfoId,
        datetime: {
          lt: fromDate,
        },
      },
    })
  }

  /**
   * It returns a list of resource metrics daily records for a given job info id
   * @param {number} jobInfoId - The id of the jobInfo object that you want to get the data for.
   * @returns An array of ResourceMetricsDaily objects
   */
  private async getDbDataDaily(jobInfoId: number) {
    return await this.prisma.resourceMetricsDaily.findMany({
      where: {
        jobInfoId,
        isDeleted: false,
      },
      orderBy: {
        datetime: 'desc',
      },
    })
  }

  private async getDbDataWeekly(jobInfoId: number) {
    return await this.prisma.resourceMetricsWeekly.findMany({
      where: {
        jobInfoId,
        isDeleted: false,
      },
      orderBy: {
        datetime: 'desc',
      },
    })
  }

  private async deleteWeekly(
    jobInfoId: number,
    firstWeek: Date,
    lastWeek: Date,
  ) {
    await this.prisma.resourceMetricsWeekly.deleteMany({
      where: {
        jobInfoId,
        datetime: {
          gte: firstWeek,
          lte: lastWeek,
        },
      },
    })
  }

  private async getDbDataMonthly(jobInfoId: number) {
    return await this.prisma.resourceMetricsMonthly.findMany({
      where: {
        jobInfoId,
        isDeleted: false,
      },
      orderBy: {
        datetime: 'desc',
      },
    })
  }

  private async deleteMonthly(
    jobInfoId: number,
    firstMonth: Date,
    lastMonth: Date,
  ) {
    await this.prisma.resourceMetricsMonthly.deleteMany({
      where: {
        jobInfoId,
        datetime: {
          gte: firstMonth,
          lte: lastMonth,
        },
      },
    })
  }
}
