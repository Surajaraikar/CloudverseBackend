import { ReportCategoryType } from '@prisma/client'
import moment from 'moment'
import {
  Post,
  Logger,
  HttpCode,
  UseGuards,
  Controller,
  Req,
} from '@nestjs/common'
import { IsNumber } from 'class-validator'

import {
  ReportAggregatedBy,
  ReportRangeTime,
} from '@common/enums/report-type.enum'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'
import { ReportFrequencyEnum } from '@common/enums/report-frequency.enum'
import {
  ReportEmailAssetInput,
  ReportMailingService,
} from '@modules/report/services/report-mailing.service'
import { PrismaService } from '@modules/prisma/prisma.service'

import {
  CostReportService,
  CostReportNonPerspectiveAggregateByAssetRecord,
} from '../services/cost-report.service'
import { ReportService } from '../services/report.service'
import { ReportJobSchedulerService } from '../services/report-job-scheduler.service'
import { ReportDefinitionFrequencyInput } from '../entities/report-definition-frequency.inputs'
import { CostReportUtils, ReportUtils } from '../utils/report.utils'
import { ReportDataTransform } from '../utils/report-data-transform.utils'
import { ScheduleReportRequest } from '../middlewares/rest/validate-schedule-report.middleware'
import { ProductMappingService } from '@modules/product-mapping/product-mapping.service'
import {
  ReportPerspectiveEntityData,
  ReportOrganizationalPerspectiveData,
} from '../entities/report-perspective-data.entity'

export class ReportScheduleGenerateReportBodyDto {
  @IsNumber()
  id: number

  @IsNumber()
  orgId: number
}

@Controller('report-framework')
export class ReportScheduleJobController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly reportMailingService: ReportMailingService,
    private readonly reportService: ReportService,
    private readonly costReportService: CostReportService,
    private readonly reportJobSchedulerService: ReportJobSchedulerService,
    private readonly productMappingService: ProductMappingService,
  ) {}
  private REPORT_TRANSACTION_TIMEOUT_MS = 15 * 60 * 1000 // 15 minutes

  @UseGuards(ExternalAuthGuard)
  @HttpCode(200)
  @Post('report')
  async report(@Req() req: ScheduleReportRequest) {
    const { orgId, userId } = req.body
    const { report: rp } = req.res.locals
    // #region -- check rp expiry, update job to inactive --
    if (ReportUtils.isReportExpired(rp.expiryDate)) {
      await this.reportJobSchedulerService.updateScheduleStatus({
        report: rp,
        status: 'INACTIVE',
      })
      return {
        message: 'Report is expired',
      }
    }
    this.logger.log({
      describe: '_reportScheduleJobController -> generate report',
      reportDefinition: rp,
      category: rp.category,
    })
    // #endregion -- if report is expired, update job to inactive --

    // #region -- Handle data querying --
    try {
      // #region -- standardize date ranges --
      const { startDate, endDate } =
        this.reportService.reportScheduleRangeTime(rp)

      const { startDate: prevStartDate, endDate: prevEndDate } =
        this.reportService.reportSchedulePreviousRangeTime(rp)

      const scopeFilter = rp.ReportDefinitionScopeFilter as ScopeFilterDto[]

      const rangeTime: ReportRangeTime = {
        startDate,
        endDate,
      }

      const prevRangeTime: ReportRangeTime = {
        startDate: prevStartDate,
        endDate: prevEndDate,
      }

      this.logger.log({
        _describe: '_reportScheduleJobController -> generate data',
        rangeTime,
        prevRangeTime,
        category: rp.category,
      })
      // #endregion -- standardize date ranges --

      const [
        rpInstance,
        rpSnapshotAssets,
        rpSnapshotPerspectiveEntities,
        rpSnapshotOrganizationalPerspectives,
        totalCost,
      ] = await this.prisma.$transaction(
        async (tx): Promise<any[]> => {
          let totalCost = 0
          let assetsData = []
          let perspectiveEntityData: ReportPerspectiveEntityData[] = []
          let organizationalPerspectiveData: ReportOrganizationalPerspectiveData[] =
            []
          // 1.1. Create report instance
          const rpInstance = await tx.reportInstance.create({
            data: {
              startDate,
              endDate,
              prevStartDate,
              prevEndDate,
              reportName: rp.name,
              reportId: rp.id,
              granularity: rp.granularity,
              aggregatedBy: rp.aggregatedBy,
              type: rp.type,
              resourcesCount: 0,
              resourcesDiff: 0,
              totalCost: 0,
              costDiff: 0,
            },
          })

          // let rpSnapshotAssets: ReportSnapshotAssetWithRelation[] = []
          // 1.2. Collect resource database on the condition
          switch (rp.category) {
            case ReportCategoryType.UNTAGGED_ASSETS: {
              throw new Error('Dropped support report type')
            }

            case ReportCategoryType.NEW_ASSETS: {
              // TODO: Implement
              throw new Error('Not implemented yet')
            }

            case ReportCategoryType.UPTIME_ASSETS: {
              // TODO: Implement
              throw new Error('Not implemented yet')
            }

            case ReportCategoryType.COST_REPORT: {
              // detect organizational perspective
              const isOrganizationalPerspectiveReport =
                CostReportUtils.isOrganizationalPerspective(scopeFilter)

              // detect perspective entity
              const isPerspectiveEntityReport =
                CostReportUtils.isPerspectiveEntity(scopeFilter)

              if (
                isOrganizationalPerspectiveReport ||
                isPerspectiveEntityReport
              ) {
                const perspectiveReportData =
                  await this.reportService.getPerspectiveReportData(
                    userId || 0,
                    orgId,
                    scopeFilter,
                    rp,
                    rangeTime,
                    rpInstance,
                  )

                perspectiveEntityData =
                  perspectiveReportData.perspectiveEntityData

                organizationalPerspectiveData =
                  perspectiveReportData.organizationalPerspectiveData

                break
              }

              // Detect perspective / non-perspective
              if (CostReportUtils.isPerspective(scopeFilter)) {
                // #region --- old approach ---
                // 1.2.1 Query asset data
                // dataToDb =
                //   await this.costReportService.reportFrameworkPerspectives(
                //     rp,
                //     startDate,
                //     endDate,
                //   )
                // // 1.2.2 Transform data before saving into database
                // dataToDb = dataToDb.map((item) =>
                //   this.reportService.transformPerspectiveAssetToReportAsset(
                //     rpInstance.id,
                //     item,
                //   ),
                // )
                // #endregion --- old approach ---
                // #region --- new approach ---
                // TODO 1 - query assets for perspective (product/customer), aggregate by asset
                const { perspectiveIds } =
                  await this.costReportService.getPerspectiveFromFilters(
                    orgId,
                    scopeFilter,
                  )

                const assets =
                  await this.costReportService.findPerspectiveAssets({
                    orgId,
                    rangeTime,
                    perspectiveIds,
                    aggregatedBy: ReportAggregatedBy.ASSET,
                    withPerspective: true,
                  })

                const csAssets =
                  await this.costReportService.findPerspectiveCommonServiceAssets(
                    {
                      orgId,
                      rangeTime,
                      perspectiveIds,
                      aggregatedBy: ReportAggregatedBy.ASSET,
                      withCommonService: true,
                    },
                  )

                assetsData = [...assets, ...csAssets].map((item) =>
                  this.reportService.transformPerspectiveAssetToReportAsset(
                    rpInstance.id,
                    item,
                  ),
                )

                // TODO 2 - query assets for perspective's common service(s), aggregate by asset
                // #endregion --- new approach ---
                break
              }

              // ? Implement non-perspective here
              // TODO: 1. query raw assets
              assetsData =
                await this.costReportService.queryRawNonPerspectiveAssets({
                  orgId,
                  rangeTime,
                  scopeFilter,
                  aggregatedBy: ReportAggregatedBy.ASSET,
                })

              // TODO: 2. transform raw assets to report snapshot assets
              assetsData = assetsData.map(
                (item: CostReportNonPerspectiveAggregateByAssetRecord) =>
                  CostReportUtils.tranformNonPerspectiveAssetToReportAsset(
                    item,
                    rpInstance.id,
                  ),
              )

              break
            }
            default:
              break
          }

          // #region -- 1.3. create report snapshot assets --
          await tx.reportSnapshotAsset.createMany({
            data: assetsData,
          })

          for (const rec of assetsData) {
            totalCost += rec.totalCost
          }

          for (const rec of perspectiveEntityData) {
            totalCost += rec.totalCost
          }

          for (const rec of organizationalPerspectiveData) {
            totalCost += rec.totalCost
          }

          return [
            rpInstance,
            assetsData,
            perspectiveEntityData,
            organizationalPerspectiveData,
            totalCost,
          ]
        },
        {
          timeout: this.REPORT_TRANSACTION_TIMEOUT_MS,
        },
      )

      // #region -- 2. query assets in previous range time --
      let prevCost = 0
      let prevAssetsCount = 0
      let prevPeriodAssets = []
      switch (rp.category) {
        case ReportCategoryType.UNTAGGED_ASSETS: {
          // No need to calculate lastPeriodDate
          break
        }
        case ReportCategoryType.NEW_ASSETS: {
          throw new Error('Not implemented yet')
        }
        case ReportCategoryType.UPTIME_ASSETS: {
          throw new Error('Not implemented yet')
        }
        case ReportCategoryType.COST_REPORT: {
          // TODO: detect perspective & non-perspective
          switch (true) {
            // TODO: implement latter
            case CostReportUtils.isOrganizationalPerspective(scopeFilter):
            case CostReportUtils.isPerspectiveEntity(scopeFilter): {
              const prevPerspectiveReportData =
                await this.reportService.getPerspectiveReportData(
                  userId || 0,
                  orgId,
                  scopeFilter,
                  rp,
                  prevRangeTime,
                  rpInstance,
                )

              for (const rec of prevPerspectiveReportData.perspectiveEntityData) {
                prevCost += rec.totalCost
              }

              for (const rec of prevPerspectiveReportData.organizationalPerspectiveData) {
                prevCost += rec.totalCost
              }

              prevAssetsCount = 0
              break
            }

            case CostReportUtils.isPerspective(scopeFilter): {
              const perspectiveIds = (
                await this.costReportService.getPerspectiveFromFilters(
                  orgId,
                  scopeFilter,
                )
              ).perspectiveIds

              const prevPeriodPerspectiveAssets =
                await this.costReportService.findPerspectiveAssets({
                  orgId,
                  rangeTime: prevRangeTime,
                  perspectiveIds,
                  aggregatedBy: ReportAggregatedBy.ASSET,
                  withPerspective: true,
                })

              const prevPeriodCsAssets =
                await this.costReportService.findPerspectiveCommonServiceAssets(
                  {
                    orgId,
                    rangeTime: prevRangeTime,
                    perspectiveIds,
                    aggregatedBy: ReportAggregatedBy.ASSET,
                    withCommonService: true,
                  },
                )

              const prevPeriodAssets = [
                ...prevPeriodPerspectiveAssets,
                ...prevPeriodCsAssets,
              ].map((item) =>
                this.reportService.transformPerspectiveAssetToReportAsset(
                  rpInstance.id,
                  item,
                ),
              )

              const prevSummaryData =
                this.costReportService.calcTotalCostAndAsset({
                  assets: prevPeriodAssets,
                  aggregateKey: 'resourceDataId', // By default: Aggregate by ASSET
                })

              prevCost = prevSummaryData.totalCost
              prevAssetsCount = prevSummaryData.totalAsset
              break
            }

            default: {
              // ? Implement non-perspective here
              // TODO: 1. query raw assets
              prevPeriodAssets =
                await this.costReportService.queryRawNonPerspectiveAssets({
                  orgId,
                  rangeTime: prevRangeTime,
                  scopeFilter:
                    rp.ReportDefinitionScopeFilter as unknown as ScopeFilterDto[],
                  aggregatedBy: ReportAggregatedBy.ASSET,
                })

              // TODO: 2. transform raw assets to report snapshot assets
              prevPeriodAssets = prevPeriodAssets.map(
                (item: CostReportNonPerspectiveAggregateByAssetRecord) =>
                  CostReportUtils.tranformNonPerspectiveAssetToReportAsset(
                    item,
                    rpInstance.id,
                  ),
              )

              const prevSummaryData =
                this.costReportService.calcTotalCostAndAsset({
                  assets: prevPeriodAssets,
                  aggregateKey:
                    this.costReportService.nonPerspectiveAggreDataKeyMap[
                      rp.aggregatedBy
                    ],
                })

              prevCost = prevSummaryData.totalCost
              prevAssetsCount = prevSummaryData.totalAsset
            }
          }

          break
        }
        default:
          break
      }
      // #endregion -- 2. query assets in previous range time --

      // #region -- Calculate, update "cost difference" & "resource difference" for Report Instance --
      let resourcesDiff = 0

      if (rp.category === ReportCategoryType.COST_REPORT) {
        // ? Only support `resourcesDiff` when Aggregate_By = ASSET  __ by CuongNQ7
        if (rp.aggregatedBy === ReportAggregatedBy.ASSET) {
          let aggreDataKey: any
          if (
            CostReportUtils.isPerspective(
              rp.ReportDefinitionScopeFilter as unknown as ScopeFilterDto[],
            )
          ) {
            aggreDataKey =
              this.costReportService.perspectiveAggreDataKeyMap.ASSET
          } else {
            aggreDataKey =
              this.costReportService.nonPerspectiveAggreDataKeyMap.ASSET
          }
          const setAssets = new Set(
            rpSnapshotAssets.map((a) => a[aggreDataKey]),
          )
          resourcesDiff = setAssets.size - prevAssetsCount
        }
      } else {
        // ? Untagged Assets report, New assets report & Uptime assets report DO NOT have "Aggregate By".
        resourcesDiff = rpSnapshotAssets.length - prevAssetsCount
      }

      await this.prisma.reportInstance.update({
        where: {
          id: rpInstance.id,
        },
        data: {
          resourcesDiff,
          costDiff: totalCost - prevCost,
          totalCost,
        },
      })

      // #endregion -- Calculate, update "cost difference" & "resource difference" for Report Instance --

      // #region -- Send report's email with attachment --
      const transformAssets = rpSnapshotAssets
        .map((item) => ReportDataTransform.transformAssetToExport(item))
        .map((item: any) => {
          item.region = item?.region?.label
          return item
        }) as unknown as ReportEmailAssetInput[]

      const transformPreviousAssets = prevPeriodAssets
        .map((item) => ReportDataTransform.transformAssetToExport(item))
        .map((item: any) => {
          item.region = item?.region?.label
          return item
        }) as unknown as ReportEmailAssetInput[]

      let currentSendMailData = []

      switch (true) {
        case transformAssets.length > 0:
          currentSendMailData = transformAssets
          break

        case rpSnapshotPerspectiveEntities.length > 0:
          currentSendMailData = rpSnapshotPerspectiveEntities
          break

        case rpSnapshotOrganizationalPerspectives.length > 0:
          currentSendMailData = rpSnapshotOrganizationalPerspectives
          break
      }

      const prevSendMailData = transformPreviousAssets.length
        ? transformPreviousAssets
        : []

      const { downloadKey, filename } =
        await this.reportMailingService.sendEmail({
          report: rp,
          reportInstance: rpInstance,
          currentData: currentSendMailData,
          prevData: prevSendMailData,
          rangeTime,
          prevRangeTime,
          scopeFilter: rp.ReportDefinitionScopeFilter,
        })

      await this.prisma.reportInstance.update({
        where: {
          id: rpInstance.id,
        },
        data: {
          downloadKey,
          filename,
        },
      })

      // #endregion -- Send report's email with attachment --
    } catch (error) {
      this.logger.error(
        `Create report instance failed: ${error.message} \n ${error.stack}`,
      )
    }
    // #endregion -- Handle data querying --

    // ---------------------------------- report schedule job --------------------------------------
    const reportFrequency =
      rp.frequency as unknown as ReportDefinitionFrequencyInput
    // ? Manually trigger update next schedule for MONTHLY frequency report
    if (reportFrequency.value === ReportFrequencyEnum.MONTHLY) {
      try {
        await this.reportJobSchedulerService.updateSchedule({
          report: rp,
        })
      } catch (error) {
        this.logger.error(
          `[Rp: ${rp.id}] Failed to update next monthly schedule: ${error.message}`,
          error.stack,
        )
      }
    }
    // ? Check expiry. if report will be expired before next schedule, set scheduled job to "INACTIVE".
    const nextSchedule: moment.Moment =
      ReportUtils.calculateNextScheduleDateFromNow(reportFrequency)
    if (ReportUtils.isReportExpired(rp.expiryDate, nextSchedule.toDate())) {
      try {
        await this.reportJobSchedulerService.updateScheduleStatus({
          report: rp,
          status: 'INACTIVE',
        })
      } catch (error) {
        this.logger.error(error.message, error.stack)
        return {
          message: `Failed to de-activate report schedule job. [${rp.scheduleJobId}]`,
        }
      }
    }

    return { message: 'Done' }
  }

  // privates
  private logger = new Logger(this.constructor.name)
}
