import { DATE_FORMAT } from '@common/constants/time.constant'
import { DateRange } from '@common/entities/date-range.entity'
import moment from 'moment'

namespace Time {
  export const isExpired = (time: Date | string): boolean => {
    if (!time) return true

    const currentTime = new Date().toLocaleString('en-US', {
      timeZone: 'Africa/Abidjan',
    })
    const expiration = new Date(time).toLocaleString('en-US', {
      timeZone: 'Africa/Abidjan',
    })

    const a = new Date(currentTime).getTime()
    const b = new Date(expiration).getTime()

    return b <= a
  }

  const convertTimeToUnit = (time: number, unit: string): number => {
    switch (unit) {
      case 's':
        return time / 1000
      case 'm':
        return time / 1000 / 60
      case 'h':
        return time / 1000 / 60 / 60
      case 'd':
        return time / 1000 / 60 / 60 / 24
      default:
        return time
    }
  }

  export const getRestTime = (time: Date | string, unit = 's'): number => {
    if (!time) {
      return 0
    }
    const currentTime = new Date().toLocaleString('en-US', {
      timeZone: 'Africa/Abidjan',
    })
    const expiration = new Date(time).toLocaleString('en-US', {
      timeZone: 'Africa/Abidjan',
    })

    const a = new Date(currentTime).getTime()
    const b = new Date(expiration).getTime()

    return convertTimeToUnit(b - a, unit)
  }

  export const calculateDateExpire = (expireTime: number) => {
    const currentTime = new Date()
    const a = new Date(currentTime).getTime()
    const expire = a + expireTime
    const dateExpire = new Date(expire)

    return dateExpire
  }

  export const getStartOfMonth = (date: Date) => {
    return new Date(moment(date).startOf('month').format(DATE_FORMAT.DATE))
  }

  export const getEndOfMonth = (date: Date) => {
    return new Date(moment(date).endOf('month').format(DATE_FORMAT.DATE))
  }

  export const getLastMonth = (date: Date) => {
    return new Date(moment(date).subtract(1, 'months').format(DATE_FORMAT.DATE))
  }

  export const getDateLastYear = (date: Date, numOfYear: number) => {
    return new Date(
      moment(date)
        .subtract(numOfYear || 10, 'years')
        .format(DATE_FORMAT.DATE),
    )
  }
  export const getDateByFormat = (date: Date, format: string) => {
    return moment(date)
      .utc()
      .format(format || DATE_FORMAT.DATE)
  }

  export const getDateNextNoOfDate = (
    date: Date,
    numOfDate: number,
    format: string,
  ) => {
    return moment(date)
      .add(numOfDate, 'days')
      .format(format || DATE_FORMAT.DATE)
  }

  /**
   * It takes a string like `'1s'` and returns a number like `1`
   * @param {string} stringSecond - string
   * @returns A number or undefined
   */
  export function transformStringSecondToNumberSecond(
    stringSecond: string,
  ): number | undefined {
    if (!stringSecond) {
      return undefined
    }
    const numberSecond = Number(stringSecond.replace('s', ''))
    return numberSecond || undefined
  }

  export const getBillingCycle = (date: Date) => {
    return moment(date).format(DATE_FORMAT.YM)
  }

  /**
   * Generates a query object to filter results based on the createdAt field.
   *
   * @param {Date} date - The date in UTC.
   * @return {Object} - The query object with gte and lt properties for the createdAt field.
   */
  export function getCreatedAtQuery(date: Date) {
    const dateMoment = moment.utc(date)
    const startOfDate = dateMoment.clone().startOf('day').toDate()
    const endOfNextDate = dateMoment.clone().add(1, 'day').toDate()

    return {
      createdAt: {
        gte: startOfDate,
        lt: endOfNextDate,
      },
    }
  }

  export function formatDateToDB(date: Date): string {
    return moment(date).utc().format(DATE_FORMAT.FULL_PG)
  }

  export function getCurrentMtd(): DateRange {
    const startOfMonth = moment.utc().startOf('month').toDate()
    const endOfYesterday = moment.utc().startOf('day').toDate()
    return { from: startOfMonth, to: endOfYesterday }
  }

  export function getBackwardDate(
    dateToTravel: Date,
    startDate: Date,
    jumpDays: number,
  ): Date {
    const diff = moment(dateToTravel).diff(moment(startDate), 'days')

    if (diff >= jumpDays) {
      return moment.utc(dateToTravel).subtract(jumpDays, 'day').toDate()
    }

    return moment.utc(dateToTravel).subtract(diff, 'day').toDate()
  }
}

export default Time
