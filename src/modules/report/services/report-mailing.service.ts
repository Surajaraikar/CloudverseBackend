import { Injectable, Logger } from '@nestjs/common'
import {
  CloudProvider,
  ReportInstance,
  ReportDefinition,
  ReportCategoryType,
  ReportSnapshotAsset,
  ReportDefinitionFilterType,
  ReportDefinitionScopeFilter,
  ReportSnapshotPerspectiveEntity,
} from '@prisma/client'

import {
  ReportType,
  ReportRangeTime,
  ReportAggregatedBy,
} from '@common/enums/report-type.enum'
import {
  CsvGroupByData,
  ReportCsvGeneratorService,
} from '@modules/report/services/report-csv.service'
import { QueueService } from '@modules/queue/queue.service'
import { DateRange } from '@common/entities/date-range.entity'
import { IEventPublish } from '@common/interfaces/event.interface'
import { CostReportUtils, ReportUtils } from '../utils/report.utils'
import { ReportGroupByUtils } from '../utils/report-data-groupby.utils'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'

export type ReportEmailAssetInput = ReportSnapshotAsset & {
  integration: {
    name: string
    provider: CloudProvider
  }
}

export type ReportEmailPerspectiveEntityInput =
  ReportSnapshotPerspectiveEntity & {
    index?: string
    integrationName?: string
    assetName?: string
    assetId?: number
    category?: string
    orgName?: string
    orgOwner?: string
    owner?: string
  }

export interface ReportEmailData {
  report: ReportDefinition
  reportInstance: ReportInstance
  rangeTime: ReportRangeTime
  currentData?: ReportEmailAssetInput[] | ReportEmailPerspectiveEntityInput[]
  prevData?: ReportEmailAssetInput[] | ReportEmailPerspectiveEntityInput[]
  prevRangeTime: ReportRangeTime
  scopeFilter: ReportDefinitionScopeFilter[]
}

@Injectable()
export class ReportMailingService {
  constructor(
    private readonly queueService: QueueService,
    private readonly reportCsvGeneratorService: ReportCsvGeneratorService,
  ) {}

  async sendEmail({
    report,
    reportInstance,
    currentData,
    prevData,
    rangeTime,
    prevRangeTime,
    scopeFilter,
  }: ReportEmailData): Promise<{
    success: boolean
    error?: any
    message?: string
    downloadKey?: string
    filename?: string
  }> {
    if (!report.emails?.length) {
      const message = `[ID: ${report.id}] No email addresses found.`
      this.logger.log(message)
    }

    try {
      let url: string
      let downloadKey: string
      let filename: string
      let csvData: CsvGroupByData[]

      switch (true) {
        case CostReportUtils.isPerspectiveEntity(
          scopeFilter as ScopeFilterDto[],
        ):

        case CostReportUtils.isOrganizationalPerspective(
          scopeFilter as ScopeFilterDto[],
        ):
          csvData = ReportGroupByUtils.reportForPerspectiveGroupBy(
            currentData as ReportEmailPerspectiveEntityInput[],
            'index',
            report.granularity,
          )

          break

        case CostReportUtils.isPerspective(scopeFilter as ScopeFilterDto[]):
          csvData = ReportGroupByUtils.reportGroupBy(
            report,
            currentData,
            prevData,
            rangeTime,
            prevRangeTime,
            report.aggregatedBy as ReportAggregatedBy,
          )

          break

        default:
          this.logger.error('Invalid scope filter')
      }

      switch (report.type) {
        case ReportType.CSV:
        case ReportType.PDF: {
          let csvTemplate: string = report.category

          switch (report.category) {
            case ReportCategoryType.COST_REPORT: {
              const templateArr = []
              templateArr.push(report.category)
              templateArr.push(report.aggregatedBy)

              switch (report.aggregatedBy) {
                case ReportAggregatedBy.PERSPECTIVE:
                  templateArr.push(scopeFilter[0].values[0])
                  break

                case ReportAggregatedBy.ACCOUNT:
                case ReportAggregatedBy.SERVICE:
                case ReportAggregatedBy.ASSET:
                  templateArr.push(scopeFilter[0].type)
                  break
              }

              for (const filter of scopeFilter) {
                if (filter.type === ReportDefinitionFilterType.PERSPECTIVE) {
                  templateArr.push(filter.values[0])
                }
              }

              csvTemplate = templateArr.join('_')
            }
          }

          filename = ReportMailingService.getAttachmentFileName(
            {
              type: report.type,
              name: report.name,
              granularity: report.granularity,
              mode: 'schedule',
              createdAt: reportInstance.createdAt,
            },
            'csv',
          )

          const uploadResult =
            await this.reportCsvGeneratorService.generateFileBufferAndUploadFileToS3(
              csvTemplate,
              csvData,
              report.granularity,
              filename,
              rangeTime,
            )

          if (!uploadResult.success) {
            this.logger.error(
              `[Report: ${report.id}] Failed in uploading ${report.type} file to S3.`,
            )

            return {
              success: false,
              error: `[RP: ${report.id}] Failed in generating file.`,
            }
          }

          downloadKey = uploadResult.key

          url = uploadResult.url
          break
        }

        default: {
          const message = `[ID: ${report.id}] Report type not supported: ${report.type}`
          this.logger.warn(message)
          return { success: true, message }
        }
      }

      // 3. Push email generation event
      const { subject, template, period } = this.getEmailPayloadConfig({
        report,
        reportInstance,
      })

      const eventPayload = {
        pattern: 'notification.sendMail',
        data: {
          subject,
          template,
          recipients: report.emails,
          payload: { period },
          attachments: [
            {
              filename,
              path: url,
            },
          ],
        },
      }

      const eventData: IEventPublish = {
        exchange: process.env.RABBITMQ_ALARM_NOTIFICATION_EXCHANGE,
        queue: process.env.RABBITMQ_NOTIFICATION_EVENT_QUEUE,
        message: eventPayload,
      }

      this.queueService.publishEvent(eventData)
      this.logger.debug(`[ID: ${report.id}] Email sent.`)
      return { success: true, downloadKey, filename }
    } catch (e) {
      this.logger.error(`Send report emails failed: ${e.message}`, e.stack)
      // TODO: implement retry-on-failure mechanism ....
    }
  }

  static getAttachmentFileName(
    report: Pick<ReportDefinition, 'type' | 'name' | 'granularity'> &
      (
        | {
            mode: 'on-demand'
            dateRange: DateRange
          }
        | {
            mode?: 'schedule'
            createdAt: Date
          }
      ),
    customFileExtentions?: string,
  ): string {
    const EXTENSION_MAP = {
      [ReportType.CSV]: 'csv',
      [ReportType.PDF]: 'pdf',
    }

    if (!EXTENSION_MAP[report.type]) {
      throw new Error('Report type not supported')
    }

    let name: string

    switch (report.mode) {
      case 'on-demand': {
        const periodText = ReportUtils.getOnDemandPeriodDateString(
          report.dateRange,
        )

        name = `${report.name} - ${periodText}`

        break
      }

      // case 'schedule':
      default: {
        const { subjectPeriodText } = ReportUtils.getSchedulePeriodDateStrings(
          report.granularity,
          report.createdAt,
        )

        name = `${report.name} - ${subjectPeriodText}`
        break
      }
    }
    // The name of the file should be <ReportName_Period>. Ex: Daily_untagged_18-04-2023.

    return `${name}.${customFileExtentions ?? EXTENSION_MAP[report.type]}`
  }

  // privates
  private getEmailPayloadConfig({
    report,
    reportInstance,
  }: {
    report: ReportDefinition
    reportInstance: ReportInstance
  }): {
    subject: string
    template: string
    period: string
  } {
    const CATEGORY_MAPPING = {
      [ReportCategoryType.UNTAGGED_ASSETS]: 'untagged assets',
      [ReportCategoryType.UPTIME_ASSETS]: 'uptime assets',
      [ReportCategoryType.NEW_ASSETS]: 'new assets',
      [ReportCategoryType.PERSPECTIVE]: 'perspective',
      [ReportCategoryType.COST_REPORT]: 'cost report',
    }

    const { subjectPeriodText, contentPeriodText } =
      ReportUtils.getSchedulePeriodDateStrings(
        report.granularity,
        reportInstance.createdAt,
      )

    const name = `${reportInstance.reportName} - CloudVerse Report Notification - ${subjectPeriodText}`
    let template: string

    switch (report.category) {
      case ReportCategoryType.UNTAGGED_ASSETS:
        template = 'REPORT_UNTAGGED'
        break

      case ReportCategoryType.UPTIME_ASSETS:
        template = 'REPORT_UPTIME'
        break

      case ReportCategoryType.NEW_ASSETS:
        template = 'REPORT_NEW_ASSET'
        break

      case ReportCategoryType.COST_REPORT:
      case ReportCategoryType.PERSPECTIVE: {
        template = 'REPORT_PERSPECTIVE'
        break
      }

      default:
        throw new Error('Invalid report category')
    }

    return {
      template,
      subject: name,
      period: `Please find the ${
        CATEGORY_MAPPING[report.category]
      } report for the ${
        reportInstance.reportName
      } ${contentPeriodText} in the spreadsheet attachment.`,
    }
  }

  private logger = new Logger(this.constructor.name)
}
