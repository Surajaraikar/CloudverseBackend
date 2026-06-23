import _ from 'lodash'
import moment from 'moment'
import {
  CurrencyUnit,
  CloudProvider,
  ReportGranularityType,
} from '@prisma/client'

import { DATE_FORMAT } from '@common/constants/time.constant'
import { DateRange } from '@common/entities/date-range.entity'
import { ReportRangeTime } from '@common/enums/report-type.enum'
import { ReportFrequencyEnum } from '@common/enums/report-frequency.enum'
import { ReportDefinitionFrequencyInput } from '../entities/report-definition-frequency.inputs'
import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { ScopeFilterDto } from '@common/dtos/scope-filter.dto'
import { CostReportNonPerspectiveAggregateByAssetRecord } from '../services/cost-report.service'

namespace ReportUtils {
  const DATE_FORMAT_DATE_MONTH = 'MMM DD'
  const DATE_FORMAT_MONTH_YEAR = 'MMM YYYY'
  const DATE_FORMAT_FULL = 'MMM DD YYYY'

  // #region -- typings / interfaces --
  export type ReportResourceDataType = {
    id: number
    name: string
    cloudId: string
    category: string
    resourceCreatedTime?: string | Date
    createdAt?: string | Date
    country?: string
    city?: string
    integrationName?: string
    integrationId?: number
    provider?: CloudProvider
  }

  export type ReportSnapshotProductMappingType = {
    id: number
    name: string
    integrationId: number
    resourceDataId: number
    category?: string
    date?: string | Date
    totalCost?: number
    persAssetTotalCost?: number
    csAssetTotalCost?: number
    resourceData?: ReportResourceDataType
    perspectiveId?: number
    perspectiveName?: string
    commonServiceId?: number
    commonServiceName?: string
  }
  // #endregion -- typings / interfaces --

  // #region -- Date time utils --
  /**
   * @deprecated
   */
  export function getOnDemandPreviousPeriod(
    currentPeriod: DateRange,
  ): DateRange {
    const { from, to } = currentPeriod
    const fromMonth = from.getUTCMonth()
    const fromDay = from.getUTCDate()
    const fromYear = from.getUTCFullYear()
    const toYear = to.getUTCFullYear()
    const toMonth = to.getUTCMonth()

    const isSameMonth = fromMonth === toMonth && toYear === fromYear
    const isMtd = isSameMonth && fromDay === 1

    if (isMtd) {
      return {
        from: moment.utc(from).subtract(1, 'months').toDate(),
        to: moment.utc(to).subtract(1, 'months').toDate(),
      }
    }

    if (isSameMonth) {
      const dayDiff = moment.utc(to).diff(moment.utc(from), 'days')

      return {
        from: moment
          .utc(from)
          .subtract(dayDiff + 1, 'days')
          .toDate(),
        to: moment.utc(from).subtract(1, 'days').toDate(),
      }
    }

    const monthDiff = moment.utc(to).diff(moment.utc(from), 'months')

    return {
      from: moment
        .utc(from)
        .subtract(monthDiff + 1, 'months')
        .toDate(),
      to: moment
        .utc(to)
        .subtract(monthDiff + 1, 'months')
        .toDate(),
    }
  }

  export function getOnDemandCurrentPeriod({ from, to }: DateRange): DateRange {
    return {
      from: moment(from).utc().startOf('day').toDate(),
      to: moment(to).utc().startOf('day').toDate(),
    }
  }

  export function reportOnDemandPreviousRangeTime(
    startDate: Date,
    endDate: Date,
  ): ReportRangeTime {
    const startMonth = moment(startDate).utc().startOf('month').toDate()
    const endMonth = moment(endDate).utc().endOf('month').toDate()

    const monthDiff =
      Math.ceil(moment(endMonth).diff(moment(startMonth), 'month')) + 1

    const prevStartDate = moment(startDate)
      .subtract(monthDiff, 'month')
      .toDate()

    const prevEndDate = moment(endDate).subtract(monthDiff, 'month').toDate()

    return {
      startDate: prevStartDate,
      endDate: prevEndDate,
    }
  }

  export function getSchedulePrevPeriod(
    granularity: ReportGranularityType,
    currentDate?: Date,
  ): Date {
    const now = currentDate ? moment.utc(currentDate) : moment.utc()
    switch (granularity) {
      case ReportGranularityType.DAILY:
        return now.subtract(1, 'day').startOf('date').toDate()
      case ReportGranularityType.WEEKLY:
        return now.startOf('week').startOf('date').toDate()
      case ReportGranularityType.MONTHLY:
        return now.startOf('month').startOf('date').toDate()
      default:
        throw new Error('Invalid granularity')
    }
  }

  export function getOnDemandPeriodDateString(dateRange: DateRange): string {
    const period = `${moment
      .utc(dateRange.from)
      .format(DATE_FORMAT_FULL)} - ${moment
      .utc(dateRange.to)
      .format(DATE_FORMAT_FULL)}`

    return period
  }

  export function getSchedulePeriodDateStrings(
    granularity: ReportGranularityType,
    generationDate: Date,
  ): { subjectPeriodText: string; contentPeriodText: string } {
    const prevDate = getSchedulePrevPeriod(granularity, generationDate)
    switch (granularity) {
      case 'DAILY': {
        const period = moment.utc(prevDate).format(DATE_FORMAT_FULL)
        return {
          subjectPeriodText: period,
          contentPeriodText: `for the day of ${period}`,
        }
      }
      case 'WEEKLY': {
        const period = `${moment
          .utc(prevDate)
          .format(DATE_FORMAT_DATE_MONTH)} - ${moment
          .utc(generationDate)
          .format(DATE_FORMAT_FULL)}`
        return {
          subjectPeriodText: period,
          contentPeriodText: `for the week of ${period}`,
        }
      }
      case 'MONTHLY': {
        const period = moment.utc(prevDate).format(DATE_FORMAT_MONTH_YEAR)
        return {
          subjectPeriodText: period,
          contentPeriodText: `for the month of ${period}`,
        }
      }
      default:
        throw new Error('Invalid granularity')
    }
  }

  export const nextMonthlyReportAbsoluteScheduleDate = (
    days: number,
    now: moment.Moment = moment.utc(),
  ): moment.Moment => {
    const nextSchedule = now.clone().date(days)
    if (days > 28) {
      if (nextSchedule.month() === now.month()) {
        // ? Next schedule & report date is in the same month
        if (nextSchedule.isSameOrBefore(now)) {
          // ? The next schedule passed the report date
          nextSchedule.add(1, 'month').date(days)
          if (Math.abs(nextSchedule.month() - now.month()) > 1) {
            nextSchedule.endOf('month')
          }
        }
      } else {
        // ? Next schedule is in the next month from report date
        nextSchedule.subtract(1, 'month').endOf('month')
      }
    }

    return nextSchedule
  }

  export const nextMonthlyReportRelativeScheduleDate = (
    order: number,
    weekday: number,
  ): moment.Moment => {
    const now = moment.utc()
    if (order < 0) {
      const next = nextMonthlyReportRelativeScheduleDate(5, weekday)

      if (next.month() - now.month() > 1) {
        return next.subtract(7, 'd')
      }
      return next
    }
    const nextMonth = now
      .clone()
      .month(now.month() + 1)
      .date(1)
    const daysUntilNextFirstWeekday = (7 + weekday - nextMonth.isoWeekday()) % 7
    const firstWeekdayOfNextMonth = nextMonth
      .clone()
      .add(daysUntilNextFirstWeekday, 'd')

    const result = firstWeekdayOfNextMonth.add(7 * (order - 1), 'd')

    return result
  }

  export const calculateNextWeeklySchedule = (
    timing: ReportDefinitionFrequencyInput['timing'],
  ): {
    weekdays?: number[]
    hours?: number[]
    minutes?: number[]
  } => {
    return {
      weekdays: [timing.weekdays],
      hours: [23],
      minutes: [30],
    }
  }

  export const calculateNextMonthlySchedule = (
    timing: ReportDefinitionFrequencyInput['timing'],
  ): {
    years?: number[]
    months?: number[]
    days?: number[]
    weekdays?: number[]
    hours?: number[]
    minutes?: number[]
  } => {
    // ? When timing.order doesn't exist, it means the schedule is on an absolute date of a month
    if (!timing.order) {
      // ? Handle calculate the exact date of the month when timing.days is in {29, 30, 31}.
      /**
       * ? Not all months have 29, 30 or 31 days.
       * ? For example: 1. Feb only has 28 days in normal years, 29 days in leap years.
       * ?            : 2. Apr, Jun, Sep, Nov have 30 days.
       * ?            : 3. Jan, Mar, May, Jul, Aug, Oct, Dec have 31 days.
       */
      const nextSchedule = ReportUtils.nextMonthlyReportAbsoluteScheduleDate(
        timing.days,
      )

      return {
        days: [nextSchedule.date()],
        hours: [23],
        minutes: [30],
      }
    }

    const nextSchedule = ReportUtils.nextMonthlyReportRelativeScheduleDate(
      timing.order,
      timing.weekdays,
    )

    return {
      days: [nextSchedule.date()],
      months: [nextSchedule.month() + 1], // momentjs month starts from 0-11 while cronicle month starts from 1
      hours: [23],
      minutes: [30],
    }
  }

  export const calculateNextScheduleDateFromNow = (
    frequency: ReportDefinitionFrequencyInput,
  ) => {
    const now = moment.utc().endOf('date')
    switch (frequency.value) {
      case ReportFrequencyEnum.DAILY:
        return now.add(1, 'd')
      case ReportFrequencyEnum.WEEKLY:
        return now.add(1, 'w')
      case ReportFrequencyEnum.MONTHLY: {
        if (!frequency.timing.order) {
          return nextMonthlyReportAbsoluteScheduleDate(frequency.timing.days)
        }
        return nextMonthlyReportRelativeScheduleDate(
          frequency.timing.order,
          frequency.timing.weekdays,
        )
      }
      default: {
        throw new Error('Invalid frequency')
      }
    }
  }

  // #endregion ------------ Date time utils ------------------

  /**
   * Determines if a report definition is expired.
   *
   * @param {Date} expiryDate - The expiry date of the report.
   * @param {Date} now - The current date and time. Defaults to the current UTC date and time.
   * @return {boolean} Returns true if the report is expired, false otherwise.
   */
  export const isReportExpired = (
    expiryDate: Date,
    now: Date = moment.utc().toDate(),
  ): boolean => {
    return moment.utc(now).isAfter(moment.utc(expiryDate))
  }

  /**
   * Generates an array of dates grouped by weeks starting from Sunday.
   *
   * @param {string} startDate - The start date of the range. Example: "2023-10-30"
   * @param {string} endDate - The end date of the range. Example: "2023-11-15"
   * @return {string[][]} An array of strings representing dates grouped by weeks. Example: [["2023-10-30", "2023-11-04"], ["2023-11-05", "2023-11-11"], ["2023-11-12", "2023-11-15"]]
   */
  export const getDatesGroupedByGranularityUnit = ({
    granularity,
    startDate,
    endDate,
  }: {
    granularity: 'date' | 'week' | 'month'
    startDate: string
    endDate: string
  }) => {
    const datesArray = []
    const currentDate = moment(startDate)
    const end = moment(endDate)

    while (currentDate.isSameOrBefore(end, 'day')) {
      datesArray.push(currentDate.format(DATE_FORMAT.DATE)) // Adjust the format as needed
      currentDate.add(1, 'days')
    }

    switch (granularity) {
      case 'week': {
        // Group dates into weeks starting from Sunday)
        const weeksArray = []
        let currentWeek = []
        for (const date of datesArray) {
          const dayOfWeek = moment(date).day()
          if (dayOfWeek === 0 && currentWeek.length > 0) {
            // ? momentjs "start of week" value is 0 a.k.a Sunday
            weeksArray.push(currentWeek)
            currentWeek = []
          }
          currentWeek.push(date)
        }

        // Add the last week
        if (currentWeek.length > 0) {
          weeksArray.push(currentWeek)
        }

        return weeksArray
      }
      case 'month': {
        // Group dates into months starting from the 1st of the month)
        const monthsArray = []
        let currentMonth = []
        for (const date of datesArray) {
          const dateOfMonth = moment(date).date()
          if (dateOfMonth === 1 && currentMonth.length > 0) {
            monthsArray.push(currentMonth)
            currentMonth = []
          }
          currentMonth.push(date)
        }

        // Add the last week
        if (currentMonth.length > 0) {
          monthsArray.push(currentMonth)
        }

        return monthsArray
      }
      case 'date':
        return datesArray
      default:
        return []
    }
  }
}

namespace CostReportUtils {
  export const isPerspective = (scopeFilter: ScopeFilterDto[]) => {
    return (
      _.first(scopeFilter.sort((a, b) => a.order - b.order))?.type ===
        ScopeTypeEnum.PERSPECTIVE && scopeFilter.length < 3
    )
  }

  export const isPerspectiveEntity = (scopeFilter: ScopeFilterDto[]) => {
    return [
      ScopeTypeEnum.PERSPECTIVE_ENTITY,
      ScopeTypeEnum.PERSPECTIVE_CATEGORY,
    ].includes(_.first(scopeFilter.sort((a, b) => a.order - b.order))?.type)
  }

  export const isOrganizationalPerspective = (
    scopeFilters: ScopeFilterDto[],
  ) => {
    return (
      _.first(scopeFilters.sort((a, b) => a.order - b.order))?.type ===
      ScopeTypeEnum.ORGANIZATIONAL_PERSPECTIVE
    )
  }

  // Data transforming methods
  export const tranformNonPerspectiveAssetToReportAsset = (
    record: CostReportNonPerspectiveAggregateByAssetRecord,
    rpInstanceId: number,
  ) => {
    return {
      ..._.pick(record, ['name', 'category', 'status', 'totalCost']),
      integrationId: record.accountId,
      resourceDataId: record.id,
      region: { label: record.regionId, name: record.regionId },
      zone: { label: record.zoneId, name: record.zoneId },
      costUnit: CurrencyUnit.USD,
      date: moment.utc(record.date).toDate(),
      reportInstanceId: rpInstanceId,
    }
  }
}

export { ReportUtils, CostReportUtils }
