import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostBillingInterface } from '../../interfaces/cost-daily.interface'
import moment from 'moment'

export default function TencentCostBillingTransform(
  jobInfoId: number,
  rawData: any[],
): CostBillingInterface[] {
  return rawData.map((cost) => {
    return {
      ...cost,
      date: moment(cost.date).utc().startOf('day').toDate(),
      jobInfoId,
      currencyUnit: CurrencyUnit.USD,
    }
  })
}
