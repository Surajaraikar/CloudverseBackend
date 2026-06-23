import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostBillingInterface } from '../../interfaces/cost-daily.interface'
import moment from 'moment'
import { DATE_FORMAT } from '@common/constants/time.constant'
export default function GcpCostBillingTransform(
  jobInfoId: number,
  rawData: any[],
): CostBillingInterface[] {
  return rawData.map((cost) => {
    const { date, costInUsd } = cost
    return {
      jobInfoId,
      date: moment(date).utc().startOf('day').toDate(),
      billingCycle: moment(date).format(DATE_FORMAT.YM),
      amount: Number(costInUsd),
      amountInUsd: Number(costInUsd),
      currencyUnit: CurrencyUnit.USD,
    }
  })
}
