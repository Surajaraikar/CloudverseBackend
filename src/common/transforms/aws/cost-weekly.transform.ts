import { ResultByTime } from '@aws-sdk/client-cost-explorer'
import moment from 'moment'
import { CurrencyUnit } from '../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostWeeklyInterface } from '../../interfaces/cost-daily.interface'
import AwsCostDailyTransform from './cost-daily.transform'
import { DATE_FORMAT } from '@common/constants/time.constant'

export default function AwsCostWeeklyTransform(
  jobInfoId: number,
  rawData: ResultByTime[],
): CostWeeklyInterface[] {
  const data = AwsCostDailyTransform(jobInfoId, rawData)
  const resultObj = {}
  data.forEach((i) => {
    const { cloudId, startDate: date, amount, currencyUnit, amountInUsd } = i

    const weekOfYear = moment(date).isoWeek()
    const year = moment(date).startOf('isoWeek').year()
    const startDate = moment(date).startOf('isoWeek').format(DATE_FORMAT.DATE)
    const endDate = moment(date).endOf('isoWeek').format(DATE_FORMAT.DATE)

    const uniqueKey = `${cloudId}-${year}-${weekOfYear}`

    if (Object.keys(resultObj).includes(uniqueKey)) {
      resultObj[uniqueKey].amount += amount
      resultObj[uniqueKey].amountInUsd += Number(amount)
    } else {
      resultObj[uniqueKey] = {
        jobInfoId,
        cloudId,
        weekOfYear,
        year,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        amount,
        amountInUsd,
        currencyUnit: currencyUnit || CurrencyUnit.USD,
      }
    }
  })

  return Object.values(resultObj)
}
