import * as Papa from 'papaparse'
import { Injectable, Logger } from '@nestjs/common'
import {
  ReportCategoryType,
  ReportDefinitionFilterType,
  ReportGranularityType,
} from '@prisma/client'
import moment from 'moment'
import { DATE_FORMAT } from '@common/constants/time.constant'
import {
  ReportAggregatedBy,
  ReportRangeTime,
} from '@common/enums/report-type.enum'
import AwsS3Utils from '../utils/aws-s3.utils'

export interface CsvGenerationData {
  dayWeekMonth?: string
  integrationName?: string
  name?: string
  assetName?: string
  account?: string
  provider?: string
  region?: string
  category?: string
  totalCost?: number
  orgName?: string
  orgOwner?: string
  status?: string
  createdAt?: Date | string
  date?: Date | string
  dateHeader?: number
  previousCost?: string
  costDifference?: string
  perspectiveName?: string
}

export interface CsvGroupByData {
  id?: number
  orgName?: string
  orgOwner?: string
  totalCost?: number
  perspectiveName?: string
  integrationName?: string
  category?: string
  date?: string
  endDate?: string
  name?: string
  data?: CsvGenerationData[]
  assetName?: string
  assetId?: number
}

export type CsvHeaderTemplate = Partial<
  Record<string, Partial<Record<keyof CsvGenerationData, string>>[]>
>

@Injectable()
export class ReportCsvGeneratorService {
  private logger = new Logger(this.constructor.name)
  private CSV_HEADERS_TEMPLATE: CsvHeaderTemplate = {
    [ReportCategoryType.UNTAGGED_ASSETS]: [
      { dayWeekMonth: 'Day/Week/Month' },
      { name: 'Asset Name' },
      { account: 'Account' },
      { provider: 'Provider' },
      { region: 'Region' },
      { category: 'Category' },
      { totalCost: 'Cost' },
      { status: 'Status' },
      { createdAt: 'Created On' },
    ],
    [ReportCategoryType.UPTIME_ASSETS]: [
      { dayWeekMonth: 'Day/Week/Month' },
      { name: 'Asset Name' },
      { account: 'Account' },
      { provider: 'Provider' },
      { region: 'Region' },
      { category: 'Category' },
      { totalCost: 'Cost' },
      { status: 'Status' },
      { createdAt: 'Created On' },
    ],
    [ReportCategoryType.NEW_ASSETS]: [
      { dayWeekMonth: 'Day/Week/Month' },
      { name: 'Asset Name' },
      { account: 'Account' },
      { provider: 'Provider' },
      { region: 'Region' },
      { category: 'Category' },
      { totalCost: 'Cost' },
      { status: 'Status' },
      { createdAt: 'Created On' },
    ],
    [ReportCategoryType.PERSPECTIVE]: [
      { dayWeekMonth: 'Day/Week/Month' },
      { name: 'Asset Name' },
      { account: 'Account' },
      { provider: 'Provider' },
      { region: 'Region' },
      { category: 'Category' },
      { totalCost: 'Cost' },
      { status: 'Status' },
      { createdAt: 'Created On' },
    ],
    [`${ReportCategoryType.COST_REPORT}_${ReportAggregatedBy.ORGANIZATIONAL_PERSPECTIVE}`]:
      [
        { perspectiveName: 'Org Name' },
        { orgOwner: 'Org Owner' },
        { dateHeader: 'Date' },
        { totalCost: 'Total' },
      ],
    [`${ReportCategoryType.COST_REPORT}_${ReportAggregatedBy.PERSPECTIVE_ENTITY}`]:
      [
        { orgName: 'Org Name' },
        { orgOwner: 'Org Owner' },
        { perspectiveName: 'Entity Name' },
        { dateHeader: 'Date' },
        { totalCost: 'Total' },
      ],
    [`${ReportCategoryType.COST_REPORT}_${ReportAggregatedBy.ACCOUNT}_${ReportAggregatedBy.PERSPECTIVE_ENTITY}`]:
      [
        { orgOwner: 'Org Owner' },
        { perspectiveName: 'Project' },
        { integrationName: 'Account' },
        { dateHeader: 'Date' },
        { totalCost: 'Total' },
      ],
    [`${ReportCategoryType.COST_REPORT}_${ReportAggregatedBy.SERVICE}_${ReportAggregatedBy.PERSPECTIVE_ENTITY}`]:
      [
        { orgOwner: 'Org Owner' },
        { perspectiveName: 'Project' },
        { category: 'Service' },
        { dateHeader: 'Date' },
        { totalCost: 'Total' },
      ],
    [`${ReportCategoryType.COST_REPORT}_${ReportAggregatedBy.ASSET}_${ReportAggregatedBy.PERSPECTIVE_ENTITY}`]:
      [
        { orgOwner: 'Org Owner' },
        { perspectiveName: 'Project' },
        { assetName: 'Asset' },
        { dateHeader: 'Date' },
        { totalCost: 'Total' },
      ],
    [`${ReportCategoryType.COST_REPORT}_${ReportAggregatedBy.ASSET}`]: [
      { dayWeekMonth: 'Day/Week/Month' },
      { name: 'Asset Name' },
      { account: 'Account' },
      { provider: 'Provider' },
      { category: 'Category' },
      { totalCost: 'Cost' },
      { previousCost: 'Previous Cost' },
      { costDifference: 'Cost Difference' },
    ],
    [`${ReportCategoryType.COST_REPORT}_${ReportAggregatedBy.PROVIDER}`]: [
      { dayWeekMonth: 'Day/Week/Month' },
      { name: 'Provider' },
      { totalCost: 'Cost' },
      { previousCost: 'Previous Cost' },
      { costDifference: 'Cost Difference' },
    ],
    [`${ReportCategoryType.COST_REPORT}_${ReportAggregatedBy.ACCOUNT}`]: [
      { dayWeekMonth: 'Day/Week/Month' },
      { name: 'Account Name' },
      { provider: 'Provider' },
      { totalCost: 'Cost' },
      { previousCost: 'Previous Cost' },
      { costDifference: 'Cost Difference' },
    ],
    [`${ReportCategoryType.COST_REPORT}_${ReportAggregatedBy.ASSET_CATEGORY}`]:
      [
        { dayWeekMonth: 'Day/Week/Month' },
        { name: 'Asset Category' },
        { provider: 'Provider' },
        { totalCost: 'Cost' },
        { previousCost: 'Previous Cost' },
        { costDifference: 'Cost Difference' },
      ],
    [`${ReportCategoryType.COST_REPORT}_${ReportAggregatedBy.PERSPECTIVE}_${ReportDefinitionFilterType.CUSTOMER}`]:
      [
        { dayWeekMonth: 'Day/Week/Month' },
        { name: 'Customer Name' },
        { totalCost: 'Total Cost' },
        { previousCost: 'Previous Period Cost' },
        { costDifference: 'Cost Difference' },
      ],
    [`${ReportCategoryType.COST_REPORT}_${ReportAggregatedBy.PERSPECTIVE}_${ReportDefinitionFilterType.PRODUCT}`]:
      [
        { dayWeekMonth: 'Day/Week/Month' },
        { name: 'Product Name' },
        { totalCost: 'Total Cost' },
        { previousCost: 'Previous Period Cost' },
        { costDifference: 'Cost Difference' },
      ],
  }

  getDynamicDateHeaders(
    templates: any[],
    rangeTime: ReportRangeTime,
    granularity: ReportGranularityType,
  ): string[][] {
    let headers: string[] = []
    let dataKeyPositionMap: string[] = []
    const dateHeaders: string[] = []
    const { startDate, endDate } = rangeTime
    let date = moment.utc(startDate).toDate()

    while (date <= endDate) {
      dateHeaders.push(moment.utc(date).format(DATE_FORMAT.DATE))

      switch (granularity) {
        case ReportGranularityType.MONTHLY:
          date = moment.utc(date).startOf('month').add(1, 'month').toDate()
          break

        case ReportGranularityType.WEEKLY:
          date = moment.utc(date).startOf('week').add(1, 'week').toDate()
          break

        case ReportGranularityType.DAILY:
          date = moment.utc(date).startOf('day').add(1, 'day').toDate()
          break

        default:
          throw new Error('Granularity not supported')
      }
    }

    for (const template of templates) {
      const [key] = Object.keys(template)
      const [positionKey] = Object.values(template)

      if (key === 'dateHeader') {
        headers = [...headers, ...dateHeaders]
        dataKeyPositionMap = [...dataKeyPositionMap, ...dateHeaders]
      } else {
        headers.push(positionKey as string)
        dataKeyPositionMap.push(key)
      }
    }

    return [headers, dataKeyPositionMap]
  }

  getRowData(
    key: string,
    parentRow: CsvGroupByData,
    childRow: CsvGenerationData,
    granularity: ReportGranularityType,
  ): any {
    switch (key) {
      case 'dayWeekMonth': {
        switch (granularity) {
          case ReportGranularityType.MONTHLY:
            return moment.utc(parentRow.date).format('MMM YYYY')
          case ReportGranularityType.WEEKLY:
            return `${parentRow.date} - ${parentRow.endDate}`
          // case ReportGranularityType.DAILY:
          default:
            return parentRow.date
        }
      }

      case 'region': {
        return (
          (typeof childRow[key] === 'string'
            ? childRow[key]
            : (childRow[key] as unknown as Record<string, any>)?.label) ?? ''
        )
      }

      case 'createdAt': {
        return moment(childRow[key]).utc().format(DATE_FORMAT.DATE)
      }

      default: {
        return typeof childRow[key] !== 'undefined' && childRow[key] !== null
          ? `${childRow[key]}`
          : ''
      }
    }
  }

  async generateFileBuffer(
    csvTemplate: string,
    data: CsvGroupByData[],
    granularity: ReportGranularityType,
    rangeTime?: ReportRangeTime,
  ): Promise<Buffer> {
    const templates = this.CSV_HEADERS_TEMPLATE[csvTemplate]

    if (!templates) {
      this.logger.error(`Category not supported: [${csvTemplate}]`)
      return Buffer.from(null) // ? FIXME: What should I return?
    }

    let headers: string[] = []
    let dataKeyPositionMap: string[] = []

    const hasDynamicDateHeader = templates.some((header) => header.dateHeader)

    if (hasDynamicDateHeader) {
      ;[headers, dataKeyPositionMap] = this.getDynamicDateHeaders(
        templates,
        rangeTime,
        granularity,
      )
    } else {
      ;[headers, dataKeyPositionMap] = [
        templates.map((col) => Object.values(col)[0]),
        templates.map((col) => Object.keys(col)[0]),
      ]
    }

    const csvContent: string[][] = [headers]
    // generate csv content without dynamic date header
    if (!hasDynamicDateHeader) {
      for (const tbl of data) {
        for (const row of tbl.data) {
          const rowData = dataKeyPositionMap.map((key) =>
            this.getRowData(key, tbl, row, granularity),
          )

          csvContent.push(rowData)
        }
      }

      const csv = Papa.unparse(csvContent)

      return Buffer.from(csv)
    }

    // generate csv content with dynamic date header
    for (const tbl of data) {
      const row = []

      for (const key of dataKeyPositionMap) {
        if (typeof tbl[key] !== 'undefined') {
          row.push(this.getRowData(key, tbl, tbl, granularity))
          continue
        }

        const data = tbl.data.find((rec) => rec.date === key)
        row.push(data?.totalCost ?? 0)
      }

      csvContent.push(row)
    }

    const csv = Papa.unparse(csvContent)
    return Buffer.from(csv)
  }

  async generateFileBufferAndUploadFileToS3(
    csvTemplate: string,
    csvData: CsvGroupByData[],
    granularity: ReportGranularityType,
    fileName?: string,
    period?: ReportRangeTime,
  ) {
    // 1. Generate CSV
    const csvFileBuffer = await this.generateFileBuffer(
      csvTemplate,
      csvData,
      granularity,
      period,
    )

    // 2. Upload file to S3
    return AwsS3Utils.uploadThenGetSignedUrl(
      csvFileBuffer,
      'text/csv',
      fileName,
    )
  }
}
