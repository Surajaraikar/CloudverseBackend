import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostBillingInterface } from '../../interfaces/cost-daily.interface'
import moment from 'moment'
import { DATE_FORMAT } from '@common/constants/time.constant'
export default function DoCostBillingTransform(
  jobInfoId: number,
  rawData: any[],
): CostBillingInterface[] {
  return rawData.map((cost) => {
    const { month_to_date_usage, generated_at } = cost
    return {
      jobInfoId,
      billingCycle: moment(generated_at)
        .startOf('month')
        .format(DATE_FORMAT.YM),
      date: moment(generated_at).utc().startOf('month').toDate(),
      amount: Number(month_to_date_usage),
      amountInUsd: Number(month_to_date_usage),
      currencyUnit: CurrencyUnit.USD,
    }
  })
}
