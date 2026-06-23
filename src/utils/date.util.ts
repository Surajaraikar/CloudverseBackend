import { DATE_FORMAT } from '@common/constants/time.constant'
import { DateRange } from '@common/entities/date-range.entity'
import { CostGranularityEnum } from '@common/enums/cost-groupby.enum'
import { Prisma, ReportGranularityType } from '@prisma/client'
import moment from 'moment'
import { COMPARISON_UNIT } from '@common/enums/utils.enum'

const DEFAULT_STEP = 5 // minutes, get the nearest 5 minutes step
namespace DateUtil {
  export const getValidDate = () => {
    let startDate = moment.utc().startOf('month').toDate()
    let endDate = moment.utc().endOf('month').toDate()
    if (moment.utc().date() === 1) {
      startDate = moment.utc().subtract(1, 'month').startOf('month').toDate()
      endDate = moment.utc().subtract(1, 'month').endOf('month').toDate()
    }
    return {
      startDate,
      endDate,
    }
  }
  export const getCurrentMonthInfo = () => {
    const startDate = moment.utc().startOf('month').toDate()
    const endDate = moment.utc().endOf('month').toDate()
    return {
      startDate,
      endDate,
    }
  }
  export const getCurrentWeekInfo = () => {
    const startDate = moment.utc().startOf('isoWeek').toDate()
    const endDate = moment.utc().endOf('isoWeek').toDate()
    return {
      startDate,
      endDate,
    }
  }

  export const getNearestTime = (
    step: number = DEFAULT_STEP,
  ): moment.Moment => {
    const now = moment().utc().startOf('seconds')
    const minutes = now.minutes()
    const nearestMinutes = Math.round(minutes / step) * step
    return now.minutes(nearestMinutes)
  }

  export const getListDate = (
    start: moment.Moment,
    end: moment.Moment,
    step: 'month' | 'day' = 'month',
  ): moment.Moment[] => {
    const newEnd = end.clone().startOf('month')
    const curStart = start.clone().startOf('month')
    const res = []
    while (curStart < newEnd) {
      res.push(curStart.clone())
      curStart.add('1', step)
    }
    return res
  }

  export const stringToDate = (datesrt: string): Date => {
    const year = datesrt.slice(0, 4)
    const month = datesrt.slice(4, 6)
    const day = datesrt.slice(6, 8)
    return new Date(`${year}-${month}-${day}`)
  }

  /*
     This function using for get previous period from current period
     The example current period using format (dd/mm/yyyy):
        from: 15/03/2024
        to  : 31/03/2024
     When using comparison with the previous day (default), the previous date will return results like:
        from: 27/02/2024
        to  : 15/03/2024
     When using compare with previous month, the previous date will return results like:
        from: 13/02/2024
        to  : 29/02/2024
   */
  export const getPrevDateRange = (
    currentPeriod: DateRange,
    comparisonUnit: COMPARISON_UNIT = COMPARISON_UNIT.PREVIOUS_DAY,
  ): DateRange => {
    if (comparisonUnit === COMPARISON_UNIT.PREVIOUS_DAY) {
      const toMoment = moment.utc(currentPeriod.to).add(1, 'ms')
      const dayDiff = toMoment.diff(currentPeriod.from, 'day')
      const monthDiff = toMoment.diff(currentPeriod.from, 'month')

      const fromMomentStartOfMonth = moment
        .utc(currentPeriod.from)
        .startOf('month')

      const toMomentStartOfMonth = toMoment.clone().startOf('month')
      const isSameMonth = fromMomentStartOfMonth.isSame(toMomentStartOfMonth)
      const isFromStartOfMonth = moment
        .utc(currentPeriod.from)
        .isSame(fromMomentStartOfMonth)

      const isCustom =
        !fromMomentStartOfMonth.isSame(currentPeriod.from) ||
        !toMomentStartOfMonth.isSame(toMoment)

      if (isSameMonth && isFromStartOfMonth) {
        return {
          from: moment(currentPeriod.from).subtract(1, 'month').toDate(),
          to: moment(currentPeriod.to).subtract(1, 'month').toDate(),
        }
      }

      if (isCustom) {
        return {
          from: moment(currentPeriod.from).subtract(dayDiff, 'day').toDate(),
          to: currentPeriod.from,
        }
      }

      return {
        from: moment(currentPeriod.from).subtract(monthDiff, 'month').toDate(),
        to: currentPeriod.from,
      }
    } else {
      const toMoment = moment.utc(currentPeriod.to)
      const day = toMoment.format('DD')
      const dayDiff = toMoment.diff(currentPeriod.from, 'day')

      const previousMonth = toMoment.subtract(1, 'month').format('YYYY-MM')

      let prevToDateUtc: Date
      const prevDay = `${previousMonth}-${day}`

      // Check if the date created is valid and matches the day provided
      // This ensures that inputs like February 30th are caught as invalid
      // If date is invalid, so prevTo will get the last day of previous month
      if (moment(prevDay).isValid()) {
        prevToDateUtc = moment.utc(prevDay).endOf('day').toDate()
      } else {
        prevToDateUtc = moment.utc(previousMonth).endOf('month').toDate()
      }

      const prevFromDateUtc = moment
        .utc(prevToDateUtc)
        .subtract(dayDiff, 'day')
        .startOf('day')
        .toDate()

      return {
        from: prevFromDateUtc,
        to: prevToDateUtc,
      }
    }
  }

  export const canRunPrediction = (period: DateRange): boolean => {
    const currentMoment = moment.utc()

    return (
      currentMoment.isSame(period.from, 'month') &&
      currentMoment.isSame(period.to, 'month')
    )
  }

  export const getEndDateBasedOnGranularity = (
    startDate: Date | string,
    granularity?: ReportGranularityType,
  ): string => {
    if (!granularity) {
      return moment.utc(startDate).format(DATE_FORMAT.DATE)
    }
    const start = moment.utc(startDate)
    switch (granularity) {
      case ReportGranularityType.DAILY:
        return start.add(1, 'days').format(DATE_FORMAT.DATE)

      case ReportGranularityType.WEEKLY:
        return start.add(7, 'days').format(DATE_FORMAT.DATE)

      case ReportGranularityType.MONTHLY:
        return start.add(1, 'months').format(DATE_FORMAT.DATE)

      default:
        throw new Error('Granularity is not supported')
    }
  }

  export const getCustomGroupByQuery = (
    granularity: CostGranularityEnum | ReportGranularityType,
    dateFieldName: string,
    period: DateRange,
    alias = 'granularity',
    noCaseQuery = false,
  ): Prisma.Sql => {
    const formatedDate = moment.utc(period.from).format(DATE_FORMAT.FULL_PG)

    const lowerGranularity = granularity?.toLowerCase() as
      | 'daily'
      | 'weekly'
      | 'monthly'

    let groupByQuery: string
    const strFrom = moment.utc(period.from).format(DATE_FORMAT.FULL_PG)
    const strTo = moment.utc(period.to).format(DATE_FORMAT.FULL_PG)

    switch (lowerGranularity) {
      case 'daily':
        groupByQuery = `DATE_TRUNC('DAY', ${dateFieldName})`

        break

      case 'weekly':
        groupByQuery = `DATE_TRUNC('WEEK', ${dateFieldName} + INTERVAL '1 DAY') - INTERVAL '1 DAY'`

        break

      case 'monthly':
        groupByQuery = `DATE_TRUNC('MONTH', ${dateFieldName})`

        break

      default:
        groupByQuery = `'${formatedDate}'::DATE`
    }

    if (noCaseQuery) return Prisma.sql([`${groupByQuery} AS ${alias}`])

    return Prisma.sql([
      `
        CASE
          WHEN ${groupByQuery} IS NULL THEN '${strFrom}'
          WHEN ${groupByQuery} < '${strFrom}' THEN '${strFrom}'
          WHEN ${groupByQuery} > '${strTo}' THEN '${strTo}'
          ELSE ${groupByQuery}
        END AS ${alias},
      `,
    ])
  }

  export function splitPeriodByMonth(period: DateRange): DateRange[] {
    const result = []
    const startDate = period.from
    const endDate = period.to

    let dateTravel = startDate

    while (moment(dateTravel).isSameOrBefore(endDate)) {
      const endOfTravelMonth = moment(dateTravel).endOf('month').toDate()
      const startOfNextMonth = moment
        .utc(dateTravel)
        .add(1, 'month')
        .startOf('month')
        .toDate()

      let periodEnd = endOfTravelMonth < endDate ? endOfTravelMonth : endDate

      if (periodEnd < endDate) {
        periodEnd = moment.utc(periodEnd).endOf('day').toDate()
      }

      result.push({
        from: dateTravel,
        to: periodEnd,
      })
      dateTravel = startOfNextMonth
    }
    return result
  }

  export function splitPeriodByWeek(period: DateRange): DateRange[] {
    const result = []
    const startDate = period.from
    const endDate = period.to

    let dateTravel = startDate

    while (moment(dateTravel).isSameOrBefore(endDate)) {
      const endOfTravelWeek = moment(dateTravel).endOf('isoWeek').toDate()
      const startOfNextWeek = moment
        .utc(dateTravel)
        .add(1, 'week')
        .startOf('isoWeek')
        .toDate()

      let periodEnd = endOfTravelWeek < endDate ? endOfTravelWeek : endDate

      if (periodEnd < endDate) {
        periodEnd = moment.utc(periodEnd).endOf('day').toDate()
      }

      result.push({
        from: dateTravel,
        to: periodEnd,
      })
      dateTravel = startOfNextWeek
    }
    return result
  }

  export function getFormattedDates(
    startDate?: string,
    endDate?: string,
  ): { formatStartDate: string; formatEndDate: string } {
    const formatStartDate = startDate
      ? moment.utc(startDate).format(DATE_FORMAT.DATE)
      : moment.utc().subtract(3, 'day').format(DATE_FORMAT.DATE)

    const formatEndDate = endDate
      ? moment.utc(endDate).add(1, 'day').format(DATE_FORMAT.DATE)
      : moment.utc().add(1, 'day').format(DATE_FORMAT.DATE)

    return { formatStartDate, formatEndDate }
  }
}

export default DateUtil
