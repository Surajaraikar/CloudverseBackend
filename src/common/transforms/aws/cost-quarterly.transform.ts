import { ResultByTime } from '@aws-sdk/client-cost-explorer'
import moment from 'moment'
import { CurrencyUnit } from '../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostQuarterlyInterface } from '../../interfaces/cost-daily.interface'
import AwsCostMonthlyTransform from './cost-monthly.transform'
import { DATE_FORMAT } from '@common/constants/time.constant'

export default function AwsCostQuarterlyTransform(
  jobInfoId: number,
  rawData: ResultByTime[],
): CostQuarterlyInterface[] {
  const data = AwsCostMonthlyTransform(jobInfoId, rawData)
  const resultObj = {}
  data.forEach((i) => {
    const { cloudId, date, amount, currencyUnit, amountInUsd } = i

    const quarterOfYear = moment(date).quarter()
    const year = moment(date).year()
    const startDate = moment(date).startOf('quarter').format(DATE_FORMAT.DATE)
    const endDate = moment(date).endOf('quarter').format(DATE_FORMAT.DATE)

    const uniqueKey = `${cloudId}-${year}-${quarterOfYear}`

    if (Object.keys(resultObj).includes(uniqueKey)) {
      resultObj[uniqueKey].amount += amount
      resultObj[uniqueKey].amountInUsd += Number(amount)
    } else {
      resultObj[uniqueKey] = {
        jobInfoId,
        cloudId,
        quarterOfYear,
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
