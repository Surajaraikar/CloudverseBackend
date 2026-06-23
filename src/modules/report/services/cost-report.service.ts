import _ from 'lodash'
import moment from 'moment'
import { Injectable, Logger } from '@nestjs/common'
import { PerspectiveType, Prisma, ReportGranularityType } from '@prisma/client'

import { PrismaService } from '@modules/prisma/prisma.service'
import {
  ReportRangeTime,
  ReportAggregatedBy,
} from '@common/enums/report-type.enum'
import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { ScopeOperatorEnum } from '@common/enums/scope-operator.enum'
import { ScopeFilterType } from '@common/types/scope-filter'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { PlatformIAMUtils, PrismaUtils } from '@utils'

import { CostReportUtils, ReportUtils } from '../utils/report.utils'
import { ReportGroupByUtils } from '../utils/report-data-groupby.utils'
import { ReportOnDemandEntity } from '../entities/report-on-demand-csv.entity'
import {
  PerspectiveFilterIds,
  PerspectiveReport,
} from '../entities/report.entity'
import { PerspectiveHierarchyType } from '@common/enums/perspective-type.enum'

type TGenerateReportOnDemand = Pick<
  ReportOnDemandEntity,
  | 'assets'
  | 'totalCost'
  | 'costDiff'
  | 'assetDiff'
  | 'totalAsset'
  | 'perspectiveTotalCost'
  | 'perspectivePrevTotalCost'
  | 'commonServiceTotalCost'
  | 'commonServicePrevTotalCost'
  | 'perspectiveTotalAsset'
  | 'perspectiveAssetDiff'
  | 'commonServiceTotalAsset'
  | 'commonServiceAssetDiff'
>

export type CostReportNonPerspectiveAggregateByAssetRecord = {
  date: string
  id: number
  name: string
  accountId: number
  account: string
  provider: string
  category: string
  regionId: string
  zoneId: string
  status: string
}

export type CostReportNonPerspectiveAsset = {
  date: Date
  resourceDataId: number
  name: string
  account?: string
  accountId?: string
  provider: string
  category: string
  totalCost: number
}

type CostReportGenerateOnDemandInput = {
  orgId: number
  granularity: ReportGranularityType
  aggregatedBy: ReportAggregatedBy | string
  scopeFilter: ScopeFilterDto[]
  rangeTime: ReportRangeTime
  prevRangeTime: ReportRangeTime
}

type CostReportGenerateOnDemandByAsset = {
  date: Date
  id: number
  name: string
  cloudId?: string
  integrationId: number
  resourceDataId: number
  account?: string
  provider?: string
  resourceTypeName: string
  resourceType?: string
  percentValue: number // ? Why do we need this one?
  // Cost fields
  totalCost: number
  csAssetTotalCost: number
  persAssetTotalCost: number
  // Asset count fields
  csAssetCount: number
  persAssetCount: number
}

@Injectable()
export class CostReportService {
  private logger = new Logger(this.constructor.name)
  private readonly aggregateModeAssetDataKeyMap = {
    PERSPECTIVE: {
      [ReportAggregatedBy.ASSET]: 'resourceDataId',
      [ReportAggregatedBy.PERSPECTIVE]: 'perspectiveId',
    },
    NON_PERSPECTIVE: {
      [ReportAggregatedBy.ASSET]: 'id',
      [ReportAggregatedBy.PROVIDER]: 'id',
      [ReportAggregatedBy.ACCOUNT]: 'id',
      [ReportAggregatedBy.ASSET_CATEGORY]: 'id',
    },
  }

  constructor(private readonly prisma: PrismaService) {}
  // getters
  public get perspectiveAggreDataKeyMap() {
    return this.aggregateModeAssetDataKeyMap.PERSPECTIVE
  }
  public get nonPerspectiveAggreDataKeyMap() {
    return this.aggregateModeAssetDataKeyMap.NON_PERSPECTIVE
  }

  public async queryRawNonPerspectiveAssets({
    rangeTime,
    orgId,
    scopeFilter,
    aggregatedBy,
  }: Pick<
    CostReportGenerateOnDemandInput,
    'orgId' | 'scopeFilter' | 'rangeTime' | 'aggregatedBy'
  >): Promise<CostReportNonPerspectiveAsset[]> {
    const query = this.makeNonPerspectiveRawQuery({
      rangeTime,
      orgId,
      scopeFilter,
      aggregatedBy,
    })
    const assets: CostReportNonPerspectiveAsset[] = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe(query)
    return assets
  }

  public async generateScheduledReport() {
    return []
  }

  public async generateOnDemandReport({
    orgId,
    granularity,
    aggregatedBy = ReportAggregatedBy.ASSET,
    scopeFilter,
    rangeTime,
    prevRangeTime,
  }: CostReportGenerateOnDemandInput): Promise<TGenerateReportOnDemand> {
    this.logger.debug({
      describe: '_generateOnDemandReport',
      orgId,
      granularity,
      aggregatedBy,
      scopeFilter,
      rangeTime,
      prevRangeTime,
    })
    if (CostReportUtils.isPerspective(scopeFilter)) {
      // #region ---- Perspective report ----
      const perspectiveIds = (
        await this.getPerspectiveFromFilters(orgId, scopeFilter)
      ).perspectiveIds

      const perspectiveAssetCount = await this.countAllPerspectiveAssets({
        orgId,
        rangeTime,
        perspectiveIds,
        aggregatedBy: ReportAggregatedBy.ASSET,
      })
      const commonServiceAssetCount =
        await this.countAllPerspectiveCommonServiceAssets({
          orgId,
          rangeTime,
          perspectiveIds,
          aggregatedBy: ReportAggregatedBy.ASSET,
        })

      const assets = await this.findPerspectiveWithCommonServiceAssets({
        orgId,
        rangeTime,
        perspectiveIds,
        aggregatedBy,
      })

      const prevAssets = await this.findPerspectiveWithCommonServiceAssets({
        orgId,
        rangeTime: prevRangeTime,
        perspectiveIds,
        aggregatedBy,
      })

      const groupedAssets = ReportGroupByUtils.reportGroupBy(
        {
          granularity,
        },
        assets,
        prevAssets,
        rangeTime,
        prevRangeTime,
        aggregatedBy,
      )

      // #region -- Calculate summarized values: totalCost, costDiff, assetDiff, totalAsset --
      const perspectiveTotalCost = _.sumBy(
        assets,
        (item) => item.persAssetTotalCost || 0,
      )
      const perspectivePrevTotalCost = _.sumBy(
        prevAssets,
        (item) => item.persAssetTotalCost || 0,
      )

      const commonServiceTotalCost = _.sumBy(
        assets,
        (item) => item.csAssetTotalCost || 0,
      )
      const commonServicePrevTotalCost = _.sumBy(
        prevAssets,
        (item) => item.csAssetTotalCost || 0,
      )
      const totalCost = _.sumBy(assets, (item) => item.totalCost || 0)
      const prevTotalCost = _.sumBy(prevAssets, (item) => item.totalCost || 0)
      // #endregion -- Calculate summarized values: totalCost, costDiff, assetDiff, totalAsset --

      const totalItemSet = new Set(assets.map((x) => x.id))

      return {
        perspectiveTotalCost,
        perspectivePrevTotalCost,
        commonServiceTotalCost,
        commonServicePrevTotalCost,
        totalCost,
        costDiff: totalCost - prevTotalCost,
        totalAsset: totalItemSet.size,
        perspectiveTotalAsset: perspectiveAssetCount,
        commonServiceTotalAsset: commonServiceAssetCount,
        assets: groupedAssets,
      }
      // #endregion ---- Perspective report ----
    }

    // #region ---- Non-perspective ----
    // 1. Query assets data from snapshot_resource
    const assets = await this.queryRawNonPerspectiveAssets({
      rangeTime,
      orgId,
      scopeFilter,
      aggregatedBy,
    })

    const prevAssets = await this.queryRawNonPerspectiveAssets({
      rangeTime: prevRangeTime,
      orgId,
      scopeFilter,
      aggregatedBy,
    })

    // 2. Data aggregation & combination
    const groupedAssets = ReportGroupByUtils.reportGroupBy(
      {
        granularity,
      },
      assets,
      prevAssets,
      rangeTime,
      prevRangeTime,
      aggregatedBy,
    )

    // 3. Calculate summary data
    const currentData = this.calcTotalCostAndAsset({
      assets,
      aggregateKey:
        this.aggregateModeAssetDataKeyMap.NON_PERSPECTIVE[aggregatedBy],
    })
    const prevData = this.calcTotalCostAndAsset({
      assets: prevAssets,
      aggregateKey:
        this.aggregateModeAssetDataKeyMap.NON_PERSPECTIVE[aggregatedBy],
    })

    return {
      totalCost: currentData.totalCost,
      costDiff: currentData.totalCost - prevData.totalCost,
      assetDiff: currentData.totalAsset - prevData.totalAsset,
      totalAsset: currentData.totalAsset,
      assets: groupedAssets,
    }
    // #endregion -- Non-perspective report --
  }

  /**
   * @deprecated Will be replaced with raw-query approach
   */
  public async reportFrameworkPerspectives(
    report,
    startDate: Date,
    endDate: Date,
  ): Promise<ReportUtils.ReportSnapshotProductMappingType[]> {
    const { orgId, ReportDefinitionScopeFilter: filters } = report
    const { operator, perspectiveIds, isAllPerspective } =
      await this.getPerspectiveFromFilters(orgId, filters)

    if (isAllPerspective) {
      if (operator === 'notIn') {
        return []
      }
    }

    if (perspectiveIds?.length) {
      // 1. Query active product_mappings using `perspectiveIds` ? why do we need to check active perspecitves.
      // 2. Query snapshot_product_mapping using `productMappingIds`, to have `resourceDataIds`
      // 3. Query snapshot_resource using `resourceDataIds`
      const productMapping = await this.prisma.productMapping.groupBy({
        by: ['productId'],
        where: {
          productId: {
            [operator]: perspectiveIds,
          },
        },
      })

      const productIds = productMapping.map((item) => item.productId)

      if (productIds.length) {
        const snapshotProductMapping: ReportUtils.ReportSnapshotProductMappingType[] =
          await this.getSnapshotProductMapping(productIds, startDate, endDate)

        const resourceDataIds = snapshotProductMapping.map(
          (item) => item.resourceDataId,
        )

        if (resourceDataIds?.length) {
          // TODO: Incorrect data source, we should get assets data from snapshot_resource
          const snapshotResourceData = await this.getReportResourceData(
            resourceDataIds,
          )

          if (snapshotResourceData?.length) {
            const resourceMapping = new Map()

            for (const item of snapshotResourceData) {
              resourceMapping.set(item.id, item)
            }

            // transform data
            const transformDaily = snapshotProductMapping.map((item) => {
              if (resourceMapping.has(item?.resourceDataId)) {
                item.resourceData = resourceMapping.get(item.resourceDataId)
              }
              return item
            })

            return transformDaily
          }
        }
      }
    }

    return []
  }

  async filterPerspectiveIdsByHierarchyIds(
    orgId: number,
    hierarchyIds: number[],
  ): Promise<number[]> {
    const hierarchyIdFilter = hierarchyIds.length
      ? Prisma.sql`AND ph.id IN (${Prisma.join(hierarchyIds)})`
      : Prisma.empty

    const query = Prisma.sql`
      WITH
        hierarchy AS (
          WITH RECURSIVE rhierarchy AS (
            SELECT
              ph.id,
              ph.path,
              p.id as pid
            FROM
              platform_iam."PerspectiveHierarchy" ph
              LEFT JOIN platform_iam."Product" p ON p."hierarchyId" = ph.id
            WHERE
              ph."isDeleted" = FALSE
              AND p."isDeleted" = FALSE
              AND ph."organizationId" = ${orgId}
              AND ph."path" IS NOT NULL
              ${hierarchyIdFilter}

            UNION ALL

            SELECT
              ph.id,
              ph.path,
              0 as pid
            FROM
              platform_iam."PerspectiveHierarchy" ph
              JOIN rhierarchy rph ON (
                rph.path LIKE '%' || ph.id
                OR rph.path = ph.id::TEXT
              )
            WHERE
              ph."isDeleted" = FALSE
              AND ph."organizationId" = ${orgId}
              AND ph."path" IS NOT NULL
              ${hierarchyIdFilter}
          )
          SELECT * FROM rhierarchy
        )
      SELECT
        h.pid AS id
      FROM hierarchy h
      WHERE h.pid <> 0
    `

    const results = await this.prisma.$queryRaw<{ id: number }[]>(query)
    return results.map((result) => result.id)
  }

  public async getPerspectiveIdsFromFilters(
    userId: number,
    orgId: number,
    filters: ScopeFilterType[],
    isOrganizationalPerspectiveReport: boolean,
    aggregatedBy: string,
  ): Promise<PerspectiveFilterIds> {
    let filterCondition = ''

    const entityQuery = `
      SELECT
        id
      FROM
        platform_iam."Product" p
      WHERE
        p."isDeleted" = FALSE
        AND p."organizationId" = ${orgId}
    `

    const organizationalQuery = `
      SELECT
        id
      FROM
        platform_iam."PerspectiveHierarchy" ph
      WHERE
        ph."isDeleted" = FALSE
        AND ph."organizationId" = ${orgId}
        AND ph.path IS NOT NULL
    `

    let organizationalPerspectiveIds: number[] = []
    let perspectiveEntityIds: number[] = []

    let query = isOrganizationalPerspectiveReport
      ? organizationalQuery
      : entityQuery

    for (const filter of filters) {
      const { type, operator, values } = filter
      const isSelectAllCondition = PrismaUtils.isSelectAllCondition(values)
      const ids = values.map((value) => Number.parseInt(value))

      switch (type) {
        case ScopeTypeEnum.ORGANIZATIONAL_PERSPECTIVE:
          if (isSelectAllCondition) {
            continue
          }

          switch (operator) {
            case ScopeOperatorEnum.IS:
            case ScopeOperatorEnum.IS_IN:
            case ScopeOperatorEnum.CONTAINS:
              organizationalPerspectiveIds.push(...ids)
              break

            case ScopeOperatorEnum.IS_NOT:
            case ScopeOperatorEnum.IS_NOT_IN:
            case ScopeOperatorEnum.DOES_NOT_CONTAIN:
              filterCondition += `AND ph.id NOT IN (${ids.join(',')})\n`

              break

            default:
              throw new Error(`Unsupported operator: ${operator}`)
          }

          break

        case ScopeTypeEnum.PERSPECTIVE_ENTITY:
          if (isSelectAllCondition) {
            continue
          }

          switch (operator) {
            case ScopeOperatorEnum.IS:
            case ScopeOperatorEnum.IS_IN:
            case ScopeOperatorEnum.CONTAINS:
              perspectiveEntityIds.push(...ids)
              break

            case ScopeOperatorEnum.IS_NOT:
            case ScopeOperatorEnum.IS_NOT_IN:
            case ScopeOperatorEnum.DOES_NOT_CONTAIN:
              filterCondition += `AND p.id NOT IN (${ids.join(',')})\n`
              break

            default:
              throw new Error(`Unsupported operator: ${operator}`)
          }

          break

        case ScopeTypeEnum.PERSPECTIVE_CATEGORY:
          if (isSelectAllCondition) {
            continue
          }

          switch (operator) {
            case ScopeOperatorEnum.IS:
            case ScopeOperatorEnum.IS_IN:
            case ScopeOperatorEnum.CONTAINS:
              filterCondition += `AND p."categoryId" IN (${ids.join(',')})\n`
              break

            case ScopeOperatorEnum.IS_NOT:
            case ScopeOperatorEnum.IS_NOT_IN:
            case ScopeOperatorEnum.DOES_NOT_CONTAIN:
              filterCondition += `AND p."categoryId" NOT IN (${ids.join(
                ',',
              )})\n`
              break

            default:
              throw new Error(`Unsupported operator: ${operator}`)
          }

          break

        default:
          throw new Error(`Unsupported type: ${type}`)
      }
    }

    query += filterCondition

    const perspectives = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<{ id: number }[]>(query)

    const perspectiveIds = perspectives.map((item) => item.id)

    if (isOrganizationalPerspectiveReport) {
      organizationalPerspectiveIds = organizationalPerspectiveIds.length
        ? organizationalPerspectiveIds.filter((perspectiveId) =>
            perspectiveIds.includes(perspectiveId),
          )
        : perspectiveIds

      if (aggregatedBy === PerspectiveHierarchyType.PERSPECTIVE_ENTITY) {
        const perspectiveEntityIdsFromHierarchyIds =
          await this.filterPerspectiveIdsByHierarchyIds(
            orgId,
            organizationalPerspectiveIds,
          )

        perspectiveEntityIds = perspectiveEntityIds.length
          ? perspectiveEntityIdsFromHierarchyIds.filter((perspectiveId) =>
              perspectiveIds.includes(perspectiveId),
            )
          : perspectiveEntityIdsFromHierarchyIds

        organizationalPerspectiveIds = []
      }

      const permissions = await PlatformIAMUtils.getPerspectivePermissions(
        userId,
        orgId,
      )

      const { needToFilterPerspective, organizationalIds, entityIds } =
        permissions

      if (needToFilterPerspective) {
        perspectiveEntityIds = perspectiveEntityIds.filter((id) =>
          entityIds.includes(id),
        )

        organizationalPerspectiveIds = organizationalPerspectiveIds.filter(
          (id) => organizationalIds.includes(id),
        )
      }

      return {
        perspectiveEntityIds,
        organizationalPerspectiveIds,
      }
    }

    perspectiveEntityIds = perspectiveEntityIds.length
      ? perspectiveEntityIds.filter((perspectiveId) =>
          perspectiveIds.includes(perspectiveId),
        )
      : perspectiveIds

    return {
      perspectiveEntityIds,
      organizationalPerspectiveIds,
    }
  }

  /**
   * Retrieves a perspective report based on the given organization ID and filters.
   *
   * @param {number} orgId - The ID of the organization.
   * @param {ScopeFilterType[]} filters - An array of filters to apply to the perspective report.
   * @return {Promise<PerspectiveReport>} - A promise that resolves to a perspective report.
   */
  public async getPerspectiveFromFilters(
    orgId: number,
    filters: ScopeFilterType[],
  ): Promise<PerspectiveReport> {
    for (const scope of filters) {
      const { type, operator, values } = scope
      let perspectiveIds = values.map((value) => Number.parseInt(value))
      let isAllPerspective = false

      const prismaOperator =
        PrismaUtils.convertRawOperatorToPrismaOperator(operator)

      switch (type) {
        case ScopeTypeEnum.PRODUCT:
        case ScopeTypeEnum.CUSTOMER: {
          if (PrismaUtils.isSelectAllCondition(values)) {
            isAllPerspective = true

            const perspectiveType: PerspectiveType =
              type === ScopeTypeEnum.CUSTOMER
                ? PerspectiveType.CUSTOMER
                : PerspectiveType.PRODUCT

            perspectiveIds = await PlatformIAMUtils.getActiveProductIds(
              orgId,
              perspectiveType,
            )
          }

          return {
            operator: prismaOperator,
            perspectiveIds,
            isAllPerspective,
          }
        }
      }
    }

    // if Filter does not have second condition, we get all perspectives
    // check PERSPECTIVE type
    for (const scope of filters) {
      const { type, operator, values } = scope
      if (type === ScopeTypeEnum.PERSPECTIVE) {
        const prismaOperator =
          PrismaUtils.convertRawOperatorToPrismaOperator(operator)
        const isAllPerspective = true
        const perspectiveType = values[0] as PerspectiveType
        const perspectiveIds = await PlatformIAMUtils.getActiveProductIds(
          orgId,
          perspectiveType,
        )

        return {
          operator: prismaOperator,
          perspectiveIds,
          isAllPerspective,
        }
      }
    }

    return {}
  }

  public async findPerspectiveAssets({
    orgId,
    rangeTime,
    perspectiveIds,
    aggregatedBy = ReportAggregatedBy.ASSET,
    withPerspective,
  }: {
    orgId: number
    rangeTime: ReportRangeTime
    perspectiveIds: number[]
    aggregatedBy?: ReportAggregatedBy | string
    withPerspective?: true
  }) {
    const assets: CostReportGenerateOnDemandByAsset[] = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe(
        this.makePerspectiveAssetsRawQuery({
          orgId,
          rangeTime,
          perspectiveIds,
          aggregatedBy,
          standalone: true,
          withPerspective,
        }),
      )

    return assets
  }

  public async countAllPerspectiveAssets({
    orgId,
    rangeTime,
    perspectiveIds,
    aggregatedBy = ReportAggregatedBy.ASSET,
  }: {
    orgId: number
    rangeTime: ReportRangeTime
    perspectiveIds: number[]
    aggregatedBy?: ReportAggregatedBy | string
  }): Promise<number> {
    const result: Array<{ resourceDataId: number }> = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe(
        this.makePerspectiveAssetsRawQuery({
          orgId,
          rangeTime,
          perspectiveIds,
          aggregatedBy,
          standalone: true,
          count: true,
        }),
      )
    return result.length
  }

  /**
   * Finds common service assets from the given perspectives.
   *
   * @param {Object} params - The parameters
   * @param {number} params.orgId - The organization ID
   * @param {ReportRangeTime} params.rangeTime - The time range
   * @param {number[]} params.perspectiveIds - The perspective IDs
   * @param {ReportAggregatedBy} [params.aggregatedBy] - How to aggregate the assets
   * @returns {CostReportGenerateOnDemandByAsset[]} The common service assets
   */
  public async findPerspectiveCommonServiceAssets({
    orgId,
    perspectiveIds,
    rangeTime,
    aggregatedBy = ReportAggregatedBy.ASSET,
    withCommonService,
  }: {
    orgId: number
    rangeTime: ReportRangeTime
    perspectiveIds: number[]
    aggregatedBy?: ReportAggregatedBy | string
    count?: boolean
    withCommonService?: true
  }) {
    const commonServiceAssets: CostReportGenerateOnDemandByAsset[] =
      await this.prisma.connectSlaveDB().$queryRawUnsafe(
        this.makePerspectiveCommonServiceAssetsRawQuery({
          orgId,
          perspectiveIds,
          rangeTime,
          aggregatedBy,
          standalone: true,
          withCommonService,
        }),
      )
    return commonServiceAssets
  }

  public async countAllPerspectiveCommonServiceAssets({
    orgId,
    perspectiveIds,
    rangeTime,
    aggregatedBy = ReportAggregatedBy.ASSET,
  }: {
    orgId: number
    rangeTime: ReportRangeTime
    perspectiveIds: number[]
    aggregatedBy?: ReportAggregatedBy | string
  }): Promise<number> {
    const result: Array<{ resourceDataId: number }> = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe(
        this.makePerspectiveCommonServiceAssetsRawQuery({
          orgId,
          perspectiveIds,
          rangeTime,
          aggregatedBy,
          standalone: true,
          count: true,
        }),
      )

    return result.length
  }

  public async findPerspectiveWithCommonServiceAssets({
    orgId,
    rangeTime,
    perspectiveIds,
    aggregatedBy = ReportAggregatedBy.ASSET,
  }: {
    orgId: number
    rangeTime: ReportRangeTime
    perspectiveIds: number[]
    aggregatedBy?: ReportAggregatedBy | string
  }) {
    const assets: CostReportGenerateOnDemandByAsset[] = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe(
        this.makePerspectiveWithCommonServiceAssetsRawQuery({
          orgId,
          rangeTime,
          perspectiveIds,
          aggregatedBy,
        }),
      )
    return assets
  }

  // ---------- private -----------

  private async getReportResourceData(ids: number[]) {
    const query = `
      select rd."id",
          rd."name",
          rd."cloudId",
          rd."resourceCreatedTime",
          rd."createdAt",
          rt."label" as category,
          ji."integrationId",
          rm."country",
          rm."city",
          i."name"   as "integrationName",
          i."provider"
      from cloud_provider_driver.resource_data rd
            left join cloud_provider_driver.job_info ji on ji.id = rd."jobInfoId"
            left join cloud_provider_driver.resource_type rt on rt.id = ji."resourceTypeId"
            left join cloud_provider_driver.integration i on i.id = ji."integrationId"
            left join cloud_provider_driver.region_mapping rm on rd."regionId" = rm."regionId"
      where rd."id" in (${ids.join(',')})
    `
    const results = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<ReportUtils.ReportResourceDataType[]>(query)
    return results
  }

  private async getSnapshotProductMapping(
    productMappingIds: number[],
    startDate: Date,
    endDate: Date,
  ) {
    const query = `
    select spm."resourceDataId",
            spm."date",
            (sr."dailyCost" * spm."percentValue" / 100) as "totalCost",
            spm."productId"                             as "perspectiveId",
            spm."productName"                           as "perspectiveName"
    from cloud_provider_driver.snapshot_product_mapping spm
          left join cloud_provider_driver.snapshot_resource sr on spm."resourceDataId" = sr."resourceDataId"
    where spm."date" = sr."date"
      and spm."productId" IN (${productMappingIds.join(',')})
      and spm."date" >= '${startDate.toISOString()}'
      and spm."date" <= '${endDate.toISOString()}'
    order by spm."date" ASC
    `
    const results = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<ReportUtils.ReportSnapshotProductMappingType[]>(query)
    return results
  }

  /**
   * Build raw query for Cost Report - Non-perspective
   * @param scopeFilter
   * @returns
   */
  private buildNonPerspectiveRawQueryFilter(scopeFilter: ScopeFilterDto[]) {
    const RAW_Q_OPERATOR = {
      [ScopeOperatorEnum.IS]: 'in',
      [ScopeOperatorEnum.IS_NOT]: 'not in',
    }

    const conditions: string[] = []

    for (const scope of scopeFilter) {
      const rawOp = RAW_Q_OPERATOR[scope.operator]
      let rawKey = ''
      let rawValues = ''
      switch (scope.type) {
        case ScopeTypeEnum.PROVIDER: {
          // Provider
          rawKey = 'i."provider"'
          rawValues = scope.values.map((v) => `'${v}'`).join(',')
          break
        }
        case ScopeTypeEnum.ACCOUNT: {
          // Integration Account
          rawKey = 'i."id"'
          rawValues = scope.values.map((v) => v).join(',')
          break
        }
        case ScopeTypeEnum.CATEGORY: {
          // Asset Category
          rawKey = 'rt."name"'
          rawValues = scope.values
            .map((rtName) => `'${ResourceTypeEnum[rtName]}'`)
            .join(',')
          break
        }
        case ScopeTypeEnum.REGION: {
          rawKey = 'sr."regionId"'
          rawValues = scope.values.map((v) => `'${v}'`).join(',')
          break
        }
        case ScopeTypeEnum.AZ: {
          rawKey = 'sr."zoneId"'
          rawValues = scope.values.map((v) => `'${v}'`).join(',')
          break
        }
        default:
          continue
      }
      conditions.push(`${rawKey} ${rawOp} (${rawValues})`)
    }

    return conditions.join(' and ')
  }

  private makeNonPerspectiveRawQuery({
    orgId,
    rangeTime,
    scopeFilter,
    aggregatedBy = ReportAggregatedBy.ASSET,
  }: {
    rangeTime: ReportRangeTime
    orgId: number
    scopeFilter: ScopeFilterDto[]
    aggregatedBy?: ReportAggregatedBy | string
  }): string {
    const startDate = moment
      .utc(rangeTime.startDate)
      .format(DATE_FORMAT.FULL_PG)
    const endDate = moment.utc(rangeTime.endDate).format(DATE_FORMAT.FULL_PG)

    const filters = this.buildNonPerspectiveRawQueryFilter(scopeFilter)

    let selectClause: string
    let groupBy: string
    switch (aggregatedBy) {
      case ReportAggregatedBy.PROVIDER: {
        selectClause = `
          sr."date"    AS "date",
          i."provider" AS "id",
          i."provider" AS "name",
          i."provider" AS "provider"
        `
        groupBy = `sr."date", i."provider"`
        break
      }
      case ReportAggregatedBy.ACCOUNT: {
        selectClause = `
          sr."date"    AS "date",
          i."id"       AS "id",
          i."name"     AS "account",
          i."name"     AS "name",
          i."provider" AS "provider"
        `
        groupBy = `sr."date", i."id", i."name", i."provider"`
        break
      }
      case ReportAggregatedBy.ASSET_CATEGORY: {
        selectClause = `
          sr."date"    AS "date",
          rt."id"      AS "id",
          rt."label"   AS "name",
          rt."label"   AS "category",
          i."provider" AS "provider"
        `
        groupBy = `sr."date", rt."id", rt."name", rt."label", i."provider"`
        break
      }
      // case ReportAggregatedBy.ASSET:
      default: {
        selectClause = `
          sr."date"           AS "date",
          sr."resourceDataId" AS "id",
          sr."resourceDataId" AS "resourceDataId",
          sr."name"           AS "name",
          i."id"              AS "accountId",
          i."id"              AS "integrationId",
          i."name"            AS "account",
          i."provider"        AS "provider",
          rt."label"          AS "category",
          sr."regionId"       AS "regionId",
          sr."zoneId"         AS "zoneId",
          sr."resourceState"  AS "status"
        `
        groupBy = `sr."date", sr."resourceDataId", sr."name", i."id", i."name", i."provider", rt."label", sr."regionId", sr."zoneId", sr."resourceState"`
        break
      }
    }

    const query = `
      SELECT ${selectClause}, sum(sr."dailyCost") AS "totalCost"
      FROM cloud_provider_driver.snapshot_resource sr
              JOIN cloud_provider_driver.integration i ON i.id = sr."integrationId"
              JOIN cloud_provider_driver.resource_type rt ON rt.name = sr."resourceTypeName"
      WHERE sr.date between '${startDate}' AND '${endDate}'
        AND i."orgId" = ${orgId}
        AND i."isDeleted" = false
        ${filters?.length ? `AND ${filters}` : Prisma.empty}
      GROUP BY ${groupBy}
      ORDER BY sr.date ASC;
    `

    this.logger.debug(`~ CostReportService ~ query: ${query}`)

    return query
  }

  private makePerspectiveAssetsRawQuery({
    orgId,
    rangeTime,
    perspectiveIds,
    aggregatedBy = ReportAggregatedBy.ASSET,
    standalone,
    count,
    withPerspective,
  }: {
    orgId: number
    rangeTime: ReportRangeTime
    perspectiveIds: number[]
    aggregatedBy?: ReportAggregatedBy | string
    standalone?: true
    count?: true
    withPerspective?: true
  }): string {
    const startDate = moment
      .utc(rangeTime.startDate)
      .format(DATE_FORMAT.FULL_PG)
    const endDate = moment.utc(rangeTime.endDate).format(DATE_FORMAT.FULL_PG)
    // ? Raw-query clauses (select, group by) for each "aggregatedBy" value.
    let withClause = ''
    let selectClause: string
    let groupByClause: string

    switch (aggregatedBy) {
      case ReportAggregatedBy.ASSET_CATEGORY: {
        selectClause = `
          sr.date                  AS "date",
          rt.id                    AS "id",
          rt.label                 AS "name",
          i.provider               AS "provider",
          null                                                              as "csAssetTotalCost",
          sum(coalesce(cdco."amountInUsd", 0) * spm."percentValue" / 100)   as "persAssetTotalCost"
        `
        groupByClause = `
          sr.date,
          rt.id,
          rt.label,
          i.provider
        `
        break
      }
      case ReportAggregatedBy.ACCOUNT: {
        selectClause = `
          sr.date                  AS "date",
          i."id"                   AS "id",
          i."name"                 AS "name",
          i."provider"             AS "provider",
          null                                                              as "csAssetTotalCost",
          sum(coalesce(cdco."amountInUsd", 0) * spm."percentValue" / 100)   as "persAssetTotalCost"
        `
        groupByClause = `
          sr.date,
          i."id",
          i."name",
          i."provider"
        `
        break
      }
      case ReportAggregatedBy.PROVIDER: {
        selectClause = `
          sr.date                  AS "date",
          i."provider"             AS "id",
          i."provider"             AS "name",
          null                                                              as "csAssetTotalCost",
          sum(coalesce(cdco."amountInUsd", 0) * spm."percentValue" / 100)   as "persAssetTotalCost"
        `
        groupByClause = `
          sr.date,
          i."provider"
        `
        break
      }
      case ReportAggregatedBy.PERSPECTIVE: {
        selectClause = `
          sr.date           AS "date",
          spm."productId"   AS "id",
          spm."productName" as "name",
          null                                                              as "csAssetTotalCost",
          sum(coalesce(cdco."amountInUsd", 0) * spm."percentValue" / 100)   as "persAssetTotalCost"
        `
        groupByClause = `
          sr.date,
          spm."productId",
          spm."productName"
        `
        break
      }
      // case ReportAggregatedBy.ASSET:
      default: {
        selectClause = `
          sr.date                  AS "date",
          sr."resourceDataId"      AS "id",
          sr.name                  AS "name",
          i.id                     AS "integrationId",
          i.name                   AS "account",
          i.provider               AS "provider",
          rt.name                  AS "resourceTypeName",
          rt.label                 AS "category",
          null                                                              as "csAssetTotalCost",
          sum(coalesce(cdco."amountInUsd", 0) * spm."percentValue" / 100)   as "persAssetTotalCost"
        `
        groupByClause = `
          sr.date,
          sr."resourceDataId",
          sr.name,
          i.id,
          i.name,
          i.provider,
          rt.name,
          rt.label
        `
        break
      }
    }
    // ? Make query component update on standalone purposes
    if (standalone) {
      withClause = `with cost_daily_current_org("date", "cloudId", "amountInUsd", "integrationId") as (${this.makeCostDailyActiveOrgSubQuery(
        { orgId, startDate, endDate },
      )})`
      if (withPerspective) {
        selectClause = `
          sr.date                                                           AS "date",
          sr."resourceDataId"                                               AS "id",
          sr.name                                                           AS "name",
          i.id                                                              AS "integrationId",
          i.name                                                            AS "account",
          i.provider                                                        AS "provider",
          rt.name                                                           AS "resourceTypeName",
          rt.label                                                          AS "category",
          spm."productId"                                                   AS "perspectiveId",
          spm."productName"                                                 AS "perspectiveName",
          null                                                              AS "csAssetTotalCost",
          sum(coalesce(cdco."amountInUsd", 0) * spm."percentValue" / 100)   AS "persAssetTotalCost"
        `
        groupByClause = `
          sr.date,
          sr."resourceDataId",
          sr.name,
          i.id,
          i.name,
          i.provider,
          rt.name,
          rt.label,
          spm."productId",
          spm."productName"
        `
      }
      if (count) {
        selectClause = `sr."resourceDataId"`
        groupByClause = `sr."resourceDataId"`
      }
    }

    const query = `
      ${withClause}
      select ${selectClause}
      from cloud_provider_driver.snapshot_resource sr
              join cloud_provider_driver.snapshot_product_mapping spm
                    on spm."resourceDataId" = sr."resourceDataId" and spm.date = sr.date
              join cloud_provider_driver.integration i on i.id = sr."integrationId"
              join cloud_provider_driver.resource_type rt on rt.name = sr."resourceTypeName"
              left join cost_daily_current_org cdco
                    on lower(cdco."cloudId") = lower(sr."cloudId")
                        and cdco."integrationId" = sr."integrationId"
                        and cdco.date = spm.date
      where sr."orgId" = ${orgId}
              and spm."productId" in (${perspectiveIds})
              and spm.date between '${startDate}' and '${endDate}'
      group by ${groupByClause}
    `
    return query
  }

  private makePerspectiveCommonServiceAssetsRawQuery({
    orgId,
    rangeTime,
    perspectiveIds,
    aggregatedBy = ReportAggregatedBy.ASSET,
    standalone,
    count,
    withCommonService,
  }: {
    orgId: number
    rangeTime: ReportRangeTime
    perspectiveIds: number[]
    aggregatedBy?: ReportAggregatedBy | string
    standalone?: true
    count?: true
    withCommonService?: true
  }) {
    const startDate = moment
      .utc(rangeTime.startDate)
      .format(DATE_FORMAT.FULL_PG)
    const endDate = moment.utc(rangeTime.endDate).format(DATE_FORMAT.FULL_PG)
    // ? Raw-query clauses (select, group by) for each "aggregatedBy" value.
    let withClause = ''
    let selectClause: string
    let groupByClause: string

    switch (aggregatedBy) {
      case ReportAggregatedBy.ASSET_CATEGORY: {
        selectClause = `
          sr.date                  AS "date",
          rt.id                    AS "id",
          rt.label                 AS "name",
          i.provider               AS "provider",
          sum(coalesce(cdco."amountInUsd", 0) * scsa."percentValue" / 100)   as "csAssetTotalCost",
          null                                                               as "persAssetTotalCost"
        `
        groupByClause = `
          sr.date,
          rt.id,
          rt.label,
          i.provider
        `
        break
      }
      case ReportAggregatedBy.ACCOUNT: {
        selectClause = `
          sr.date                  AS "date",
          i."id"                   AS "id",
          i."name"                 AS "name",
          i."provider"             AS "provider",
          sum(coalesce(cdco."amountInUsd", 0) * scsa."percentValue" / 100)   as "csAssetTotalCost",
          null                                                               as "persAssetTotalCost"
        `
        groupByClause = `
          sr.date,
          i."id",
          i."name",
          i."provider"
        `
        break
      }
      case ReportAggregatedBy.PROVIDER: {
        selectClause = `
          sr.date                  AS "date",
          i."provider"             AS "id",
          i."provider"             AS "name",
          sum(coalesce(cdco."amountInUsd", 0) * scsa."percentValue" / 100)   as "csAssetTotalCost",
          null                                                               as "persAssetTotalCost"
        `
        groupByClause = `
          sr.date,
          i."provider"
        `
        break
      }
      case ReportAggregatedBy.PERSPECTIVE: {
        selectClause = `
          sr.date                  AS "date",
          scsa."productId"         AS "id",
          scsa."productName"       AS "name",
          sum(coalesce(cdco."amountInUsd", 0) * scsa."percentValue" / 100)   as "csAssetTotalCost",
          null                                                               as "persAssetTotalCost"
        `
        groupByClause = `
          sr.date,
          scsa."productId",
          scsa."productName"
        `
        break
      }
      // case ReportAggregatedBy.ASSET:
      default: {
        selectClause = `
          sr.date                  AS "date",
          sr."resourceDataId"      AS "id",
          sr.name                  AS "name",
          i.id                     AS "integrationId",
          i.name                   AS "account",
          i.provider               AS "provider",
          rt.name                  AS "resourceTypeName",
          rt.label                 AS "category",
          sum(coalesce(cdco."amountInUsd", 0) * scsa."percentValue" / 100)   as "csAssetTotalCost",
          null                                                               as "persAssetTotalCost"
        `
        groupByClause = `
          sr.date,
          sr."resourceDataId",
          sr.name,
          i.id,
          i.name,
          i.provider,
          rt.name,
          rt.label
        `
        break
      }
    }
    // ? Make query component update on standalone purposes
    if (standalone) {
      withClause = `
        with snapshot_common_service_assets(date, "resourceDataId", "orgId", "productId", "productName", "commonServiceId", "commonServiceName", "percentValue")
                as (${this.makeSnapshotCommonServiceAssetSubQuery({
                  perspectiveIds,
                  startDate,
                  endDate,
                })}),
              cost_daily_current_org("date", "cloudId", "amountInUsd", "integrationId")
                as (${this.makeCostDailyActiveOrgSubQuery({
                  orgId,
                  startDate,
                  endDate,
                })})
      `
      if (withCommonService) {
        selectClause = `
          sr.date                  AS "date",
          sr."resourceDataId"      AS "id",
          sr.name                  AS "name",
          i.id                     AS "integrationId",
          i.name                   AS "account",
          i.provider               AS "provider",
          rt.name                  AS "resourceTypeName",
          rt.label                 AS "category",
          scsa."commonServiceId"   AS "commonServiceId",
          scsa."commonServiceName" AS "commonServiceName",
          sum(coalesce(cdco."amountInUsd", 0) * scsa."percentValue" / 100)   as "csAssetTotalCost",
          null                                                               as "persAssetTotalCost"
        `
        groupByClause = `
          sr.date,
          sr."resourceDataId",
          sr.name,
          i.id,
          i.name,
          i.provider,
          rt.name,
          rt.label,
          scsa."commonServiceId",
          scsa."commonServiceName"
        `
      }
      if (count) {
        selectClause = `sr."resourceDataId"`
        groupByClause = `sr."resourceDataId"`
      }
    }

    const query = `
      ${withClause}
      select ${selectClause}
      from cloud_provider_driver.snapshot_resource sr
                join snapshot_common_service_assets scsa
                    on sr.date = scsa.date and sr."resourceDataId" = scsa."resourceDataId"
                join cloud_provider_driver.integration i on i.id = sr."integrationId"
                join cloud_provider_driver.resource_type rt on rt.name = sr."resourceTypeName"
                left join cost_daily_current_org cdco
                          on lower(cdco."cloudId") = lower(sr."cloudId")
                              and cdco."integrationId" = sr."integrationId"
                              and cdco.date = scsa.date
      group by ${groupByClause}
    `
    return query
  }

  private makePerspectiveWithCommonServiceAssetsRawQuery({
    orgId,
    rangeTime,
    perspectiveIds,
    aggregatedBy = ReportAggregatedBy.ASSET,
  }: {
    orgId: number
    rangeTime: ReportRangeTime
    perspectiveIds: number[]
    aggregatedBy?: ReportAggregatedBy | string
  }) {
    const startDate = moment
      .utc(rangeTime.startDate)
      .format(DATE_FORMAT.FULL_PG)
    const endDate = moment.utc(rangeTime.endDate).format(DATE_FORMAT.FULL_PG)

    const perspAssetsQuery = this.makePerspectiveAssetsRawQuery({
      orgId,
      rangeTime,
      perspectiveIds,
      aggregatedBy,
    })

    const persCommonServiceAssetsQuery =
      this.makePerspectiveCommonServiceAssetsRawQuery({
        orgId,
        rangeTime,
        perspectiveIds,
        aggregatedBy,
      })
    // #region -- build raw-query clauses depends on "AggregateBy" mode --
    let selectClause: string
    let groupByClause: string
    switch (aggregatedBy) {
      case ReportAggregatedBy.ASSET_CATEGORY: {
        selectClause = `
          assets."date"             AS "date",
          assets."id"               AS "id",
          assets."name"             AS "name",
          assets."provider"         AS "provider"
        `
        groupByClause = `
          assets."date",
          assets."id",
          assets."name",
          assets."provider"
        `
        break
      }
      case ReportAggregatedBy.ACCOUNT: {
        selectClause = `
          assets."date"             AS "date",
          assets."id"               AS "id",
          assets."name"             AS "name",
          assets."provider"         AS "provider"
        `
        groupByClause = `
          assets."date",
          assets."id",
          assets."name",
          assets."provider"
        `
        break
      }
      case ReportAggregatedBy.PROVIDER: {
        selectClause = `
          assets."date"             AS "date",
          assets."id"               AS "id",
          assets."name"             AS "name"
        `
        groupByClause = `
          assets."date",
          assets."id",
          assets."name"
        `
        break
      }
      case ReportAggregatedBy.PERSPECTIVE: {
        selectClause = `
          assets."date"              AS "date",
          assets."id"                AS "id",
          assets."name"              AS "name"
        `
        groupByClause = `
          assets."date",
          assets."id",
          assets."name"
        `
        break
      }
      // case ReportAggregatedBy.ASSET:
      default: {
        selectClause = `
          assets."date",
          assets."id",
          assets."name",
          assets."integrationId",
          assets."account",
          assets."provider",
          assets."resourceTypeName",
          assets."category"
        `
        groupByClause = `
          assets.date,
          assets."id",
          assets."name",
          assets."integrationId",
          assets."account",
          assets."provider",
          assets."resourceTypeName",
          assets."category"
        `
        break
      }
    }
    // #endregion -- build raw-query clauses depends on "AggregateBy" mode --

    // #region -- sub queries --
    const snapshotCommonServiceAssetsQuery =
      this.makeSnapshotCommonServiceAssetSubQuery({
        perspectiveIds,
        startDate,
        endDate,
      })
    const costDailyActiveOrgQuery = this.makeCostDailyActiveOrgSubQuery({
      orgId,
      startDate,
      endDate,
    })

    // #endregion -- sub queries --

    const query = `
      with snapshot_common_service_assets(date, "resourceDataId", "orgId", "productId", "productName", "commonServiceId", "commonServiceName", "percentValue")
              as (${snapshotCommonServiceAssetsQuery}),
            cost_daily_current_org("date", "cloudId", "amountInUsd", "integrationId")
              as (${costDailyActiveOrgQuery})
      select
        ${selectClause},
        sum(coalesce(assets."csAssetTotalCost", 0))                                                   as "csAssetTotalCost",
        sum(coalesce(assets."persAssetTotalCost", 0))                                                 as "persAssetTotalCost",
        sum(coalesce(assets."csAssetTotalCost", 0)) + sum(coalesce(assets."persAssetTotalCost", 0))   as "totalCost",
        count(case when assets."csAssetTotalCost" is not null then 1 end)::INT                        as "csAssetCount",
        count(case when assets."persAssetTotalCost" is not null then 1 end)::INT                      as "persAssetCount"
      from (${perspAssetsQuery} UNION ALL ${persCommonServiceAssetsQuery}) as assets
      group by ${groupByClause}
      ;
    `

    return query
  }

  // #region -- sub queries --
  private makeSnapshotCommonServiceAssetSubQuery = ({
    perspectiveIds,
    startDate,
    endDate,
  }: {
    perspectiveIds: number[]
    startDate: string
    endDate: string
  }): string => {
    const snapshotCommonServiceAssetsQuery = `
      select scs.date,
            scs."resourceDataId",
            scs."orgId",
            pcsm."productId",
            P.name as "productName",
            pcsm."commonServiceId",
            scs."commonServiceName",
            spcsm."percentValue"
      from cloud_provider_driver.snapshot_common_service scs
              join cloud_provider_driver.common_service_mapping csm
                  on scs."commonServiceId" = csm."commonServiceId" and
                      scs."resourceDataId" = csm."resourceDataId"
              join cloud_provider_driver.product_common_service_mapping pcsm
                  on pcsm."commonServiceId" = scs."commonServiceId"
              join platform_iam."Product" P on P.id = pcsm."productId"
              join cloud_provider_driver.snapshot_product_common_service_mapping spcsm
                  on spcsm."mappingId" = pcsm.id and scs.date = spcsm.date
      where pcsm."productId" in (${perspectiveIds})
      and spcsm.date between '${startDate}' and '${endDate}'
    `
    return snapshotCommonServiceAssetsQuery
  }

  private makeCostDailyActiveOrgSubQuery = ({
    orgId,
    startDate,
    endDate,
  }: {
    orgId: number
    startDate: string
    endDate: string
  }) => {
    const costDailyActiveOrgQuery = `
      select cd."startDate" as "date",
              cd."cloudId",
              cd."amountInUsd",
              cdi.id         as "integrationId"
      from cloud_provider_driver.cost_daily cd
                join cloud_provider_driver.job_info cdji on cdji.id = cd."jobInfoId"
                join cloud_provider_driver.integration cdi on cdji."integrationId" = cdi.id
      where cdi."orgId" = ${orgId}
        and cd."startDate" between '${startDate}' and '${endDate}'
    `
    return costDailyActiveOrgQuery
  }
  // #endregion -- sub queries --

  // #region -- Utililities --
  public calcTotalCostAndAsset({
    assets,
    aggregateKey,
  }: {
    assets: Array<{ [key: string]: any; totalCost: number }>
    aggregateKey?: string
  }): { totalCost: number; totalAsset: number | null } {
    const totalCost = _.sumBy(assets, (item) => item.totalCost)

    return {
      totalCost,
      totalAsset: aggregateKey
        ? new Set(assets.map((item) => item[aggregateKey])).size
        : null,
    }
  }
  // #endregion -- Utililities --
}
