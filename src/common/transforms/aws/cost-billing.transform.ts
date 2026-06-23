import { ResultByTime } from '@aws-sdk/client-cost-explorer'
import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostBillingInterface } from '../../interfaces/cost-daily.interface'
import moment from 'moment'
import { DATE_FORMAT } from '@common/constants/time.constant'

export default function AwsCostBillingTransform(
  jobInfoId: number,
  rawData: ResultByTime[],
): CostBillingInterface[] {
  return rawData.map((cost) => {
    const {
      TimePeriod: { Start },
      Total: { NetUnblendedCost },
    } = cost
    return {
      jobInfoId,
      billingCycle: moment(Start).format(DATE_FORMAT.YM),
      date: moment(Start).utc().startOf('day').toDate(),
      amount: Number(NetUnblendedCost?.Amount),
      amountInUsd: Number(NetUnblendedCost?.Amount),
      credit: Number(cost['credit']) || 0,
      currencyUnit: NetUnblendedCost?.Unit || CurrencyUnit.USD,
    }
  })
}
