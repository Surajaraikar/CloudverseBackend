import { ContainerType } from '@common/enums/container.enum'
import pLimit from 'p-limit'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { DISCOVERY_JOB_TIMEOUT_MINUTES } from '@common/constants/job-timeout.constant'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import {
  CACHE_ASSET_TREND_CHART,
  CACHE_KEY_ASSET_MAPPING_REGION,
  CACHE_KEY_ASSET_OVERVIEW_PIE_CHART,
  CACHE_PERSPECTIVE_ANOMALLY_ASSET_LIST,
  CACHE_TAGS_AWS,
  CACHE_KEY_RESOURCE_DATA,
} from '@common/constants/redis-cache-key.constants'
import { AssetOverview } from '@common/dtos/asset-overview.output'
import { AssetTrendChart } from '@common/dtos/asset-trend-chart.output'
import { InstanceRegionMappingOutput } from '@common/dtos/instance-region-mapping.output'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'
import { ModelNameEnum } from '@common/enums/model-name.enum'
import { PolicyJobStatus } from '@common/enums/policy-job-status.enum'
import { ResourceCategoryTypesEnum } from '@common/enums/resource-category-types.enum'
import { ResourceCategoryEnum } from '@common/enums/resource-category.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { TrendChartTypeEnum } from '@common/enums/trend-chart.enum'
import { AssetTrendChartDataInterface } from '@common/interfaces/asset-trend-chart.interface'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataTransformedInterface } from '@common/interfaces/resource-data-transformed.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { TaggingOutputInterface } from '@common/interfaces/tagging-output.interface'
import { TagInterface } from '@common/interfaces/tag.interface'
import DashboardAssetTransform from '@common/transforms/dashboard-asset.transform'
import DashboardTopAssetSpendTransform from '@common/transforms/dashboard-top-asset-spend.transform'
import DashboardTopAssetTransform from '@common/transforms/dashboard-top-asset.transform'
import TagMappingTransform from '@common/transforms/tag-mapping.transform'
import TagTransform from '@common/transforms/tag.transform'
import { regionMappings } from '@common/constants/data-region-mapping-seed.constant'
import { UTILIZATION_CHART_MAP } from '@common/constants/utilization-chart-map.constant'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import {
  DashboardAssetType,
  DashboardTopAssetType,
} from '@common/types/dashboard-asset'

import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { StatisticalTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/statistical-type.enum'
import { TagType } from '@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
import { FindFirstResourceDataArgs } from '@generated/prisma-nestjs-graphql/resource-data/find-first-resource-data.args'
import { TagMapping } from '@generated/prisma-nestjs-graphql/tag-mapping/tag-mapping.model'
import { DashboardAssetCountTrendEntity } from '@modules/cloud-resources/entities/dashboard-asset-count-trend.entity'
import { DashboardTopSpendAsset } from '@modules/cloud-resources/entities/dashboard-top-spend-asset.entity'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  Integration,
  JobInfo,
  PerformanceMetricsTypeEnum,
  PerspectiveType,
  Prisma,
  ResourceData,
} from '@prisma/client'
import { Prisma as K8sPrisma } from '../../../prisma/generated/k8s-client'
import DateUtil from '@utils/date.util'
import _ from 'lodash'
import moment from 'moment'
import { DeepDiff } from 'deep-diff'
import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { AssetForProductEntity } from '@modules/cloud-resources/entities/asset-for-product.entity'
import { NewlyAddedAssetsDto } from './dto/get-newly-added-assets.dto'
import { NewlyAddedAssetsReportDto } from '@modules/cloud-resources/dto/newly-added-assets-report.dto'

import {
  ArrayUtils,
  CloudTagUtils,
  PlatformIAMUtils,
  PrismaUtils,
  RedisCacheUtils,
  TimerUtils,
} from '../../utils'
import AssetDetailUtils from '../../utils/asset-detail.utils'
import { DataMappingService } from '../data-mapping/data-mapping.service'
import { HelperService } from '../helper/helper.service'
import {
  ServiceStatusInterface,
  SyncResultsType,
} from '../integrations/dto/sync-response.dto'
import { JobInfoService } from '../job-info/job-info.service'
import { PrismaService } from '../prisma/prisma.service'
import { K8sPrismaService } from '../prisma/k8s.prisma.service'
import { RegionMappingService } from '../region-mapping/region-mapping.service'
import { TagMappingService } from '../tag-mapping/tag-mapping.service'
import { TagService } from '../tag/tag.service'
import { AssetStatsDto } from './dto/asset-stats.dto'
import { FindManyCloudResourcesDto } from './dto/find-many-cloud-resources.dto'
import {
  GetAssetForProductDto,
  PerspectiveInputType,
} from './dto/get-asset-for-product.dto'
import { GetAttachedCloudResourceDetailDto } from './dto/get-attached-cloud-resource-detail.dto'
import { GetCloudResourceDetailDto } from './dto/get-cloud-resource-detail.dto'
import {
  AssetMap,
  AssetResult,
  AssetStatsOutput,
} from './entities/asset-stats.entity'
import { AssetTrendChartQueryDto } from './dto/trend-chart.dto'
import {
  AssetDetailEntity,
  AttachedSpotInstanceBlockDeviceEntity,
  AttachHostPropertyEntity,
  AttachNetworkInterfaceEntity,
  AttachNetworkInterfacePrivateIpAddressEntity,
  AttachSecurityGroupPermissionsEntity,
  CeImageDetailEntity,
  DiskDetailEntity,
  ElasticIpDetailEntity,
  SubnetDetailEntity,
} from './entities/cloud-resource-detail.entity'
import {
  AssetDashboardCard,
  assetDashboardStatus,
} from './entities/dashboard-asset-card.entity'
import { PaginatedAssetForProduct } from './entities/paginated-asset-for-product.entity'
import { CloudverseTagKeyEnum } from '@common/enums/cloudverse-tag-key.enum'
import { PaginatedCloudResource } from './entities/paginated-cloud-resource.entity'
import { PaginatedCloudResourceClickhouse } from './entities/paginated-cloud-resource-clickhouse.entity'
import { ResourceRouting } from './factories/resource-routing.factory'
import { OBSERVE_RESOURCE_TYPES } from './state-observations/constants/observe-resource-types.constant'
import { StateObservationService } from './state-observations/state-observations.service'
import { UntaggedAssetOverview } from '@common/dtos/untagged-asset-overview.output'
import { NonProductionAssetOverview } from '@common/dtos/non-production-asset-overview.output'
import { OrganizationTagConditionNameEnum } from '@common/enums/organization-tag-condition-name.enum'
import { DateRange } from '@common/entities/date-range.entity'
import { NewlyAddedAssetsSummary } from '@modules/cloud-resources/entities/newly-added-assets-summary.entity'
import { AWS_LOADBALANCER } from '@common/enums/aws-loadbalancer-enum'
import {
  FindManyPerspectiveAnomalyCloudResourcesDto,
  FindManyTenantAnomalyCloudResourcesDto,
} from './dto/find-many-anomaly-cloud-resources.dto'
import { PaginatedAssetDetailsForAnomaly } from './entities/asset-for-anomaly.entity'
import { ResourceDataModel } from './entities/resource-data.entity'
import {
  ClickhouseJobInfoEntity,
  ClickhouseRegionEntity,
  ResourceDataClickhouseModel,
} from './entities/resource-data-clickhouse.entity'
import { ProductReportGroupBy } from '@modules/product-mapping/dto/product-report.dto'
import { ResourceCategoryNameEnum } from '@common/enums/resource-category-name.enum'
import { CostDailyService } from '@modules/cloud-cost/cost-daily/cost-daily.service'
import { ResourceDrilldownTypeEnum } from '@common/constants/resource-drilldown-seed.constant'
import { SnapshotTagMappingService } from '@modules/snapshot-resource/snapshot-tag-mapping.service'
import { AssetDashboardCountQuery } from '@common/types/asset-dashboard-count-query'
import { AssetTaggingHelper } from '@common/helpers/asset-tagging.helper'
import { ClickHouseService } from '@modules/clickhouse/clickhouse.service'
import { DATE_FORMAT, DURATION } from '@common/constants/time.constant'
import { AssetFinancialAttribule } from '@common/types/asset-financial-attribute'
import { AssetUsageUnit } from '@common/enums/asset.enum'
import { ScopeOperatorEnum } from '@common/enums/scope-operator.enum'
import { UNTAGGED_VALUE } from '@common/constants/resource-data.constant'
import { ScopeFilterType } from '@common/types/scope-filter'
import { ExportService } from '@modules/export/export.service'
import { ExportCsvParams } from '@modules/export/type/export.type'
import { DownloadExportCsvEntity } from '@common/entities/download-export-csv.entity'
import { ExportCsvAssetsDto } from './dto/export-csv-assets.dto'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import {
  CostAllocationTagStatus,
  CostAllocationTagType,
  CostExplorerClient,
  GetTagsCommand,
  ListCostAllocationTagsCommand,
} from '@aws-sdk/client-cost-explorer'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { CostSumModel } from '@modules/cloud-cost/base/dto/cost-sum.model'
import MaterialziedViewUtils from '@utils/materialized-view.utils'
import { TABLE_MV_COST_BY_REGION } from '@common/constants/materialized-view.contants'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import { PaginationConstant } from '../../common/constants/pagination.constant'
import { AnomalyResourceData } from './entities/anomaly-resource-data.entity'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import IntegrationUtils from '@utils/integration.utils'
import { Cacheable } from '../../common/decorators/cacheable.decorator'
import { extractVariant } from '../../common/transforms/asset-details/instance-detail.transform'

@Injectable()
export class CloudResourcesService {
  private logger = new Logger(CloudResourcesService.name)
  private clickhouseTableExistsCache = new Map<string, boolean>()
  private regionMappingIndexCache?: Map<
    string,
    Map<string, { region: string; city: string; country: string }>
  >
  private readonly resourceDataStateSet = new Set(
    Object.values(ResourceDataState).map((value) => String(value)),
  )

  constructor(
    private readonly helperService: HelperService,
    private jobInfoService: JobInfoService,
    private readonly resourceRouting: ResourceRouting,
    public readonly prisma: PrismaService,
    private readonly clickhouseService: ClickHouseService,
    private readonly k8sPrisma: K8sPrismaService,
    private readonly regionMappingService: RegionMappingService,
    private dataMappingService: DataMappingService,
    private readonly tagService: TagService,
    private readonly tagMappingService: TagMappingService,
    private readonly redisCacheService: RedisCacheService,
    private readonly stateObservationService: StateObservationService,
    private readonly costDailyService: CostDailyService,
    private readonly snapshotTagMappingService: SnapshotTagMappingService,
    private readonly exportService: ExportService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
  ) {}

  private getClickhouseTable(orgId: number, suffix: string): string {
    const normalizedOrgId = Number(orgId)
    if (!Number.isFinite(normalizedOrgId)) {
      throw new BadRequestException('Invalid orgId for ClickHouse query')
    }
    return `analytics.${normalizedOrgId}_${suffix}`
  }

  private getClickhouseTableName(orgId: number, suffix: string): string {
    const normalizedOrgId = Number(orgId)
    if (!Number.isFinite(normalizedOrgId)) {
      throw new BadRequestException('Invalid orgId for ClickHouse query')
    }
    return `${normalizedOrgId}_${suffix}`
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

  private async resolveCloudIdFromName(
    orgId: number,
    cloudName: string,
  ): Promise<string | null> {
    const name = cloudName?.trim()
    if (!name) {
      return null
    }
    const inventoryName = this.getClickhouseTableName(orgId, 'inventory')
    const inventoryExists = await this.clickhouseTableExists(
      'analytics',
      inventoryName,
    )
    if (!inventoryExists) {
      return null
    }
    const inventoryTable = `analytics.${inventoryName}`
    const nameExpr = `
      coalesce(
        nullIf(JSONExtractString(inv.metadata, 'ResourceName'), ''),
        nullIf(JSONExtractString(inv.metadata, 'DBInstanceIdentifier'), ''),
        nullIf(JSONExtractString(inv.metadata, 'FunctionName'), ''),
        nullIf(JSONExtractString(inv.metadata, 'TableName'), ''),
        nullIf(
          arrayElement(
            splitByString('/', inv.cloudId),
            length(splitByString('/', inv.cloudId))
          ),
          ''
        )
      )
    `

    const normalized = name.toLowerCase()
    const hasWildcard = /[%*]/.test(normalized)
    const normalizedWildcard = normalized.replace(/\*/g, '%')
    const escapedWildcard = this.escapeClickhouseLiteral(normalizedWildcard)
    const escapedExact = this.escapeClickhouseLiteral(normalized)
    const suffix = normalized.includes('/') ? normalized : `/${normalized}`
    const escapedSuffix = this.escapeClickhouseLiteral(suffix)

    const query = hasWildcard
      ? `
      SELECT cloudId
      FROM ${inventoryTable} inv
      WHERE lower(${nameExpr}) LIKE '${escapedWildcard}'
         OR lower(inv.cloudId) LIKE '${escapedWildcard}'
      ORDER BY inv.created_at DESC
      LIMIT 1
    `
      : `
      SELECT cloudId
      FROM ${inventoryTable} inv
      WHERE lower(${nameExpr}) = '${escapedExact}'
         OR lower(inv.cloudId) = '${escapedExact}'
         OR right(lower(inv.cloudId), length('${escapedSuffix}')) = '${escapedSuffix}'
      ORDER BY inv.created_at DESC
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

  private parseTagsJson(
    tagsJson: string | null | undefined,
    orgId: number,
  ): TagInterface[] {
    if (!tagsJson) {
      return []
    }
    try {
      const parsed = JSON.parse(tagsJson)
      if (Array.isArray(parsed)) {
        return parsed
          .map((item) => {
            if (!item || typeof item !== 'object') {
              return null
            }
            const record = item as Record<string, unknown>
            const key = record['key'] ?? record['Key']
            const value = record['value'] ?? record['Value']
            if (!key) {
              return null
            }
            return {
              orgId,
              key: String(key),
              value: value ? String(value) : '',
              type: TagType.USER_DEFINE,
            }
          })
          .filter(Boolean)
      }
      if (parsed && typeof parsed === 'object') {
        return Object.entries(parsed).map(([key, value]) => ({
          orgId,
          key,
          value: value ? String(value) : '',
          type: TagType.USER_DEFINE,
        }))
      }
    } catch (error) {
      this.logger.warn(`Failed to parse ClickHouse tags JSON: ${error}`)
    }
    return []
  }

  private parseMetadataJson(
    metadataJson: string | null | undefined,
  ): Record<string, unknown> {
    if (!metadataJson) {
      return {}
    }
    try {
      const parsed = JSON.parse(metadataJson)
      if (parsed && typeof parsed === 'object') {
        return parsed as Record<string, unknown>
      }
    } catch (error) {
      this.logger.warn(`Failed to parse ClickHouse metadata JSON: ${error}`)
    }
    return {}
  }

  private getMetadataPathValue(
    metadata: Record<string, unknown>,
    path: Array<string | number>,
  ): unknown {
    let current: unknown = metadata
    for (const key of path) {
      if (current && typeof current === 'object') {
        current = (current as Record<string, unknown>)[String(key)]
      } else {
        return undefined
      }
    }
    return current
  }

  private extractMetadataString(
    metadata: Record<string, unknown>,
    paths: Array<Array<string | number>>,
  ): string | undefined {
    for (const path of paths) {
      const value = this.getMetadataPathValue(metadata, path)
      if (typeof value === 'string' && value.trim()) {
        return value
      }
    }
    return undefined
  }

  private coerceDate(value: unknown): Date | undefined {
    if (!value) {
      return undefined
    }
    if (value instanceof Date) {
      return value
    }
    if (typeof value === 'string') {
      const parsed = new Date(value)
      if (!Number.isNaN(parsed.getTime())) {
        return parsed
      }
      return undefined
    }
    if (typeof value === 'number') {
      const millis = value > 1_000_000_000_000 ? value : value * 1000
      const parsed = new Date(millis)
      if (!Number.isNaN(parsed.getTime())) {
        return parsed
      }
    }
    return undefined
  }

  private extractMetadataDate(
    metadata: Record<string, unknown>,
    paths: Array<Array<string | number>>,
  ): Date | undefined {
    for (const path of paths) {
      const value = this.getMetadataPathValue(metadata, path)
      const parsed = this.coerceDate(value)
      if (parsed) {
        return parsed
      }
    }
    return undefined
  }

  private extractMachineType(
    metadata: Record<string, unknown>,
  ): string | undefined {
    return this.extractMetadataString(metadata, [
      ['InstanceType'],
      ['instanceType'],
      ['vmSize'],
      ['VMSize'],
      ['machineType'],
      ['MachineType'],
      ['machine_type'],
      ['hardwareProfile', 'vmSize'],
      ['properties', 'hardwareProfile', 'vmSize'],
      ['properties', 'machineType'],
      ['properties', 'machine_type'],
      ['sku', 'name'],
      ['Sku', 'name'],
      ['sku'],
      ['Sku'],
      ['size'],
      ['Size'],
    ])
  }

  private extractZoneId(metadata: Record<string, unknown>): string | undefined {
    const value = this.extractMetadataString(metadata, [
      ['AvailabilityZone'],
      ['availabilityZone'],
      ['zone'],
      ['Zone'],
      ['zoneId'],
      ['zone_id'],
      ['ZoneId'],
      ['properties', 'availabilityZone'],
      ['properties', 'zone'],
    ])
    if (value) {
      return value
    }
    const arrayValue =
      this.getMetadataPathValue(metadata, ['zones']) ||
      this.getMetadataPathValue(metadata, ['availabilityZones']) ||
      this.getMetadataPathValue(metadata, ['properties', 'availabilityZones'])
    if (Array.isArray(arrayValue) && arrayValue.length) {
      const first = arrayValue[0]
      if (typeof first === 'string' && first.trim()) {
        return first
      }
    }
    return undefined
  }

  private extractResourceCreatedTime(
    metadata: Record<string, unknown>,
  ): Date | undefined {
    return this.extractMetadataDate(metadata, [
      ['LaunchTime'],
      ['timeCreated'],
      ['creationTimestamp'],
      ['created_at'],
      ['CreatedTime'],
      ['createdTime'],
      ['createTime'],
      ['CreateTime'],
      ['properties', 'timeCreated'],
      ['properties', 'createdTime'],
      ['properties', 'creationTimestamp'],
    ])
  }

  private formatTagsAsStrings(tags: TagInterface[]): string[] {
    return tags.map((tag) => `${tag.key}:${tag.value}`)
  }

  private getRegionMappingIndex(): Map<
    string,
    Map<string, { region: string; city: string; country: string }>
  > {
    if (this.regionMappingIndexCache) {
      return this.regionMappingIndexCache
    }
    const index = new Map<
      string,
      Map<string, { region: string; city: string; country: string }>
    >()
    regionMappings.forEach((item) => {
      const provider = String(item.Provider || '').toUpperCase()
      if (!provider) {
        return
      }
      const regionId = this.normalizeRegionId(String(item.ID), provider)
      const providerMap = index.get(provider) ?? new Map()
      providerMap.set(regionId, {
        region: item.Region,
        city: item.City,
        country: item.Country,
      })
      index.set(provider, providerMap)
    })
    this.regionMappingIndexCache = index
    return index
  }

  private normalizeRegionId(
    regionId: string | null | undefined,
    provider?: string,
  ): string {
    const raw = String(regionId || '').trim()
    if (!raw) {
      return 'rest'
    }
    const normalized = raw.toLowerCase()
    const providerKey = (provider || '').toUpperCase()
    if (providerKey === 'AZURE') {
      return normalized.replace(/[\s-]+/g, '')
    }
    return normalized
  }

  private extractStatusValue(rawStatus: string): string {
    const trimmed = rawStatus.trim()
    if (!trimmed) {
      return ''
    }
    if (
      (trimmed.startsWith('{') && trimmed.endsWith('}')) ||
      (trimmed.startsWith('[') && trimmed.endsWith(']'))
    ) {
      try {
        const parsed = JSON.parse(trimmed)
        if (Array.isArray(parsed)) {
          const first = parsed.find((item) => item)
          if (first && typeof first === 'object') {
            const record = first as Record<string, unknown>
            const value =
              record['Name'] ??
              record['name'] ??
              record['State'] ??
              record['state'] ??
              record['Status'] ??
              record['status'] ??
              record['Code'] ??
              record['code']
            if (value !== undefined && value !== null) {
              return String(value)
            }
          }
        } else if (parsed && typeof parsed === 'object') {
          const record = parsed as Record<string, unknown>
          const value =
            record['Name'] ??
            record['name'] ??
            record['State'] ??
            record['state'] ??
            record['Status'] ??
            record['status'] ??
            record['Code'] ??
            record['code']
          if (value !== undefined && value !== null) {
            return String(value)
          }
        }
      } catch (error) {
        this.logger.warn(`Failed to parse status JSON: ${error}`)
      }
    }
    return trimmed
  }

  private normalizeResourceState(
    rawStatus: string | null | undefined,
  ): string {
    if (!rawStatus) {
      return ResourceDataState.UNKNOWN
    }
    const extracted = this.extractStatusValue(rawStatus)
    if (!extracted) {
      return ResourceDataState.UNKNOWN
    }
    const normalized = extracted
      .trim()
      .toUpperCase()
      .replace(/[\s-]+/g, '_')
    if (!normalized) {
      return ResourceDataState.UNKNOWN
    }
    if (/^\d+$/.test(normalized)) {
      switch (normalized) {
        case '0':
          return ResourceDataState.PENDING
        case '16':
          return ResourceDataState.RUNNING
        case '32':
          return ResourceDataState.PROCESSING
        case '48':
          return ResourceDataState.DELETED
        case '64':
          return ResourceDataState.STOPPING
        case '80':
          return ResourceDataState.STOPPED
        default:
          break
      }
    }
    if (this.resourceDataStateSet.has(normalized)) {
      return normalized
    }
    const map: Record<string, ResourceDataState> = {
      ACTIVE: ResourceDataState.RUNNING,
      AVAILABLE: ResourceDataState.RUNNING,
      COMPLETED: ResourceDataState.RUNNING,
      IN_USE: ResourceDataState.RUNNING,
      INUSE: ResourceDataState.RUNNING,
      STARTING: ResourceDataState.PENDING,
      CREATING: ResourceDataState.PENDING,
      PROVISIONING: ResourceDataState.PENDING,
      DEPLOYING: ResourceDataState.PENDING,
      STOPPING: ResourceDataState.STOPPING,
      STOPPED: ResourceDataState.STOPPED,
      TERMINATED: ResourceDataState.DELETED,
      TERMINATING: ResourceDataState.PROCESSING,
      SHUTTING_DOWN: ResourceDataState.PROCESSING,
      SHUTTINGDOWN: ResourceDataState.PROCESSING,
      DELETING: ResourceDataState.PROCESSING,
      FAILED: ResourceDataState.FAILED,
      ERROR: ResourceDataState.FAILED,
      SUSPENDED: ResourceDataState.SUSPENDED,
      SUSPENDING: ResourceDataState.SUSPENDING,
      ENABLED: ResourceDataState.ENABLED,
      DISABLED: ResourceDataState.DISABLED,
    }
    return map[normalized] || ResourceDataState.UNKNOWN
  }

  private mapServiceTypeToResourceType(
    serviceType?: string,
  ): ResourceTypeEnum {
    const value = (serviceType || '').toUpperCase()
    switch (value) {
      case 'VIRTUAL_MACHINE':
      case 'VM':
      case 'INSTANCE':
      case 'COMPUTE_INSTANCE':
      case 'COMPUTE':
        return ResourceTypeEnum.CE_INSTANCE
      case 'BLOCK_STORAGE':
        return ResourceTypeEnum.CE_VOLUME
      case 'SNAPSHOT':
        return ResourceTypeEnum.CE_SNAPSHOT
      case 'LOAD_BALANCER':
        return ResourceTypeEnum.CE_LOAD_BALANCER
      case 'NETWORK':
        return ResourceTypeEnum.CE_NETWORK
      case 'OBJECT_STORAGE':
        return ResourceTypeEnum.STORAGE_OBJECT
      case 'DATABASE':
        return ResourceTypeEnum.DB_RDS
      case 'NOSQL_DB':
        return ResourceTypeEnum.DB_DYNAMODB_TABLE
      case 'CONTAINER':
        return ResourceTypeEnum.CE_HOST
      case 'SERVERLESS':
        return ResourceTypeEnum.CE_APPLICATION
      default:
        return ResourceTypeEnum.OTHERS
    }
  }

  private mapServiceTypeToCategory(
    serviceType?: string,
  ): ResourceCategoryEnum {
    const value = (serviceType || '').toUpperCase()
    switch (value) {
      case 'VIRTUAL_MACHINE':
      case 'COMPUTE':
      case 'SERVERLESS':
        return ResourceCategoryEnum.COMPUTE
      case 'BLOCK_STORAGE':
      case 'OBJECT_STORAGE':
        return ResourceCategoryEnum.STORAGE
      case 'DATABASE':
      case 'NOSQL_DB':
        return ResourceCategoryEnum.DATABASE
      case 'NETWORK':
      case 'LOAD_BALANCER':
        return ResourceCategoryEnum.NETWORKING
      case 'CONTAINER':
        return ResourceCategoryEnum.CONTAINER
      default:
        return ResourceCategoryEnum.OTHERS
    }
  }

  private normalizeResourceTypeFilterValue(
    resourceType: ResourceTypeEnum | string,
  ): ResourceTypeEnum | string {
    const raw = String(resourceType || '').trim()
    if (!raw) {
      return raw
    }

    const upper = raw.toUpperCase()
    const byEnumKey = (ResourceTypeEnum as Record<string, string>)[upper]
    if (byEnumKey) {
      return byEnumKey
    }

    const byEnumValue = Object.values(ResourceTypeEnum).find(
      (value) => String(value).toUpperCase() === upper,
    )
    if (byEnumValue) {
      return byEnumValue
    }

    return raw
  }

  private mapResourceTypeFilterToServiceTypes(
    resourceType: ResourceTypeEnum | string,
  ): string[] {
    const normalizedResourceType =
      this.normalizeResourceTypeFilterValue(resourceType)

    switch (normalizedResourceType) {
      case ResourceTypeEnum.CE_INSTANCE:
        return [
          'COMPUTE',
          'VIRTUAL_MACHINE',
          'VM',
          'INSTANCE',
          'COMPUTE_INSTANCE',
        ]
      case ResourceTypeEnum.CE_HOST:
        return ['CONTAINER', 'COMPUTE', 'VIRTUAL_MACHINE', 'VM']
      case ResourceTypeEnum.CE_VOLUME:
        return ['BLOCK_STORAGE', 'VOLUME']
      case ResourceTypeEnum.CE_SNAPSHOT:
        return ['SNAPSHOT']
      case ResourceTypeEnum.CE_LOAD_BALANCER:
      case ResourceTypeEnum.CE_LOAD_BALANCER_APPLICATION:
      case ResourceTypeEnum.CE_LOAD_BALANCER_NETWORK:
      case ResourceTypeEnum.CE_LOAD_BALANCER_ELASTIC_IP:
      case ResourceTypeEnum.CE_LOAD_BALANCER_TARGET_GROUP:
        return ['LOAD_BALANCER', 'APPLICATION_GATEWAY']
      case ResourceTypeEnum.CE_NETWORK:
      case ResourceTypeEnum.CE_NETWORK_INTERFACE:
        return [
          'NETWORK',
          'VIRTUAL_NETWORK',
          'SECURITY_GROUP',
          'NAT_GATEWAY',
          'IP_ADDRESS',
          'FIREWALL',
          'DNS_ZONE',
          'FRONT_DOOR',
        ]
      case ResourceTypeEnum.CE_ELASTIC_IP:
        return ['IP_ADDRESS', 'ELASTIC_IP', 'PUBLIC_IP', 'EIP']
      case ResourceTypeEnum.CE_APPLICATION:
        return ['SERVERLESS', 'SERVERLESS_FUNCTION', 'FUNCTION']
      case ResourceTypeEnum.DB_RDS:
      case ResourceTypeEnum.DB_RDS_INSTANCE:
      case ResourceTypeEnum.DB_POSTGRESQL:
      case ResourceTypeEnum.DB_MYSQL:
      case ResourceTypeEnum.DB_MARIADB:
        return ['DATABASE', 'RELATIONAL_DB', 'RDS']
      case ResourceTypeEnum.DB_DYNAMODB_TABLE:
        return ['NOSQL_DB', 'DYNAMODB', 'NOSQL']
      case ResourceTypeEnum.OBJECT_BUCKET:
      case ResourceTypeEnum.STORAGE_OBJECT:
        return ['OBJECT_STORAGE', 'STORAGE', 'BUCKET']
      default:
        return []
    }
  }

  async syncResources(
    integration: Integration,
    resourceTypeName?: ResourceTypeEnum,
  ): Promise<any[]> {
    const { id: integrationId, provider } = integration

    this.logger.log(
      `🔄 Start syncing resources for integration ${integrationId}, provider: ${provider}, filter: ${
        resourceTypeName ?? 'ALL'
      }`,
    )

    const jobInfos = await this.jobInfoService.findAll({
      where: {
        isDeleted: { equals: false },
        integrationId: { equals: integrationId },
        resourceType: {
          is: {
            category: {
              is: {
                type: { equals: ResourceCategoryTypesEnum.CLOUD_RESOURCE },
              },
            },
            name: { equals: resourceTypeName || undefined },
          },
        },
      },
    })

    this.logger.log(
      `🧾 Found ${jobInfos.length} job(s) to process for integration ${integrationId}`,
    )

    const limit = pLimit(5)
    const arrPromises: Promise<any>[] = []

    for (const job of jobInfos) {
      const { id: jobId, updatedAt, resourceType, status } = job
      const minutesSinceUpdate = moment.utc().diff(updatedAt, 'minutes')
      const { name, label } = resourceType

      this.logger.log(
        `🔍 Job ${jobId} (${name}) - Status: ${status}, Last updated: ${minutesSinceUpdate} mins ago`,
      )

      const isTimeout =
        status === JobStatus.IN_PROGRESS &&
        minutesSinceUpdate >= DISCOVERY_JOB_TIMEOUT_MINUTES

      if (isTimeout) {
        this.logger.warn(
          `⚠️ Job ${jobId} is stuck in IN_PROGRESS for ${minutesSinceUpdate} mins. Marking as ERROR.`,
        )
        await this.prisma.jobInfo.update({
          where: { id: jobId },
          data: { status: JobStatus.ERROR },
        })
      }

      const shouldRun = status !== JobStatus.IN_PROGRESS || isTimeout
      if (!shouldRun) {
        this.logger.log(
          `⏩ Skipping Job ${jobId} (${name}) - Still in progress`,
        )
        continue
      }

      const service = this.resourceRouting.getCloudService(name)
      if (!service) {
        this.logger.warn(
          `❌ No cloud service found for resourceType: ${name}. Skipping job ${jobId}`,
        )
        continue
      }

      try {
        await this.jobInfoService.update({
          where: { id: jobId },
          data: { status: { set: JobStatus.IN_PROGRESS } },
        })
        this.logger.log(`🚀 Job ${jobId} set to IN_PROGRESS`)
      } catch (e) {
        this.logger.error(
          `❌ Failed to update job ${jobId} to IN_PROGRESS. Integration ${integrationId}, provider: ${provider}`,
        )
        continue
      }

      const jobPromise = limit(async () => {
        await TimerUtils.sleep(1000) // Soft delay
        try {
          this.logger.log(
            `🔧 Executing job ${jobId} - ResourceType: ${name}, Label: ${label}`,
          )
          return await this.resolveJob(jobId, integration, service, name, label)
        } catch (err) {
          this.logger.error(`❌ Job ${jobId} failed: ${err.message}`, err.stack)
          return null
        }
      })

      arrPromises.push(jobPromise)
    }

    this.logger.log(
      `📦 Submitting ${arrPromises.length} job(s) for execution for integration ${integrationId}`,
    )

    return arrPromises
  }

  async syncCloudResourceToDb(
    orgId: number,
    jobInfoId: number,
    integration: Integration,
    cloudResourcesData: any,
    resourceTypeName: string,
    resourceTypeLabel: string,
  ): Promise<SyncResultsType> {
    let cloudResources = cloudResourcesData?.cloudData ?? cloudResourcesData
    const regions = cloudResourcesData?.regions

    if (!cloudResources) {
      return {
        servicesDeleted: { count: 0, data: [] },
        servicesUpdated: { count: 0, data: [] },
        servicesDiscovered: { count: 0, data: [] },
      }
    }

    const IGNORE_RESOURCE = 'aws-management'

    const dbInstances = (
      await this.findAll(
        orgId,
        {
          where: {
            jobInfoId: { equals: jobInfoId },
            isDeleted: { equals: false },
            regionId: regions ? { in: regions } : undefined,
            cloudId: { not: { equals: IGNORE_RESOURCE } },
          },
        },
        undefined, // accessToken if any
        {
          id: true,
          cloudId: true,
          regionId: true,
          variant: true,
        },
      )
    ).nodes

    const dbInstanceMap = new Map(dbInstances.map((i) => [i.cloudId, i]))
    const dbInstanceCloudIds = new Set(dbInstances.map((i) => i.cloudId))

    const deletedInstancesIds = new Set<number>()
    const cloudInstanceIds = new Set<string>()

    for (const cloudResource of cloudResources) {
      cloudInstanceIds.add(cloudResource.cloudId)
      if (cloudResource.resourceState === ResourceDataState.DELETED) {
        if (cloudResource.id) deletedInstancesIds.add(cloudResource.id)
      }
    }

    for (const dbInstance of dbInstances) {
      if (!cloudInstanceIds.has(dbInstance.cloudId)) {
        deletedInstancesIds.add(dbInstance.id)
      }
    }

    const newInstances: ResourceDataCreateInterface[] = []
    const updateInstances: ResourceDataCreateInterface[] = []
    const existedIdsInUpdate = new Set<number>()
    let numberOfModifiedInstances = 0

    for (const cloudResource of cloudResources) {
      const cloudId = cloudResource.cloudId
      if (!dbInstanceCloudIds.has(cloudId)) {
        newInstances.push(cloudResource)
      } else {
        const dbInstance = dbInstanceMap.get(cloudId)
        if (!dbInstance || existedIdsInUpdate.has(dbInstance.id)) continue

        const regionMatches =
          !cloudResource.regionId ||
          !dbInstance.regionId ||
          cloudResource.regionId === dbInstance.regionId
        if (!regionMatches) continue

        const diff = DeepDiff(
          JSON.parse(JSON.stringify(dbInstance.variant)),
          JSON.parse(JSON.stringify(cloudResource.variant)),
        )

        if (diff) numberOfModifiedInstances++

        updateInstances.push({ ...cloudResource, id: dbInstance.id })
        existedIdsInUpdate.add(dbInstance.id)
      }
    }

    // Mark deleted instances
    if (deletedInstancesIds.size > 0) {
      this.prisma.resourceData
        .updateMany({
          where: { id: { in: Array.from(deletedInstancesIds) } },
          data: { isDeleted: true },
        })
        .catch((err) => this.logger.error(err))
    }

    // Update existing instances
    for (const instance of updateInstances) {
      this.update({
        where: { id: instance.id },
        data: {
          variant: instance.variant,
          name: { set: instance.name || '' },
          resourceState: {
            set:
              !instance.resourceState ||
              instance.resourceState === ResourceDataState.UNKNOWN
                ? ResourceDataState.RUNNING
                : instance.resourceState,
          },
          resourceCreatedTime: instance.resourceCreatedTime && {
            set: instance.resourceCreatedTime,
          },
          zoneId: instance.zoneId && { set: instance.zoneId },
          region: instance.regionId && {
            connect: { regionId: instance.regionId },
          },
        },
      }).catch((err) => this.logger.error(err))
    }

    // Create new instances
    let countNewInstances = 0
    try {
      const newBatch = await this.prisma.resourceData.createMany({
        data: newInstances.map((i) => ({
          id: i.id,
          name: i.name,
          provider: i.provider,
          cloudId: i.cloudId,
          variant: i.variant,
          isDeleted: i.isDeleted,
          regionId: i.regionId,
          zoneId: i.zoneId,
          resourceCreatedTime: i.resourceCreatedTime,
          resourceState:
            !i.resourceState || i.resourceState === ResourceDataState.UNKNOWN
              ? ResourceDataState.RUNNING
              : i.resourceState,
          jobInfoId: i.jobInfoId,
          resourceGroupId: i.resourceGroupId,
        })),
      })
      countNewInstances = newBatch.count

      if (OBSERVE_RESOURCE_TYPES.includes(resourceTypeName)) {
        this.syncResourceObservation(
          cloudResources,
          dbInstances,
          newInstances,
        ).catch((err) => this.logger.error(err))
      }

      //Deprecated: Sync tag with resource after sync resource
      this.syncTagWithResource(
        orgId,
        jobInfoId,
        resourceTypeName,
        integration,
        dbInstances,
        newInstances,
        updateInstances,
      ).catch((err) => this.logger.error(err))
    } catch (err) {
      this.logger.error(err)
    }

    return {
      servicesDeleted: {
        count: deletedInstancesIds.size,
        data: deletedInstancesIds.size > 0 ? [resourceTypeLabel] : [],
      },
      servicesUpdated: {
        count: numberOfModifiedInstances,
        data: numberOfModifiedInstances > 0 ? [resourceTypeLabel] : [],
      },
      servicesDiscovered: {
        count: countNewInstances,
        data: countNewInstances > 0 ? [resourceTypeLabel] : [],
      },
    }
  }

  async syncResourceObservation(
    cloudResources: ResourceDataCreateInterface[],
    dbInstances: ResourceDataModel[],
    newInstances: ResourceDataCreateInterface[],
  ) {
    // create resource observation on resource state changed
    await this.stateObservationService.createOnStateChanged(
      dbInstances,
      cloudResources,
    )

    const newResourceCloudIds = newInstances.map((i) => i.cloudId)

    const newResources = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          cloudId: { in: newResourceCloudIds },
          isDeleted: { equals: false },
        },
      })

    // create resource observation on new resources
    await this.stateObservationService.createOnResourceAdded(newResources)
  }

  //Deprecated: consider to remove (not see any usage)
  async syncTagWithResource(
    orgId: number,
    jobInfoId: number,
    resourceTypeName: string,
    integration: Integration,
    dbInstances: ResourceDataModel[],
    newInstances: ResourceDataCreateInterface[],
    updateInstances: ResourceDataCreateInterface[],
  ) {
    let resourcesToTag = [...newInstances, ...updateInstances]
    const dbResourceData = (
      await this.findAll(
        orgId,
        {
          where: {
            jobInfoId: { equals: jobInfoId },
            isDeleted: { equals: false },
          },
        },
        undefined,
        { id: true, cloudId: true },
      )
    ).nodes

    const cloudIdToResourceDataId: Record<string, number> = {}
    for (const r of dbResourceData) {
      cloudIdToResourceDataId[r.cloudId] = r.id
    }

    const totalTagInResources: TaggingOutputInterface[] = []
    for (const resource of resourcesToTag) {
      const tags = CloudTagUtils.transformTagToObject(resource.variant)
      if (!ArrayUtils.isEmpty(tags)) {
        for (const tag of tags) {
          totalTagInResources.push({ ...tag, cloudId: resource.cloudId })
        }
      }
    }

    await this.addTagsToDb(orgId, TagType.AUTO_DISCOVERY, totalTagInResources)

    const tagKeySet = new Set<string>()
    for (const tag of totalTagInResources) {
      tagKeySet.add(`${tag.Key}|${tag.Value}`)
    }

    const tagKeys = Array.from(tagKeySet).map((k) => k.split('|')[0])
    const tagValues = Array.from(tagKeySet).map((k) => k.split('|')[1])

    const existingTags = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<Array<{ id: number; key: string; value: string }>>(
        `SELECT id, "key", "value" FROM cloud_provider_driver.tag WHERE "orgId" = ${orgId} AND "isDeleted" = false AND "key" = ANY($1) AND "value" = ANY($2)`,
        tagKeys,
        tagValues,
      )

    const tagKeyToId: Record<string, number> = {}
    for (const tag of existingTags) {
      tagKeyToId[`${tag.key}|${tag.value}`] = tag.id
    }

    const tagMappingData: { resourceDataId: number; tagId: number }[] = []
    for (const tag of totalTagInResources) {
      const tagId = tagKeyToId[`${tag.Key}|${tag.Value}`]
      const resourceDataId = cloudIdToResourceDataId[tag.cloudId]
      if (tagId && resourceDataId) {
        tagMappingData.push({ resourceDataId, tagId })
      }
    }

    const resourceIds = Object.values(cloudIdToResourceDataId)
    const tagIds = Object.values(tagKeyToId)

    if (resourceIds.length > 0 && tagIds.length > 0) {
      await this.prisma
        .connectMasterDB()
        .$executeRawUnsafe(
          `DELETE FROM cloud_provider_driver.tag_mapping WHERE "resourceDataId" = ANY($1) AND "tagId" = ANY($2)`,
          resourceIds,
          tagIds,
        )
    }

    const BATCH_SIZE = 500
    for (let i = 0; i < tagMappingData.length; i += BATCH_SIZE) {
      await this.tagMappingService.createMany(
        tagMappingData.slice(i, i + BATCH_SIZE),
      )
    }

    this.logger.log(
      `Deleted old mappings and created ${tagMappingData.length} new tag mappings`,
    )

    // Deprecated: Snapshot tag mapping after sync tag mapping
    // this.snapshotTagMappingService
    //   .snapshotAllTagMappings(dbResourceData.map((r) => r.id))
    //   .then(({ success, extra }) => {
    //     this.logger.log(
    //       `Snapshot tag mapping success: ${success}, mapped: ${extra.count} / ${extra.total}`,
    //     )
    //   })
    //   .catch((err) => this.logger.error(`Snapshot failed: ${err.message}`, err))
  }

  async syncAllTagMapping(orgId: number, integrationId?: number): Promise<any> {
    if (orgId) {
      this.logger.log(`Start sync tag in org: ${orgId}`)
    } else {
      throw new Error('Missing org id')
    }
    const dbResourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          isDeleted: false,
          jobInfo: {
            integration: {
              isDeleted: false,
              orgId: orgId,
              id: integrationId,
            },
            isDeleted: false,
          },
        },
        select: {
          id: true,
          variant: true,
          jobInfo: {
            select: {
              integration: {
                select: {
                  orgId: true,
                },
              },
            },
          },
        },
      })

    const tagMappingData = []
    // Get all tag available in resource
    this.logger.log(`Number resources to check tag: ${dbResourceData.length}`)
    const totalTagInResources: TaggingOutputInterface[] = []
    for (const resource of dbResourceData) {
      const { id, variant } = resource
      let tagsInResource = CloudTagUtils.transformTagToObject(variant)
      if (tagsInResource.length === 0) {
        continue
      }
      tagsInResource = tagsInResource.map((item) => ({
        ...item,
        resourceId: id,
      }))
      totalTagInResources.push(...tagsInResource)
    }
    this.logger.log(
      `Start add tags to DB with ${totalTagInResources.length} tags.`,
    )
    //Save tag available in resource to database
    await this.addTagsToDb(orgId, TagType.AUTO_DISCOVERY, totalTagInResources)

    // Map tag and resource to create tag mapping data
    const res = await this.prisma
      .connectSlaveDB()
      .$queryRaw<Array<{ id: number; key: string; value: string }>>(
        Prisma.sql`SELECT t.id, COALESCE(t."key", '') as "key", COALESCE(t."value", '') as "value" FROM cloud_provider_driver.tag t WHERE t."orgId" = ${orgId} and t."isDeleted" = false`,
      )
    const setOfTags = {}
    // Use object to store tag here to avoid looping throw tag and find id
    res.forEach((tag) => {
      setOfTags[this.buildTagKey(tag.key, tag.value)] = tag.id
    })
    for (const t of totalTagInResources) {
      const tagId = setOfTags[this.buildTagKey(t.Key, t.Value)]

      if (tagId && t.resourceId) {
        tagMappingData.push({
          resourceDataId: t.resourceId,
          tagId: tagId,
        })
      }
    }

    // Clear tagMappingData before save
    this.logger.log(`Clear tag mapping.`)
    const deletedTagMapping = await this.prisma.tagMapping.findMany({
      where: {
        tag: {
          type: {
            not: TagType.USER_DEFINE,
          },
        },
      },
      select: {
        id: true,
      },
    })

    const deletedTagMappingIds = deletedTagMapping.map((i) => i.id)

    let deletedCount = 0
    if (deletedTagMappingIds.length > 0) {
      const deleteSql = Prisma.sql`
      DELETE FROM cloud_provider_driver.tag_mapping WHERE id in (${Prisma.join(
        deletedTagMappingIds,
      )})`
      deletedCount = await this.prisma.connectMasterDB().$executeRaw(deleteSql)
    }

    // Create tag mapping data
    const { count } = await this.tagMappingService.createMany(tagMappingData)

    const integration = await this.prisma.integration.findFirst({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        id: integrationId,
      },
    })

    if (integration.provider === CloudProvider.AWS) {
      await this.cacheAllAWSTags(orgId, integration)
    }

    this.logger.log(`Deleled ${deletedCount} tags`)
    this.logger.log(`Mapping tag available success ${count}`)
    return {
      message: 'Sync tag mapping success',
    }
  }

  buildTagKey(key: string, value: string): string {
    return `##key:${key}##value:${value}`
  }

  getInstanceNotTaggingAWSCost(instances): ResourceDataCreateInterface[] {
    const instanceToTag = []
    instances.forEach((item) => {
      if (item?.tagMapping?.length) {
        let existAWSTag = false
        item.tagMapping.forEach((tagItem) => {
          if (tagItem.tag.key === CloudverseTagKeyEnum['AWS']) {
            existAWSTag = true
          }
        })
        if (!existAWSTag) {
          instanceToTag.push(item)
        }
      } else {
        instanceToTag.push(item)
      }
    })
    return instanceToTag
  }

  async getDashboardAsset(orgId: number): Promise<DashboardAssetType[]> {
    const { nodes } = await this.findAll(orgId, {})
    return DashboardAssetTransform(nodes)
  }

  async getAssetDashboardCard(orgId: number): Promise<AssetDashboardCard[]> {
    const sql = Prisma.sql`select i.provider, rd."resourceState", count(rd.id)  from cloud_provider_driver.resource_data rd
    join cloud_provider_driver.job_info ji on rd."jobInfoId" = ji.id
    join cloud_provider_driver.integration i on ji."integrationId" = i.id
    where i."isDeleted" = false and rd."isDeleted" = false and i."orgId" = ${orgId} and ji."isDeleted" = false
    group by i.provider, rd."resourceState"`
    const res = (await this.prisma
      .connectSlaveDB()
      .$queryRaw(sql)) as AssetDashboardCountQuery[]
    const data = {}

    // Select distint cloud provider
    const providerDistinct = (
      await this.prisma.integration.findMany({
        distinct: 'provider',
        where: {
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          isDeleted: false,
        },
        select: {
          provider: true,
        },
      })
    ).map((i) => i.provider)

    if (providerDistinct.length > 0) {
      // Init data count
      Object.values(CustomCloudProvider).forEach((provider) => {
        if (
          provider === CustomCloudProvider.ALL_PROVIDERS ||
          providerDistinct.indexOf(provider) > -1
        ) {
          data[provider] = {
            provider,
            running: 0,
            stopped: 0,
            hasAlert: 0,
            total: 0,
            status: assetDashboardStatus.HEALTHY,
          }
        }
      })
    }

    res.forEach((item) => {
      const { resourceState, provider } = item
      const count = Number(item.count)
      if (provider && data[provider]) {
        if (
          resourceState === ResourceDataState.RUNNING ||
          resourceState === ResourceDataState.ACTIVE
        ) {
          data[provider].running += count
          data[CustomCloudProvider.ALL_PROVIDERS].running += count
        } else if (
          resourceState === ResourceDataState.STOPPED ||
          resourceState === ResourceDataState.SUSPENDED ||
          resourceState === ResourceDataState.FAILED
        ) {
          data[provider].stopped += count
          data[CustomCloudProvider.ALL_PROVIDERS].stopped += count
          data[provider].status = assetDashboardStatus.CRITICAL
          data[CustomCloudProvider.ALL_PROVIDERS].status =
            assetDashboardStatus.CRITICAL
        } else {
          data[provider].hasAlert += count
          data[CustomCloudProvider.ALL_PROVIDERS].hasAlert += count
          if (data[provider].status !== assetDashboardStatus.CRITICAL) {
            data[provider].status = assetDashboardStatus.ALERT
          }
          if (
            data[CustomCloudProvider.ALL_PROVIDERS].status !==
            assetDashboardStatus.CRITICAL
          ) {
            data[CustomCloudProvider.ALL_PROVIDERS].status =
              assetDashboardStatus.ALERT
          }
        }
      }
    })

    return Object.values(data).map((item: AssetDashboardCard) => {
      item.total = item.running + item.stopped + item.hasAlert
      return item as AssetDashboardCard
    })
  }

  buildFilterUntaggedResource(orgId: number): string {
    const cloudverseTagKey = AssetTaggingHelper.getCloudVerseTagKeys()
    const orgQuery = IntegrationUtils.getStringSqlOrgIdQueryStatement(orgId)
    const query = `
    EXISTS (
      select 1 from cloud_provider_driver.resource_data rd
      left join cloud_provider_driver.tag_mapping tm on rd.id = tm."resourceDataId"
      left join cloud_provider_driver.tag t on t.id = tm."tagId"
      left join cloud_provider_driver.job_info ji on ji.id = rd."jobInfoId"
      left join cloud_provider_driver.integration i on ji."integrationId" = i.id
      ${orgQuery.join}
      left join (
        select tm."resourceDataId", count(tm."tagId") as "resourceTagCount"
        from cloud_provider_driver.tag_mapping tm
        left join cloud_provider_driver.tag t on tm."tagId" = t.id
        where
        t."orgId" = ${orgId}
        and t."isDeleted" = false
        group by
        tm."resourceDataId"
      ) filtered_tm on rd.id = filtered_tm."resourceDataId"
      where rd."isDeleted" = false
      and ${orgQuery.where}
      and i."isDeleted" = false
      and (
        tm."resourceDataId" is null
        or (
          t.key in (${cloudverseTagKey.map((i) => `'${i}'`).join(',')})
          and filtered_tm."resourceTagCount" <= 1
        )
      )
      and rd.id = resources."id"
    )
    `

    return query
  }

  buildRawQueryResourceData(
    orgId: number,
    dto: FindManyCloudResourcesDto,
  ): string {
    const { excludeAssets, isUnTaggedResource } = dto
    if (excludeAssets?.length) {
      const scope: ScopeFilterType = {
        type: ScopeTypeEnum.ASSET,
        operator: ScopeOperatorEnum.IS_NOT,
        values: excludeAssets,
      }
      dto.scopeFilter.push(scope)
    }

    const baseQuery = PrismaUtils.baseRawQueryResourceData(orgId)
    // filter in asset list
    const filterQuery = PrismaUtils.buildFilterRawQuery(orgId, dto.filter)
    // using in step2
    const scopeFilterQuery = PrismaUtils.buildScopeFilterRawQuery(
      dto.scopeFilter,
      orgId,
    )
    const filterUntaggedResource = isUnTaggedResource
      ? this.buildFilterUntaggedResource(orgId)
      : ''

    const query = `
      with resources as (${baseQuery})
      select * from resources
      where true
      ${filterQuery ? `AND ${filterQuery}` : ''}
      ${scopeFilterQuery ? `AND ${scopeFilterQuery}` : ''}
      ${filterUntaggedResource ? `AND ${filterUntaggedResource}` : ''}
    `

    return query
  }

  buildRawQueryOrderByAndPaging(dto: FindManyCloudResourcesDto): string {
    const { skip, take, isFetchAll, customOrderBy } = dto
    const orderBy = PrismaUtils.buildOrderByRawQuery(customOrderBy)
    const paging = isFetchAll ? '' : `limit ${take} offset ${skip}`
    const query = `
    order by ${orderBy}
    ${paging}
    `
    return query
  }

  async transformResourceData(result: any[]): Promise<ResourceDataModel[]> {
    const resourceIds = result.map((item) => item.id)
    const tags = await this.tagMappingService.findAllByResourceIds(resourceIds)
    const tagMappingResource = {}
    tags.forEach((tagMapping) => {
      const { resourceDataId, tag } = tagMapping
      if (!tagMappingResource[resourceDataId]) {
        tagMappingResource[resourceDataId] = []
      }
      const transformTag = {
        id: tag.id,
        key: tag.key,
        value: tag.value,
        type: tag.type,
      }
      tagMappingResource[resourceDataId].push(transformTag)
    })
    result = result.map((item) => {
      const tags = tagMappingResource[item.id] || []
      item.tags = tags
      const jobInfo = {
        integration: {
          name: item.integrationName,
          provider: item.provider,
        },
        integrationId: item.integrationId,
        resourceType: {
          name: item.resourceTypeName,
          label: item.resourceTypeLabel,
        },
      }
      item.jobInfo = jobInfo
      let region = null
      if (item.regionId) {
        region = {
          label: item.regionLabel,
          name: item.regionName,
        }
      }
      item.region = region
      item.machineType = this.getMachineType(item.provider, item.variant)
      delete item.variant
      return item
    })
    return result
  }

  async findAllByDefaultPaginationClickhouse(
    orgId: number,
    dto: FindManyCloudResourcesDto,
  ): Promise<PaginatedCloudResourceClickhouse> {
    const take = dto.take ?? PaginationConstant.DEFAULT_TAKE
    const skip = dto.skip ?? PaginationConstant.DEFAULT_SKIP

    const inventoryName = this.getClickhouseTableName(orgId, 'inventory')
    const costName = this.getClickhouseTableName(orgId, 'cost_daily_dim')
    const [inventoryExists, costExists] = await Promise.all([
      this.clickhouseTableExists('analytics', inventoryName),
      this.clickhouseTableExists('analytics', costName),
    ])

    if (!inventoryExists) {
      return {
        nodes: [],
        totalCount: 0,
        pageInfo: {
          currentPage: Math.floor(skip / take) + 1,
          hasNextPage: false,
          hasPrevPage: skip > 0,
          nodeCount: 0,
        },
      }
    }

    const inventoryTable = `analytics.${inventoryName}`
    const costTable = costExists ? `analytics.${costName}` : null

    const nameExpr = `
      coalesce(
        nullIf(JSONExtractString(inv.metadata, 'ResourceName'), ''),
        nullIf(JSONExtractString(inv.metadata, 'DBInstanceIdentifier'), ''),
        nullIf(JSONExtractString(inv.metadata, 'FunctionName'), ''),
        nullIf(JSONExtractString(inv.metadata, 'TableName'), ''),
        nullIf(
          arrayElement(
            splitByString('/', inv.cloudId),
            length(splitByString('/', inv.cloudId))
          ),
          ''
        )
      )
    `
    const rawResourceStateExpr = `
      coalesce(
        nullIf(JSONExtractString(inv.metadata, 'State'), ''),
        nullIf(JSONExtractString(inv.metadata, 'state'), ''),
        nullIf(JSONExtractString(inv.metadata, 'Status'), ''),
        nullIf(JSONExtractString(inv.metadata, 'status'), ''),
        nullIf(JSONExtractString(inv.metadata, 'provisioning_state'), ''),
        nullIf(JSONExtractString(inv.metadata, 'StateValue'), ''),
        'UNKNOWN'
      )
    `
    const extractedResourceStateExpr = `
      coalesce(
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'Name'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'name'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'State'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'state'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'Status'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'status'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'Code'), ''),
        nullIf(JSONExtractString(${rawResourceStateExpr}, 'code'), ''),
        ${rawResourceStateExpr}
      )
    `
    const normalizedResourceStateExpr = `
      upper(replaceRegexpAll(${extractedResourceStateExpr}, '[\\\\s-]+', '_'))
    `
    const resourceStateExpr = `
      multiIf(
        ${normalizedResourceStateExpr} = '0', 'PENDING',
        ${normalizedResourceStateExpr} = '16', 'RUNNING',
        ${normalizedResourceStateExpr} = '32', 'PROCESSING',
        ${normalizedResourceStateExpr} = '48', 'DELETED',
        ${normalizedResourceStateExpr} = '64', 'STOPPING',
        ${normalizedResourceStateExpr} = '80', 'STOPPED',
        ${normalizedResourceStateExpr} IN ('ACTIVE', 'AVAILABLE', 'COMPLETED', 'IN_USE', 'INUSE'), 'RUNNING',
        ${normalizedResourceStateExpr} IN ('STARTING', 'CREATING', 'PROVISIONING', 'DEPLOYING'), 'PENDING',
        ${normalizedResourceStateExpr} = 'TERMINATED', 'DELETED',
        ${normalizedResourceStateExpr} IN ('TERMINATING', 'SHUTTING_DOWN', 'SHUTTINGDOWN', 'DELETING'), 'PROCESSING',
        ${normalizedResourceStateExpr} IN ('FAILED', 'ERROR'), 'FAILED',
        ${normalizedResourceStateExpr} = 'UNKNOWN', 'UNKNOWN',
        ${normalizedResourceStateExpr}
      )
    `
    const resourceTypeExpr = `coalesce(inv.serviceType, inv.service)`
    const zoneExpr = `
      coalesce(
        nullIf(JSONExtractString(inv.metadata, 'AvailabilityZone'), ''),
        nullIf(JSONExtractString(inv.metadata, 'availabilityZone'), ''),
        nullIf(JSONExtractString(inv.metadata, 'AvailabilityZoneId'), ''),
        nullIf(JSONExtractString(inv.metadata, 'zoneId'), ''),
        nullIf(JSONExtractString(inv.metadata, 'zone'), ''),
        if(length(JSONExtract(inv.metadata, 'zones', 'Array(String)')) > 0, arrayElement(JSONExtract(inv.metadata, 'zones', 'Array(String)'), 1), ''),
        if(match(JSONExtractString(inv.metadata, 'location'), '^[a-z]+-[a-z0-9]+-[a-z]$'), JSONExtractString(inv.metadata, 'location'), '')
      )
    `

    const conditions: string[] = []
    const filter = dto.filter
    if (filter?.resourceName) {
      const trimmedResourceName = filter.resourceName.trim()
      if (trimmedResourceName) {
        const text = this.escapeClickhouseLiteral(
          trimmedResourceName.toLowerCase(),
        )
        conditions.push(
          `(
            lower(${nameExpr}) = '${text}'
            OR lower(inv.cloudId) = '${text}'
            OR right(lower(inv.cloudId), length('${text}') + 1) = concat('/', '${text}')
          )`,
        )
      }
    }
    if (filter?.search) {
      const trimmedSearch = filter.search.trim()
      if (trimmedSearch) {
        const hasWildcard = /[%*]/.test(trimmedSearch)
        if (hasWildcard) {
          const like = this.escapeClickhouseLiteral(
            trimmedSearch.replace(/\*/g, '%'),
          )
          conditions.push(
            `(${nameExpr} ILIKE '${like}' OR inv.cloudId ILIKE '${like}' OR inv.region ILIKE '${like}')`,
          )
        } else {
          const text = this.escapeClickhouseLiteral(
            trimmedSearch.toLowerCase(),
          )
          conditions.push(
            `(
              lower(${nameExpr}) = '${text}'
              OR lower(inv.cloudId) = '${text}'
              OR right(lower(inv.cloudId), length('${text}') + 1) = concat('/', '${text}')
              OR lower(inv.region) = '${text}'
            )`,
          )
        }
      }
    }
    if (filter?.provider?.length) {
      const providers = filter.provider
        .map((item) => `'${this.escapeClickhouseLiteral(String(item))}'`)
        .join(',')
      conditions.push(`inv.provider IN (${providers})`)
    }
    if (filter?.region?.length) {
      const regions = filter.region
        .map((item) => `'${this.escapeClickhouseLiteral(item)}'`)
        .join(',')
      conditions.push(`inv.region IN (${regions})`)
    }
    if (filter?.zone?.length) {
      const zones = filter.zone
        .map((item) => `'${this.escapeClickhouseLiteral(item)}'`)
        .join(',')
      conditions.push(`${zoneExpr} IN (${zones})`)
    }
    if (filter?.integrationId?.length) {
      const integrationIds = filter.integrationId
        .map((id) => `'${this.escapeClickhouseLiteral(String(id))}'`)
        .join(',')
      conditions.push(`inv.integrationId IN (${integrationIds})`)
    }
    if (filter?.tag?.length) {
      const tagIds = Array.from(
        new Set(
          filter.tag
            .map((tagId) => Number(tagId))
            .filter((tagId) => Number.isFinite(tagId))
            .map((tagId) => Math.trunc(tagId)),
        ),
      )

      if (tagIds.length) {
        conditions.push(
          `(
            isValidJSON(inv.tags)
            AND arrayExists(
              tagKey -> has([${tagIds.join(',')}], toInt32(cityHash64(tagKey, JSONExtractString(inv.tags, tagKey)) % 2147483647)),
              JSONExtractKeys(inv.tags)
            )
          )`,
        )
      }
    }
    if (filter?.resourceState?.length) {
      const states = filter.resourceState
        .map((state) => `'${this.escapeClickhouseLiteral(String(state))}'`)
        .join(',')
      conditions.push(`${resourceStateExpr} IN (${states})`)
    }
    if (filter?.resourceType?.length) {
      const mappedValues = Array.from(
        new Set(
          filter.resourceType
            .flatMap((value) => {
              const mapped = this.mapResourceTypeFilterToServiceTypes(value)
              if (mapped.length) {
                return mapped
              }
              return [String(value)]
            })
            .map((item) => String(item).trim().toUpperCase())
            .filter(Boolean),
        ),
      )
      if (mappedValues.length) {
        const resourceTypes = mappedValues
          .map((item) => `'${this.escapeClickhouseLiteral(item)}'`)
          .join(',')
        conditions.push(
          `(upper(inv.serviceType) IN (${resourceTypes}) OR upper(${resourceTypeExpr}) IN (${resourceTypes}))`,
        )
      }
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(' AND ')}`
      : ''

    const querySettings = { max_execution_time: 60 }

    const query = `
      SELECT
        inv.cloudId AS cloudId,
        argMax(${nameExpr}, inv.created_at) AS name,
        argMax(${resourceStateExpr}, inv.created_at) AS resourceState,
        argMax(inv.provider, inv.created_at) AS provider,
        argMax(inv.integrationId, inv.created_at) AS integrationId,
        argMax(inv.integrationId, inv.created_at) AS integrationName,
        argMax(${resourceTypeExpr}, inv.created_at) AS resourceTypeLabel,
        argMax(inv.region, inv.created_at) AS regionId,
        argMax(inv.tags, inv.created_at) AS tags_json,
        argMax(inv.metadata, inv.created_at) AS metadata_json,
        max(inv.created_at) AS createdAt,
        max(inv.created_at) AS updatedAt,
        argMax(inv.serviceType, inv.created_at) AS serviceType,
        argMax(inv.service, inv.created_at) AS service
      FROM ${inventoryTable} inv
      ${whereClause}
      GROUP BY inv.cloudId
      ORDER BY createdAt DESC
      LIMIT ${take} OFFSET ${skip}
    `

    const rows = (await this.clickhouseService.query(
      query,
      undefined,
      querySettings,
    )) as Array<{
      cloudId: string
      name: string
      resourceState: string
      provider: string
      integrationId: string
      integrationName: string
      resourceTypeLabel: string
      regionId: string
      tags_json: string
      metadata_json: string
      createdAt: string
      updatedAt: string
      serviceType: string
      service: string
    }>

    const countQuery = `
      SELECT
        count() AS totalCount
      FROM (
        SELECT inv.cloudId
        FROM ${inventoryTable} inv
        ${whereClause}
        GROUP BY inv.cloudId
      )
    `

    const countRows = (await this.clickhouseService.query(
      countQuery,
      undefined,
      querySettings,
    )) as Array<{
      totalCount: number
    }>
    const totalCount = countRows.length ? Number(countRows[0].totalCount) : 0

    const integrationNameById = new Map<number, string>()
    const integrationIds = Array.from(
      new Set(
        rows
          .map((row) => Number(row.integrationId))
          .filter((id) => Number.isFinite(id)),
      ),
    )
    if (integrationIds.length) {
      const integrations = await this.prisma.integration.findMany({
        where: {
          id: { in: integrationIds },
          isDeleted: false,
        },
        select: {
          id: true,
          name: true,
        },
      })
      integrations.forEach((integration) => {
        if (integration?.id && integration?.name) {
          integrationNameById.set(integration.id, integration.name)
        }
      })
    }

    const costByResourceId = new Map<string, number>()
    if (costTable && rows.length) {
      const cloudIds = rows.map((row) => row.cloudId)
      const cloudIdList = cloudIds
        .map((value) => `'${this.escapeClickhouseLiteral(value)}'`)
        .join(',')
      const costQuery = `
        SELECT
          resource_id,
          sum(cost_in_currency) AS total_cost
        FROM ${costTable}
        WHERE date >= today() - 30
          AND resource_id IN (${cloudIdList})
        GROUP BY resource_id
      `
      const costRows = (await this.clickhouseService.query(
        costQuery,
        undefined,
        querySettings,
      )) as Array<{
        resource_id: string
        total_cost: number
      }>
      costRows.forEach((row) => {
        costByResourceId.set(
          row.resource_id,
          row.total_cost ? Number(row.total_cost) : 0,
        )
      })
    }

    const regionMappingIndex = this.getRegionMappingIndex()

    const nodes: ResourceDataClickhouseModel[] = rows.map((row) => {
      const integrationId = Number(row.integrationId)
      const integrationName =
        (Number.isFinite(integrationId)
          ? integrationNameById.get(integrationId)
          : undefined) ||
        row.integrationName ||
        row.integrationId
      const resourceTypeLabel =
        row.resourceTypeLabel || row.serviceType || row.service
      const tags = this.parseTagsJson(row.tags_json, orgId)
      const metadata = this.parseMetadataJson(row.metadata_json)
      const accruedCost = costByResourceId.get(row.cloudId) ?? 0
      const machineType = this.extractMachineType(metadata)
      const zoneId = this.extractZoneId(metadata)
      const resourceCreatedTime =
        this.extractResourceCreatedTime(metadata) ||
        (row.createdAt ? new Date(row.createdAt) : undefined)

      const providerKey = (row.provider || '').toUpperCase()
      const normalizedRegionId = this.normalizeRegionId(
        row.regionId,
        providerKey,
      )
      const regionMapping =
        regionMappingIndex.get(providerKey)?.get(normalizedRegionId) || null
      const regionName = regionMapping?.region || row.regionId || undefined
      const regionLabel = regionMapping
        ? `${regionMapping.region} - ${regionMapping.city}`
        : row.regionId || undefined

      const jobInfo: ClickhouseJobInfoEntity = {
        integration: {
          id: Number.isFinite(integrationId) ? integrationId : undefined,
          name: integrationName || undefined,
          provider: (row.provider as CloudProvider) || undefined,
          isDeleted: false,
        },
        integrationId: Number.isFinite(integrationId) ? integrationId : undefined,
        resourceType: {
          name: resourceTypeLabel || undefined,
          label: resourceTypeLabel || undefined,
        },
      }

      const region: ClickhouseRegionEntity = {
        regionId: row.regionId || undefined,
        name: regionName,
        city: regionMapping?.city,
        country: regionMapping?.country,
        label: regionLabel,
      }

      return {
        id: row.cloudId,
        cloudId: row.cloudId,
        regionId: row.regionId || undefined,
        name: row.name,
        resourceState: row.resourceState,
        zoneId,
        variant: metadata,
        accruedCost,
        region,
        tags,
        jobInfo,
        machineType,
        resourceCreatedTime,
        createdAt: row.createdAt ? new Date(row.createdAt) : undefined,
        updatedAt: row.updatedAt ? new Date(row.updatedAt) : undefined,
      }
    })

    const currentPage = Math.floor(skip / take) + 1
    const hasPrevPage = skip > 0
    const hasNextPage = skip + take < totalCount

    return {
      nodes,
      totalCount,
      pageInfo: {
        currentPage,
        hasNextPage,
        hasPrevPage,
        nodeCount: nodes.length,
      },
    }
  }

  @Cacheable({
    prefix: CACHE_KEY_RESOURCE_DATA,
    ttl: DURATION._5_MIN_S,
    useParams: ['0', '1'], // use orgId, {...dto} for cache key
  })
  async findAllByDefaultPaginationRawQuery(
    orgId: number,
    dto: FindManyCloudResourcesDto,
  ): Promise<PaginatedCloudResource> {
    const { skip, take, isFetchAll } = dto
    const queryWithFilter = this.buildRawQueryResourceData(orgId, dto)
    const orderByAndPaging = this.buildRawQueryOrderByAndPaging(dto)
    const query = `${queryWithFilter} ${orderByAndPaging}`
    let result = await this.prisma.$queryRawUnsafe<any[]>(query)
    result = await this.transformResourceData(result)
    const data = PaginationUtils.buildRawPaginated(
      this.prisma,
      result,
      queryWithFilter,
      skip,
      take,
      isFetchAll,
    )

    return data
  }

  async findAllByDefaultPagination(
    orgId: number,
    query: FindManyCloudResourcesDto,
    accessToken?: string,
  ): Promise<PaginatedCloudResource> {
    const {
      tagType,
      skip,
      take,
      filter,
      scopeFilter,
      customOrderBy,
      isFetchAll,
      excludeAssets,
      perspective,
      ...dto
    } = query
    const jobInfoIs = dto?.where?.jobInfo?.is

    const where: Prisma.ResourceDataWhereInput = {
      AND: [
        {
          ...dto.where,
          isDeleted: { equals: false },
          jobInfo: {
            is: {
              ...jobInfoIs,
              integration: {
                orgId,
                ...VALID_INTEGRATION_WHERE,
              },
            },
          },
        },
        {
          id: {
            notIn:
              excludeAssets && excludeAssets.length > 0 ? excludeAssets : [],
          },
        },
        // build perspective condition (product, customer, common service)
        this.buildPerspectiveCondition(perspective),
        ...PrismaUtils.buildFilterQuery(filter),
        ...(await PrismaUtils.buildScopeFilterQuery(
          scopeFilter,
          orgId,
          this.prisma,
        )),
      ],
    }

    const include = {
      jobInfo: {
        include: {
          resourceType: true,
          integration: true,
        },
      },
      tagMapping: {
        include: {
          tag: true,
        },
      },
      region: true,
    }

    const customOrderByQuery = PrismaUtils.buildOrderByQuery(customOrderBy)

    try {
      //TODO: [Container] Check resource data or container data
      let resourceData = await this.prisma
        .withExtension()
        .resourceData.findMany({
          ...dto,
          skip: isFetchAll ? undefined : skip || 0,
          take: isFetchAll ? undefined : take || 10,
          where,
          include,
          orderBy: customOrderByQuery,
        })

      // Format region: continent - city name
      resourceData = resourceData.map((item) => {
        const { region, regionId } = item
        if (regionId) {
          const regionWithLabel = {
            ...region,
            label: `${region.name} - ${region.city}`,
          }
          item.region = regionWithLabel
        }
        return item
      })

      const nodes = await this.getCloudResourceData(
        resourceData,
        tagType,
        orgId,
        accessToken,
      )

      return await this.helperService.paginated<PaginatedCloudResource>(
        ModelNameEnum.resourceData,
        where,
        nodes,
        isFetchAll ? undefined : skip || 0,
        isFetchAll ? undefined : take || 10,
      )
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async exportResourceData(
    orgId: number,
    dto: ExportCsvAssetsDto,
  ): Promise<DownloadExportCsvEntity> {
    const { provider, category } = dto

    const resourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          jobInfo: {
            integration: {
              orgId,
              provider,
              isDeleted: false,
            },
            resourceType: {
              name: category,
            },
            isDeleted: false,
          },
          isDeleted: false,
        },
        include: {
          jobInfo: {
            include: {
              resourceType: true,
              integration: true,
            },
          },
          tagMapping: {
            include: {
              tag: true,
            },
          },
          region: true,
        },
      })

    let headers: { [key: string]: string } = {
      name: 'Name',
      account: 'Account',
      provider: 'Provider',
      region: 'Region',
      az: 'AZ',
      category: 'Category',
      cost: 'Cost',
      tags: 'Tags',
      status: 'Status',
      createdAt: 'Created On',
    }

    let dataCsv = []
    if (
      category === ResourceTypeEnum.CE_INSTANCE &&
      provider === CloudProvider.AWS
    ) {
      headers = {
        instanceName: 'Instance Name',
        instanceId: 'Instance Id',
        account: 'Account',
        privateId: 'Private Id',
        hostName: 'Host Name',
        az: 'AZ',
        operatingSystem: 'Product',
        instanceFamily: 'Instance Family',
        status: 'Status',
        tags: 'Tags',
        diskGb: 'Disk (GB)',
        diskType: 'Disk Type',
        memoryMB: 'Memory (MB)',
        computeUnits: 'Compute Units',
        cost: 'Cost',
        apiName: 'API Name',
        project: 'Project',
        createdAt: 'First Discovered',
      }

      dataCsv = await this.exportResourceDataInstance(orgId, dto, resourceData)
    } else {
      resourceData.forEach((item) => {
        const tags = item.tagMapping.map((tagMapping) => {
          return `${tagMapping.tag.key}=${tagMapping.tag.value}`
        })
        const { region, regionId } = item
        let regionWithLabel = regionId
        if (regionId) {
          regionWithLabel = `${region.name} - ${region.city}`
        }
        const row = {
          name: item.name,
          account: item.jobInfo.integration.name,
          provider: item.jobInfo.integration.provider,
          region: regionWithLabel,
          az: item.zoneId,
          category: item.jobInfo.resourceType.label,
          cost: item.accruedCost,
          tags: tags.join(';'),
          status: item.resourceState,
          createdAt: moment(item.resourceCreatedTime || item.createdAt)
            .utc()
            .format(DATE_FORMAT.DATE),
        }

        dataCsv.push(row)
      })
    }

    const arrNameFile = []
    arrNameFile.push('Asset')
    if (provider) {
      arrNameFile.push(provider)
    }
    if (category) {
      if (category === ResourceTypeEnum.CE_INSTANCE) {
        arrNameFile.push('Instance')
      } else {
        arrNameFile.push(category)
      }
    }
    arrNameFile.push(moment().format('YYYY-MM-DD_HH-mm-ss'))
    const nameFile = `${arrNameFile.join('_')}.csv`
    const params: ExportCsvParams = {
      headers: headers,
      data: dataCsv,
      fileName: nameFile,
    }
    const { url } = await this.exportService.exportCsv(params)

    return {
      downloadUrl: url,
    }
  }

  async exportResourceDataInstance(
    orgId: number,
    dto: ExportCsvAssetsDto,
    resourceData: any[],
  ): Promise<any[]> {
    const { provider } = dto
    const dataCsv = []
    const setVolumnIds: Set<string> = new Set()
    const setInstanceType: Set<string> = new Set()
    const resourceIds = []
    resourceData.forEach((item) => {
      resourceIds.push(item.id)
      const variant: any = item.variant
      switch (item.jobInfo.integration.provider) {
        case CloudProvider.AWS: {
          variant?.BlockDeviceMappings?.forEach((blockDevice) => {
            if (blockDevice?.Ebs) {
              setVolumnIds.add(blockDevice.Ebs.VolumeId)
            }
          })
          setInstanceType.add(variant.InstanceType)
          break
        }
        case CloudProvider.GCP: {
          const machineType = variant?.machineType?.split('/').pop()
          setInstanceType.add(machineType)
          break
        }
        default:
          break
      }
    })

    // Volume data
    const volumes = await this.prisma.resourceData.findMany({
      where: {
        cloudId: {
          in: [...setVolumnIds],
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            orgId,
            provider,
          },
        },
      },
      include: {
        jobInfo: {
          include: {
            integration: true,
          },
        },
      },
    })
    const volumeMapping: {
      [key: string]: {
        volumeType: string
        volumeSize: string
      }
    } = {}
    volumes.forEach((item) => {
      const variant: any = item.variant
      switch (item.jobInfo.integration.provider) {
        case CloudProvider.AWS: {
          volumeMapping[item.cloudId] = {
            volumeType: 'EBS',
            volumeSize: variant.Size,
          }
          break
        }
        default:
          break
      }
    })

    // Instance type data
    const instanceTypes = await this.prisma.instanceTypeMapping.groupBy({
      by: ['name', 'cpu', 'memory'],
      where: {
        name: { in: [...setInstanceType] },
      },
    })
    const instanceTypeMapping: {
      [key: string]: {
        cpu: string
        memoryMB: string
      }
    } = {}

    instanceTypes.forEach((item) => {
      instanceTypeMapping[item.name] = {
        cpu: `${item.cpu}`,
        memoryMB: `${item.memory * 1024}`,
      }
    })

    // Resource data belong to perspective
    const perspectives = await this.prisma.productMapping.findMany({
      where: {
        isDeleted: false,
        orgId,
        resourceDataId: {
          in: resourceIds,
        },
      },
    })
    const perspectiveMapping: { [key: string]: string[] } = {}
    perspectives.forEach((item) => {
      if (!perspectiveMapping[item.resourceDataId]) {
        perspectiveMapping[item.resourceDataId] = []
      }
      perspectiveMapping[item.resourceDataId].push(item.productName)
    })

    resourceData.forEach((item) => {
      const tags = item.tagMapping.map((tagMapping) => {
        return `${tagMapping.tag.key}=${tagMapping.tag.value}`
      })
      const perspectives = perspectiveMapping[item.id]?.join(';')
      let row = {
        instanceName: item.name,
        instanceId: item.cloudId,
        account: item.jobInfo.integration.name,
        privateId: '',
        hostName: '',
        az: item.zoneId,
        operatingSystem: '',
        instanceFamily: '',
        status: item.resourceState,
        tags: tags.join(';'),
        diskGb: '',
        diskType: '',
        memoryMB: '',
        computeUnits: '',
        cost: item.accruedCost,
        apiName: '',
        project: perspectives,
        createdAt: moment(item.createdAt).utc().format(DATE_FORMAT.DATE),
      }

      switch (item.jobInfo.integration.provider) {
        case CloudProvider.AWS: {
          const variant: any = item.variant
          const instanceFamily = variant.InstanceType.split('.')[0]
          let volume: any
          const setVolumeType: Set<string> = new Set()
          variant?.BlockDeviceMappings?.forEach((blockDevice) => {
            // get os disk
            if (blockDevice?.Ebs) {
              const device = volumeMapping[blockDevice.Ebs.VolumeId]
              if (device) {
                if (!volume) {
                  volume = device
                } else {
                  volume.volumeSize += device.volumeSize
                }
                setVolumeType.add(device.volumeType)
              }
            }
          })
          const instanceType = instanceTypeMapping[variant.InstanceType]
          const instanceInfo = {
            privateId: variant.PrivateIpAddress,
            hostName: variant.PrivateDnsName,
            operatingSystem: variant.PlatformDetails,
            instanceFamily: instanceFamily,
            diskGb: volume?.volumeSize,
            diskType: [...setVolumeType].join(';'),
            memoryMB: instanceType?.memoryMB,
            computeUnits: instanceType?.cpu,
            apiName: variant.InstanceType,
          }
          row = {
            ...row,
            ...instanceInfo,
          }
          break
        }
        /*
        case CloudProvider.GCP: {
          const variant: any = item.variant
          const machineType = variant?.machineType?.split('/').pop()
          const instanceFamily = machineType?.split('-')[0]
          let diskSize = 0
          variant?.disks?.forEach((disk) => {
            diskSize += disk.diskSizeGb
          })
          const network = variant?.networkInterfaces?.[0]
          const instanceType = instanceTypeMapping[machineType]
          const instanceInfo = {
            privateId: network?.networkIP,
            operatingSystem: variant.cpuPlatform,
            instanceFamily: instanceFamily,
            diskGb: diskSize + '',
            memoryMB: instanceType?.memoryMB,
            computeUnits: instanceType?.cpu,
            apiName: machineType,
          }
          row = {
            ...row,
            ...instanceInfo,
          }
          break
        }
        case CloudProvider.AZURE: {
          const variant: any = item.variant
          const diskGb = variant?.storageProfile?.osDisk?.diskSizeGB
          const diskType =
            variant?.storageProfile?.managedDisk?.storageAccountType
          const computeUnits = variant?.vmHardwareInfo?.numberOfCores
          const memoryMB = variant?.vmHardwareInfo?.memoryInMB
          const instanceFamily = variant?.storageProfile?.osDisk?.osType
          const apiName = variant?.hardwareProfile?.vmSize
          const instanceInfo = {
            operatingSystem: variant.PlatformDetails,
            instanceFamily: instanceFamily,
            diskGb: diskGb,
            diskType: diskType,
            memoryMB: memoryMB,
            computeUnits: computeUnits,
            apiName: apiName,
          }
          row = {
            ...row,
            ...instanceInfo,
          }
          break
        }
        */
        default:
          break
      }

      dataCsv.push(row)
    })

    return dataCsv
  }

  async getNewlyAddedAssets(
    orgId: number,
    newlyAddedAssetsDto: NewlyAddedAssetsDto,
  ): Promise<PaginatedCloudResource> {
    const { filter, scopeFilter, customOrderBy } = newlyAddedAssetsDto
    const { skip, take } = newlyAddedAssetsDto
    // TODO: to remove
    // skip = skip ?? 0
    // take = take ?? 10

    const startOfDateMoment = moment.utc().startOf('day')
    const to = startOfDateMoment.toDate()
    const from = startOfDateMoment.subtract(24, 'hour').toDate()

    const where: Prisma.ResourceDataWhereInput = {
      AND: [
        {
          isDeleted: false,
          jobInfo: {
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              isDeleted: false,
            },
          },
        },
        !filter.createdAt
          ? {
              createdAt: {
                lt: to,
                gte: from,
              },
            }
          : undefined,
        ...PrismaUtils.buildFilterQuery(filter),
        ...(await PrismaUtils.buildScopeFilterQuery(
          scopeFilter,
          orgId,
          this.prisma,
        )),
      ],
    }

    const include: Prisma.ResourceDataInclude = {
      jobInfo: {
        include: {
          resourceType: true,
          integration: true,
        },
      },
      region: true,
    }

    const orderBy = PrismaUtils.buildOrderByQuery(customOrderBy)

    const resourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where,
        skip: skip || 0,
        take: take || 10,
        include,
        orderBy,
      })

    resourceData.forEach((rd: any) => {
      const { region, regionId } = rd

      if (regionId) {
        rd.region.label = `${region.name} - ${region.city}`
      }
    })

    return this.helperService.paginated<PaginatedCloudResource>(
      ModelNameEnum.resourceData,
      where,
      resourceData,
      skip || 0,
      take || 10,
    )
  }

  async getNewlyAddedAssetsReport(
    orgId: number,
    dto: NewlyAddedAssetsReportDto,
  ): Promise<ResourceDataModel[]> {
    const { date, groupBy } = dto
    const to = moment(date).utc().startOf('day').toDate()
    const from = moment(to).subtract(1, 'day').toDate()

    const newlyResourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          isDeleted: false,
          jobInfo: {
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              isDeleted: false,
            },
          },
          createdAt: {
            gte: from,
            lt: to,
          },
        },
        include: {
          jobInfo: {
            include: {
              resourceType: {
                include: {
                  category: {
                    select: {
                      label: true,
                    },
                  },
                },
              },
              integration: {
                select: {
                  name: true,
                  provider: true,
                },
              },
            },
          },
          region: {
            select: { name: true, city: true },
          },
        },
      })

    const results = newlyResourceData.map((rd: any) => {
      if (rd.region) {
        rd.region.label = `${rd.region?.name} - ${rd.region?.city}`
      }

      return rd
    })

    results.sort(
      (a: ResourceDataModel, b: ResourceDataModel) =>
        b.accruedCost - a.accruedCost,
    )

    if (groupBy !== ProductReportGroupBy.COST) {
      results.sort((a: ResourceDataModel, b: ResourceDataModel) => {
        switch (groupBy) {
          case ProductReportGroupBy.PROVIDER:
            return a.jobInfo?.integration?.provider.localeCompare(
              b.jobInfo?.integration?.provider,
            )

          case ProductReportGroupBy.CATEGORY:
            return a.jobInfo?.resourceType?.label.localeCompare(
              b.jobInfo?.resourceType?.label,
            )

          case ProductReportGroupBy.REGION:
            return a.region?.label.localeCompare(b.region?.label)

          case ProductReportGroupBy.ACCOUNT:
            return a.jobInfo?.integration?.name.localeCompare(
              b.jobInfo?.integration?.name,
            )

          default:
            return b.accruedCost - a.accruedCost
        }
      })
    }

    return results
  }

  async findAllUntaggedResourcesByDefaultPagination(
    orgId: number,
    query: FindManyCloudResourcesDto,
  ): Promise<PaginatedCloudResource> {
    query.isUnTaggedResource = true
    return await this.findAllByDefaultPaginationRawQuery(orgId, {
      ...query,
    })
  }

  async getResourceDataWithTagCondition(
    orgId: number,
    query: FindManyCloudResourcesDto,
    accessToken?: string,
  ): Promise<PaginatedCloudResource> {
    // Default get all assets is Running not have the production tag

    const tagConditionName =
      await this.prisma.organizationTagCondition.findUnique({
        where: {
          orgId_name: {
            orgId,
            name: query.tagConditionName
              ? query.tagConditionName
              : OrganizationTagConditionNameEnum.PRODUCTION_TAG,
          },
        },
        select: {
          Tag: {
            select: {
              tagMapping: {
                select: {
                  resourceDataId: true,
                },
              },
            },
          },
        },
      })
    if (!query.excludeAssets) query.excludeAssets = []
    if (tagConditionName?.Tag?.length > 0) {
      tagConditionName.Tag.forEach((tag) => {
        tag.tagMapping.forEach((tagMapping) => {
          query.excludeAssets.push(tagMapping.resourceDataId)
        })
      })
    }
    return await this.findAllByDefaultPagination(
      orgId,
      {
        ...query,
      },
      accessToken,
    )
  }

  /**
   * Retrieves the IDs of user-tagged resources for a given organization.
   *
   * aka Untagged assets (assets that are not tagged by CloudVerse)
   *
   * Cache the result for 1 hour
   *
   * @param {number} orgId - The ID of the organization.
   * @returns {Promise<number[]>} - A promise that resolves to an array of resource data IDs.
   */
  async getUserTaggedResourcesIds(orgId: number): Promise<number[]> {
    // cache this with redis
    const redisKey = RedisCacheUtils.buildKey(
      this.getUserTaggedResourcesIds.name,
      orgId,
    )

    const cachedData = await this.redisCacheService
      .get(redisKey)
      .catch((e) => this.logger.error(e.message, e.stack))

    if (cachedData) {
      return cachedData
    }

    // Get the CloudVerse tag keys
    const cloudverseTagKey = AssetTaggingHelper.getCloudVerseTagKeys()

    // Query the database for tagged resources that match the criteria
    const taggedResources = await this.prisma.tagMapping.findMany({
      where: {
        tag: {
          orgId,
          key: {
            notIn: cloudverseTagKey,
          },
        },
        resourceData: {
          isDeleted: false,
          jobInfo: {
            isDeleted: false,
            integration: {
              isDeleted: false,
            },
          },
        },
      },
      select: {
        resourceDataId: true,
      },
      distinct: ['resourceDataId'],
    })

    // Map the results to an array of resource data IDs
    const res = taggedResources.map((item) => item.resourceDataId)

    this.redisCacheService
      .set(redisKey, res, {
        ttl: DURATION._1_HOUR_S,
      })
      .catch((e) => {
        this.logger.error(`Failed to cache ${redisKey}`, e.stack)
      })

    // Log the number of untagged assets found
    this.logger.log(`Found ${res.length} untagged assets in org ${orgId}`)

    // Return the array of resource data IDs
    return res
  }

  async getProductionTaggedResourcesIds(orgId: number) {
    const taggedResources = await this.prisma.tagMapping.findMany({
      where: {
        tag: {
          orgId,
          OrganizationTagCondition: {
            orgId,
          },
        },
        resourceData: {
          isDeleted: false,
        },
      },
      select: {
        resourceDataId: true,
      },
      distinct: ['resourceDataId'],
    })

    return taggedResources.map((item) => item.resourceDataId)
  }

  async findOne(dto: FindFirstResourceDataArgs): Promise<ResourceData> {
    try {
      //TODO: [Container] Check resource data or container data
      const resource = await this.prisma.resourceData.findFirst(dto)

      if (!resource)
        throw new BadRequestException(ErrorMessage.RESOURCE_DATA_NOT_FOUND)

      return resource
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  //TODO: tmp
  async update(dto: any): Promise<ResourceData> {
    const {
      where: { id },
    } = dto
    await this.findOne({
      where: { id: { equals: id }, isDeleted: { equals: false } },
    })
    try {
      //TODO: [Container] Check resource data or container data
      return await this.prisma.resourceData.update(dto)
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async getResourceCostMonthly(
    orgId: number,
    startDate?: Date,
    endDate?: Date,
    cloudIds?: string[],
  ) {
    const dateQuery =
      startDate && endDate
        ? Prisma.sql`
          AND cm."date" >= ${moment.utc(startDate).toDate()}
          AND cm."date" <= ${moment.utc(endDate).toDate()}
        `
        : Prisma.empty
    const CHUNK_SIZE = 10000
    const res = []
    for (const cloudIdChunk of _.chunk(cloudIds, CHUNK_SIZE)) {
      const cloudIdQuery =
        cloudIdChunk && !ArrayUtils.isEmpty(cloudIdChunk)
          ? Prisma.sql`AND cm."cloudId" IN (${Prisma.join(
              cloudIdChunk.map((cloudId: string) => cloudId.toLowerCase()),
            )})`
          : Prisma.empty

      const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
      const query = Prisma.sql`
        SELECT cm."cloudId", SUM(cm."amountInUsd") AS "sumInUsd" FROM cloud_provider_driver.cost_monthly cm
        JOIN cloud_provider_driver.job_info ji ON cm."jobInfoId" = ji.id
        JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
        ${orgQuery.join}
        WHERE ${orgQuery.where}
          AND i."isDeleted" = FALSE
        ${dateQuery} ${cloudIdQuery}
        GROUP BY cm."cloudId"
      `

      res.push(
        ...((await this.prisma.connectSlaveDB().$queryRaw(query)) as Array<{
          cloudId: string
          sumInUsd: number
        }>),
      )
    }
    return res
  }

  async getInstanceByRegionMappings(
    orgId: number,
  ): Promise<InstanceRegionMappingOutput[]> {
    try {
      const cacheKey = RedisCacheUtils.buildKey(
        CACHE_KEY_ASSET_MAPPING_REGION,
        orgId,
      )

      const cachedData = await this.redisCacheService
        .get(cacheKey)
        .catch((e) => this.logger.error(e.message, e.stack))

      if (cachedData) return cachedData
      const inventoryName = this.getClickhouseTableName(orgId, 'inventory')
      const costName = this.getClickhouseTableName(orgId, 'cost_daily_dim')
      const awsInventoryName = this.getClickhouseTableName(
        orgId,
        'aws_inventory',
      )

      const [inventoryExists, costExists, awsInventoryExists] =
        await Promise.all([
          this.clickhouseTableExists('analytics', inventoryName),
          this.clickhouseTableExists('analytics', costName),
          this.clickhouseTableExists('analytics', awsInventoryName),
        ])

      if (!inventoryExists) {
        this.logger.warn(
          `ClickHouse inventory table missing for org ${orgId}; returning empty instance region mappings.`,
        )
        return []
      }

      const inventoryTable = this.getClickhouseTable(orgId, 'inventory')
      const costTable = costExists
        ? this.getClickhouseTable(orgId, 'cost_daily_dim')
        : null
      const awsInventoryTable = awsInventoryExists
        ? this.getClickhouseTable(orgId, 'aws_inventory')
        : null

      const awsCte = awsInventoryTable
        ? `aws AS (
            SELECT
              resource_arn AS cloudId,
              state
            FROM ${awsInventoryTable}
          )`
        : `aws AS (
            SELECT
              '' AS cloudId,
              '' AS state
            WHERE 0
          )`

      const costCte = costTable
        ? `cost AS (
            SELECT
              resource_id,
              sum(cost_in_currency) AS total_cost
            FROM ${costTable}
            WHERE date >= today() - 30
            GROUP BY resource_id
          )`
        : `cost AS (
            SELECT
              '' AS resource_id,
              0 AS total_cost
            WHERE 0
          )`

      const query = `
        WITH
        ${awsCte},
        ${costCte}
        SELECT
          inv.provider AS provider,
          inv.region AS region,
          coalesce(
            JSONExtractString(inv.metadata, 'State'),
            JSONExtractString(inv.metadata, 'Status'),
            aws.state,
            'UNKNOWN'
          ) AS status,
          countDistinct(inv.cloudId) AS instanceCount,
          sum(coalesce(cost.total_cost, 0)) AS totalCost
        FROM ${inventoryTable} inv
        LEFT JOIN aws ON inv.cloudId = aws.cloudId
        LEFT JOIN cost ON inv.cloudId = cost.resource_id
        GROUP BY provider, region, status
        ORDER BY totalCost DESC
      `

      const rows = (await this.clickhouseService.query(query)) as Array<{
        provider: string
        region: string
        status: string
        instanceCount: number
        totalCost: number
      }>

      const regionMappingIndex = this.getRegionMappingIndex()
      const regionMap = new Map<
        string,
        {
          cost: number
          instanceCount: number
          instances: Map<
            string,
            {
              city: string
              country: string
              cost: number
              instanceCount: number
              instancesStatus: { status: string; instanceStatusCount: number }[]
            }
          >
        }
      >()

      rows.forEach((row) => {
        const providerKey = (row.provider || '').toUpperCase()
        const normalizedRegionId = this.normalizeRegionId(
          row.region,
          providerKey,
        )
        const regionMapping =
          regionMappingIndex.get(providerKey)?.get(normalizedRegionId) || null
        const regionKey = regionMapping?.region || 'New Region'
        const cityKey = regionMapping?.city || (row.region || 'REST')
        const countryKey = regionMapping?.country || (row.region || 'REST')
        const statusKey = this.normalizeResourceState(row.status)
        const entry =
          regionMap.get(regionKey) || {
            cost: 0,
            instanceCount: 0,
            instances: new Map(),
          }
        entry.cost += Number(row.totalCost) || 0
        entry.instanceCount += Number(row.instanceCount) || 0
        const instanceKey = `${cityKey}|${countryKey}`
        const instanceEntry =
          entry.instances.get(instanceKey) || {
            city: cityKey,
            country: countryKey,
            cost: 0,
            instanceCount: 0,
            instancesStatus: [],
          }
        instanceEntry.cost += Number(row.totalCost) || 0
        instanceEntry.instanceCount += Number(row.instanceCount) || 0
        const existingStatus = instanceEntry.instancesStatus.find(
          (status) => status.status === statusKey,
        )
        if (existingStatus) {
          existingStatus.instanceStatusCount += Number(row.instanceCount) || 0
        } else {
          instanceEntry.instancesStatus.push({
            status: statusKey,
            instanceStatusCount: Number(row.instanceCount) || 0,
          })
        }
        entry.instances.set(instanceKey, instanceEntry)
        regionMap.set(regionKey, entry)
      })

      const result = Array.from(regionMap.entries()).map(([region, data]) => ({
        region,
        instances: Array.from(data.instances.values()),
        instanceCount: data.instanceCount,
        cost: data.cost,
      }))

      // Update cache data
      await this.redisCacheService
        .set(cacheKey, result)
        .catch((error) =>
          this.logger.error(
            `getInstanceByRegionMappings: set redis cache failed! ${error}`,
          ),
        )

      return result
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async queryRegionStatusCost(orgId: number): Promise<any> {
    const query = Prisma.sql`
        select region_id, status, count::INT, total_cost
        from cloud_provider_driver.mv_cost_by_region
        where org_id = ${orgId}
      `
    return this.prisma.connectSlaveDB().$queryRaw<
      {
        region_id: string
        status: string
        count: number
        total_cost: number
      }[]
    >(query)
  }

  async addTagsToDb(
    orgId: number,
    tagType: TagType,
    tags: TaggingOutputInterface[],
  ): Promise<void> {
    try {
      const tagData = TagTransform(orgId, tagType, tags)
      const { count } = await this.tagService.createMany(tagData)
      this.logger.log(`Created ${count} new tags`)
    } catch (e) {
      this.logger.error('Sync tags to database failed ', e)
    }
  }

  async applyTagRuleToResource(
    orgId: number,
    policyIds: number[],
    dto: FindManyCloudResourcesDto,
  ): Promise<ServiceStatusInterface> {
    //Get resource in orgId
    const dbInstances = await this.findAll(orgId, dto)

    // Transform tag data
    const dataTags = dbInstances.nodes.map((resource) => {
      const { variant, id } = resource
      const tags = CloudTagUtils.getTagFromResource(variant)
      const instance = resource as any
      const provider = instance?.jobInfo?.integration?.provider
      return {
        provider,
        tags,
        cloudId: id,
      }
    })

    // #region Fetch api IAM service to get list tag rule by resource data
    let res: any
    try {
      res = await PlatformIAMUtils.bindingResourceByPolicy(
        orgId,
        policyIds,
        dataTags,
      )
      this.logger.log(`Fetch to IAM service success: ${res?.data?.length}`)
    } catch (errFetch) {
      PlatformIAMUtils.updatePolicyJobStatus(orgId, [
        {
          id: policyIds[0],
          impactedResources: 0,
          runStatus: PolicyJobStatus.ERROR,
        },
      ]).catch((e) => this.logger.error(`Fetch IAM failed!  ${e}`))
      throw new BadRequestException(`Fetch to IAM service error! ${errFetch}`)
    }
    // #endregion

    let allTag = []
    if (res?.data) {
      for (const resourceRule of res.data) {
        const tags = resourceRule?.tags || []
        try {
          // #region Remove tag mapping if it not exist in new tags rule
          const instance = dbInstances.nodes.find(
            (i) => i.id === resourceRule?.cloudId,
          )

          for (const t of instance.tags) {
            // check current tag have exists in new tag rule
            if (
              !tags.includes(t?.value) &&
              t?.type === TagType.SERVICE_CATEGORY
            ) {
              const policyId = CloudTagUtils.getPolicyIdFromTagValue(t?.value)
              // check remove tag policy change
              if (policyIds.length === 0 || policyIds.includes(policyId)) {
                await this.tagMappingService
                  .remove({
                    where: {
                      resourceDataId_tagId: {
                        tagId: t?.id,
                        resourceDataId: instance.id,
                      },
                    },
                  })
                  .catch((error) => {
                    this.logger.error(
                      `Delete tag mapping tagId ${t?.id} resourceDataId ${instance.id} failed! ${error}`,
                    )
                  })
              }
            }
          }
          // #endregion Remove

          if (tags && tags.length > 0) {
            allTag = allTag.concat(
              tags.filter((item) => allTag.indexOf(item) < 0),
            )

            const tagKey = process.env.SERVICE_CATEGORY_TAG_KEY

            if (allTag.length > 0) {
              const tagRule = CloudTagUtils.parseArrayStringTagToArrayObject(
                tagKey,
                allTag,
              )

              //Save tag to database
              await this.addTagsToDb(
                orgId,
                TagType.SERVICE_CATEGORY,
                tagRule,
              ).catch((err) => this.logger.error(err))
            }
          }
        } catch (e) {
          this.logger.error(
            `Create and apply tag for resource ${resourceRule?.cloudId} failed! `,
            e,
          )
        }
      }

      const tagsFromDb = await this.tagService.findAll({
        where: {
          isDeleted: { equals: false },
        },
      })

      const tagMappingData = TagMappingTransform(res?.data, tagsFromDb)

      // Get data mapping by policy before apply
      const historyDataMapingPolicies =
        await this.tagService.getSumDataMapingByPolicy(policyIds)

      const { count } = await this.tagMappingService.createMany(tagMappingData)

      // #region Remove tag not exists in tag rule
      const tagsDbAfterMapping = await this.tagService.findAll({
        where: {
          isDeleted: { equals: false },
          orgId: { equals: orgId },
        },
      })

      for (const tagdb of tagsDbAfterMapping) {
        const { id } = tagdb
        if (tagdb.tagMapping.length === 0) {
          await this.tagService
            .remove({
              where: {
                id: id,
              },
            })
            .catch((error) =>
              this.logger.error(`Delete tag id ${id} failed! ${error}`),
            )
        }
      }
      // #endregion

      //Update status run policy in IAM
      this.updateStatusRunPolicy(orgId, allTag, policyIds).catch((err) =>
        this.logger.log(err),
      )

      // Count resource data is applied policy and get name asset
      const dataMapingPolicies = await this.tagService.getSumDataMapingByPolicy(
        policyIds,
      )

      // Compare data mapping policy to get new resource was applied
      let serviceCategories: any
      if (dataMapingPolicies && dataMapingPolicies.length > 0) {
        const dataMapping: any[] = dataMapingPolicies[0]?.data
        serviceCategories = dataMapping
          .map((item) =>
            historyDataMapingPolicies[0]?.data.findIndex(
              (d) => d?.id === item?.id,
            ) < 0
              ? item?.resourceData?.name
              : '',
          )
          .filter((i) => !!i)
      }

      this.logger.log(`Save tag rule to database success ${count}`)
      return {
        count,
        data: serviceCategories,
      }
    }
  }

  async transformCloudResourceWithTag(
    resourceData: (ResourceData & {
      jobInfo: JobInfo & {
        integration: Integration
      }
    } & {
      tagMapping: TagMapping[]
    })[],
    tagType: TagType,
    orgId: number,
    accessToken?: string,
  ): Promise<
    (ResourceData & {
      jobInfo: JobInfo & {
        integration: Integration
      }
    } & {
      tagMapping: TagMapping[]
    })[]
  > {
    let orgCharts = []
    // #region check accessToken and fetch org chart from IAM
    if (accessToken) {
      try {
        orgCharts = await PlatformIAMUtils.getOrgCharts(orgId, accessToken)
      } catch (error) {
        this.logger.error(error)
      }
    }
    // #endregion

    const resourceDataCustom = resourceData.map((e) => {
      let tags = []
      for (const t of e.tagMapping) {
        const { key, type, value, id } = t.tag
        let departmentName = ''
        if (t?.tag.type === TagType.SERVICE_CATEGORY) {
          const orgChartId = value.split('-')[1]
          if (orgCharts.length > 0) {
            const orgDep = orgCharts.find((org) => org?.id === orgChartId)
            departmentName = orgDep?.label
            if (
              departmentName &&
              tags.findIndex((i) => i.name === departmentName) > -1
            ) {
              continue
            }
          }
        }
        tags.push({
          id,
          key,
          value,
          type,
          name: departmentName,
        })
      }
      if (tagType) tags = tags.filter((i) => i.type === tagType)
      return {
        ...e,
        tags: tags,
      }
    })

    return resourceDataCustom
  }

  async syncTagPolicy(integration: Integration, policyIds: number[]) {
    try {
      const { id: integrationId } = integration
      const jobInfos = await this.jobInfoService.findAll({
        where: {
          isDeleted: { equals: false },
          integrationId: { equals: integrationId },
          resourceType: {
            is: {
              category: {
                is: { name: { equals: ResourceCategoryEnum.TAG_MAPPING } },
              },
            },
          },
        },
      })
      for (const job of jobInfos) {
        if (job.status !== JobStatus.IN_PROGRESS) {
          const {
            id: jobId,
            // resourceType: { name },
          } = job

          this.resolveJobSyncPolicy(jobId, integration, policyIds).catch(
            (err) => this.logger.error(err),
          )
        }
      }
    } catch (e) {
      this.logger.log(e)
    }
  }

  async startSyncPolicy(
    orgId: number,
    policyIds: number[],
  ): Promise<ServiceStatusInterface> {
    try {
      const dto = {
        where: {
          jobInfo: {
            is: {
              integration: {
                is: {
                  orgId: {
                    equals: orgId,
                  },
                },
              },
            },
          },
          isDeleted: { equals: false },
        },
      }

      return await this.applyTagRuleToResource(orgId, policyIds, dto)
    } catch (e) {
      this.logger.error('Job tag mapping failed!', e)
      throw e
    }
  }

  async countByScope(orgId: number, filters: ScopeFilterDto[]) {
    const baseWhere = {
      jobInfo: {
        integration: {
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          isDeleted: false,
        },
      },
      isDeleted: false,
    }

    let podCount = 0
    let nsCount = 0

    const scopeFilterQuery = await PrismaUtils.buildScopeFilterQuery(
      filters,
      orgId,
      this.prisma,
    )

    const tagFilter = filters.find(
      (filter) => filter.type === ScopeTypeEnum.TAG,
    )

    if (tagFilter) {
      const tagFilterQuery = PrismaUtils.buildScopeFilterQueryForContainer(
        [tagFilter],
        orgId,
      )

      podCount = await this.prisma.containerPod.count({
        where: {
          isDeleted: false,
          AND: tagFilterQuery,
        },
      })

      nsCount = await this.prisma.containerNamespace.count({
        where: {
          isDeleted: false,
          AND: tagFilterQuery,
        },
      })
    }

    const rsCount = await this.prisma.resourceData.count({
      where: {
        AND: scopeFilterQuery,
        ...baseWhere,
      },
    })

    return {
      value: rsCount + podCount + nsCount,
    }
  }

  async countProductAssetByStatus(orgId: number, productId: number) {
    try {
      //TODO: [Container] Check resource data or container data
      const assetCount = await this.prisma.resourceData.groupBy({
        by: ['resourceState'],
        where: {
          jobInfo: {
            isDeleted: false,
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              ...VALID_INTEGRATION_WHERE,
            },
          },
          isDeleted: false,
          productMapping: {
            some: {
              productId: {
                equals: productId,
              },
              orgId: {
                equals: orgId,
              },
              isDeleted: false,
            },
          },
          // id:
          //   resourceDataIds && !ArrayUtils.isEmpty(resourceDataIds)
          //     ? {
          //         in: resourceDataIds,
          //       }
          //     : undefined,
        },
        having: {
          resourceState: {
            in: [ResourceDataState.RUNNING, ResourceDataState.STOPPED],
          },
        },
        _count: {
          id: true,
        },
      })

      const results = assetCount.map((item) => ({
        status: item.resourceState,
        count: item._count.id,
      }))

      //TODO: [Container] Check resource data or container data
      const countByStatusHasAlerts = await this.prisma.resourceData.count({
        where: {
          jobInfo: {
            isDeleted: false,
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              ...VALID_INTEGRATION_WHERE,
            },
          },
          isDeleted: false,
          productMapping: {
            some: {
              productId: {
                equals: productId,
              },
              orgId: {
                equals: orgId,
              },
              isDeleted: false,
            },
          },
          resourceState: {
            notIn: [ResourceDataState.RUNNING, ResourceDataState.STOPPED],
          },
        },
      })

      results.push({
        status: ResourceDataState.UNKNOWN,
        count: countByStatusHasAlerts,
      })
      return results
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findOneDetails(
    orgId: number,
    id: number,
  ): Promise<PrismaResourceDataDetail> {
    const baseWhere = {
      id,
      isDeleted: false,
      jobInfo: {
        integration: {
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          ...VALID_INTEGRATION_WHERE,
        },
      },
    }

    //TODO: [Container] Check resource data or container data
    const resource = await this.prisma.resourceData.findFirst({
      where: {
        ...baseWhere,
      },
      include: {
        jobInfo: {
          include: {
            integration: true,
            resourceType: {
              include: {
                category: true,
                utilChart: true,
              },
            },
          },
        },
        region: true,
      },
    })

    if (!resource)
      throw new BadRequestException(ErrorMessage.RESOURCE_DATA_NOT_FOUND)

    return resource
  }

  /**
   *
   * @param orgId: number
   * @param dto: GetCloudResourceDetailDto
   */
  async getCloudResourceDetail(
    orgId: number,
    dto: GetCloudResourceDetailDto,
  ): Promise<AssetDetailEntity> {
    let cloudId = dto.cloudId?.trim()
    if (!cloudId && dto.cloudName) {
      cloudId = await this.resolveCloudIdFromName(orgId, dto.cloudName)
    }
    if (!cloudId) {
      throw new BadRequestException('cloudId or cloudName is required')
    }
    const inventoryTable = this.getClickhouseTable(orgId, 'inventory')

    const awsInventoryName = this.getClickhouseTableName(orgId, 'aws_inventory')
    const azureInventoryName = this.getClickhouseTableName(
      orgId,
      'azure_inventory',
    )
    const gcpInventoryName = this.getClickhouseTableName(
      orgId,
      'gcp_inventory',
    )
    const azureCurName = this.getClickhouseTableName(orgId, 'azure_cur')
    const gcpCurName = this.getClickhouseTableName(orgId, 'gcp_cur')

    const [
      awsInventoryExists,
      azureInventoryExists,
      gcpInventoryExists,
      azureCurExists,
      gcpCurExists,
    ] = await Promise.all([
      this.clickhouseTableExists('analytics', awsInventoryName),
      this.clickhouseTableExists('analytics', azureInventoryName),
      this.clickhouseTableExists('analytics', gcpInventoryName),
      this.clickhouseTableExists('analytics', azureCurName),
      this.clickhouseTableExists('analytics', gcpCurName),
    ])

    const awsInventoryTable = awsInventoryExists
      ? `analytics.${awsInventoryName}`
      : null
    const azureInventoryTable = azureInventoryExists
      ? `analytics.${azureInventoryName}`
      : null
    const gcpInventoryTable = gcpInventoryExists
      ? `analytics.${gcpInventoryName}`
      : null
    const azureCurTable = azureCurExists ? `analytics.${azureCurName}` : null
    const gcpCurTable = gcpCurExists ? `analytics.${gcpCurName}` : null

    const escapedCloudId = this.escapeClickhouseLiteral(cloudId)

    const nameExpr = `
      coalesce(
        nullIf(JSONExtractString(inv.metadata, 'ResourceName'), ''),
        nullIf(JSONExtractString(inv.metadata, 'DBInstanceIdentifier'), ''),
        nullIf(JSONExtractString(inv.metadata, 'FunctionName'), ''),
        nullIf(JSONExtractString(inv.metadata, 'TableName'), ''),
        nullIf(
          arrayElement(
            splitByString('/', inv.cloudId),
            length(splitByString('/', inv.cloudId))
          ),
          ''
        ),
        nullIf(aws.resource_name, '')
      )
    `
    const resourceStateExpr = `
      coalesce(
        JSONExtractString(inv.metadata, 'State'),
        JSONExtractString(inv.metadata, 'Status'),
        aws.state,
        'UNKNOWN'
      )
    `
    const resourceTypeExpr = `
      coalesce(
        aws.resource_type,
        azure.resourceTypeLabel,
        gcp.resourceTypeLabel,
        inv.serviceType,
        inv.service
      )
    `

    const awsCte = awsInventoryTable
      ? `aws AS (
          SELECT
            resource_arn AS cloudId,
            resource_name,
            resource_type,
            account_id,
            state
          FROM ${awsInventoryTable}
        )`
      : `aws AS (
          SELECT
            '' AS cloudId,
            '' AS resource_name,
            '' AS resource_type,
            '' AS account_id,
            '' AS state
          WHERE 0
        )`

    const azureCurCte = azureCurTable
      ? `azure_cur AS (
          SELECT
            subscriptionId,
            subscriptionName,
            accountName
          FROM ${azureCurTable}
        )`
      : `azure_cur AS (
          SELECT
            '' AS subscriptionId,
            '' AS subscriptionName,
            '' AS accountName
          WHERE 0
        )`

    const gcpCurCte = gcpCurTable
      ? `gcp_cur AS (
          SELECT
            projectId,
            projectName
          FROM ${gcpCurTable}
        )`
      : `gcp_cur AS (
          SELECT
            '' AS projectId,
            '' AS projectName
          WHERE 0
        )`

    const azureCte = azureInventoryTable
      ? `azure AS (
          SELECT
            ai.id AS cloudId,
            ai.type AS resourceTypeLabel,
            ai.subscriptionId AS subscriptionId,
            anyLast(coalesce(ac.subscriptionName, ac.accountName)) AS integrationName
          FROM ${azureInventoryTable} ai
          LEFT JOIN azure_cur ac ON ac.subscriptionId = ai.subscriptionId
          GROUP BY ai.id, ai.type, ai.subscriptionId
        )`
      : `azure AS (
          SELECT
            '' AS cloudId,
            '' AS resourceTypeLabel,
            '' AS subscriptionId,
            '' AS integrationName
          WHERE 0
        )`

    const gcpCte = gcpInventoryTable
      ? `gcp AS (
          SELECT
            gi.name AS cloudId,
            coalesce(gi.asset_type, gi.display_name) AS resourceTypeLabel,
            gi.project_id AS projectId,
            anyLast(gc.projectName) AS integrationName
          FROM ${gcpInventoryTable} gi
          LEFT JOIN gcp_cur gc ON gc.projectId = gi.project_id
          GROUP BY gi.name, gi.asset_type, gi.display_name, gi.project_id
        )`
      : `gcp AS (
          SELECT
            '' AS cloudId,
            '' AS resourceTypeLabel,
            '' AS projectId,
            '' AS integrationName
          WHERE 0
        )`

    const query = `
      WITH
      ${awsCte},
      ${azureCurCte},
      ${gcpCurCte},
      ${azureCte},
      ${gcpCte}
      SELECT
        inv.cloudId AS cloudId,
        inv.provider AS provider,
        inv.integrationId AS integrationId,
        inv.region AS regionId,
        inv.tags AS tags_json,
        inv.metadata AS metadata_json,
        inv.serviceType AS serviceType,
        inv.service AS service,
        ${nameExpr} AS name,
        ${resourceStateExpr} AS resourceState,
        coalesce(azure.integrationName, gcp.integrationName, aws.account_id, inv.integrationId) AS integrationName,
        ${resourceTypeExpr} AS resourceTypeLabel,
        inv.created_at AS createdAt
      FROM ${inventoryTable} inv
      LEFT JOIN aws ON inv.cloudId = aws.cloudId
      LEFT JOIN azure ON inv.cloudId = azure.cloudId
      LEFT JOIN gcp ON inv.cloudId = gcp.cloudId
      WHERE inv.cloudId = '${escapedCloudId}'
      LIMIT 1
    `

    const rows = (await this.clickhouseService.query(query)) as Array<{
      cloudId: string
      provider: string
      integrationId: string
      regionId: string
      tags_json: string
      metadata_json: string
      serviceType: string
      service: string
      name: string
      resourceState: string
      integrationName: string
      resourceTypeLabel: string
      createdAt: string
    }>

    if (!rows.length) {
      throw new BadRequestException(ErrorMessage.RESOURCE_DATA_NOT_FOUND)
    }

    const row = rows[0]
    const tags = this.parseTagsJson(row.tags_json, orgId)
    const metadata = (() => {
      try {
        return row.metadata_json ? JSON.parse(row.metadata_json) : {}
      } catch (error) {
        this.logger.warn(`Failed to parse metadata JSON: ${error}`)
        return {}
      }
    })()

    const resourceType = this.mapServiceTypeToResourceType(
      row.serviceType || row.resourceTypeLabel || row.service,
    )
    const resourceCategory = this.mapServiceTypeToCategory(
      row.serviceType || row.resourceTypeLabel || row.service,
    )

    const resourceData = {
      cloudId: row.cloudId,
      name: row.name,
      resourceState: row.resourceState,
      variant: metadata,
      jobInfo: {
        integration: {
          provider: row.provider,
        },
        resourceType: {
          name: resourceType,
          category: {
            name: resourceCategory,
          },
        },
      },
    } as any

    let assetDetails = {}
    try {
      assetDetails = AssetDetailUtils.AssetDetailTransform(
        resourceType,
        resourceData,
      )
    } catch (error) {
      this.logger.warn(`Asset detail transform failed: ${error}`)
    }

    const details = AssetDetailUtils.renderAssetDetails(
      resourceType,
      assetDetails || {},
    )

    let utilizationChart: string[] = []
    try {
      utilizationChart = this.getUtilizationChartMetrics(resourceData) || []
    } catch (error) {
      this.logger.warn(`Utilization chart mapping failed: ${error}`)
    }

    return {
      cloudId: row.cloudId,
      name: row.name,
      provider: row.provider as CloudProvider,
      resourceType,
      resourceCategory,
      resourceState: row.resourceState,
      tags: this.formatTagsAsStrings(tags),
      details,
      utilizationChart,
    }
  }

  /**
   *
   * @param resourceData: PrismaResourceDataDetail
   */
  async transformCloudResourceDetail(
    resourceData: PrismaResourceDataDetail,
  ): Promise<AssetDetailEntity> {
    const {
      variant,
      jobInfo: {
        integration: { provider },
        resourceType: { utilChart },
      },
    } = resourceData
    const resourceType = resourceData?.jobInfo?.resourceType?.name
    const assetDetails = AssetDetailUtils.AssetDetailTransform(
      resourceType,
      resourceData,
    )

    const utilCharts = this.getUtilizationChartMetrics(resourceData)
    const allocatedTags = await AssetDetailUtils.getAllocatedTags(
      resourceData.id,
      this.prisma,
    )

    const providerTag =
      AssetDetailUtils.getTagValueFromVariant(provider, variant) || []

    const tags = [...allocatedTags, ...providerTag]

    return {
      id: resourceData.id,
      name: resourceData.name,
      cloudId: resourceData.cloudId,
      provider: provider as CloudProvider,
      resourceType: resourceType as ResourceTypeEnum,
      resourceCategory: resourceData.jobInfo.resourceType.category
        .name as ResourceCategoryEnum,
      resourceState: resourceData.resourceState,
      tags,
      details: AssetDetailUtils.renderAssetDetails(
        provider === CloudProvider.ALC &&
          resourceType === ResourceTypeEnum.CE_LOAD_BALANCER
          ? 'ALC_SERVER_LOAD_BALANCER'
          : resourceType,
        assetDetails,
      ),
      utilizationChart: utilCharts,
    }
  }

  getUtilizationChartMetrics(resourceData: PrismaResourceDataDetail) {
    const {
      jobInfo: {
        integration: { provider },
        resourceType: { utilChart, name: resourceTypeName },
      },
    } = resourceData
    const variant: any = resourceData.variant

    if (resourceTypeName === ResourceTypeEnum.CE_LOAD_BALANCER) {
      switch (provider) {
        case CloudProvider.AWS:
          {
            switch (variant.Type) {
              case AWS_LOADBALANCER.APPLICATION:
                return [
                  PerformanceMetricsTypeEnum.LOAD_BALANCER_APPLICATION_AWS_REQUEST_COUNT_METRIC,
                  PerformanceMetricsTypeEnum.LOAD_BALANCER_APPLICATION_AWS_PROCESSED_BYTES_METRIC,
                ]
              case AWS_LOADBALANCER.NETWORK:
                return [
                  PerformanceMetricsTypeEnum.LOAD_BALANCER_NETWORK_AWS_PROCESSED_BYTES_METRIC,
                ]
              case AWS_LOADBALANCER.GATEWAY:
                return [
                  PerformanceMetricsTypeEnum.LOAD_BALANCER_GATEWAY_AWS_PROCESSED_BYTES_METRIC,
                ]
              default:
                break
            }
          }
          break
        case CloudProvider.GCP:
          return [
            PerformanceMetricsTypeEnum.LOAD_BALANCER_GCP_REQUEST_BYTES_METRIC,
            PerformanceMetricsTypeEnum.LOAD_BALANCER_GCP_RESPONSE_BYTES_METRIC,
          ]
        case CloudProvider.AZURE:
          return [
            PerformanceMetricsTypeEnum.LOAD_BALANCER_AZURE_BYTE_COUNT_METRIC,
          ]

        default:
          break
      }
    }

    const mappedCharts =
      UTILIZATION_CHART_MAP?.[resourceTypeName]?.[provider] || []
    if (mappedCharts.length) {
      return mappedCharts
    }

    if (Array.isArray(utilChart)) {
      const charts = utilChart.filter(
        (item) => item.status && item.provider === provider,
      )
      charts.sort((a, b) => a.sort - b.sort)
      const utilCharts = charts.map((item) => item.chart)
      if (utilCharts.length) {
        return utilCharts
      }
    }

    if (resourceTypeName === ResourceTypeEnum.CE_INSTANCE) {
      return [
        PerformanceMetricsTypeEnum.CPU_UTILIZATION,
        PerformanceMetricsTypeEnum.MEMORY_USAGE,
      ]
    }

    return []
  }

  async parseCloudResourceAdditionalFields(
    resourceData: PrismaResourceDataDetail,
  ): Promise<any> {
    const resourceType = resourceData.jobInfo.resourceType
      .name as ResourceTypeEnum
    const service = this.resourceRouting.getCloudService(resourceType)
    try {
      return service.extractVariant(resourceData)
    } catch (e) {
      this.logger.error(e)
      return {}
    }
  }

  async getAttachedDisks(
    orgId: number,
    dto: GetAttachedCloudResourceDetailDto,
  ): Promise<DiskDetailEntity[]> {
    const { id } = dto
    const raw = await this.findOneDetails(orgId, id)
    const service = this.resourceRouting.getCloudService(
      ResourceTypeEnum.CE_VOLUME,
    )
    try {
      return await service.listByCeInstanceId(raw)
    } catch (e) {
      this.logger.warn(e)
      return []
    }
  }

  async getAttachedNetworks(
    orgId: number,
    dto: GetAttachedCloudResourceDetailDto,
  ): Promise<ElasticIpDetailEntity[]> {
    const { id } = dto
    const raw = await this.findOneDetails(orgId, id)
    const service = this.resourceRouting.getCloudService(
      ResourceTypeEnum.CE_ELASTIC_IP,
    )
    try {
      return await service.listByCeInstanceId(raw)
    } catch (e) {
      this.logger.warn(e)
      return []
    }
  }

  async getAttachedSubnetByVpc(
    orgId: number,
    dto: GetAttachedCloudResourceDetailDto,
  ): Promise<SubnetDetailEntity[]> {
    const { id } = dto
    const raw = await this.findOneDetails(orgId, id)
    const service = this.resourceRouting.getCloudService(
      ResourceTypeEnum.CE_NETWORK,
    )
    try {
      return await service.listSubnets(raw)
    } catch (e) {
      this.logger.warn(e)
      return []
    }
  }

  async getAttachedImage(
    orgId: number,
    dto: GetAttachedCloudResourceDetailDto,
  ): Promise<CeImageDetailEntity> {
    const { id } = dto
    const raw = await this.findOneDetails(orgId, id)
    const service = this.resourceRouting.getCloudService(
      ResourceTypeEnum.CE_INSTANCE,
    )
    try {
      return await service.getImage(raw)
    } catch (e) {
      this.logger.warn(e)
    }
  }

  async getAttachedNetworkInterfacesByInstance(
    orgId: number,
    dto: GetAttachedCloudResourceDetailDto,
  ): Promise<AttachNetworkInterfaceEntity[]> {
    const { id } = dto
    const raw = await this.findOneDetails(orgId, id)
    const service = this.resourceRouting.getCloudService(
      ResourceTypeEnum.CE_NETWORK_INTERFACE,
    )
    try {
      return await service.listByCeInstanceId(raw)
    } catch (e) {
      this.logger.warn(e)
      return []
    }
  }

  async getAttachedHostProperty(
    orgId: number,
    dto: GetAttachedCloudResourceDetailDto,
  ): Promise<AttachHostPropertyEntity[]> {
    const { id } = dto
    const raw = await this.findOneDetails(orgId, id)
    const service = this.resourceRouting.getCloudService(
      ResourceTypeEnum.CE_HOST,
    )
    try {
      return await service.listByCeHostId(raw)
    } catch (e) {
      this.logger.warn(e)
      return []
    }
  }

  async attachedPrivateIpAddress(
    orgId: number,
    dto: GetAttachedCloudResourceDetailDto,
  ): Promise<AttachNetworkInterfacePrivateIpAddressEntity> {
    const { id } = dto
    const raw = await this.findOneDetails(orgId, id)
    const service = this.resourceRouting.getCloudService(
      ResourceTypeEnum.CE_NETWORK_INTERFACE,
    )
    try {
      return await service.listPrivateIpAddress(raw)
    } catch (e) {
      this.logger.warn(e)
      return {}
    }
  }

  async attachedSecurityGroupPermissions(
    orgId: number,
    dto: GetAttachedCloudResourceDetailDto,
  ): Promise<AttachSecurityGroupPermissionsEntity> {
    const { id } = dto
    const raw = await this.findOneDetails(orgId, id)
    const service = this.resourceRouting.getCloudService(
      ResourceTypeEnum.CE_SECURITY_GROUP,
    )
    try {
      return await service.listSecurityGroupPermissions(raw)
    } catch (e) {
      this.logger.warn(e)
      return {}
    }
  }

  async getAttachedRulesFirewall(
    orgId: number,
    dto: GetAttachedCloudResourceDetailDto,
  ) {
    const { id } = dto
    const raw = await this.findOneDetails(orgId, id)
    const service = this.resourceRouting.getCloudService(
      ResourceTypeEnum.CE_FIREWALL,
    )
    try {
      return await service.listRulesByCeFirewall(raw)
    } catch (e) {
      this.logger.warn(e)
      return []
    }
  }

  async getAttachedLoadBalancer(
    orgId: number,
    dto: GetAttachedCloudResourceDetailDto,
  ) {
    const { id } = dto
    const raw = await this.findOneDetails(orgId, id)
    const service = this.resourceRouting.getCloudService(
      ResourceTypeEnum.CE_LOAD_BALANCER,
    )
    try {
      return await service.listZoneLoadBalancer(raw)
    } catch (e) {
      this.logger.warn(e)
      return []
    }
  }

  async getAttachedVPC(orgId: number, dto: GetAttachedCloudResourceDetailDto) {
    const { id } = dto
    const raw = await this.findOneDetails(orgId, id)
    const service = this.resourceRouting.getCloudService(
      ResourceTypeEnum.CE_NETWORK,
    )
    try {
      return await service.listCIDRAssociationVPC(raw)
    } catch (e) {
      this.logger.warn(e)
      return []
    }
  }

  async getAssetOverview(orgId: number): Promise<AssetOverview[]> {
    const inventoryTable = this.getClickhouseTable(orgId, 'inventory')
    const query = `
      SELECT
        'Cloud Providers' AS title,
        countDistinct(provider) AS total,
        1 AS ordered,
        0 AS trend
      FROM ${inventoryTable}
      UNION ALL
      SELECT
        'Cloud Accounts' AS title,
        countDistinct(integrationId) AS total,
        2 AS ordered,
        0 AS trend
      FROM ${inventoryTable}
      UNION ALL
      SELECT
        'Assets' AS title,
        count() AS total,
        3 AS ordered,
        countIf(toDate(created_at) = today() - 1) AS trend
      FROM ${inventoryTable}
    `

    const rows = (await this.clickhouseService.query(query)) as AssetOverview[]
    return rows.map((row) => ({
      title: row.title,
      total: Number(row.total),
      ordered: row.ordered ? Number(row.ordered) : undefined,
      trend: row.trend ? Number(row.trend) : undefined,
    }))
  }

  /**
   * Retrieves an overview of untagged assets for a given organization.
   * Not including assets that are tagged by Cloudverse
   *
   * cached for 1 hour
   *
   * @param {number} orgId - The ID of the organization.
   * @returns {Promise<UntaggedAssetOverview>} - A promise that resolves to an overview of untagged assets.
   */
  async getUntaggedAssetOverview(
    orgId: number,
  ): Promise<UntaggedAssetOverview> {
    // Build the Redis cache key
    const redisKey = RedisCacheUtils.buildKey(
      this.getUntaggedAssetOverview.name,
      orgId,
    )

    // Attempt to retrieve cached data
    const cacheData = await this.redisCacheService.get<UntaggedAssetOverview>(
      redisKey,
    )
    if (cacheData) return cacheData

    // Retrieve the IDs of tagged assets
    const taggedAssets = await this.getUserTaggedResourcesIds(orgId)

    // Create promises for counting total assets and retrieving integrations
    const totalAssetsCountPromise = this.prisma.resourceData.count({
      where: {
        jobInfo: {
          isDeleted: false,
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            isDeleted: false,
          },
        },
        isDeleted: false,
      },
    })

    const integrationsPromise = this.prisma.integration.findMany({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        isDeleted: false,
        jobInfo: {
          some: {
            isDeleted: false,
            resourceData: {
              some: {
                isDeleted: false,
                id: {
                  notIn: taggedAssets,
                },
              },
            },
          },
        },
      },
      select: {
        provider: true,
      },
    })

    // Await the results of the promises
    const [totalAssetsCount, integrations] = await Promise.all([
      totalAssetsCountPromise,
      integrationsPromise,
    ])

    // Create a set of distinct cloud service providers
    const listDistinctCSP = new Set(integrations.map((item) => item.provider))

    // Construct the result object
    const result: UntaggedAssetOverview = {
      untaggedCount: totalAssetsCount - taggedAssets.length,
      totalAsset: totalAssetsCount,
      totalCloudProvider: listDistinctCSP.size,
      totalAccount: integrations.length,
    }

    // Cache the result
    this.redisCacheService
      .set(redisKey, result, { ttl: DURATION._1_HOUR_S })
      .catch((error) =>
        this.logger.error(
          `getUntaggedAssetOverview: set redis cache failed! ${error}`,
        ),
      )

    return result
  }

  async getNonProductionAssetOverview(
    orgId: number,
  ): Promise<NonProductionAssetOverview> {
    const productionAsset = await this.getProductionTaggedResourcesIds(orgId)

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const select = Prisma.sql`
        SELECT COALESCE(COUNT(rd."id"), 0)::integer
        FROM cloud_provider_driver.resource_data rd
            INNER JOIN TempJobInfo tji ON rd."jobInfoId" = tji."id"
        WHERE rd."isDeleted" = false
            AND rd."resourceState" = 'RUNNING'`

    const query = Prisma.sql`
      WITH TempJobInfo AS (
        SELECT ji."id", i."provider"
        FROM cloud_provider_driver.job_info ji
            INNER JOIN cloud_provider_driver.integration i ON ji."integrationId" = i."id"
            ${orgQuery.join}
        WHERE
          ${orgQuery.where}
          AND i."isDeleted" = false
      ),
      TempJobInfoFilter AS (
        SELECT ji."id", ji."integrationId"
        FROM cloud_provider_driver.job_info ji
            INNER JOIN cloud_provider_driver.resource_data rd ON rd."jobInfoId" = ji."id"
        WHERE ji."id" IS NOT NULL
        ${
          productionAsset.length > 0
            ? Prisma.sql`AND rd."id" NOT IN (${Prisma.join(productionAsset)})`
            : Prisma.empty
        }
      ),
      TempIntegration AS (
        SELECT i."id"
        FROM cloud_provider_driver.integration i
            INNER JOIN TempJobInfoFilter t ON t."integrationId" = i."id"
            ${orgQuery.join}
        WHERE i."id" IS NOT NULL
            AND ${orgQuery.where}
            AND i."isDeleted" = FALSE
      )

      SELECT
      (
          ${select}
      ) as total_assets_count,
      (
          ${select}
          ${
            productionAsset.length > 0
              ? Prisma.sql`AND rd."id" NOT IN (${Prisma.join(productionAsset)})`
              : Prisma.empty
          }
      ) as non_production_count,
      (
         SELECT json_agg(json_build_object('provider', i."provider"))
         FROM cloud_provider_driver.integration i
         WHERE i."id" IN (SELECT id from TempIntegration)
       ) as integrations`

    const result = await this.prisma.connectSlaveDB().$queryRaw<
      {
        total_assets_count: number
        non_production_count: number
        integrations: { provider: string }[]
      }[]
    >(query)

    const totalAssetsCount: number = result[0].total_assets_count
    const nonProductionCount: number = result[0].non_production_count
    const integrations: { provider: string }[] = result[0].integrations
    const listDistinctCSP = new Set(integrations.map((item) => item.provider))

    return {
      nonProductionCount: nonProductionCount,
      totalAsset: totalAssetsCount,
      totalCloudProvider: listDistinctCSP.size,
      totalAccount: integrations.length,
    }
  }

  async getTrendChart(
    orgId: number,
    dto: AssetTrendChartQueryDto,
  ): Promise<AssetTrendChart[]> {
    const { providers, startDate, endDate, type, filter, drilldownId } = dto
    const { provider } = filter || {}
    if (!providers && !drilldownId && drilldownId !== 0) {
      throw new BadRequestException('provider or drilldownId is required')
    }

    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_ASSET_TREND_CHART,
      orgId,
      providers ? 'providers' : 'drilldown',
      type,
      drilldownId,
      moment(startDate).format(DATE_FORMAT.DATE).toString(),
      moment(endDate).format(DATE_FORMAT.DATE).toString(),
      provider,
    )
    const catchData = await this.redisCacheService
      .get(cacheKey)
      .catch((e) => this.logger.error(e.message, e.stack))
    if (catchData) return catchData

    let result: any
    if (providers) {
      result = await this.getTrendChartProviders(orgId, dto)
    } else {
      result = await this.getTrendChartDrilldown(orgId, dto)
    }

    // Update cache data
    this.redisCacheService
      .set(cacheKey, result)
      .catch((error) =>
        this.logger.error(`getTrendChart: set redis cache faild! ${error}`),
      )
    return result
  }

  async getTrendChartDrilldown(
    orgId: number,
    dto: AssetTrendChartQueryDto,
  ): Promise<AssetTrendChart[]> {
    const { startDate, endDate, type, filter, drilldownId } = dto
    const { provider } = filter || {}
    const integrations = await this.prisma.integration.findMany({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        isDeleted: false,
        provider: provider,
      },
    })
    const integrationIds = integrations.map((item) => item.id)
    if (integrationIds?.length) {
      let drilldownChild = await this.prisma.resourceDrilldown.findMany({
        where: {
          parentId: drilldownId,
        },
      })

      if (!drilldownChild) drilldownChild = []
      if (!drilldownId) {
        drilldownChild.push({
          id: null,
          parentId: 0,
          name: ResourceCategoryNameEnum.REST,
          type: ResourceDrilldownTypeEnum.REST,
          position: drilldownChild.length + 1,
        })
      }

      const resourceType = await this.prisma.resourceDrilldownMapping.findMany({
        where: {
          resourceDrilldownId: {
            in: drilldownChild.map((item) => item.id).filter((id) => id),
          },
        },
        include: {
          resourceDrilldown: true,
        },
      })

      const resourceTypeMapping = {}
      resourceType.forEach((item) => {
        resourceTypeMapping[item.resourceTypeId] = item.resourceDrilldown.type
      })

      const drilldownMap = {}
      const assetsCount = await this.prisma.statisticDaily.findMany({
        where: {
          integrationId: {
            in: integrationIds,
          },
          date: {
            gte: moment.utc(startDate).startOf('day').toISOString(),
            lte: moment.utc(endDate).endOf('day').toISOString(),
          },
          type: {
            in: [StatisticalTypeEnum.DRILLDOWN_COUNT],
          },
          resourceDrilldownType: {
            in: drilldownChild
              .map((item) => item.type)
              .filter((type) => type !== ResourceDrilldownTypeEnum.REST),
          },
        },
      })

      assetsCount.forEach((item) => {
        const date = moment(item.date).format(DATE_FORMAT.DATE)
        if (!drilldownMap[item.resourceDrilldownType]) {
          drilldownMap[item.resourceDrilldownType] = {}
        }
        drilldownMap[item.resourceDrilldownType][date] = {
          asset: item.value,
          cost: 0,
          date: date,
        }
      })
      const listAssetsCacheKey = `GetAssetByResourceTypeIds-${JSON.stringify(
        integrationIds,
      )}`

      let listAssets: any
      try {
        listAssets = await this.redisCacheService.get(listAssetsCacheKey)
      } catch (e) {
        this.logger.warn(
          `Failed to get cache from: ${listAssetsCacheKey}, err: ${e}`,
        )
      }
      if (!listAssets || !listAssets?.length) {
        listAssets = await this.getAssetByResourceTypeIds(integrationIds)
      }

      this.redisCacheService
        .set(listAssetsCacheKey, listAssets, {
          ttl: DURATION._1_HOUR_S,
        })
        .catch((e) => {
          this.logger.warn(
            `Failed to set cache for ${listAssetsCacheKey}, err: ${e}`,
          )
        })

      const cloudMapping = {}
      const restCategoryType = !drilldownId
        ? ResourceDrilldownTypeEnum.REST
        : undefined
      const cloudIds = listAssets.map((item) => {
        cloudMapping[item.cloudId] =
          resourceTypeMapping[item.jobInfo.resourceType.id] || restCategoryType
        return item.cloudId
      })

      let cloudIdsWhereRaw = ''
      if (cloudIds?.length) {
        const listCloudIds = cloudIds.map((item) => `('${item.toLowerCase()}')`)
        cloudIdsWhereRaw = `
          AND EXISTS (
            SELECT 1
            FROM (
                VALUES ${listCloudIds.join(', ')}
            ) AS list_cloud (id)
            where list_cloud.id = LOWER(cd."cloudId")
          )
        `
      }

      const rawQuery = `
      SELECT cd."cloudId", cd."amountInUsd", cd."startDate"
      FROM cloud_provider_driver.cost_daily cd
      LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = cd."jobInfoId"
      LEFT JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
      WHERE
      i."isDeleted" = false
      AND i."orgId" = ${orgId}
      ${startDate ? `AND cd."startDate" >= '${startDate.toISOString()}'` : ''}
      ${endDate ? `AND cd."startDate" <= '${endDate.toISOString()}'` : ''}
      ${cloudIdsWhereRaw}
      ${provider ? `AND i."provider" = '${provider}'` : ''}
      `
      this.logger.log('DEBUG: rawQuery in function trendChart', rawQuery)
      const costAssets = await this.prisma
        .connectSlaveDB()
        .$queryRawUnsafe<Array<{ id: number; key: string; value: string }>>(
          rawQuery,
        )

      costAssets.forEach((item: any) => {
        const date = moment(item.startDate).format(DATE_FORMAT.DATE)
        const drilldownType = cloudMapping[item.cloudId]
        const amount = item.amountInUsd

        if (!drilldownMap[drilldownType]) {
          drilldownMap[drilldownType] = {}
        }

        if (drilldownMap[drilldownType][date]) {
          drilldownMap[drilldownType][date].cost += amount
        } else {
          drilldownMap[drilldownType][date] = {
            asset: 0,
            cost: amount,
            date: date,
          }
        }
      })

      const drilldownArr = []
      drilldownChild.forEach((item) => {
        let data = []

        if (drilldownMap[item.type]) {
          const drilldownValues = Object.values(drilldownMap[item.type])
          switch (type) {
            case TrendChartTypeEnum.WEEKLY:
              data = this.trendChartGroupByWeekly(drilldownValues)
              break
            case TrendChartTypeEnum.MONTHLY:
              data = this.trendChartGroupByMonthly(drilldownValues)
              break
            default:
              data = this.trendChartGroupByDaily(drilldownValues)
              break
          }
        }

        const child = {
          name: item.name,
          drilldownId: item.id,
          data: data,
        }

        drilldownArr.push(child)
      })

      return drilldownArr
    }

    return []
  }

  trendChartGroupByDaily(values = []) {
    const data = []
    values.forEach((item: AssetTrendChartDataInterface) => {
      item = this.transformAssetTrendChartOutput(item)
      data.push(item)
    })

    return data
  }

  trendChartGroupByWeekly(values = []) {
    const data = []
    const groupBy = {}
    values.forEach((item: AssetTrendChartDataInterface) => {
      const week = moment(item.date).format('WW')
      const year = moment(item.date).format('YYYY')
      if (!groupBy[`${year}-${week}`]) {
        groupBy[`${year}-${week}`] = []
      }
      groupBy[`${year}-${week}`].push(item)
    })

    const groupByValues = Object.values(groupBy)
    groupByValues.forEach((items: AssetTrendChartDataInterface[]) => {
      const cost = items.reduce((sum, item) => (sum += item.cost), 0)
      const asset = items.reduce((sum, item) => (sum += item.asset), 0)
      const sortDate = _.sortBy(items, (obj) => obj.date)
      const item: AssetTrendChartDataInterface = {
        date: moment(new Date(sortDate[0].date))
          .startOf('week')
          .format(DATE_FORMAT.DATE),
        cost: cost,
        asset: asset,
      }

      const option = this.transformAssetTrendChartOutput(item)
      data.push(option)
    })
    return data
  }

  trendChartGroupByMonthly(values = []) {
    const data = []
    const groupBy = {}
    values.forEach((item: AssetTrendChartDataInterface) => {
      const month = moment(item.date).format('MM')
      const year = moment(item.date).format('YYYY')
      if (!groupBy[`${year}-${month}`]) {
        groupBy[`${year}-${month}`] = []
      }
      groupBy[`${year}-${month}`].push(item)
    })

    const groupByValues = Object.values(groupBy)
    groupByValues.forEach((items: AssetTrendChartDataInterface[]) => {
      const cost = items.reduce((sum, item) => (sum += item.cost), 0)
      const asset = items.reduce((sum, item) => (sum += item.asset), 0)
      const item: AssetTrendChartDataInterface = {
        date: moment(items[0].date).startOf('month').format(DATE_FORMAT.DATE),
        cost: cost,
        asset: asset,
      }
      const option = this.transformAssetTrendChartOutput(item)
      data.push(option)
    })
    return data
  }

  async getTrendChartProviders(
    orgId: number,
    dto: AssetTrendChartQueryDto,
  ): Promise<AssetTrendChart[]> {
    const { startDate, endDate, type } = dto
    const integrations = await this.prisma.integration.findMany({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        isDeleted: false,
      },
    })

    const integrationIds = integrations.map((item) => item.id)
    if (integrationIds?.length) {
      const providersMap = {}
      const countAssets = await this.prisma.statisticDaily.findMany({
        where: {
          integrationId: {
            in: integrations.map((item) => item.id),
          },
          date: {
            gte: moment.utc(moment(startDate).startOf('day')).toISOString(),
            lte: moment.utc(moment(endDate).endOf('day')).toISOString(),
          },
          type: {
            in: [StatisticalTypeEnum.ASSETS_COUNT],
          },
        },
      })

      countAssets.forEach((item) => {
        const date = moment(item.date).format(DATE_FORMAT.DATE)
        if (!providersMap[item.provider]) {
          providersMap[item.provider] = {}
        }
        providersMap[item.provider][date] = {
          asset: item.value,
          cost: 0,
          date: date,
        }
      })

      let costByProvider = []
      try {
        costByProvider = await this.getCostDailyByProvider(orgId, {
          startDate: moment.utc(startDate).startOf('day').toDate(),
          endDate: moment.utc(endDate).startOf('day').toDate(),
        })
      } catch (error) {
        this.logger.warn(`Failed to get cost by provider: ${error.message}`)
      }

      costByProvider.forEach((item) => {
        const date = moment(item.date).format(DATE_FORMAT.DATE)
        const provider = item.key
        const amount = item.amountInUsd
        if (!providersMap[provider]) {
          providersMap[provider] = {}
        }

        if (providersMap[provider][date]) {
          providersMap[provider][date].cost += amount
        } else {
          providersMap[provider][date] = {
            asset: 0,
            cost: amount,
            date: date,
          }
        }
      })

      const providerArr = []
      const providers = Object.values(CloudProvider)
      providers.forEach((provider) => {
        let data = []
        if (providersMap[provider]) {
          const providerValues = Object.values(providersMap[provider])
          switch (type) {
            case TrendChartTypeEnum.WEEKLY:
              data = this.trendChartGroupByWeekly(providerValues)
              break
            case TrendChartTypeEnum.MONTHLY:
              data = this.trendChartGroupByMonthly(providerValues)
              break
            default:
              data = this.trendChartGroupByDaily(providerValues)
              break
          }
        }

        const child = {
          name: provider,
          data: data,
        }

        providerArr.push(child)
      })

      return providerArr
    }
    return []
  }

  async getCostDailyByProvider(
    orgId: number,
    queryCost: { startDate?: Date; endDate?: Date; cloudIds?: string[] },
  ): Promise<CostSumModel[]> {
    const { startDate, endDate } = queryCost
    const orgQuery = IntegrationUtils.getStringSqlOrgIdQueryStatement(orgId)
    const rawQuery = `
    WITH
      list_cloud(id) AS (
        SELECT LOWER(rd."cloudId") FROM cloud_provider_driver.resource_data rd
        LEFT JOIN cloud_provider_driver.job_info ji ON rd."jobInfoId" = ji.id
        LEFT JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
        ${orgQuery.join}
        WHERE i."isDeleted" = false
        AND ${orgQuery.where}
        AND ji."isDeleted" = false
        AND rd."isDeleted" = false
      )

    SELECT cd."id", cd."amountInUsd", cd."startDate", i."provider"
    FROM cloud_provider_driver.cost_daily cd
    LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = cd."jobInfoId"
    LEFT JOIN cloud_provider_driver.integration i ON i.id = ji."integrationId"
    ${orgQuery.join}
    WHERE
      i."isDeleted" = false
      AND ${orgQuery.where}
      ${startDate ? `AND cd."startDate" >= '${startDate.toISOString()}'` : ''}
      ${endDate ? `AND cd."startDate" <= '${endDate.toISOString()}'` : ''}
      AND EXISTS (
        SELECT 1
        FROM list_cloud
        where list_cloud.id = LOWER(cd."cloudId")
      )
    `
    this.logger.log(
      'DEBUG: rawQuery in function getCostDailyByProvider',
      rawQuery,
    )
    const cost = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<Array<{ id: number; key: string; value: string }>>(
        rawQuery,
      )

    return cost.map((item: any) => ({
      key: item.provider,
      amountInUsd: item.amountInUsd,
      date: item.startDate,
    }))
  }

  transformAssetTrendChartOutput(
    item: AssetTrendChartDataInterface,
  ): AssetTrendChartDataInterface {
    item.cost = +item.cost.toFixed(2)
    item.date = moment(item.date).toISOString()
    return item
  }

  async getAssetByResourceTypeIds(integrationIds: number[]): Promise<any[]> {
    const assets = await this.prisma.withExtension().resourceData.findMany({
      where: {
        jobInfo: {
          integrationId: {
            in: integrationIds?.length ? integrationIds : undefined,
          },
        },
        isDeleted: false,
      },
      select: {
        cloudId: true,
        jobInfo: {
          select: {
            resourceType: {
              select: {
                id: true,
              },
            },
          },
        },
      },
    })
    return assets
  }

  async getAttachedSpotInstanceBlockDevice(
    orgId: number,
    dto: GetAttachedCloudResourceDetailDto,
  ): Promise<AttachedSpotInstanceBlockDeviceEntity[]> {
    const { id } = dto
    const raw = await this.findOneDetails(orgId, id)
    const service = this.resourceRouting.getCloudService(
      ResourceTypeEnum.CE_SPOT_INSTANCE,
    )
    try {
      return await service.listBlockDeviceByCeSpotInstance(raw)
    } catch (e) {
      this.logger.warn(e)
      return []
    }
  }

  /**
   * Get Top 5 Asset Types
   * @param orgId
   * @returns
   */
  async getDashboardTopAssetType(
    orgId: number,
  ): Promise<DashboardTopAssetType[]> {
    const { nodes } = await this.findAll(orgId, {})
    const dashboardAsset = DashboardTopAssetTransform(nodes)

    return dashboardAsset
  }

  // FIXME: Put this data to statistics, and query from statistics, not like this.
  async getDashboardAssetCountTrendEntity(
    orgId: number,
  ): Promise<DashboardAssetCountTrendEntity[]> {
    //TODO: [Container] Check resource data or container data
    const resources = await this.prisma.withExtension().resourceData.findMany({
      where: {
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            ...VALID_INTEGRATION_WHERE,
          },
        },
        resourceCreatedTime: {
          not: null,
        },
        isDeleted: false,
      },
      include: {
        jobInfo: {
          include: {
            integration: true,
          },
        },
      },
    })
    const objResourceDates: {
      [key: string]: moment.Moment[]
    } = {}
    for (const r of resources) {
      const provider = r.jobInfo.integration.provider
      if (!(provider in objResourceDates)) {
        objResourceDates[provider] = []
      }
      objResourceDates[provider] = objResourceDates[provider].concat(
        DateUtil.getListDate(moment(r.resourceCreatedTime), moment()),
      )
    }
    const res: {
      [key: string]: DashboardAssetCountTrendEntity
    } = {}
    Object.keys(objResourceDates).forEach((provider: CloudProvider) => {
      for (const date_moment of objResourceDates[provider]) {
        const key = `${date_moment.format(DATE_FORMAT.YM)}-${provider}`
        if (!(key in res)) {
          res[key] = {
            date: date_moment.startOf('month').toDate(),
            provider,
            count: 0,
          }
        }
        res[key].count += 1
      }
    })
    return Object.values(res).sort((a, b) => {
      return a.date > b.date ? 1 : -1
    })
  }

  async getDashboardTopAssetSpendTypeThisMonth(
    orgId: number,
  ): Promise<DashboardTopSpendAsset[]> {
    const { nodes } = await this.findAll(orgId, {
      queryCost: {
        startDate: moment().utc().startOf('month').toDate(),
        endDate: moment().utc().endOf('date').toDate(),
      },
    })

    return DashboardTopAssetSpendTransform(nodes).map((a) => ({
      ...a,
      assets: a.assets
        .filter((a) => a.total > 0)
        .sort((a, b) => {
          return a.total > b.total ? -1 : 1
        }),
    }))
  }

  private buildPerspectiveCondition(
    perspective: PerspectiveInputType,
  ): Prisma.ResourceDataWhereInput {
    if (!(perspective?.id && perspective.type && perspective.onlySelected)) {
      return {}
    }
    switch (perspective?.type) {
      case PerspectiveType.PRODUCT:
      case PerspectiveType.CUSTOMER:
        return {
          productMapping: {
            some: {
              productId: perspective.id,
            },
          },
        }
      case PerspectiveType.COMMON_SERVICE:
        return {
          commonServiceMapping: {
            some: {
              AND: [
                {
                  commonServiceId: perspective.id,
                },
                {
                  isDeleted: false,
                },
              ],
            },
          },
        }
    }
    return {}
  }

  private buildPerspectiveIncludeMapping(
    perspective: PerspectiveInputType,
  ): Prisma.ResourceDataInclude {
    if (!(perspective?.id && perspective.type)) {
      return {}
    }

    switch (perspective.type) {
      case PerspectiveType.PRODUCT:
      case PerspectiveType.CUSTOMER:
        return {
          productMapping: {
            where: {
              productId: perspective.id,
            },
            select: {
              productId: true,
              resourceDataId: true,
              percentValue: true,
              assetType: true,
            },
            take: 1,
          },
        }
      case PerspectiveType.COMMON_SERVICE:
        return {
          commonServiceMapping: {
            where: {
              commonServiceId: perspective.id,
            },
            select: {
              commonServiceId: true,
              resourceDataId: true,
            },
            take: 1,
          },
        }
    }

    return {}
  }

  async buildQueryAssetTagFilterForPerspective(
    orgId: number,
    query: FindManyCloudResourcesDto,
    accessToken?: string,
    tagFilterOperator?: ScopeOperatorEnum,
  ): Promise<PaginatedAssetForProduct> {
    const {
      tagType,
      skip,
      take,
      filter,
      scopeFilter,
      customOrderBy,
      isFetchAll,
      excludeAssets,
      perspective,
      ...dto
    } = query
    const jobInfoIs = dto?.where?.jobInfo?.is

    const where: Prisma.ResourceDataWhereInput = {
      AND: [
        {
          ...dto.where,
          isDeleted: false,
          jobInfo: {
            is: {
              ...jobInfoIs,
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                ...VALID_INTEGRATION_WHERE,
              },
            },
          },
        },
        tagFilterOperator === ScopeOperatorEnum.IS
          ? {
              OR: [
                {
                  id: {
                    notIn:
                      excludeAssets && excludeAssets.length > 0
                        ? excludeAssets
                        : [],
                  },
                },
                ...PrismaUtils.buildOnlyTagFilterQuery(scopeFilter),
              ],
            }
          : {
              // excludeAssets = tagged Assets
              // if Operator = IS_NOT, then find tagged Assets
              AND: [
                {
                  id: {
                    in:
                      excludeAssets && excludeAssets.length > 0
                        ? excludeAssets
                        : [],
                  },
                },
                ...PrismaUtils.buildOnlyTagFilterQuery(scopeFilter),
              ],
            },
        // build perspective condition (product, customer, common service)
        this.buildPerspectiveCondition(perspective),
        ...PrismaUtils.buildFilterQuery(filter),
        ...(await PrismaUtils.buildScopeFilterQuery(
          scopeFilter,
          orgId,
          this.prisma,
          true,
        )),
      ],
    }

    const include = {
      jobInfo: {
        include: {
          resourceType: true,
          integration: true,
        },
      },
      tagMapping: {
        include: {
          tag: true,
        },
      },
      region: true,
    }

    const customOrderByQuery = PrismaUtils.buildOrderByQuery(customOrderBy)

    try {
      //TODO: [Container] Check resource data or container data
      const resourceData = await this.prisma
        .withExtension()
        .resourceData.findMany({
          ...dto,
          skip: isFetchAll ? undefined : skip || 0,
          take: isFetchAll ? undefined : take || 10,
          where,
          include,
          orderBy: customOrderByQuery,
        })

      const nodes = await this.getCloudResourceData(
        resourceData,
        tagType,
        orgId,
        accessToken,
      )

      return await this.helperService.paginated<PaginatedAssetForProduct>(
        ModelNameEnum.resourceData,
        where,
        nodes,
        isFetchAll ? undefined : skip || 0,
        isFetchAll ? undefined : take || 10,
      )
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async getAssetForProductByPagination(
    orgId: number,
    query: GetAssetForProductDto,
    accessToken?: string,
  ): Promise<PaginatedAssetForProduct> {
    const {
      skip,
      take,
      filter,
      scopeFilter,
      customOrderBy,
      isFetchAll,
      excludeAssets,
      perspective,
      fromDate,
      toDate,
      ...dto
    } = query

    let isIncludeUntagQuery = undefined
    //convert account tag to integration id
    let convertedScopeFilter: ScopeFilterType[] = []

    if (scopeFilter?.length > 0) {
      convertedScopeFilter = await Promise.all(
        scopeFilter?.map(async (filter) => {
          if (
            filter.type === ScopeTypeEnum.TAG &&
            (filter.values as number[]).includes(UNTAGGED_VALUE)
          ) {
            isIncludeUntagQuery = { operator: filter.operator }
          }
          if (filter.type === ScopeTypeEnum.ACCOUNT_TAG) {
            const accountTagResult =
              await this.prisma.accountTagMapping.findMany({
                select: {
                  integrationId: true,
                },
                where: {
                  tagId: {
                    in: filter.values as number[],
                  },
                },
              })
            const integrationIds = accountTagResult
              .map((tag) => tag.integrationId)
              .filter((value, index, self) => self.indexOf(value) === index)

            return {
              ...filter,
              values: integrationIds,
            }
          }
          return filter
        }),
      )
    }

    const where = {
      AND: [
        {
          isDeleted: { equals: false },
          jobInfo: {
            is: {
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                ...VALID_INTEGRATION_WHERE,
              },
            },
          },
        },
        {
          id: {
            notIn:
              excludeAssets && excludeAssets.length > 0 ? excludeAssets : [],
          },
        },
        // build perspective condition (product, customer, common service)
        this.buildPerspectiveCondition(perspective),
        ...PrismaUtils.buildFilterQuery(filter),
        ...(await PrismaUtils.buildScopeFilterQuery(
          convertedScopeFilter,
          orgId,
          this.prisma,
        )),
      ],
    }

    // Prisma.ResourceDataInclude
    const include = {
      jobInfo: {
        include: {
          resourceType: true,
          integration: true,
        },
      },
      region: true,

      ...this.buildPerspectiveIncludeMapping(perspective),

      tagMapping: {
        select: {
          tag: {
            select: {
              id: true,
              key: true,
              value: true,
              type: true,
            },
          },
        },
      },
    }

    try {
      const customOrderByQuery = PrismaUtils.buildOrderByQuery(customOrderBy)

      // TODO: [Container] Check resource data or container data

      // get resourceData which has tag

      if (isIncludeUntagQuery) {
        const taggedResourceIds = await this.getUserTaggedResourcesIds(orgId)
        const { excludeAssets } = query

        // Filter out tagged resources
        query.excludeAssets = taggedResourceIds.concat(excludeAssets || [])

        return await this.buildQueryAssetTagFilterForPerspective(
          orgId,
          {
            ...query,
          },
          accessToken,
          isIncludeUntagQuery.operator,
        )
      }

      const resourceData = await this.prisma
        .withExtension()
        .resourceData.findMany({
          ...dto,
          skip: isFetchAll ? undefined : skip || 0,
          take: isFetchAll ? undefined : take || 10,
          where,
          include,
          orderBy: customOrderByQuery,
        })

      const tagFilter = (convertedScopeFilter || []).find(
        (filter) => filter.type === ScopeTypeEnum.TAG,
      )

      const resourceIds = resourceData.map((item) => item.id)

      const havingSnapshot =
        fromDate &&
        toDate &&
        perspective.type !== PerspectiveType.COMMON_SERVICE

      let assetMtdCostMap: Map<number, AssetFinancialAttribule> = new Map()

      if (perspective.id && havingSnapshot) {
        const mtdRange = { from: fromDate, to: toDate }

        const assetMtdCosts =
          await this.costDailyService.aggregateProductAssetCost(
            orgId,
            perspective.id,
            mtdRange,
            resourceIds,
          )

        assetMtdCostMap = new Map(
          assetMtdCosts.map((assetMtdCost) => [
            assetMtdCost.resourceDataId,
            {
              trueCost: assetMtdCost.trueCost,
              onDemandCost: assetMtdCost.onDemandCost,
              usageQuantity: assetMtdCost.usageQuantity,
              usageUnit: assetMtdCost.usageUnit,
            },
          ]),
        )
      }

      const nodes: AssetForProductEntity[] = resourceData.map((item) => {
        const { region, regionId } = item

        if (regionId) {
          const regionWithLabel = {
            ...region,
            label: `${region.name} - ${region.city}`,
          }
          item.region = regionWithLabel
        }
        const tags = []

        for (const t of item.tagMapping) {
          const { key, type, value, id } = t.tag
          tags.push({
            id,
            key,
            value,
            type,
          })
        }

        let selectedValue: any
        let assetType: any

        if (perspective.id) {
          if (perspective.type === PerspectiveType.COMMON_SERVICE) {
            const commonServiceMapping = item.commonServiceMapping[0]
            selectedValue = commonServiceMapping ? 100 : undefined
          } else {
            const productMapping = item.productMapping[0]
            selectedValue = productMapping?.percentValue
            assetType = productMapping?.assetType
          }
        }

        const accruedCost = havingSnapshot
          ? assetMtdCostMap?.get(item.id)?.trueCost || item.accruedCost
          : item.accruedCost || 0

        const usageQuantity = assetMtdCostMap?.get(item.id)?.usageQuantity || 0

        const usageUnit =
          assetMtdCostMap?.get(item.id)?.usageUnit || AssetUsageUnit.HRS

        const onDemandCost =
          assetMtdCostMap?.get(item.id)?.onDemandCost || accruedCost

        const baseProps: AssetForProductEntity = {
          id: item.id,
          cloudId: item.cloudId,
          accruedCost,
          onDemandCost,
          usageQuantity,
          usageUnit,
          jobInfo: item.jobInfo as any,
          region: item.region,
          regionId: item.regionId,
          zoneId: item.zoneId,
          name: item.name,
          isDeleted: item.isDeleted,
          resourceState: item.resourceState,
          resourceCreatedTime: item.resourceCreatedTime,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
          selectedValue,
          assetType,
        }

        return {
          ...baseProps,
          tags,
          availablePercent: 100,
        }
      })

      if (tagFilter) {
        const tagFilterQuery = PrismaUtils.buildScopeFilterQueryForContainer(
          [tagFilter],
          orgId,
        )

        const pods = await this.prisma.containerPod.findMany({
          where: {
            isDeleted: false,
            AND: tagFilterQuery,
          },
        })

        const namespaces = await this.prisma.containerNamespace.findMany({
          where: {
            isDeleted: false,
            AND: tagFilterQuery,
          },
        })

        const podNodes = await this.formatContainer(
          orgId,
          pods,
          ContainerType.POD,
        )

        const namespaceNodes = await this.formatContainer(
          orgId,
          namespaces,
          ContainerType.NAMESPACE,
        )

        nodes.push(...podNodes)
        nodes.push(...namespaceNodes)
      }

      return await this.helperService.paginated<PaginatedAssetForProduct>(
        ModelNameEnum.resourceData,
        where,
        nodes,
        isFetchAll ? undefined : skip || 0,
        isFetchAll ? undefined : take || 10,
      )
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async formatContainer(
    orgId: number,
    containers: any[],
    type: ContainerType,
    dateRange: Partial<DateRange> = {},
  ) {
    const nodes = []

    const costAndProvider = await this.costAndProviderByContainer(
      orgId,
      containers.map((container) => container.name),
      type,
      dateRange,
    )

    for (const container of containers) {
      const extras = costAndProvider[container.name]

      nodes.push({
        region: {
          name: extras?.region?.name,
          city: extras?.region?.city,
        },
        accruedCost: extras?.cost || 0,
        onDemandCost: extras?.cost || 0,
        usageQuantity: 0,
        usageUnit: 'hour',
        jobInfo: {
          integrationId: null,
          resourceType: {
            label: type,
            name: type,
          },
          integration: {
            isDeleted: null,
            provider: extras?.provider,
          },
        },
        id: container.id,
        cloudId: container.cloudId,
        name: container.name,
        isDeleted: container.isDeleted,
        resourceState: container.resourceState,
        resourceCreatedTime: container.resourceCreatedTime,
        updatedAt: container.updatedAt,
        createdAt: container.createdAt,
        percentValue: container.percentValue,
      })
    }

    return nodes
  }

  async costAndProviderByContainer(
    orgId: number,
    names: string[],
    type: ContainerType,
    dateRange: Partial<DateRange> = {},
  ): Promise<
    Record<
      string,
      {
        cost: number
        provider?: string
        region: {
          name: string
          city: string
        }
        account: string
      }
    >
  > {
    const { from, to } = dateRange
    const typeLabel = type === ContainerType.POD ? 'K8sPod' : 'K8sNamespace'

    const costQuery:
      | K8sPrisma.K8sPodCostFindManyArgs
      | K8sPrisma.K8sNamespaceCostFindManyArgs = {
      where: {
        [typeLabel]: {
          name: {
            in: names,
            mode: 'insensitive',
          },
          k8sCluster: {
            orgId,
          },
        },
        createdAt: {
          gte: from,
          lte: to,
        },
      },
      include: {
        [typeLabel]: {
          select: {
            name: true,
            k8sCluster: {
              select: {
                cloudverseId: true,
              },
            },
          },
        },
      },
    }

    const costs =
      type === ContainerType.POD
        ? await this.k8sPrisma.k8sPodCost.findMany(
            costQuery as K8sPrisma.K8sPodCostFindManyArgs,
          )
        : await this.k8sPrisma.k8sNamespaceCost.findMany(
            costQuery as K8sPrisma.K8sNamespaceCostFindManyArgs,
          )

    const providerQuery = {
      where: {
        id: {
          in: costs.map((i: any) => i[typeLabel]?.k8sCluster?.cloudverseId),
        },
      },
      include: {
        jobInfo: {
          include: {
            integration: {
              select: {
                name: true,
                provider: true,
              },
            },
          },
        },
      },
    }

    const providers = await this.prisma
      .withExtension()
      .resourceData.findMany(providerQuery)
    const providerMap: Record<string, any> = _.groupBy(providers, 'id')

    const rawResult = _(costs)
      .groupBy(`${typeLabel}.name`)
      .map((costs, name) => {
        const resourceDataId = costs[0][typeLabel]?.k8sCluster?.cloudverseId

        return {
          [name]: {
            cost: _.sumBy(costs, 'totalCost'),
            provider:
              providerMap[resourceDataId][0]?.jobInfo?.integration?.provider,
            account: providerMap[resourceDataId][0]?.jobInfo?.integration?.name,
            region: {
              name: providerMap[resourceDataId][0]?.region?.name,
              city: providerMap[resourceDataId][0]?.region?.city,
            },
          },
        }
      })
      .value()

    const result = _.merge.apply(null, rawResult)

    return result
  }

  async getAssetsByIds(
    ids: Array<number>,
    select: Prisma.ResourceDataSelect = {
      id: true,
      name: true,
    },
  ) {
    // check length of ids
    if (ids?.length === 0) return []
    //TODO: [Container] Check resource data or container data
    return await this.prisma.withExtension().resourceData.findMany({
      where: {
        id: {
          in: ids,
        },
        isDeleted: false,
      },
      select,
    })
  }

  async getDrilldownChildIdMap(
    drilldownIds: number[],
  ): Promise<Record<string, number | null>> {
    const drilldownsByParent = await this.prisma.resourceDrilldown.groupBy({
      by: ['parentId'],
      _count: {
        _all: true,
      },
      where: {
        parentId: { in: drilldownIds },
      },
    })

    return drilldownsByParent.reduce((res, curr) => {
      const { parentId, _count: count } = curr
      res[parentId] = count._all
      return res
    }, {})
  }

  getResourceTypeKey(value: string): string {
    for (const resourceTypeKey in ResourceTypeEnum) {
      if (value === ResourceTypeEnum[resourceTypeKey]) {
        return resourceTypeKey
      }
    }
  }

  async summarizeAssetFromCategory(
    orgId: number,
    drilldownId: number,
    provider?: CloudProvider,
  ): Promise<AssetStatsOutput[]> {
    const drilldownChilds = await this.prisma.resourceDrilldown.findMany({
      where: {
        parentId: drilldownId,
      },
    })

    const drilldownIds = drilldownChilds.map((i) => i.id)
    const drilldownChildIdMap = await this.getDrilldownChildIdMap(drilldownIds)

    const resourceDrilldownMappings =
      await this.prisma.resourceDrilldownMapping.findMany({
        where: {
          resourceDrilldownId: {
            in: drilldownIds,
          },
        },
        include: {
          resourceDrilldown: true,
        },
      })

    const resourceTypeMap: AssetMap<{
      value: string
    }> = {}

    resourceDrilldownMappings.forEach((i) => {
      const { id, name, type } = i.resourceDrilldown

      resourceTypeMap[i.resourceTypeId] = {
        name,
        value: type,
        drilldownId: drilldownChildIdMap[id] ? id : null,
      }
    })
    const key = `DrilldownAssets-OrgId-${orgId}`
    let assets: any
    try {
      assets = await this.redisCacheService.get(key)
    } catch (e) {
      this.logger.warn(`Failed to get cached data from key: ${key}, err: ${e}`)
    }
    if (!assets || !assets?.length) {
      assets = await this.prisma.withExtension().resourceData.findMany({
        where: {
          isDeleted: false,
          jobInfo: {
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              provider,
              isDeleted: false,
            },
          },
        },
        select: {
          jobInfo: {
            select: {
              resourceType: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
          },
          cloudId: true,
        },
      })
      this.redisCacheService
        .set(key, assets, {
          ttl: DURATION._1_HOUR_S,
        })
        .catch((e) => {
          this.logger.warn(
            `Failed to set cache data for key: ${key}, err: ${e}`,
          )
        })
    }

    const cloudMap: AssetMap<{
      value: string
      type: string
    }> = {}

    const cloudIds = assets.map((i) => {
      cloudMap[i.cloudId] = {
        name:
          resourceTypeMap[i.jobInfo.resourceType.id]?.name ||
          ResourceCategoryNameEnum.REST,
        value:
          resourceTypeMap[i.jobInfo.resourceType.id]?.value ||
          ResourceDrilldownTypeEnum.REST,
        drilldownId:
          resourceTypeMap[i.jobInfo.resourceType.id]?.drilldownId || null,
        type: this.getResourceTypeKey(i.jobInfo.resourceType.name),
      }

      return i.cloudId
    })

    const costs = await this.getResourceCostMonthly(
      orgId,
      moment.utc().startOf('month').toDate(),
      moment.utc().endOf('day').toDate(),
      cloudIds,
    )

    const costMap: Record<string, number> = costs.reduce((acc, curr) => {
      const { cloudId } = curr
      acc[cloudId] = curr.sumInUsd
      return acc
    }, {})

    const summaryMap: AssetMap<{
      asset: number
      cost: number
      types?: string[]
    }> = {}

    cloudIds.forEach((cloudId) => {
      const { name, value, drilldownId, type } = cloudMap[cloudId]

      if (value in summaryMap) {
        summaryMap[value].cost += costMap[cloudId] || 0
        summaryMap[value].asset += 1

        if (!summaryMap[value].types.includes(type)) {
          summaryMap[value].types.push(type)
        }
      } else {
        summaryMap[value] = {
          name,
          drilldownId,
          types: [type],
          asset: 1,
          cost: costMap[cloudId] || 0,
        }
      }
    })

    const rest = summaryMap[ResourceDrilldownTypeEnum.REST]
    delete summaryMap[ResourceDrilldownTypeEnum.REST]
    const assetCategories = Object.keys(summaryMap).map((i) => summaryMap[i])
    return !drilldownId && rest ? [...assetCategories, rest] : assetCategories
  }

  async summarizeAssetFromProvider(orgId: number): Promise<AssetStatsOutput[]> {
    const assets = await this.getResourceByOrgId(orgId)
    const cloudIds = assets.map((i) => i.cloudId)

    const costs = await this.getResourceCostMonthly(
      orgId,
      moment.utc().startOf('month').toDate(),
      moment.utc().endOf('day').toDate(),
      cloudIds,
    )

    const costMap: Record<string, number> = costs.reduce((acc, curr) => {
      const { cloudId } = curr
      acc[cloudId.toLowerCase()] = curr.sumInUsd
      return acc
    }, {})

    const costByProviderMapping = assets.reduce((result, current) => {
      const key = _.get(current, 'jobInfo.integration.provider') || ''
      return {
        ...result,
        [key]:
          (result[key] || 0) + (costMap[current.cloudId.toLowerCase()] || 0),
      }
    }, {})

    const results = _(assets)
      .groupBy('jobInfo.integration.provider')
      .map((groupedAssets, key): AssetResult => {
        return {
          name: key,
          asset: groupedAssets.length,
          cost: costByProviderMapping[key] || 0,
          drilldownId: 0,
        }
      })
      .value()

    return results
  }

  async summarizeAsset(
    orgId: number,
    dto: AssetStatsDto,
  ): Promise<AssetStatsOutput[]> {
    const { drilldownId, provider, groupByProvider } = dto

    if (!drilldownId && drilldownId !== 0 && !groupByProvider) {
      throw new BadRequestException('drilldownId is required')
    }

    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_KEY_ASSET_OVERVIEW_PIE_CHART,
      provider,
      drilldownId,
      groupByProvider,
      orgId,
    )

    const cachedResult = await this.redisCacheService
      .get(cacheKey)
      .catch((e: Error) => this.logger.error(e.message, e.stack))

    if (cachedResult) return cachedResult

    let result: AssetStatsOutput[]

    if (groupByProvider) {
      result = await this.summarizeAssetFromProvider(orgId)
    } else {
      result = await this.summarizeAssetFromCategory(
        orgId,
        drilldownId,
        provider,
      )
    }

    this.redisCacheService
      .set(cacheKey, result)
      .catch((e: Error) =>
        this.logger.error(
          `summarizeAsset: set redis cache failed! ${e.message}`,
        ),
      )

    return result
  }

  private async resolveJob(
    jobId: number,
    integration: Integration,
    service: CloudResourceInterface,
    resourceTypeName: string,
    resourceTypeLabel: string,
  ): Promise<any> {
    let syncResults: any
    const { orgId } = integration
    let jobStatus = JobStatus.SUCCESS
    try {
      if (service.fetchAll) {
        const cloudResources = await service.fetchAll(jobId, integration)
        if (
          cloudResources?.syncStatus &&
          cloudResources?.syncStatus === JobStatus.ERROR
        ) {
          jobStatus = JobStatus.ERROR
        } else {
          await this.syncCloudResourceToDb(
            orgId,
            jobId,
            integration,
            cloudResources,
            resourceTypeName,
            resourceTypeLabel,
          )

          this.logger.log(
            `Job ${jobId} type ${resourceTypeLabel} success. Integration: ${
              integration.id
            } - ${integration.provider}. Cloud resources count: ${
              cloudResources?.cloudData
                ? cloudResources.cloudData?.length
                : cloudResources.length
            }`,
          )
        }
      } else {
        jobStatus = JobStatus.NOT_AVAILABLE
        this.logger.warn(
          `Job ${jobId} not available. Integration: ${integration.id} - ${integration.provider}.`,
        )
      }
    } catch (e) {
      jobStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobId} Integration: ${integration.id} - ${integration.provider} type ${resourceTypeLabel} failed!`,
        e,
      )
    }

    await this.jobInfoService.update({
      where: { id: jobId },
      data: { status: { set: jobStatus } },
    })
    return syncResults
  }

  private async findAll(
    orgId: number,
    query: FindManyCloudResourcesDto = {},
    accessToken?: string,
    select?: Prisma.ResourceDataSelect, // ✅ Explicit select param
  ): Promise<PaginatedCloudResource> {
    const {
      queryCost,
      excludeAssets,
      tagType,
      skip,
      take,
      filter,
      scopeFilter,
      customOrderBy,
      isFetchAll,
      tagConditionName,
      ...dto
    } = query

    const jobInfoIs = dto?.where?.jobInfo?.is
    const isDeleted = jobInfoIs?.integration?.is?.isDeleted

    const where = {
      AND: [
        {
          ...dto.where,
          isDeleted: { equals: false },
          jobInfo: {
            is: {
              ...jobInfoIs,
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                isDeleted,
              },
            },
          },
        },
        ...PrismaUtils.buildFilterQuery(filter),
        ...(await PrismaUtils.buildScopeFilterQuery(
          scopeFilter,
          orgId,
          this.prisma,
        )),
      ],
    }

    const defaultInclude = {
      jobInfo: {
        include: {
          resourceType: { include: { category: true } },
          integration: true,
        },
      },
      tagMapping: {
        include: { tag: true },
      },
      region: true,
    }

    const orderBy = PrismaUtils.buildOrderByQuery(customOrderBy)

    try {
      const findArgs: any = {
        ...dto,
        skip,
        take: isFetchAll ? undefined : take,
        where,
        orderBy,
      }

      if (select) {
        // When using select, we need to ensure all required fields are included
        findArgs.select = {
          ...select,
          // Core fields that are always needed
          id: true,
          cloudId: true,
          name: true,
          jobInfoId: true,
          variant: true,
          isDeleted: true,
          resourceState: true,
          resourceCreatedTime: true,
          region: true,
          regionId: true,
          // Complete jobInfo with all required fields
          jobInfo: {
            select: {
              id: true,
              name: true,
              resourceTypeId: true,
              integrationId: true,
              status: true,
              isDeleted: true,
              createdAt: true,
              updatedAt: true,
              resourceType: {
                include: { category: true },
              },
              integration: true,
            },
          },
          tagMapping: {
            include: { tag: true },
          },
        }
      } else {
        findArgs.include = defaultInclude
      }

      const resourceData = await this.prisma
        .withExtension()
        .resourceData.findMany(findArgs)

      const enrichedData = resourceData.map((item: any) => {
        if (item.regionId && item.region) {
          const regionWithLabel = {
            id: item.region.id,
            name: item.region.name,
            city: item.region.city,
            country: item.region.country,
            label: `${item.region.name} - ${item.region.city}`,
          }
          return { ...item, region: regionWithLabel }
        }
        return item
      })

      const nodes = await this.getCloudResourceData(
        enrichedData,
        tagType,
        orgId,
        accessToken,
      )

      return await this.helperService.paginated<PaginatedCloudResource>(
        ModelNameEnum.resourceData,
        where,
        nodes,
        skip,
        take,
      )
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async getCloudResourceData(
    resourceData: (ResourceData & {
      jobInfo: JobInfo & {
        integration: Integration
      }
    } & {
      tagMapping: TagMapping[]
    })[],
    tagType: TagType,
    orgId: number,
    accessToken?: string,
  ): Promise<ResourceDataTransformedInterface[]> {
    const resourceDataCustom = await this.transformCloudResourceWithTag(
      resourceData,
      tagType,
      orgId,
      accessToken,
    )

    return resourceDataCustom
  }

  private async updateStatusRunPolicy(
    orgId: number,
    tagPolicy: string[],
    policyIds: number[] = [],
  ): Promise<void> {
    const policies = CloudTagUtils.getListPolicyIdFromTag(tagPolicy)

    const sumDataByPolicy = await this.tagService.getSumDataMapingByPolicy(
      policies,
    )

    const dataStatusPolicy =
      sumDataByPolicy.length > 0
        ? sumDataByPolicy.map((item) => ({
            id: item.id,
            impactedResources: item.count,
            runStatus: PolicyJobStatus.COMPLETED,
          }))
        : [
            {
              id: policyIds[0],
              impactedResources: 0,
              runStatus: PolicyJobStatus.COMPLETED,
            },
          ]

    await PlatformIAMUtils.updatePolicyJobStatus(orgId, dataStatusPolicy)
      .then(() => {
        this.logger.log(
          `Update status run policy success! orgId: ${orgId} data: ${JSON.stringify(
            dataStatusPolicy,
          )}`,
        )
      })
      .catch((e) => this.logger.error(`Fetch IAM failed!  ${e}`))
  }

  private async resolveJobSyncPolicy(
    jobId: number,
    integration: Integration,
    policyIds: number[],
  ) {
    const { orgId, id: integrationId } = integration
    await this.jobInfoService.update({
      where: { id: jobId },
      data: { status: { set: JobStatus.IN_PROGRESS } },
    })
    let jobStatus = JobStatus.SUCCESS
    try {
      const dto = {
        where: {
          jobInfo: {
            is: {
              integration: {
                is: {
                  id: {
                    equals: integrationId,
                  },
                },
              },
            },
          },
          isDeleted: { equals: false },
        },
      }
      const batchPayload = await this.applyTagRuleToResource(
        orgId,
        policyIds,
        dto,
      )
      if (batchPayload) {
        this.logger.log(
          `Job tag mapping ${jobId} success. Integration: ${integration.id} - ${integration.provider}. Tag mapping count: ${batchPayload.count}`,
        )
        // save tag in database
      } else {
        jobStatus = JobStatus.NOT_AVAILABLE
        this.logger.warn(
          `Job tag mapping ${jobId} not available. Integration: ${integration.id} - ${integration.provider}.`,
        )
      }
    } catch (e) {
      jobStatus = JobStatus.ERROR
      this.logger.error(`Job tag mapping ${jobId} failed!`, e)
    }

    await this.jobInfoService.update({
      where: { id: jobId },
      data: { status: { set: jobStatus } },
    })
  }

  async summarizeNewlyAddedAssets(
    orgId: number,
    date: Date = new Date(),
  ): Promise<NewlyAddedAssetsSummary> {
    const to = moment(date).utc().startOf('day').toDate()
    const from = moment(to).subtract(24, 'h').toDate()

    const resourceDataWhere: Prisma.ResourceDataCountArgs['where'] = {
      isDeleted: false,
      jobInfo: {
        integration: {
          isDeleted: false,
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        },
      },
    }

    const newAssetsPromise = this.prisma.withExtension().resourceData.findMany({
      where: {
        ...resourceDataWhere,
        createdAt: {
          gte: from,
          lt: to,
        },
      },
      select: {
        jobInfo: {
          select: {
            integration: {
              select: {
                provider: true,
                id: true,
              },
            },
          },
        },
      },
    })

    const totalAssetCountPromise = this.prisma.resourceData.count({
      where: resourceDataWhere,
    })

    const [newAssets, totalAssetCount] = await Promise.all([
      newAssetsPromise,
      totalAssetCountPromise,
    ])

    const providerSet = new Set()
    const accountSet = new Set()

    newAssets.forEach((newAsset) => {
      providerSet.add(newAsset.jobInfo.integration.provider)
      accountSet.add(newAsset.jobInfo.integration.id)
    })

    return {
      newAssetCount: newAssets.length,
      totalAssetCount,
      providerCount: providerSet.size,
      accountCount: accountSet.size,
    }
  }

  async getTenantCostAnomaliesAssets(
    orgId: number,
    query: FindManyTenantAnomalyCloudResourcesDto,
  ): Promise<PaginatedAssetDetailsForAnomaly> {
    const { date, orderBy, skip, take } = query
    const utcDate = moment(date).utc().startOf('day').toDate()
    const orderByQuery = this.orderByBuilder(orderBy)
    const snapshotResourceQuery = {
      where: {
        integration: {
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        },
        date: {
          equals: utcDate,
        },
      },
    }
    const totalCount = await this.prisma.snapshotResource.count({
      ...snapshotResourceQuery,
    })
    const snapshots = await this.prisma
      .withExtension()
      .snapshotResource.findMany({
        ...snapshotResourceQuery,
        orderBy: orderByQuery,
        include: {
          integration: {
            select: {
              provider: true,
              name: true,
            },
          },
        },
        skip: skip ? skip : PaginationConstant.DEFAULT_SKIP,
        take: take ? take : PaginationConstant.DEFAULT_TAKE,
      })

    // Don't need skip/take here since we are fetching the resources based on the snapshot
    const resources = await this.prisma.withExtension().resourceData.findMany({
      where: {
        id: {
          in: snapshots.map((item) => item.resourceDataId),
        },
        jobInfo: {
          integration: {
            isDeleted: false,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
        },
        isDeleted: false,
      },
      select: {
        id: true,
        isDeleted: true,
      },
    })
    const isActiveMapping = {}
    resources.forEach((item) => {
      isActiveMapping[item.id] = !item.isDeleted
    })

    const nodes = snapshots.map((item) => ({
      ...item,
      id: item.resourceDataId,
      provider: item.integration?.provider,
      account: item.integration?.name,
      resourceState: isActiveMapping[item.resourceDataId]
        ? item.resourceState
        : ResourceDataState.DELETED,
      isDeleted: !isActiveMapping[item.resourceDataId],
    }))

    return {
      nodes,
      totalCount: totalCount || nodes.length,
      pageInfo: {
        currentPage: 1,
        hasNextPage: false,
        hasPrevPage: false,
        nodeCount: nodes.length,
      },
    }
  }

  private orderByBuilder(orderBy: any) {
    Object.keys(orderBy).forEach((key) => {
      switch (key) {
        case 'account': {
          orderBy['integration'] = {
            name: orderBy['account'],
          }
          delete orderBy['account']
          break
        }
        case 'provider': {
          orderBy['integration'] = {
            provider: orderBy['provider'],
          }
          delete orderBy['provider']
          break
        }
      }
    })
    return orderBy
  }

  async getPerspectiveCostAnomaliesAssets(
    orgId: number,
    dto: FindManyPerspectiveAnomalyCloudResourcesDto,
  ): Promise<PaginatedAssetDetailsForAnomaly> {
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_PERSPECTIVE_ANOMALLY_ASSET_LIST,
      orgId,
      JSON.stringify(dto),
    )

    const cachedResult = await this.redisCacheService.get(cacheKey)

    if (cachedResult) {
      return cachedResult
    }

    const { perspectiveId, orderBy, date, skip, take } = dto
    const currentDate = moment.utc(date).startOf('day').toISOString()

    const prevDate = moment
      .utc(date)
      .subtract(1, 'day')
      .startOf('day')
      .toISOString()

    /* NOTE: due to resource_data and cost_daily do not have direct relationship, so we need to use aggregate(max) function to
          percentValue, trueCost, onDemandCost, savingsApplied, usageQuantity... to avoid duplicated asset
      */
    let allAssetsQuery = `
      SELECT
        rd.id,
        rd."name",
        rd."resourceState",
        max(rdi.provider) AS provider,
        max(rc.label) AS "resourceType",
        max(rdi.name) AS account,
        lower(rd."cloudId") AS "cloudId"
      FROM
        cloud_provider_driver.snapshot_product_mapping spm
        LEFT JOIN cloud_provider_driver.resource_data rd ON spm."resourceDataId" = rd.id
        LEFT JOIN cloud_provider_driver.job_info rdji ON rdji.id = rd."jobInfoId"
        LEFT JOIN cloud_provider_driver.integration rdi ON rdi.id = rdji."integrationId"
        LEFT JOIN cloud_provider_driver.resource_type rt ON rdji."resourceTypeId" = rt.id
        LEFT JOIN cloud_provider_driver.resource_category rc ON rt."categoryId" = rc.id
      WHERE
        spm."productId" = ${perspectiveId}
        AND rdi."isDeleted" = FALSE
        AND spm."isDeleted" = FALSE
        AND spm."date" = '${currentDate}'
        AND rdi."orgId" = ${orgId}
      GROUP BY
          rd.id
      `
    const totalAssetCount = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<{ count: number }[]>(
        `SELECT COUNT(*) FROM (${allAssetsQuery}) AS t`,
      )

    const assetOrders = [
      'id',
      'cloudId',
      'costUnit',
      'name',
      'provider',
      'account',
      'resourceType',
      'resourceState',
    ]

    const orderKeys = Object.keys(orderBy)

    const requireManualOrder = orderKeys.some(
      (key) => !assetOrders.includes(key),
    )

    let assets: AnomalyResourceData[] = []

    const rawPaginationQuery = `LIMIT ${take} OFFSET ${skip}`

    const fieldFilter = requireManualOrder
      ? (field) => !assetOrders.includes(field)
      : (field) => assetOrders.includes(field)

    const customOrderQuery = Object.keys(orderBy)
      .filter(fieldFilter)
      .reduce((query, orderField) => {
        if (orderBy[orderField]) {
          const direction = orderBy[orderField]

          return query.length
            ? `${query}, "${orderField}" ${direction}`
            : `"${orderField}" ${direction}`
        }

        return query
      }, '')

    const rawOrderQuery = customOrderQuery.length
      ? `ORDER BY ${customOrderQuery}`
      : 'ORDER BY name ASC'

    if (!requireManualOrder) {
      allAssetsQuery = `
          ${allAssetsQuery}
          ${rawOrderQuery}
          ${rawPaginationQuery}
        `
    }

    assets = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<AnomalyResourceData[]>(allAssetsQuery)

    if (!assets.length) {
      return {
        nodes: [],
        totalCount: 0,
        pageInfo: {
          currentPage: 1,
          hasNextPage: false,
          hasPrevPage: false,
          nodeCount: 0,
        },
      }
    }

    const cloudIds = Array.from(
      new Set(assets.map((asset) => `'${asset.cloudId}'`)),
    )

    const cloudIdFilterQuery = `AND lower(cd."cloudId") IN (${cloudIds.join(
      ',',
    )})`

    const costQuery = `
        SELECT
          max(cd."amountInUsd") AS "dailyCost",
          lower(cd."cloudId") AS "cloudId",
          cd."startDate"
        FROM cloud_provider_driver.cost_daily cd
          LEFT JOIN cloud_provider_driver.job_info cdji ON cdji.id = cd."jobInfoId"
          LEFT JOIN cloud_provider_driver.integration cdi ON cdi.id = cdji."integrationId"
        WHERE
          cdi."orgId" = ${orgId}
          ${cloudIdFilterQuery}
          AND cd."startDate" IN ('${currentDate}', '${prevDate}')
          AND cdi."isDeleted" = FALSE
        GROUP BY
          "cloudId",
          cd."startDate"
      `

    const costs = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<{ cloudId: string; cost: number; startDate: Date }[]>(
        costQuery,
      )

    assets.forEach((asset) => {
      const assetCosts = costs.filter((cost) => cost.cloudId === asset.cloudId)

      const currentCost =
        assetCosts.find((cost) =>
          moment.utc(cost.startDate).isSame(asset.date, 'day'),
        )?.cost || 0

      const prevCost =
        assetCosts.find((cost) =>
          moment.utc(cost.startDate).isSame(prevDate, 'day'),
        )?.cost || 0

      asset.dailyCost = currentCost
      asset.costDiff = Math.abs(currentCost - prevCost)
    })

    if (requireManualOrder) {
      PaginationUtils.buildManualOrder<AnomalyResourceData>(
        assets,
        orderBy as unknown as Record<string, SortOrder>,
      )
    }

    const results = PaginationUtils.buildManualPaginated<AnomalyResourceData>(
      assets,
      skip,
      take,
      Number(totalAssetCount[0]?.count ?? 0),
      !requireManualOrder,
    )

    this.redisCacheService.set(cacheKey, results).catch((e) => {
      this.logger.error(
        `Failed to set cache for key: ${cacheKey}, error: ${e.message}`,
      )
    })

    return results
  }

  async getResourceByOrgId(orgId: number) {
    const key = `GetResourceByOrgId-${orgId}`
    let data: any
    try {
      data = await this.redisCacheService.get(data)
    } catch (e) {
      this.logger.warn(`failed to get cached data from key ${key}, err: ${e}`)
    }
    if (data) {
      return data
    }
    const query = {
      where: {
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            isDeleted: false,
          },
        },
        isDeleted: false,
      },
      select: {
        jobInfo: {
          select: {
            integration: {
              select: {
                provider: true,
              },
            },
          },
        },
        cloudId: true,
      },
    }

    data = await this.prisma.withExtension().resourceData.findMany(query)
    this.redisCacheService
      .set(key, data, {
        ttl: DURATION._1_HOUR_S,
      })
      .catch((e) => {
        this.logger.warn(`Failed to set cache data for key ${key}, err: ${e}`)
      })
    return data
  }

  async cacheAllAWSTags(orgId: number, integration?: Integration) {
    if (!orgId || !integration?.id) {
      throw new Error('Missing orgId or integration')
    }

    const fromDate = moment.utc().startOf('month').format('YYYY-MM-DD')
    const toDate = moment.utc().format('YYYY-MM-DD')
    const cacheKey = `${CACHE_TAGS_AWS}-${orgId}-${integration.id}`

    this.logger.log(
      `Start caching AWS tags for orgId=${orgId}, cacheKey=${cacheKey}`,
    )

    try {
      const credentials = await this.cloudAuthAwsService.getAwsCredentials(
        integration,
      )
      const client = new CostExplorerClient({
        region: AwsRegionsEnum.VIRGINIA,
        credentials,
      })

      const tagKeyList: string[] = []
      const tagKeyValues: Record<string, string[]> = {}

      // Step 1: Fetch all active user-defined tag keys
      let nextToken: string | undefined = undefined
      do {
        const response = await client.send(
          new ListCostAllocationTagsCommand({
            Status: CostAllocationTagStatus.ACTIVE,
            Type: CostAllocationTagType.USER_DEFINED,
            NextToken: nextToken,
          }),
        )

        const keys =
          response.CostAllocationTags?.map((t) => t.TagKey).filter(Boolean) ||
          []
        tagKeyList.push(...keys)
        nextToken = response.NextToken
      } while (nextToken)

      this.logger.log(`Fetched ${tagKeyList.length} tag keys`)

      // Step 2: Fetch values for each tag key in paginated form
      for (const key of tagKeyList) {
        let pageToken: string | undefined = undefined
        do {
          const tagResp = await client.send(
            new GetTagsCommand({
              TimePeriod: { Start: fromDate, End: toDate },
              TagKey: key,
              NextPageToken: pageToken,
            }),
          )

          if (!tagKeyValues[key]) {
            tagKeyValues[key] = tagResp.Tags || []
          } else {
            tagKeyValues[key].push(...(tagResp.Tags || []))
          }

          pageToken = tagResp.NextPageToken
        } while (pageToken)

        // Optional: deduplicate tag values per key
        tagKeyValues[key] = [...new Set(tagKeyValues[key])]
      }

      // Step 3: Store result in Redis cache
      await this.redisCacheService.set(cacheKey, tagKeyValues, {
        ttl: DURATION._1_DAY_S,
      })

      this.logger.log(`Successfully cached AWS tags for orgId=${orgId}`)
      return tagKeyValues
    } catch (error) {
      this.logger.error(`Failed to cache AWS tags for orgId=${orgId}`, error)
      return null
    }
  }

  getMachineType(provider: string, variant: any | null) {
    try {
      return extractVariant('MACHINE_TYPE', provider, variant)
    } catch (error) {
      return ''
    }
  }
}
