import _ from 'lodash'
import moment from 'moment'
import { Logger, Injectable, BadRequestException } from '@nestjs/common'
import {
  Prisma,
  CurrencyUnit,
  ReportCategoryType,
  ReportGranularityType,
  ReportDefinitionFilterType,
  ReportType,
} from '@prisma/client'
import { PrismaService } from '../../prisma/prisma.service'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { OrderDirection } from '@common/graphql/order/order-direction'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { ReportOnDemandEntity } from '../entities/report-on-demand-csv.entity'
import { ReportOverviewEntity } from '@modules/report/entities/report-summary-card.entity'
import { GenerateReportOnDemandGenericInput } from '../entities/gen-report-on-demand-base-input.entity'
import { ReportScheduleEntity } from '../entities/report-schedule.entity'
import { GenReportScheduleInput } from '../entities/gen-report-schedule.input'
import { CostReportUtils, ReportUtils } from '../utils/report.utils'
import { ReportAssetEntity } from '../entities/report-asset.entity'
import { ReportFrequencyEnum } from '@common/enums/report-frequency.enum'
import {
  ReportAggregatedBy,
  ReportRangeTime,
} from '@common/enums/report-type.enum'
import { ReportCsvGeneratorService } from './report-csv.service'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import {
  ReportEmailPerspectiveEntityInput,
  ReportMailingService,
} from './report-mailing.service'
import { CostReportService } from './cost-report.service'
import { ReportGroupByUtils } from '../utils/report-data-groupby.utils'
import { ReportDataTransform } from '../utils/report-data-transform.utils'
import { ProductCostQueryInput } from '@modules/product-mapping/entities/product-costs-query-input.entity'
import { PerspectiveCost } from '@modules/product-mapping/entities/asset-cost.entity'
import { CostGranularityEnum } from '@common/enums/cost-groupby.enum'
import { ProductMappingService } from '@modules/product-mapping/product-mapping.service'
import { PerspectiveHierarchyType } from '@common/enums/perspective-type.enum'
import {
  ReportOrganizationalPerspectiveData,
  ReportPerspectiveEntityData,
} from '../entities/report-perspective-data.entity'
import AwsS3Utils from '../utils/aws-s3.utils'
import { PaginatedCombinedReportLooker } from '../entities/paginated-combined-report-looker.entity'
import {
  CombinedReportLookerOrderByInput,
  FilterCombinedReportLookerInput,
  QueryCombinedReportLookerInput,
} from '../inputs/query-combined-report-looker.input'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import { CombinedReportLookerEntity } from '../entities/combined-report-looker.entity'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { ObjectUtils } from '@utils'

export type ReportSnapshotAssetCreateManyInput = {
  id?: number
  name: string
  integrationId: number
  resourceDataId?: number | null
  region?: any
  category: string
  totalCost: number
  costUnit: string
  status: ResourceDataState
  resourceCreatedTime?: Date | string | null
  date?: Date | string | null
  createdAt?: Date | string
  isDeleted?: boolean
  reportInstanceId: number
}
@Injectable()
export class ReportService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly productMappingService: ProductMappingService,
    private readonly costReportService: CostReportService,
    private readonly reportCsvGeneratorService: ReportCsvGeneratorService,
  ) {}

  private async getLookerReportBelongToUser(
    user: CurrentUserInterface,
  ): Promise<number[]> {
    const getUserRoleQuery = Prisma.sql`
    SELECT
      rr."name" AS "role"
    FROM
      platform_iam."User" u
    LEFT JOIN platform_iam."_RealmRoleToUser" rrtu ON
      rrtu."B" = u.id
    LEFT JOIN platform_iam."RealmRole" rr ON
      rr.id = rrtu."A"
    WHERE
      u."isDeleted" = FALSE
      AND u."userId" = ${user.id}
      AND u."organizationId" = ${user.orgId}
  `

    const userRole = await this.prisma.connectSlaveDB().$queryRaw<
      {
        role: string
      }[]
    >(getUserRoleQuery)

    if (userRole[0].role === 'Perspective User') {
      const lookerReportBelongToUserQuery = Prisma.sql`
      SELECT
          mdmuld.looker_dashboard_id AS "lookerDashboardId"
        FROM
          cloud_provider_driver.mv_drl_mapping_user_looker_dashboard mdmuld
        WHERE
          mdmuld.idenuserid = ${user.id}
        `
      const lookerReportBelongToUserData = await this.prisma
        .connectSlaveDB()
        .$queryRaw<
          {
            lookerDashboardId: number
          }[]
        >(lookerReportBelongToUserQuery)
      return lookerReportBelongToUserData.map((item) => item.lookerDashboardId)
    }
    return []
  }

  async getCombinedReportWithLooker(
    user: CurrentUserInterface,
    query: QueryCombinedReportLookerInput,
  ): Promise<PaginatedCombinedReportLooker> {
    const { orgId } = user
    const { skip = 0, take = 10, filter, orderBy } = query

    try {
      let lookerReportsBelongToUser =
        (await this.getLookerReportBelongToUser(user)) || []

      const filterQuery = this.buildCombinedReportLookerFilterQuery(filter)
      const orderByQuery = this.buildCombinedReportLookerOrderByQuery(orderBy)
      const pagingQuery = Prisma.sql`OFFSET ${skip} LIMIT ${take}`
      const filterLookerReportByUser = lookerReportsBelongToUser.length
        ? Prisma.sql`
        AND(
          cr."type" != 'CUSTOM_REPORT' 
          OR (cr."type" = 'CUSTOM_REPORT' AND cr.id IN (${Prisma.join(
            lookerReportsBelongToUser,
          )}))
        )`
        : Prisma.sql`AND TRUE`

      const combinedReportLookerQuery = Prisma.sql`
      SELECT
        cr.id,
        cr."name",
        cr."category",
        cr."type",
        cr."createdAt",
        cr."lastRunAt",
        cr."hasReportInstances"
      FROM
        "cloud_provider_driver"."view_combined_report_looker_data" cr
      WHERE
        cr."isDeleted" = FALSE
        AND cr."orgId" = ${orgId}
        ${filterQuery}
        ${filterLookerReportByUser}
      `

      const queryWithPagination = Prisma.sql`
      ${combinedReportLookerQuery}
      ${orderByQuery}
      ${pagingQuery}
      `

      const reportNodes = await this.prisma
        .connectSlaveDB()
        .$queryRaw<CombinedReportLookerEntity[]>(queryWithPagination)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

      return await PaginationUtils.buildRawPaginated<CombinedReportLookerEntity>(
        this.prisma,
        reportNodes,
        combinedReportLookerQuery,
        skip,
        take,
      )
    } catch (error) {
      this.logger.error(
        `Failed to get combined report with looker: ${JSON.stringify(error)}`,
      )
      throw new BadRequestException(error.message)
    }
  }

  /**
   * The `getReportOverview` function retrieves the last run of a report, groups the results by provider,
   * and returns the last run summary as well as historic data snapshots.
   * @param {CurrentUserInterface} user - The `user` parameter is an object that represents the current
   * user. It should have a property `orgId` which represents the organization ID of the user.
   * @param {ReportCategoryType} reportCategoryType - The `reportCategoryType` parameter is the category
   * of the report for which you want to get the overview. It is of type `ReportCategoryType`.
   * @returns The function `getReportOverview` returns a `Promise` that resolves to a
   * `ReportOverviewEntity` object.
   */
  async getReportOverview(
    user: CurrentUserInterface,
    reportCategoryType: ReportCategoryType,
  ): Promise<ReportOverviewEntity> {
    const { orgId } = user

    // Get the last run
    const lastReportInstance = await this.prisma.reportInstance.findFirst({
      where: {
        isDeleted: false,
        report: {
          isDeleted: false,
          orgId,
          category: reportCategoryType,
        },
      },
      orderBy: {
        createdAt: OrderDirection.desc,
      },
      select: {
        id: true,
        createdAt: true,
        report: {
          select: {
            granularity: true,
          },
        },
      },
    })
    if (!lastReportInstance) return null

    // get the last run and group by provider
    const lastRun = await this.queryTheLastReportInstance(
      orgId,
      lastReportInstance.id,
    )

    // get the historic data snapshot (default: last 7 days/weeks/every 30 days)
    const historicData = await this.queryHistoricDataSnapshot(
      orgId,
      reportCategoryType,
    )

    const result: ReportOverviewEntity = {
      lastRun: {
        date: lastReportInstance.createdAt,
        summary: lastRun.map((item) => ({
          provider: item.provider,
          assetsCount: +item.count,
        })),
        granularity: lastReportInstance.report.granularity,
      },
      historicData: {
        granularity: historicData[0]?.granularity,
        snapshots: historicData.map((item) => ({
          date: item.date,
          assetsCount: item.count,
        })),
      },
    }
    return result
  }

  /**
   * Generate a report on demand.
   *
   * @param {CurrentUserInterface} user - The current user.
   * @param {GenerateReportOnDemandGenericInput} dto - The input data for generating the report.
   * @return {Promise<ReportOnDemandEntity>} The generated report.
   */
  async generateReportOnDemand(
    user: CurrentUserInterface,
    dto: GenerateReportOnDemandGenericInput,
  ): Promise<ReportOnDemandEntity> {
    const { type, category, granularity, name, scopeFilter, aggregatedBy } = dto

    const result: ReportOnDemandEntity = {
      type,
      category,
      granularity,
      name,
      fromDate: dto.fromDate,
      toDate: dto.toDate,
      assets: [],
      totalCost: 0,
      assetDiff: 0,
      costDiff: 0,
      totalAsset: 0,
      aggregatedBy: dto.aggregatedBy,
      scope: scopeFilter,
      downloadUrl: '',
    }
    // #region -- calculate rangeTime & prevRangeTime --
    const { startDate: prevStartDate, endDate: prevEndDate } =
      ReportUtils.reportOnDemandPreviousRangeTime(
        result.fromDate,
        result.toDate,
      )

    const rangeTime: ReportRangeTime = {
      startDate: result.fromDate,
      endDate: result.toDate,
    }

    const prevRangeTime: ReportRangeTime = {
      startDate: prevStartDate,
      endDate: prevEndDate,
    }
    // #endregion -- calculate rangeTime & prevRangeTime --

    let dataGroupBy = []

    switch (category) {
      case ReportCategoryType.UNTAGGED_ASSETS: {
        throw new Error('Dropped support report type')
      }

      case ReportCategoryType.NEW_ASSETS:
      case ReportCategoryType.UPTIME_ASSETS: {
        result.assets = []
        break
      }

      case ReportCategoryType.COST_REPORT: {
        // detect organizational perspective
        const isOrganizationalPerspectiveReport =
          CostReportUtils.isOrganizationalPerspective(scopeFilter)

        // detect perspective entity
        const isPerspectiveEntityReport =
          CostReportUtils.isPerspectiveEntity(scopeFilter)

        const { organizationalPerspectiveIds, perspectiveEntityIds } =
          await this.costReportService.getPerspectiveIdsFromFilters(
            user.id,
            user.orgId,
            scopeFilter,
            isOrganizationalPerspectiveReport,
            dto.aggregatedBy,
          )

        const input: ProductCostQueryInput = {
          period: { from: rangeTime.startDate, to: rangeTime.endDate },
          ids: perspectiveEntityIds,
          hierarchyIds: organizationalPerspectiveIds,
          groupBy: granularity as CostGranularityEnum,
        }

        if (isPerspectiveEntityReport) {
          const perspectiveEntityData =
            await this.getPerspectiveEntityReportData(user.orgId, input)

          dataGroupBy = ReportGroupByUtils.reportForPerspectiveGroupBy(
            perspectiveEntityData,
            'index',
            granularity,
          )

          break
        }

        if (isOrganizationalPerspectiveReport) {
          switch (aggregatedBy) {
            case ReportAggregatedBy.PERSPECTIVE_ENTITY: {
              const perspectiveEntityData =
                await this.getPerspectiveEntityReportData(user.orgId, input)

              dataGroupBy = ReportGroupByUtils.reportForPerspectiveGroupBy(
                perspectiveEntityData,
                'index',
                granularity,
              )

              break
            }

            case ReportAggregatedBy.ORGANIZATIONAL_PERSPECTIVE: {
              const costs =
                await this.productMappingService.getRecursivePerspectiveHierarchyCost(
                  user.orgId,
                  input,
                )

              const organizationalPerspectiveData = costs.map((item) => ({
                perspectiveId: item.id,
                totalCost: item.totalCost,
                owner: item.owner,
                date: item.date,
                perspectiveName: item.name,
                index: String(item.id),
              }))

              dataGroupBy = ReportGroupByUtils.reportForPerspectiveGroupBy(
                organizationalPerspectiveData as ReportEmailPerspectiveEntityInput[],
                'index',
                granularity,
              )

              break
            }

            default:
              throw new Error('Not implemented yet')
          }

          break
        }

        const data = await this.costReportService.generateOnDemandReport({
          orgId: user.orgId,
          granularity,
          aggregatedBy,
          scopeFilter,
          rangeTime,
          prevRangeTime,
        })

        _.assign(result, data)
        dataGroupBy = data.assets

        break

        // #region prepare current period data
      }

      default: {
        throw new BadRequestException('Unsupported category')
      }
    }

    // #region Generate CSV download link if report.type is CSV
    if (type === ReportType.CSV) {
      const templateArr = []
      templateArr.push(category)

      if (category === ReportCategoryType.COST_REPORT) {
        templateArr.push(aggregatedBy)

        if (aggregatedBy === ReportAggregatedBy.PERSPECTIVE) {
          for (const filter of scopeFilter) {
            if (filter.type === ReportDefinitionFilterType.PERSPECTIVE) {
              templateArr.push(filter.values[0])
            }
          }
        }
      }

      const filename = ReportMailingService.getAttachmentFileName(
        {
          type,
          name,
          granularity,
          mode: 'on-demand',
          dateRange: { from: result.fromDate, to: result.toDate },
        },
        'csv',
      )

      const csvTemplate = templateArr.join('_')

      const uploadResult =
        await this.reportCsvGeneratorService.generateFileBufferAndUploadFileToS3(
          csvTemplate,
          dataGroupBy,
          granularity,
          filename,
          { startDate: rangeTime.startDate, endDate: rangeTime.endDate },
        )

      result.downloadUrl = uploadResult?.url
    }
    // #endregion

    return result
  }

  public async getPerspectiveEntityReportData(
    orgId: number,
    input: ProductCostQueryInput,
    reportInstanceId?: number,
    aggregatedBy?: ReportAggregatedBy,
  ): Promise<ReportEmailPerspectiveEntityInput[]> {
    const { ACCOUNT, SERVICE, ASSET } = ReportAggregatedBy
    let costs = []

    switch (aggregatedBy) {
      case SERVICE:
        costs = await this.productMappingService.getPerspectiveCostByService(
          orgId,
          input,
        )

        break

      case ACCOUNT:
        costs =
          await this.productMappingService.getPerspectiveCostByIntegration(
            orgId,
            input,
          )

        break

      case ASSET:
        costs = await this.productMappingService.getPerspectiveCostByAsset(
          orgId,
          input,
        )

        break

      default:
        costs = await this.productMappingService.getPerspectiveEntityCost(
          orgId,
          input,
        )
    }

    const perspectiveEntityData = costs.map((item: PerspectiveCost) => {
      const formattedItem: any = {
        perspectiveId: item.id,
        totalCost: item.perspectiveTrueCost,
        costUnit: 'USD',
        reportInstanceId,
        date: item.date,
        perspectiveName: item.name,
        orgOwner: item.hierarchyOwner,
        orgName: item.hierarchyName,
      }

      switch (aggregatedBy) {
        case ACCOUNT:
          formattedItem.integrationName = item.integrationName
          formattedItem.index = `${item.id}-${item.integrationName ?? ''}`
          break

        case SERVICE:
          formattedItem.category = item.category
          formattedItem.index = `${item.id}-${item.category ?? ''}`
          break

        case ASSET:
          formattedItem.assetName = item.assetName
          formattedItem.index = `${item.id}-${item.assetId ?? item.assetName}`
          break

        default:
          formattedItem.index = item.id
      }

      return formattedItem
    })

    return perspectiveEntityData as ReportEmailPerspectiveEntityInput[]
  }

  async generateReportSchedule(
    user: CurrentUserInterface,
    dto: GenReportScheduleInput,
  ): Promise<ReportScheduleEntity> {
    // #region get report instance
    const rpInstance = await this.prisma.reportInstance.findFirst({
      where: {
        id: dto.reportInstanceId,
        isDeleted: false,
      },
      include: {
        report: {
          select: {
            granularity: true,
            type: true,
            orgId: true,
            category: true,
            ReportDefinitionScopeFilter: true,
          },
        },
      },
    })

    if (!rpInstance) {
      throw new BadRequestException('Record not found.')
    }

    const scopeFilters = rpInstance.report
      .ReportDefinitionScopeFilter as ScopeFilterDto[]

    // detect organizational perspective
    const isOrganizationalPerspectiveReport =
      CostReportUtils.isOrganizationalPerspective(scopeFilters)

    // detect perspective entity
    const isPerspectiveEntityReport =
      CostReportUtils.isPerspectiveEntity(scopeFilters)

    const currentTimeRange = {
      startDate: rpInstance.startDate,
      endDate: rpInstance.endDate,
    }

    const prevTimeRange = {
      startDate: rpInstance.prevStartDate,
      endDate: rpInstance.prevEndDate,
    }

    let groupedData = []

    switch (true) {
      case isOrganizationalPerspectiveReport:
      case isPerspectiveEntityReport:
        break

      default: {
        const reportSnapshotAssets =
          await this.prisma.reportSnapshotAsset.findMany({
            where: {
              reportInstanceId: rpInstance.id,
            },
            include: {
              integration: {
                select: {
                  name: true,
                  provider: true,
                },
              },
            },
          })

        const transformAssets = reportSnapshotAssets.map((item) =>
          ReportDataTransform.transformAssetToExport(item),
        )

        const previousAssets =
          await this.costReportService.reportFrameworkPerspectives(
            {
              orgId: user.orgId,
              granularity: rpInstance.granularity,
              ReportDefinitionScopeFilter:
                rpInstance.report.ReportDefinitionScopeFilter,
            },
            prevTimeRange.startDate,
            prevTimeRange.endDate,
          )

        const transformPrevAssets = previousAssets.map((item) =>
          ReportDataTransform.transformAssetToExport(item),
        )

        groupedData = ReportGroupByUtils.reportGroupBy(
          rpInstance,
          transformAssets,
          transformPrevAssets,
          currentTimeRange,
          prevTimeRange,
          rpInstance.aggregatedBy as ReportAggregatedBy,
        )
      }
    }

    let downloadUrl = null

    if (rpInstance.downloadKey && rpInstance.filename) {
      downloadUrl = await AwsS3Utils.getFile(
        rpInstance.downloadKey,
        rpInstance.filename,
      )
    }

    const result: ReportScheduleEntity = {
      type: rpInstance.type,
      category: rpInstance.report.category,
      granularity: rpInstance.granularity,
      name: rpInstance.reportName,
      fromDate: rpInstance.startDate,
      toDate: rpInstance.endDate,
      assets: groupedData,
      scope: rpInstance.report
        .ReportDefinitionScopeFilter as unknown as ScopeFilterDto[], // ? why do wee need scope in response?
      // For PDF type
      totalCost: rpInstance.totalCost,
      costDiff: rpInstance.costDiff,
      assetDiff: rpInstance.resourcesDiff,
      totalAsset: rpInstance.resourcesCount,
      aggregatedBy: rpInstance.aggregatedBy,
      downloadUrl,
    }

    return result
  }

  /**
   * The function `queryTheLastReportInstance` retrieves the last run of a report instance and groups the
   * results by cloud provider.
   * @param {number} orgId - The `orgId` parameter is the ID of the organization for which the report
   * instances are being queried. It is used to filter the report instances based on the organization.
   * @param {number} reportInstanceId - The `reportInstanceId` parameter is the unique identifier of a
   * specific report instance. It is used to filter the query and retrieve information about the last run
   * of that particular report instance.
   * @returns The function `queryTheLastReportInstance` returns an array of objects, where each object
   * has two properties: `provider` (of type `CloudProvider`) and `count` (of type `number`).
   */
  private async queryTheLastReportInstance(
    orgId: number,
    reportInstanceId: number,
  ): Promise<Array<{ provider: CloudProvider; count: number }>> {
    // get the last run and group by provider
    const query = Prisma.sql`
    SELECT ri."createdAt" AS last_run, i.provider AS provider, COUNT(rsa.id)::INT AS count
    FROM cloud_provider_driver.report_definition rd
             JOIN cloud_provider_driver.report_instance ri ON ri."reportId" = rd.id
             JOIN cloud_provider_driver.report_snapshot_asset rsa ON ri.id = rsa."reportInstanceId"
             JOIN cloud_provider_driver.integration i ON i.id = rsa."integrationId"
    WHERE rd."orgId" = ${orgId} and ri.id = ${reportInstanceId}
    GROUP BY ri."createdAt", i.provider
    ORDER BY ri."createdAt" DESC;
    `
    return await this.prisma
      .connectSlaveDB()
      .$queryRaw<Array<{ provider: CloudProvider; count: number }>>(query)
  }

  /**
   * The function `queryHistoricDataSnapshot` retrieves historic data for a given organization and report
   * category type.
   *
   * First we will retrieve the granularity of the report definition for the given organization and report,
   * the granularity will order by ascending, so we will get the first granularity. (Example: DAILY, WEEKLY, MONTHLY)
   * and report instance will order by descending, so we will get the last run of the report instance.
   *
   * @param {number} orgId - The `orgId` parameter is the ID of the organization for which you want to
   * query the historic data snapshot. It is a number that uniquely identifies the organization in the
   * system.
   * @param {ReportCategoryType} reportCategoryType - The `reportCategoryType` parameter is a variable of
   * type `ReportCategoryType`. It represents the category of the report for which you want to query
   * historic data.
   * @returns The function `queryHistoricDataSnapshot` returns an array of objects. Each object in the
   * array has three properties: `date` (of type `Date`), `count` (of type `number`), and `granularity`
   * (of type `ReportGranularityType`).
   */
  private async queryHistoricDataSnapshot(
    orgId: number,
    reportCategoryType: ReportCategoryType,
  ): Promise<
    Array<{ date: Date; count: number; granularity: ReportGranularityType }>
  > {
    // get the historic data (default: last 7 days/weeks/every 30 days)
    const queryGetHistoricData = Prisma.sql`
WITH DistinctGranularity AS (SELECT DISTINCT rd.granularity, rd.id AS rd_id, ri."createdAt"
                               FROM cloud_provider_driver.report_definition rd
                                JOIN cloud_provider_driver.report_instance ri ON ri."reportId" = rd.id
                               WHERE rd."orgId" = ${orgId}
                                 AND rd."isDeleted" = FALSE
                                 AND rd.category = ${reportCategoryType}::cloud_provider_driver."ReportCategoryType"
                               ORDER BY rd.granularity, ri."createdAt" desc
                               LIMIT 1)
SELECT ri."createdAt" AS date, ri."resourcesCount" AS count, rd.granularity AS granularity
FROM cloud_provider_driver.report_instance ri
         JOIN cloud_provider_driver.report_definition rd ON ri."reportId" = rd.id
         JOIN DistinctGranularity dg ON rd.granularity = dg.granularity AND rd.id = dg.rd_id
WHERE rd."orgId" = ${orgId}
  AND rd."isDeleted" = FALSE
  AND rd.category = ${reportCategoryType}::cloud_provider_driver."ReportCategoryType"
ORDER BY rd.granularity, ri."createdAt"
LIMIT 7;
`

    return await this.prisma
      .connectSlaveDB()
      .$queryRaw<
        Array<{ date: Date; count: number; granularity: ReportGranularityType }>
      >(queryGetHistoricData)
  }

  private logger = new Logger(ReportService.name)

  public reportScheduleRangeTime(
    report,
    _now?: moment.Moment,
  ): {
    startDate: Date
    endDate: Date
  } {
    const { granularity, frequency } = report
    let startDate: Date
    const now = _now || moment.utc().startOf('day')
    const endDate = now.clone().subtract(1, 'day').endOf('day').toDate()

    switch (frequency?.value) {
      case ReportFrequencyEnum.DAILY: {
        const isStartOfWeek = now.isSame(now.clone().startOf('week'))
        const isStartOfMonth = now.isSame(now.clone().startOf('month'))
        const subStractDays = isStartOfWeek || isStartOfMonth ? 1 : 0

        switch (granularity) {
          case ReportGranularityType.WEEKLY:
            startDate = now
              .clone()
              .subtract(subStractDays, 'day')
              .startOf('week')
              .toDate()
            break

          case ReportGranularityType.MONTHLY:
            startDate = now
              .clone()
              .subtract(subStractDays, 'day')
              .startOf('month')
              .toDate()
            break

          default:
            startDate = now.clone().startOf('day').subtract(1, 'day').toDate()
            break
        }

        break
      }

      case ReportFrequencyEnum.WEEKLY: {
        // Sunday get previous week
        const isStartOfWeek = now.isSame(now.clone().startOf('week'))
        const subStractDays = isStartOfWeek ? 1 : 0

        switch (granularity) {
          case ReportGranularityType.MONTHLY: {
            startDate = now
              .clone()
              .subtract(subStractDays, 'day')
              .startOf('month')
              .toDate()
            break
          }

          default: {
            startDate = now
              .clone()
              .subtract(subStractDays, 'day')
              .startOf('week')
              .toDate()
            break
          }
        }

        break
      }
      case ReportFrequencyEnum.MONTHLY: {
        const isStartOfMonth = now.isSame(now.clone().startOf('month'))
        const subStractDays = isStartOfMonth ? 1 : 0

        startDate = now
          .clone()
          .subtract(subStractDays, 'day')
          .startOf('month')
          .toDate()
        break
      }

      default:
        break
    }

    return {
      startDate,
      endDate,
    }
  }

  /*
  Range time for based on Granularity and Schedule:
  Ondemand Date:  3/5->7/6 [Prev range: 3/3->7/4]
  Schedule:
  + Weekly/Monthly first date get previous week/month
  + Weekly/Monthly diff is previous week/month
  */
  public reportSchedulePreviousRangeTime(report): {
    startDate: Date
    endDate: Date
  } {
    let prevStartDate: Date
    let prevEndDate: Date
    const { startDate, endDate } = this.reportScheduleRangeTime(report)
    const { granularity, frequency } = report

    switch (frequency?.value) {
      case ReportFrequencyEnum.DAILY:
        switch (granularity) {
          case ReportGranularityType.DAILY:
            prevStartDate = moment(startDate).utc().subtract(1, 'day').toDate()
            prevEndDate = moment(endDate).utc().subtract(1, 'day').toDate()
            break

          case ReportGranularityType.WEEKLY:
            prevStartDate = moment(startDate).utc().subtract(1, 'week').toDate()
            prevEndDate = moment(endDate).utc().subtract(1, 'week').toDate()
            break

          case ReportGranularityType.MONTHLY:
            prevStartDate = moment(startDate)
              .utc()
              .subtract(1, 'month')
              .toDate()

            prevEndDate = moment(endDate).utc().subtract(1, 'month').toDate()
            break

          default:
            throw new Error('Not implemented yet')
        }

        break

      case ReportFrequencyEnum.WEEKLY:
        switch (granularity) {
          case ReportGranularityType.DAILY:
          case ReportGranularityType.WEEKLY:
            prevStartDate = moment(startDate).utc().subtract(1, 'week').toDate()
            prevEndDate = moment(endDate).utc().subtract(1, 'week').toDate()
            break

          case ReportGranularityType.MONTHLY:
            prevStartDate = moment(startDate)
              .utc()
              .subtract(1, 'month')
              .toDate()

            prevEndDate = moment(endDate).utc().subtract(1, 'month').toDate()
            break

          default:
            throw new Error('Not implemented yet')
        }
        break

      case ReportFrequencyEnum.MONTHLY:
        prevStartDate = moment(startDate).utc().subtract(1, 'month').toDate()
        prevEndDate = moment(endDate).utc().subtract(1, 'month').toDate()

        break

      default:
        throw new Error('Not implemented yet')
    }

    return {
      startDate: prevStartDate,
      endDate: prevEndDate,
    }
  }

  public transformPerspectiveAssetToReportAsset(
    rpInstanceId: number,
    item: ReportUtils.ReportSnapshotProductMappingType,
  ): Prisma.ReportSnapshotAssetCreateManyInput {
    return {
      name: item.name,
      integrationId: item.integrationId,
      resourceDataId: item.resourceDataId || item.id,
      zone: {}, // temporarily ignore it. not in use at this version.
      region: {}, // temporarily ignore it. not in use at this version.
      category: item.category,
      /**
       * @deprecated
       */
      status: null,
      /**
       * @deprecated
       */
      resourceCreatedTime: null,
      totalCost:
        item.totalCost || item.persAssetTotalCost || item.csAssetTotalCost || 0,
      costUnit: CurrencyUnit.USD,
      date: new Date(item.date),
      reportInstanceId: rpInstanceId,
      perspectiveId: item.perspectiveId,
      perspectiveName: item.perspectiveName,
      commonServiceId: item.commonServiceId,
      commonServiceName: item.commonServiceName,
      // Fixme: When Cost Annalytic feature done
      // usage: 0,
    }
  }

  public transformToUntaggingReport(
    item,
    reportInstanceId: number,
  ): ReportSnapshotAssetCreateManyInput {
    const regionLabel = item.resourceData?.region
      ? `${item.resourceData?.region?.country} - ${item.resourceData?.region?.city}`
      : undefined
    return {
      name: item.name || item.cloudId,
      integrationId: item.resourceData?.jobInfo?.integrationId,
      resourceDataId: item.resourceDataId,
      region: {
        label: regionLabel,
        name: item.resourceData?.region?.name,
      },
      category: item.resourceData?.jobInfo.resourceType.label,
      totalCost: item.resourceData?.accruedCost || 0,
      costUnit: CurrencyUnit.USD,
      status: item.resourceState,
      reportInstanceId: reportInstanceId,
      resourceCreatedTime:
        item.resourceData?.resourceCreatedTime || item.resourceData?.createdAt,
      date: new Date(item.date),
    }
  }

  public async getPerspectiveReportData(
    userId: number,
    orgId: number,
    scopeFilter: ScopeFilterDto[],
    rp: any,
    rangeTime: ReportRangeTime,
    rpInstance: any,
  ): Promise<{
    perspectiveEntityData: ReportPerspectiveEntityData[]
    organizationalPerspectiveData: ReportOrganizationalPerspectiveData[]
  }> {
    // detect organizational perspective
    const isOrganizationalPerspectiveReport =
      CostReportUtils.isOrganizationalPerspective(scopeFilter)

    // detect perspective entity
    const isPerspectiveEntityReport =
      CostReportUtils.isPerspectiveEntity(scopeFilter)

    const { organizationalPerspectiveIds, perspectiveEntityIds } =
      await this.costReportService.getPerspectiveIdsFromFilters(
        userId,
        orgId,
        scopeFilter,
        isOrganizationalPerspectiveReport,
        rp.aggregatedBy,
      )

    const input: ProductCostQueryInput = {
      period: { from: rangeTime.startDate, to: rangeTime.endDate },
      ids: perspectiveEntityIds,
      hierarchyIds: organizationalPerspectiveIds,
      groupBy: rp.granularity,
    }

    // detect perspective entity
    if (isPerspectiveEntityReport) {
      const perspectiveEntityData = await this.getPerspectiveEntityReportData(
        orgId,
        input,
        rpInstance.id,
        rp.aggregatedBy,
      )

      return { perspectiveEntityData, organizationalPerspectiveData: [] }
    }

    // Detect organizational perspective
    if (isOrganizationalPerspectiveReport) {
      const { ORGANIZATIONAL_PERSPECTIVE, PERSPECTIVE_ENTITY } =
        PerspectiveHierarchyType

      switch (rp.aggregatedBy) {
        case PERSPECTIVE_ENTITY: {
          const query = this.productMappingService.getCostsQuery(orgId, input)

          const costs = await this.prisma
            .connectSlaveDB()
            .$queryRaw<PerspectiveCost[]>(query)

          const perspectiveEntityData = costs.map((item) => ({
            perspectiveId: item.id,
            totalCost: item.perspectiveTrueCost,
            costUnit: 'USD',
            reportInstanceId: rpInstance.id,
            date: item.date,
            perspectiveName: item.name,
            orgName: item.hierarchyName,
            orgOwner: item.hierarchyOwner,
            index: String(item.id),
          }))

          return { perspectiveEntityData, organizationalPerspectiveData: [] }
        }

        case ORGANIZATIONAL_PERSPECTIVE: {
          const costs =
            await this.productMappingService.getRecursivePerspectiveHierarchyCost(
              orgId,
              input,
            )

          const organizationalPerspectiveData = costs.map((item) => ({
            perspectiveId: item.id,
            totalCost: item.totalCost,
            costUnit: 'USD',
            orgOwner: item.owner,
            reportInstanceId: rpInstance.id,
            date: item.date,
            perspectiveName: item.name,
            index: String(item.id),
          })) as any[]

          return { perspectiveEntityData: [], organizationalPerspectiveData }
        }

        default:
          throw new Error('Not implemented yet')
      }
    }
  }

  public transformToUntaggingReportOndemand(item): ReportAssetEntity {
    return {
      id: item.resourceDataId,
      name: item.name || item.cloudId,
      account:
        item.resourceData?.jobInfo?.integration?.name ||
        item.resourceData?.jobInfo?.integration?.id,

      region: item.resourceData?.region
        ? {
            label: `${item.resourceData?.region?.country} - ${item.resourceData?.region?.city}`,
            name: item.resourceData?.region?.name,
          }
        : undefined,
      provider: item.resourceData?.jobInfo?.integration?.provider,
      category: item.resourceData?.jobInfo.resourceType.label,
      createdAt:
        item.resourceData?.resourceCreatedTime || item.resourceData?.createdAt,
      status: item.resourceState,
      date: new Date(item.date),
      totalCost: 0, // Untagged asset does not need to calculate cost at this time
    }
  }

  private buildCombinedReportLookerFilterQuery(
    filter: FilterCombinedReportLookerInput,
  ): Prisma.Sql {
    const searchFilter = filter?.search
      ? Prisma.sql([`AND cr."name" ILIKE '%${filter.search}%'`])
      : Prisma.empty

    const categoryFilter = filter?.category?.length
      ? Prisma.sql([`AND cr."category" IN ('${filter.category.join(`','`)}')`])
      : Prisma.empty

    const typeFilter = filter?.type?.length
      ? Prisma.sql([`AND cr."type" IN ('${filter.type.join(`','`)}')`])
      : Prisma.empty

    return Prisma.sql`${searchFilter} ${categoryFilter} ${typeFilter}`
  }

  private buildCombinedReportLookerOrderByQuery(
    orderBy: CombinedReportLookerOrderByInput,
  ): Prisma.Sql {
    if (ObjectUtils.isEmpty(orderBy)) return Prisma.empty

    const order = Object.entries(orderBy)
      .map(([field, value]) => {
        return `cr."${field}" ${value}`
      })
      .join(',')

    return Prisma.sql([`ORDER BY ${order}`])
  }
}
