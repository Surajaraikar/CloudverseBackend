import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostBillingInterface } from '../../interfaces/cost-daily.interface'
import moment from 'moment'
import { DATE_FORMAT } from '@common/constants/time.constant'

export default function HuaweiCostBillingTransform(
  jobInfoId: number,
  rawData: any[],
): CostBillingInterface[] {
  const { cost_data } = rawData[0]
  const costs = cost_data[0]?.costs
  return costs?.map((cost) => {
    const { time_dimension_value, official_amount } = cost
    return {
      jobInfoId,
      billingCycle: moment(time_dimension_value).format(DATE_FORMAT.YM),
      date: moment(time_dimension_value).utc().startOf('day').toDate(),
      amount: Number(official_amount),
      amountInUsd: Number(official_amount),
      currencyUnit: CurrencyUnit.USD,
    }
  })
}
