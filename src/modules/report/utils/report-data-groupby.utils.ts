import _ from 'lodash'
import moment from 'moment'

import {
  ReportRangeTime,
  ReportAggregatedBy,
} from '@common/enums/report-type.enum'
import { ReportGranularityType } from '@prisma/client'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { ReportUtils } from './report.utils'
import DateUtil from '../../../utils/date.util'
import { ReportEmailPerspectiveEntityInput } from '../services/report-mailing.service'
import { CsvGroupByData } from '../services/report-csv.service'

export namespace ReportGroupByUtils {
  export const reportGroupBy = (
    report: any,
    dataDaily: any[],
    previousDataDaily: any[],
    rangeTime: ReportRangeTime,
    prevRangeTime: ReportRangeTime,
    aggregatedBy: ReportAggregatedBy | string = ReportAggregatedBy.ASSET,
  ) => {
    let data = _.cloneDeep(dataDaily)
    let prevData = _.cloneDeep(previousDataDaily)
    const { granularity } = report
    switch (granularity) {
      case ReportGranularityType.WEEKLY: {
        data = reportGroupByGranularity(data, 'week', rangeTime)
        prevData = reportGroupByGranularity(prevData, 'week', prevRangeTime)
        break
      }
      case ReportGranularityType.MONTHLY: {
        data = reportGroupByGranularity(data, 'month', rangeTime)
        prevData = reportGroupByGranularity(prevData, 'month', prevRangeTime)
        break
      }
      default: {
        data = reportGroupByDaily(data, rangeTime)
        prevData = reportGroupByDaily(prevData, prevRangeTime)
        break
      }
    }

    const combineData = combineReportData(data, prevData, aggregatedBy)

    return combineData
  }

  export const reportForPerspectiveGroupBy = (
    data: ReportEmailPerspectiveEntityInput[],
    groupByKey: keyof ReportEmailPerspectiveEntityInput,
    granularity?: ReportGranularityType,
  ): CsvGroupByData[] => {
    const groupBy = _.groupBy(data, groupByKey)
    const values = Object.values(groupBy)

    const results: CsvGroupByData[] = values.map(
      (value: ReportEmailPerspectiveEntityInput[]) => {
        const {
          orgName,
          orgOwner,
          perspectiveName,
          owner,
          category,
          id,
          date,
          integrationName,
          assetName,
          assetId,
        } = value[0]

        let totalCost = 0

        const endDate = DateUtil.getEndDateBasedOnGranularity(date, granularity)

        const data: CsvGroupByData[] = []

        value.forEach((value) => {
          const date = moment.utc(value.date).format(DATE_FORMAT.DATE)

          const endDate = DateUtil.getEndDateBasedOnGranularity(
            date,
            granularity,
          )

          totalCost += value.totalCost

          const record: CsvGroupByData = {
            date,
            endDate,
            totalCost: value.totalCost,
            id: value.id,
            name: value.perspectiveName,
          }

          const existingRecord = data.find((record) => record.date === date)

          if (existingRecord) {
            existingRecord.totalCost += value.totalCost
            return
          }

          data.push(record)
        })

        const record: CsvGroupByData = {
          id,
          date: moment.utc(date).format(DATE_FORMAT.DATE),
          endDate,
          perspectiveName,
          integrationName,
          category,
          orgName: orgName ?? '',
          orgOwner: orgOwner ?? owner ?? '',
          totalCost,
          data,
          assetName,
          assetId,
        }

        return record
      },
    )

    return results
  }

  const reportGroupByGranularity = (
    dataDaily: any[],
    granularity: 'week' | 'month',
    rangeTime: ReportRangeTime,
  ): Array<{ date: string; endDate: string; data: any[] }> => {
    const { startDate, endDate } = rangeTime

    const groupBy = _.groupBy(dataDaily, (item) => {
      return moment.utc(item.date).startOf(granularity).format(DATE_FORMAT.DATE)
    })

    const datesGroupedByGranularityUnits =
      ReportUtils.getDatesGroupedByGranularityUnit({
        granularity,
        startDate: moment
          .utc(startDate)
          .startOf(granularity)
          .format(DATE_FORMAT.DATE),
        endDate: moment
          .utc(endDate)
          .endOf(granularity)
          .format(DATE_FORMAT.DATE),
      })

    const groupByKeys = datesGroupedByGranularityUnits.map((range) => range[0])
    const data = []

    groupByKeys.forEach((keyDate, i) => {
      const start = keyDate
      const currentGroupBy = groupBy[start]

      const end =
        datesGroupedByGranularityUnits[i][
          datesGroupedByGranularityUnits[i].length - 1
        ]

      if (currentGroupBy?.length) {
        const groupByResoureDate = {}

        const items = _.sortBy(currentGroupBy, (item) => {
          const time = new Date(item.date).getTime()
          // negative is desc
          return -time
        })

        for (const item of items) {
          const granularityKey = moment
            .utc(item.date)
            .startOf(granularity)
            .format(DATE_FORMAT.DATE)

          const key = `${item.resourceDataId || item.id}-${granularityKey}` // ? With On-Demand mode, item.id is resourceDataId

          if (!groupByResoureDate[key]) {
            groupByResoureDate[key] = item
          } else {
            groupByResoureDate[key].totalCost += item.totalCost || 0
          }
        }

        const option = {
          date: start,
          endDate: end,
          data: Object.values(groupByResoureDate),
        }

        data.push(option)
      } else {
        const option = {
          date: start,
          endDate: end,
          data: [],
        }

        data.push(option)
      }
    })

    // Update the correct startDate of first <granularity_range> and endDate of last <granularity_data_range>
    if (data.length) {
      data[0].date = moment.utc(startDate).format(DATE_FORMAT.DATE)

      data[data.length - 1].endDate = moment
        .utc(endDate)
        .format(DATE_FORMAT.DATE)
    }

    return data
  }

  const reportGroupByDaily = (dataDaily, rangeTime: ReportRangeTime) => {
    const { startDate, endDate } = rangeTime
    const dayDiff = Math.ceil(moment(endDate).diff(moment(startDate), 'days'))
    const serialDate = {}
    for (let i = 0; i <= dayDiff; i++) {
      const granularityKey = moment(startDate)
        .add(i, 'days')
        .format(DATE_FORMAT.DATE)
      serialDate[granularityKey] = {
        date: granularityKey,
        data: [],
      }
    }

    const groupBy = {}
    for (const item of dataDaily) {
      const granularity = moment(item.date).format(DATE_FORMAT.DATE)
      const key = `${granularity}`
      if (!groupBy[key]) {
        delete serialDate[key]
        groupBy[key] = {
          date: key,
          data: [],
        }
      }
      groupBy[key].data.push(item)
    }

    let combineData = Object.values(serialDate)
      .concat(Object.values(groupBy))
      .sort()
    combineData = _.sortBy(combineData, (item: any) => {
      const time = new Date(item.date).getTime()
      return time
    })
    return combineData
  }

  // -------- AggregateBy ---------
  export const reportAggregatedBy = (
    dataGroupBy: any[],
    aggregatedBy: ReportAggregatedBy | string,
  ) => {
    switch (aggregatedBy) {
      case ReportAggregatedBy.PERSPECTIVE: {
        for (const item of dataGroupBy) {
          const newData = []
          const aggregatedBy = _.groupBy(item.data, 'perspectiveId')
          _.each(aggregatedBy, (data) => {
            const totalCost = _.sumBy(data, 'totalCost')
            newData.push({
              ...data[0],
              totalCost,
            })
          })
          item.data = newData
        }
        return dataGroupBy
      }
      // case ReportAggregatedBy.ASSET:
      // case ReportAggregatedBy.PROVIDER:
      // case ReportAggregatedBy.ACCOUNT:
      default: {
        return dataGroupBy
      }
    }
  }

  // #region -------- Combining assets from Prev Range Time and current Range Time ---------
  /**
   * Combining assets from Prev Range Time and current Range Time
   * @param currentData
   * @param prevData
   * @param aggregatedBy
   * @returns
   */
  const combineReportData = (
    currentData: any[],
    prevData: any[],
    aggregatedBy: ReportAggregatedBy | string,
  ) => {
    const combineData = currentData.map((currentItems, i) => {
      const prevItems = prevData[i]

      for (const currentItem of currentItems.data) {
        let existPrevItem: any

        if (prevItems) {
          existPrevItem = prevItems.data.find((prevItem) => {
            let found = false

            switch (aggregatedBy) {
              case ReportAggregatedBy.PERSPECTIVE: {
                if (prevItem.perspectiveId === currentItem.perspectiveId) {
                  found = true
                }

                break
              }

              // case ReportAggregatedBy.ASSET:
              default: {
                if (prevItem.resourceDataId === currentItem.resourceDataId) {
                  found = true
                }

                break
              }
            }

            return found
          })
        }

        let previousCost = 0

        if (existPrevItem) {
          previousCost = existPrevItem?.totalCost || 0
        }

        currentItem.previousCost = previousCost
        currentItem.costDifference = currentItem.totalCost - previousCost
      }

      return currentItems
    })

    return combineData
  }
  // #endregion -------- Combining assets from Prev Range Time and current Range Time ---------
}
